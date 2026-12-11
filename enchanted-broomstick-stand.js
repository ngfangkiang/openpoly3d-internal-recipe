// Asset: enchanted_broomstick_stand | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Stylized enchanted broomstick rack with recessed bristle drip basin, hinged brass retaining clasp,
// 1-3 sculpted flying brooms, and an optional wrought-iron hanging arcane crystal lantern.

export const meta = {
  id: 'enchanted_broomstick_stand',
  name: 'Enchanted Broomstick Stand',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'weapon_rack', 'light_source', 'customizable_colorway'],
  sceneTags: ['dungeon', 'magic', 'witch', 'broomstick', 'stand', 'rack', 'fantasy', 'arcane', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the recessed carved drip basin for magical dust jars or small pickups',
    top_stack: 'Top center of the hinged brass retaining clasp for small trinkets or potions',
    slot_1: 'Primary broomstick cradle slot along the upper yoke beam',
    slot_2: 'Secondary broomstick cradle slot along the upper yoke beam',
    slot_3: 'Tertiary broomstick cradle slot along the upper yoke beam'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'witchwood_brass',
      options: ['witchwood_brass', 'astral_ebony', 'alchemist_oak']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    scale: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.75,
      max: 1.35,
      step: 0.05
    },
    broomCount: {
      type: 'integer',
      group: 'structure',
      default: 2,
      min: 1,
      max: 3,
      step: 1
    },
    hasArcaneLantern: {
      type: 'boolean',
      group: 'structure',
      default: true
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
    }
  },
  presets: {
    default_hero: {
      label: 'Witchwood Twin Stand',
      values: { colorway: 'witchwood_brass', accentColor: '', scale: 1.0, broomCount: 2, hasArcaneLantern: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Apprentice Single Stand',
      values: { colorway: 'alchemist_oak', accentColor: '', scale: 0.80, broomCount: 1, hasArcaneLantern: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Coven Triple Rack',
      values: { colorway: 'astral_ebony', accentColor: '', scale: 1.20, broomCount: 3, hasArcaneLantern: true, openAmount: 0.6, nightMode: false }
    },
    night_or_state: {
      label: 'Midnight Arcane Glow',
      values: { colorway: 'astral_ebony', accentColor: '#00E5FF', scale: 1.05, broomCount: 3, hasArcaneLantern: true, openAmount: 0.4, nightMode: true }
    },
    alt_silhouette: {
      label: 'Oak Stable Triple Rack',
      values: { colorway: 'alchemist_oak', accentColor: '#FF9E2C', scale: 1.0, broomCount: 3, hasArcaneLantern: false, openAmount: 0.25, nightMode: false }
    }
  },
  relatedAssets: [
    'bubbling_alchemy_cauldron',
    'spellbook_lectern_stand',
    'floating_candle_candelabra',
    'apothecary_potion_shelf'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['witchwood_brass', 'astral_ebony', 'alchemist_oak'], 'witchwood_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);
  const broomCount = clampInt(options.broomCount, 1, 3, 2);
  const hasArcaneLantern = options.hasArcaneLantern !== undefined ? Boolean(options.hasArcaneLantern) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, scale: scaleVal, broomCount, hasArcaneLantern, openAmount, nightMode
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
    witchwood_brass: {
      wood: '#6B4226',
      broomWood: '#8E5A34',
      straw: '#C89B54',
      stone: '#5B6270',
      brass: '#D4A24C',
      iron: '#363C47',
      leather: '#4E2E1E',
      glass: '#A8E2F8',
      gem: '#C65BFF'
    },
    astral_ebony: {
      wood: '#3A3142',
      broomWood: '#5A435E',
      straw: '#B99768',
      stone: '#484E5C',
      brass: '#C9B37E',
      iron: '#282D38',
      leather: '#35263B',
      glass: '#8FD3F4',
      gem: '#00E5FF'
    },
    alchemist_oak: {
      wood: '#8F5E34',
      broomWood: '#A87442',
      straw: '#D8B16A',
      stone: '#727A85',
      brass: '#DFA84A',
      iron: '#454952',
      leather: '#613B22',
      glass: '#CBEAF8',
      gem: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.witchwood_brass;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const slotPitch = 0.24 * S;
  const baseW = (0.46 + broomCount * 0.24) * S;
  const baseD = 0.44 * S;
  const footH = 0.036 * S;
  const plinthH = 0.14 * S;
  const basinFloorY = footH + plinthH * 0.34;
  const postW = 0.068 * S;
  const postD = 0.076 * S;
  const postH = 1.18 * S;
  const postX = baseW * 0.5 - 0.075 * S;
  const postZ = -0.04 * S;
  const yokeY = footH + plinthH + postH * 0.78;
  const yokeH = 0.072 * S;
  const yokeD = 0.092 * S;
  const yokeInnerW = postX * 2 - postW;
  const lidHingeY = yokeY + yokeH * 0.48;
  const lidHingeZ = postZ - yokeD * 0.42;
  const broomLen = 1.48 * S;
  const rShaft = 0.021 * S;
  const rBristle = 0.088 * S;
  const rRivet = 0.011 * S;
  const rGem = 0.026 * S;

  const L = strictLayout({
    S, broomCount, hasArcaneLantern, slotPitch,
    baseW, baseD, footH, plinthH, basinFloorY,
    postW, postD, postH, postX, postZ,
    yokeY, yokeH, yokeD, yokeInnerW,
    lidHingeY, lidHingeZ,
    broomLen, rShaft, rBristle, rRivet, rGem
  });

  const smoothVal = roleProfile.smoothness || 2.35;
  const matWood = makeMat('mat_stand_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.03
  });
  const matBroomWood = makeMat('mat_broom_wood', 'wood_natural', {
    color: pal.broomWood, roughness: 0.70, metalness: 0.02
  });
  const matStraw = makeMat('mat_bristle_straw', 'cloth_accent', {
    color: pal.straw, roughness: 0.86, metalness: 0.0,
    microTexture: true, microKind: 'woven_basket'
  });
  const matStone = makeMat('mat_stone_basin', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02
  });
  const matBrass = makeMat('mat_brass_trim', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_wrought_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matLeather = makeMat('mat_leather_wrap', 'secondary_trim', {
    color: pal.leather, roughness: 0.68, metalness: 0.04,
    microTexture: true, microKind: 'leather'
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.38, depthWrite: false, side: THREE.FrontSide
  });
  const matGem = makeMat('mat_arcane_gem', 'emissive_core', {
    color: gemHex, roughness: 0.12, metalness: 0.15,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.22,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matPlaqueDecal = makeCanvasDecal('mat_stand_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2A1E14';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = '#8F6A2B';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(20, 20, w - 40, h - 40);
    ctx2d.fillStyle = '#F2C96B';
    ctx2d.font = 'bold 34px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('NIMBUS RACK', w * 0.5, h * 0.52, w - 64);
  }, { width: 256, height: 96, roughness: 0.32, metalness: 0.28 });

  const matRuneDecal = makeCanvasDecal('mat_plinth_rune_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = gemHex;
    ctx2d.lineWidth = 7;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, h * 0.34, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.beginPath();
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2 - Math.PI * 0.5;
      const r = h * 0.30;
      const px = w * 0.5 + Math.cos(a) * r;
      const py = h * 0.5 + Math.sin(a) * r;
      if (i === 0) ctx2d.moveTo(px, py);
      else ctx2d.lineTo(px, py);
    }
    ctx2d.closePath();
    ctx2d.stroke();
    ctx2d.fillStyle = gemHex;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, h * 0.08, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 128, height: 128, roughness: 0.28, metalness: 0.15,
    clipCircle: true,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.25 : 0.16,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.16,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.witchwood_brass;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_stand_wood) matByName.mat_stand_wood.color.set(p.wood);
    if (matByName.mat_broom_wood) matByName.mat_broom_wood.color.set(p.broomWood);
    if (matByName.mat_bristle_straw) matByName.mat_bristle_straw.color.set(p.straw);
    if (matByName.mat_stone_basin) matByName.mat_stone_basin.color.set(p.stone);
    if (matByName.mat_brass_trim) matByName.mat_brass_trim.color.set(p.brass);
    if (matByName.mat_wrought_iron) matByName.mat_wrought_iron.color.set(p.iron);
    if (matByName.mat_leather_wrap) matByName.mat_leather_wrap.color.set(p.leather);
    if (matByName.mat_lantern_glass) matByName.mat_lantern_glass.color.set(p.glass);
    if (matByName.mat_arcane_gem) {
      matByName.mat_arcane_gem.color.set(gHex);
      setDayEmissive(matByName.mat_arcane_gem, gHex, 0.22);
      setNightEmissive(matByName.mat_arcane_gem, gHex, 1.45);
    }
    if (matByName.mat_plinth_rune_decal) {
      setDayEmissive(matByName.mat_plinth_rune_decal, gHex, 0.16);
      setNightEmissive(matByName.mat_plinth_rune_decal, gHex, 1.25);
    }
  });

  // 1. Base Plinth & Hollow Recessed Bristle Drip Basin
  const baseGroup = makeGroup('stand_base_group');
  animGroup.add(baseGroup);

  const basinGeo = makeRecessedPanel(L.baseW, L.plinthH, L.baseD, 0.055 * S, L.plinthH * 0.66, 0.015 * S, { upAxis: '+y' });
  const basinMesh = markNamedPart(makeMesh('stand_drip_basin', basinGeo, matWood));
  basinMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  baseGroup.add(basinMesh);
  basinGeo.dispose();

  const stoneInlayGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW - 0.12 * S, 0.018 * S, L.baseD - 0.12 * S, 0.006 * S, 1, 2.8));
  const stoneInlay = markNamedPart(makeMesh('stand_stone_tray', stoneInlayGeo, matStone));
  stoneInlay.position.set(0, L.basinFloorY + 0.008 * S, 0);
  baseGroup.add(stoneInlay);
  stoneInlayGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.footH, 0.11 * S, 0.012 * S, 2, 2.6, 0.88));
  const cornerBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, L.plinthH + 0.012 * S, 0.044 * S, 0.009 * S, 1, 3.0));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`stand_foot_${tag}`, footGeo, matIron);
      foot.position.set(sx * (L.baseW * 0.5 - 0.06 * S), L.footH * 0.5, sz * (L.baseD * 0.5 - 0.06 * S));
      baseGroup.add(foot);

      const bracket = makeMesh(`stand_corner_${tag}`, cornerBracketGeo, matBrass);
      bracket.position.set(sx * (L.baseW * 0.5 - 0.014 * S), L.footH + L.plinthH * 0.5, sz * (L.baseD * 0.5 - 0.014 * S));
      baseGroup.add(bracket);

      const rivet = makeMesh(`stand_rivet_${tag}`, rivetGeo, matBrass);
      rivet.position.set(sx * (L.baseW * 0.5 - 0.012 * S), L.footH + L.plinthH * 0.72, sz * (L.baseD * 0.5 + 0.010 * S));
      baseGroup.add(rivet);
    }
  }
  footGeo.dispose();
  cornerBracketGeo.dispose();

  mountSurfaceDecal('stand_front_rune_decal', basinMesh, matRuneDecal, [0.095 * S, 0.095 * S], {
    face: '+z',
    shape: 'circle',
    offsetUV: [0, 0],
    surfaceOffset: 0.005 * S,
    parent: baseGroup
  });

  // 2. Twin Sculpted Side Uprights, Scroll Braces, Crescent Finials & Rear X-Bracing
  const frameGroup = makeGroup('stand_frame_group');
  animGroup.add(frameGroup);

  const postGeo = makeRoundedBox(L.postW, L.postH, L.postD, 0.014 * S, 2, smoothVal, 0.86);
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.022 * S, 0.044 * S, L.postD + 0.022 * S, 0.009 * S, 1, 3.0));
  const crescentPts = [
    [0.0, 0.0], [0.036 * S, 0.018 * S], [0.046 * S, 0.064 * S], [0.022 * S, 0.106 * S],
    [-0.016 * S, 0.114 * S], [0.008 * S, 0.082 * S], [0.012 * S, 0.052 * S], [-0.014 * S, 0.026 * S]
  ];
  const finialGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(crescentPts, 0.022 * S, 0.006 * S, {
    axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 2
  }));

  for (const sx of [-1, 1]) {
    const side = sx > 0 ? 'l' : 'r';
    const px = sx * L.postX;

    const post = markNamedPart(makeMesh(`stand_post_${side}`, postGeo, matWood));
    post.position.set(px, L.footH + L.plinthH * 0.82 + L.postH * 0.5, L.postZ);
    frameGroup.add(post);

    const botCollar = makeMesh(`stand_post_collar_bot_${side}`, collarGeo, matBrass);
    botCollar.position.set(px, L.footH + L.plinthH + 0.022 * S, L.postZ);
    frameGroup.add(botCollar);

    const topCollar = makeMesh(`stand_post_collar_top_${side}`, collarGeo, matBrass);
    topCollar.position.set(px, L.footH + L.plinthH * 0.82 + L.postH - 0.012 * S, L.postZ);
    frameGroup.add(topCollar);

    const finial = markNamedPart(makeMesh(`stand_finial_${side}`, finialGeo, matBrass));
    finial.position.set(px, L.footH + L.plinthH * 0.82 + L.postH + 0.006 * S, L.postZ);
    if (sx < 0) finial.rotation.y = Math.PI;
    frameGroup.add(finial);

    const scrollCurve = [
      [px, L.footH + L.plinthH + 0.02 * S, L.baseD * 0.36],
      [px, L.footH + L.plinthH + 0.14 * S, L.baseD * 0.24],
      [px, L.footH + L.plinthH + 0.24 * S, L.postZ + 0.04 * S],
      [px, L.footH + L.plinthH + 0.36 * S, L.postZ]
    ];
    const scrollGeo = makeTaperedTube(scrollCurve, [0.014 * S, 0.012 * S, 0.011 * S, 0.012 * S], 14, 8, { profile: 'strap', aspect: 1.5 });
    const scrollMesh = makeMesh(`stand_scroll_brace_${side}`, scrollGeo, matIron);
    frameGroup.add(scrollMesh);
    scrollGeo.dispose();
  }
  postGeo.dispose();
  collarGeo.dispose();
  finialGeo.dispose();

  // Upper Notched Yoke Beam + Back Rail + Rear X-Bracing
  const yokeGeo = makeRoundedBox(L.yokeInnerW + 0.04 * S, L.yokeH, L.yokeD, 0.014 * S, 2, smoothVal);
  const yokeMesh = markNamedPart(makeMesh('stand_yoke_beam', yokeGeo, matWood));
  yokeMesh.position.set(0, L.yokeY, L.postZ);
  frameGroup.add(yokeMesh);
  yokeGeo.dispose();

  mountSurfaceDecal('stand_yoke_plaque', yokeMesh, matPlaqueDecal, [Math.min(L.yokeInnerW * 0.72, 0.34 * S), L.yokeH * 0.72], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: frameGroup
  });

  const midRailY = L.footH + L.plinthH + L.postH * 0.34;
  const backRailGeo = makeRoundedBox(L.yokeInnerW + 0.04 * S, 0.056 * S, 0.046 * S, 0.010 * S, 1, 2.6);
  const backRail = markNamedPart(makeMesh('stand_back_rail', backRailGeo, matWood));
  backRail.position.set(0, midRailY, L.postZ - 0.018 * S);
  frameGroup.add(backRail);
  backRailGeo.dispose();

  const backZ = L.postZ - 0.022 * S;
  const strutA = makeStrutBetween('stand_back_brace_a', [-L.postX + 0.02 * S, midRailY, backZ], [L.postX - 0.02 * S, L.yokeY, backZ], 0.011 * S, matIron, { embed: 0.02 * S, parent: frameGroup });
  const strutB = makeStrutBetween('stand_back_brace_b', [L.postX - 0.02 * S, midRailY, backZ - 0.012 * S], [-L.postX + 0.02 * S, L.yokeY, backZ - 0.012 * S], 0.011 * S, matIron, { embed: 0.02 * S, parent: frameGroup });
  markNamedPart(strutA);
  markNamedPart(strutB);

  const rearMedallionGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.052 * S, 0], [0.056 * S, 0.012 * S], [0.042 * S, 0.020 * S], [0, 0.022 * S]
  ], 12));
  const rearMedallion = markNamedPart(makeMesh('stand_rear_medallion', rearMedallionGeo, matBrass));
  rearMedallion.rotation.x = -Math.PI * 0.5;
  rearMedallion.position.set(0, (midRailY + L.yokeY) * 0.5, backZ - 0.018 * S);
  frameGroup.add(rearMedallion);
  rearMedallionGeo.dispose();

  // 3. Hinged Brass Retaining Clasp (Zeroed Rest Pose `lid_pivot` -> `lid_open_offset`)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.42, 0, 0] });

  const claspHalfW = Math.max(0.14 * S, (L.broomCount - 1) * L.slotPitch * 0.5 + 0.08 * S);
  const claspFrontZ = L.yokeD + 0.072 * S;
  const knuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.032 * S, 0.036 * S, 0.008 * S, 1, 2.8));

  for (const sx of [-1, 1]) {
    const side = sx > 0 ? 'l' : 'r';
    const ax = sx * claspHalfW;
    const knuckle = makeMesh(`clasp_hinge_${side}`, knuckleGeo, matBrass);
    knuckle.position.set(ax, 0, 0);
    lidOffset.add(knuckle);

    const armPts = [
      [ax, 0.0, 0.0],
      [ax, 0.032 * S, claspFrontZ * 0.35],
      [ax, 0.026 * S, claspFrontZ * 0.78],
      [ax, -0.026 * S, claspFrontZ]
    ];
    const armGeo = makeTaperedTube(armPts, [0.013 * S, 0.012 * S, 0.012 * S, 0.013 * S], 14, 8, { profile: 'strap', aspect: 1.4 });
    const armMesh = makeMesh(`clasp_arm_${side}`, armGeo, matBrass);
    lidOffset.add(armMesh);
    armGeo.dispose();
  }
  knuckleGeo.dispose();

  const barGeo = bakeConvexEdgeHighlight(makeRoundedBox(claspHalfW * 2 + 0.032 * S, 0.034 * S, 0.026 * S, 0.008 * S, 2, 2.8));
  const claspBar = markNamedPart(makeMesh('clasp_retaining_bar', barGeo, matBrass));
  claspBar.position.set(0, -0.026 * S, claspFrontZ);
  lidOffset.add(claspBar);
  barGeo.dispose();

  const lockShieldPts = [
    [-0.044 * S, 0.036 * S], [0.044 * S, 0.036 * S],
    [0.036 * S, -0.028 * S], [0, -0.056 * S], [-0.036 * S, -0.028 * S]
  ];
  const lockShieldGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(lockShieldPts, 0.018 * S, 0.005 * S, {
    axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1
  }));
  const lockShield = markNamedPart(makeMesh('clasp_lock_shield', lockShieldGeo, matIron));
  lockShield.position.set(0, -0.028 * S, claspFrontZ + 0.014 * S);
  lidOffset.add(lockShield);
  lockShieldGeo.dispose();

  // Energy core pivot on the clasp lock crystal
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', lidOffset, [0, -0.026 * S, claspFrontZ + 0.028 * S], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    idleMotion: { spinRpm: 10, spinAxis: 'z', bobAmpMeters: 0.0, bobHz: 0.0 }
  }));
  const lockGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)));
  const lockGem = markNamedPart(makeMesh('clasp_lock_gem', lockGemGeo, matGem, false));
  lockGem.scale.set(0.85, 1.15, 0.65);
  corePivot.add(lockGem);
  lockGemGeo.dispose();

  // 4. Sculpted Enchanted Broomsticks (1..3) + Individual Brass Yoke Cradles
  const cradleRingGeo = new THREE.TorusGeometry(L.rShaft * 1.48, 0.009 * S, 8, 14, Math.PI * 1.28);
  const hoopGeo = new THREE.TorusGeometry(L.rBristle * 0.56, 0.010 * S, 8, 16);
  const pommelGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0)));
  const bristleProfile = [
    [0, 0],
    [L.rBristle * 0.92, 0.012 * S],
    [L.rBristle * 1.05, 0.095 * S],
    [L.rBristle * 0.88, 0.21 * S],
    [L.rBristle * 0.54, 0.31 * S],
    [L.rShaft * 1.18, 0.36 * S],
    [0, 0.37 * S]
  ];
  const bristleCoreGeo = makeLatheProfile(bristleProfile, 14);
  const ferruleGeo = makeLatheProfile([
    [0, 0], [L.rShaft * 1.38, 0], [L.rShaft * 1.42, 0.028 * S],
    [L.rShaft * 1.24, 0.055 * S], [0, 0.055 * S]
  ], 12);

  for (let i = 0; i < L.broomCount; i++) {
    const slotX = (i - (L.broomCount - 1) * 0.5) * L.slotPitch;
    const idx = i + 1;

    // Brass U-cradle mounted cleanly to front of yoke beam
    const cradle = makeMesh(`yoke_cradle_${idx}`, cradleRingGeo, matBrass);
    cradle.rotation.x = Math.PI * 0.5;
    cradle.rotation.z = -Math.PI * 0.14;
    cradle.position.set(slotX, L.yokeY, L.postZ + L.yokeD * 0.5 + 0.026 * S);
    frameGroup.add(cradle);

    // Broomstick assembly seated inside drip basin
    const broomGroup = makeGroup(`enchanted_broom_${idx}`);
    const jitterZ = (rand() - 0.5) * 0.04;
    const jitterX = -0.065 + (rand() - 0.5) * 0.02;
    broomGroup.position.set(slotX, L.basinFloorY + 0.018 * S, L.postZ + L.yokeD * 0.5 + 0.088 * S);
    broomGroup.rotation.set(jitterX, (rand() - 0.5) * 0.25, jitterZ);
    animGroup.add(broomGroup);

    // Sculpted layered twig bristle head
    const bristleMesh = markNamedPart(makeMesh(`broom_bristle_${idx}`, bristleCoreGeo, matStraw));
    broomGroup.add(bristleMesh);

    for (let t = 0; t < 4; t++) {
      const ang = (t / 4) * Math.PI * 2 + i * 0.4;
      const ca = Math.cos(ang);
      const sa = Math.sin(ang);
      const twigPts = [
        [ca * L.rShaft * 0.9, 0.34 * S, sa * L.rShaft * 0.9],
        [ca * L.rBristle * 0.72, 0.20 * S, sa * L.rBristle * 0.72],
        [ca * L.rBristle * 1.06, 0.05 * S, sa * L.rBristle * 1.06]
      ];
      const twigGeo = makeTaperedTube(twigPts, [0.011 * S, 0.015 * S, 0.010 * S], 8, 6);
      const twigMesh = makeMesh(`broom_twig_${idx}_${t + 1}`, twigGeo, matStraw);
      broomGroup.add(twigMesh);
      twigGeo.dispose();
    }

    // Twin binding hoops around broom neck
    const hoopLow = makeMesh(`broom_hoop_low_${idx}`, hoopGeo, matBrass);
    hoopLow.rotation.x = Math.PI * 0.5;
    hoopLow.position.set(0, 0.295 * S, 0);
    broomGroup.add(hoopLow);

    const hoopHigh = makeMesh(`broom_hoop_high_${idx}`, hoopGeo, matLeather);
    hoopHigh.rotation.x = Math.PI * 0.5;
    hoopHigh.scale.set(0.76, 0.76, 1.0);
    hoopHigh.position.set(0, 0.335 * S, 0);
    broomGroup.add(hoopHigh);

    // Gnarled gently curved enchanted ashwood handle
    const bendSign = i % 2 === 0 ? 1 : -1;
    const shaftPts = [
      [0, 0.31 * S, 0],
      [bendSign * 0.010 * S, 0.66 * S, -0.008 * S],
      [-bendSign * 0.008 * S, 1.04 * S, 0.006 * S],
      [bendSign * 0.012 * S, L.broomLen, -0.004 * S]
    ];
    const shaftGeo = makeTaperedTube(shaftPts, [L.rShaft * 1.15, L.rShaft, L.rShaft * 0.94, L.rShaft * 0.82], 18, 10);
    const shaftMesh = markNamedPart(makeMesh(`broom_shaft_${idx}`, shaftGeo, matBroomWood));
    broomGroup.add(shaftMesh);
    shaftGeo.dispose();

    // Leather grip sleeve
    const gripPts = [
      [bendSign * 0.004 * S, 0.74 * S, -0.004 * S],
      [-bendSign * 0.004 * S, 0.96 * S, 0.004 * S]
    ];
    const gripGeo = makeTaperedTube(gripPts, [L.rShaft * 1.24, L.rShaft * 1.20], 8, 10);
    const gripMesh = makeMesh(`broom_grip_${idx}`, gripGeo, matLeather);
    broomGroup.add(gripMesh);
    gripGeo.dispose();

    // Brass pommel ferrule & hero glowing star crystal
    const ferrule = makeMesh(`broom_ferrule_${idx}`, ferruleGeo, matBrass);
    ferrule.position.set(bendSign * 0.012 * S, L.broomLen - 0.025 * S, -0.004 * S);
    broomGroup.add(ferrule);

    const isCenterHero = (L.broomCount === 1) || (L.broomCount === 3 && i === 1) || (L.broomCount === 2 && i === 0);
    if (isCenterHero) {
      const pommelGem = makeMesh(`broom_pommel_gem_${idx}`, pommelGemGeo, matGem, false);
      pommelGem.position.set(bendSign * 0.012 * S, L.broomLen + 0.044 * S, -0.004 * S);
      pommelGem.scale.set(0.9, 1.35, 0.9);
      broomGroup.add(pommelGem);
    }

    addSocket(`slot_${idx}`, animGroup, [slotX, L.yokeY, L.postZ + L.yokeD * 0.5 + 0.03 * S], [0, 0, 0], {
      accepts: ['tool', 'weapon_melee', 'prop_small']
    });
  }
  cradleRingGeo.dispose();
  hoopGeo.dispose();
  pommelGemGeo.dispose();
  bristleCoreGeo.dispose();
  ferruleGeo.dispose();
  rivetGeo.dispose();

  // 5. Optional Asymmetric Wrought-Iron Hook & Hanging Arcane Crystal Lantern
  if (L.hasArcaneLantern) {
    const lanternGroup = makeGroup('arcane_lantern_assembly');
    animGroup.add(lanternGroup);

    const hookBaseY = L.yokeY + 0.08 * S;
    const hookTipX = L.postX + 0.24 * S;
    const hookTipY = hookBaseY + 0.16 * S;
    const hookPts = [
      [L.postX + L.postW * 0.32, hookBaseY - 0.04 * S, L.postZ],
      [L.postX + 0.12 * S, hookBaseY + 0.14 * S, L.postZ],
      [hookTipX, hookTipY + 0.04 * S, L.postZ],
      [hookTipX, hookTipY - 0.025 * S, L.postZ]
    ];
    const hookGeo = makeTaperedTube(hookPts, [0.016 * S, 0.013 * S, 0.011 * S, 0.009 * S], 16, 8);
    const hookMesh = markNamedPart(makeMesh('lantern_iron_hook', hookGeo, matIron));
    lanternGroup.add(hookMesh);
    hookGeo.dispose();

    const lanternTopY = hookTipY - 0.12 * S;
    const chain = makeStrutBetween('lantern_chain', [hookTipX, hookTipY - 0.018 * S, L.postZ], [hookTipX, lanternTopY + 0.01 * S, L.postZ], 0.007 * S, matBrass, { embed: 0.012 * S, parent: lanternGroup });
    markNamedPart(chain);

    const rLantern = 0.072 * S;
    const lanternH = 0.16 * S;
    const capGeo = makeLatheProfile([
      [0, 0], [rLantern * 1.15, 0], [rLantern * 0.92, 0.032 * S],
      [rLantern * 0.35, 0.068 * S], [0, 0.078 * S]
    ], 6);
    const lanternCap = markNamedPart(makeMesh('lantern_roof_cap', capGeo, matIron));
    lanternCap.position.set(hookTipX, lanternTopY - 0.055 * S, L.postZ);
    lanternGroup.add(lanternCap);
    capGeo.dispose();

    const baseCapGeo = makeLatheProfile([
      [0, 0], [rLantern * 0.45, 0.012 * S], [rLantern * 1.08, 0.036 * S], [0, 0.040 * S]
    ], 6);
    const lanternBase = makeMesh('lantern_base_cup', baseCapGeo, matIron);
    lanternBase.position.set(hookTipX, lanternTopY - 0.055 * S - lanternH - 0.032 * S, L.postZ);
    lanternGroup.add(lanternBase);
    baseCapGeo.dispose();

    const glassGeo = new THREE.CylinderGeometry(rLantern * 0.88, rLantern * 0.78, lanternH, 6);
    const lanternGlass = markNamedPart(makeMesh('lantern_glass_body', glassGeo, matGlass, false));
    lanternGlass.position.set(hookTipX, lanternTopY - 0.055 * S - lanternH * 0.5, L.postZ);
    lanternGroup.add(lanternGlass);
    glassGeo.dispose();

    const coreCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(rLantern * 0.46, 0)));
    const lanternCore = markNamedPart(makeMesh('lantern_arcane_core', coreCrystalGeo, matGem, false));
    lanternCore.position.set(hookTipX, lanternTopY - 0.055 * S - lanternH * 0.5, L.postZ);
    lanternCore.scale.set(0.75, 1.38, 0.75);
    lanternGroup.add(lanternCore);
    coreCrystalGeo.dispose();

    for (let r = 0; r < 6; r++) {
      const a = (r / 6) * Math.PI * 2;
      const rxTop = hookTipX + Math.cos(a) * rLantern * 0.92;
      const rzTop = L.postZ + Math.sin(a) * rLantern * 0.92;
      const rxBot = hookTipX + Math.cos(a) * rLantern * 0.82;
      const rzBot = L.postZ + Math.sin(a) * rLantern * 0.82;
      makeStrutBetween(
        `lantern_rib_${r + 1}`,
        [rxTop, lanternTopY - 0.052 * S, rzTop],
        [rxBot, lanternTopY - 0.058 * S - lanternH, rzBot],
        0.006 * S, matBrass, { embed: 0.012 * S, parent: lanternGroup }
      );
    }
  }

  // 6. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.basinFloorY + 0.03 * S, 0.05 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, 0.012 * S, claspFrontZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(baseGroup, {
    name: 'col_stand_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(frameGroup, {
    name: 'col_stand_frame',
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