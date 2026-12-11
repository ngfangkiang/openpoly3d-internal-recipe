// Asset: wooden_stocks_pillory | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Hinged 3-hole medieval pillory with optional dais & lantern jib

export const meta = {
  id: 'wooden_stocks_pillory',
  name: 'Wooden Stocks Pillory',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_yoke', 'medieval_restraint', 'customizable_colorway'],
  sceneTags: ['dungeon', 'medieval', 'pillory', 'stocks', 'wood', 'iron', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center neck restraint opening for status VFX or prop attachments',
    top_stack: 'Top crest of the hinged upper yoke beam for stacking small props or signs',
    slot_1: 'Front platform deck spot for placing buckets, baskets, or dungeon scatter'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'weathered_oak',
      options: ['weathered_oak', 'iron_dungeon', 'royal_courtyard']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    yokeWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.18,
      min: 0.95,
      max: 1.45,
      step: 0.05
    },
    hasStepPlatform: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSideLantern: {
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
      label: 'Village Square Pillory',
      values: { colorway: 'weathered_oak', accentColor: '', yokeWidth: 1.18, hasStepPlatform: true, hasSideLantern: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Dungeon Stocks',
      values: { colorway: 'iron_dungeon', accentColor: '', yokeWidth: 0.95, hasStepPlatform: false, hasSideLantern: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Courtyard Pillory',
      values: { colorway: 'royal_courtyard', accentColor: '', yokeWidth: 1.45, hasStepPlatform: true, hasSideLantern: true, openAmount: 0.6, nightMode: false }
    },
    night_or_state: {
      label: 'Night Watch Pillory',
      values: { colorway: 'iron_dungeon', accentColor: '#00E5FF', yokeWidth: 1.15, hasStepPlatform: true, hasSideLantern: true, openAmount: 0.4, nightMode: true }
    },
    alt_silhouette: {
      label: 'Open Skid Pillory',
      values: { colorway: 'royal_courtyard', accentColor: '#FF9E2C', yokeWidth: 1.30, hasStepPlatform: false, hasSideLantern: true, openAmount: 0.8, nightMode: false }
    }
  },
  relatedAssets: [
    'dungeon_iron_shackles',
    'medieval_hanging_cage',
    'wooden_notice_board',
    'wrought_iron_brazier'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['weathered_oak', 'iron_dungeon', 'royal_courtyard'], 'weathered_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const yokeWidth = clamp(options.yokeWidth, 0.95, 1.45, 1.18);
  const hasStepPlatform = options.hasStepPlatform !== undefined ? Boolean(options.hasStepPlatform) : true;
  const hasSideLantern = options.hasSideLantern !== undefined ? Boolean(options.hasSideLantern) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, yokeWidth, hasStepPlatform, hasSideLantern, openAmount, nightMode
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
    weathered_oak:   { wood: '#8D5F38', woodDark: '#5E3D22', iron: '#3A414A', brass: '#D4A24C', glow: '#FF9E2C', plaque: '#6F4929' },
    iron_dungeon:    { wood: '#5C4838', woodDark: '#3E3026', iron: '#2F3540', brass: '#9AA5B4', glow: '#00E5FF', plaque: '#46372C' },
    royal_courtyard: { wood: '#9C6B3F', woodDark: '#6B4223', iron: '#434A56', brass: '#E2B34D', glow: '#FF9E2C', plaque: '#7D4F2B' }
  };
  const pal = PALETTES[colorway] || PALETTES.weathered_oak;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = 1.0;
  const postW = 0.135 * S;
  const postD = 0.135 * S;
  const deckTopY = hasStepPlatform ? 0.18 * S : 0.0;
  const skidH = 0.095 * S;
  const postBaseY = hasStepPlatform ? deckTopY - 0.015 * S : skidH - 0.015 * S;
  const postH = 1.44 * S;
  const postTopY = postBaseY + postH;
  const postX = yokeWidth * 0.5 + postW * 0.5;
  const lowerYokeW = yokeWidth + postW * 0.45;
  const upperYokeW = yokeWidth - 0.020 * S;
  const plankH = 0.215 * S;
  const yokeD = 0.092 * S;
  const yokeSplitY = postBaseY + 1.04 * S;
  const rNeck = 0.086 * S;
  const rWrist = 0.046 * S;
  const wristX = Math.min(0.32 * S, upperYokeW * 0.30);
  const crossBeamY = postBaseY + 0.30 * S;
  const platW = yokeWidth + 0.58 * S;
  const platD = 1.02 * S;

  const L = strictLayout({
    S, postW, postD, deckTopY, skidH, postBaseY, postH, postTopY, postX,
    lowerYokeW, upperYokeW, plankH, yokeD, yokeSplitY, rNeck, rWrist, wristX,
    crossBeamY, platW, platD
  });

  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.6, 2.35);

  const matWood = makeMat('mat_pillory_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.75, metalness: 0.02, microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matWoodDark = makeMat('mat_pillory_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.80, metalness: 0.02, microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matIron = makeMat('mat_pillory_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, microTexture: true, microKind: 'metal'
  });
  const matBrass = makeMat('mat_pillory_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.92
  });
  const matGlow = makeMat('mat_pillory_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matGlass = makeMat('mat_pillory_glass', 'glass_clear', {
    color: '#DDF2FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.weathered_oak;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_pillory_wood) matByName.mat_pillory_wood.color.set(p.wood);
    if (matByName.mat_pillory_wood_dark) matByName.mat_pillory_wood_dark.color.set(p.woodDark);
    if (matByName.mat_pillory_iron) matByName.mat_pillory_iron.color.set(p.iron);
    if (matByName.mat_pillory_brass) matByName.mat_pillory_brass.color.set(p.brass);
    if (matByName.mat_pillory_glow) {
      matByName.mat_pillory_glow.color.set(gHex);
      setDayEmissive(matByName.mat_pillory_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_pillory_glow, gHex, 1.45);
    }
  });

  // --- 1. Base Structure (Raised Dais Platform OR Heavy Sledge Skids) ---
  if (hasStepPlatform) {
    const sleeperH = 0.075 * S;
    const deckH = L.deckTopY - sleeperH;
    const sleeperGeo = makeRoundedBox(0.11 * S, sleeperH, L.platD - 0.08 * S, 0.012 * S, 2, smoothVal);
    for (const [si, sx] of [-L.platW * 0.38, 0, L.platW * 0.38].entries()) {
      const sleeper = makeMesh(`platform_sleeper_${si + 1}`, sleeperGeo, matWoodDark);
      sleeper.position.set(sx, sleeperH * 0.5, 0);
      animGroup.add(sleeper);
    }
    sleeperGeo.dispose();

    const plankCount = 4;
    const plankD = (L.platD - 0.024 * S) / plankCount;
    const deckPlankGeo = makeRoundedBox(L.platW, deckH, plankD - 0.008 * S, 0.012 * S, 2, smoothVal);
    for (let pi = 0; pi < plankCount; pi++) {
      const pz = -L.platD * 0.5 + 0.012 * S + plankD * (pi + 0.5);
      const plank = makeMesh(`platform_plank_${pi + 1}`, deckPlankGeo, pi % 2 === 0 ? matWood : matWoodDark);
      plank.position.set(0, sleeperH + deckH * 0.5, pz);
      plank.rotation.z = (rand() - 0.5) * 0.008;
      animGroup.add(plank);
    }
    deckPlankGeo.dispose();

    const stepW = L.platW * 0.64;
    const stepH = L.deckTopY * 0.52;
    const stepD = 0.24 * S;
    const stepGeo = makeRoundedBox(stepW, stepH, stepD, 0.014 * S, 2, smoothVal, 0.98);
    const stepMesh = markNamedPart(makeMesh('platform_front_step', stepGeo, matWood));
    stepMesh.position.set(0, stepH * 0.5, L.platD * 0.5 + stepD * 0.5 - 0.012 * S);
    animGroup.add(stepMesh);
    stepGeo.dispose();

    const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.12 * S, deckH + 0.014 * S, 0.12 * S, 0.010 * S, 1, 2.8));
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const bracket = makeMesh(`platform_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerGeo, matIron);
        bracket.position.set(sx * (L.platW * 0.5 - 0.052 * S), sleeperH + deckH * 0.5, sz * (L.platD * 0.5 - 0.052 * S));
        animGroup.add(bracket);
      }
    }
    cornerGeo.dispose();
  } else {
    const skidLen = 0.94 * S;
    const skidPts = [
      [-skidLen * 0.5, 0],
      [skidLen * 0.5, 0],
      [skidLen * 0.43, L.skidH],
      [-skidLen * 0.43, L.skidH]
    ];
    const skidGeo = makeBeveledExtrude(skidPts, L.postW + 0.036 * S, 0.012 * S, {
      axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2
    });
    for (const sx of [-1, 1]) {
      const skid = markNamedPart(makeMesh(`base_skid_${sx > 0 ? 'l' : 'r'}`, skidGeo, matWoodDark));
      skid.position.set(sx * L.postX, 0, 0);
      animGroup.add(skid);
    }
    skidGeo.dispose();

    const tieGeo = makeRoundedBox(L.postX * 2 + 0.04 * S, 0.068 * S, 0.11 * S, 0.010 * S, 2, smoothVal);
    const tieMesh = makeMesh('base_tie_beam', tieGeo, matWood);
    tieMesh.position.set(0, L.skidH * 0.52, -0.24 * S);
    animGroup.add(tieMesh);
    tieGeo.dispose();
  }

  // --- 2. Main Vertical Posts, Finials, Knee Braces & Lower Cross-Beam ---
  const postGeo = makeRoundedBox(L.postW, L.postH, L.postD, 0.016 * S, 2, smoothVal, 0.95);
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.026 * S, 0.052 * S, L.postD + 0.026 * S, 0.009 * S, 1, 2.8));
  const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.postW * 0.56, 0], [L.postW * 0.52, 0.032 * S], [L.postW * 0.34, 0.056 * S],
    [L.postW * 0.42, 0.095 * S], [L.postW * 0.18, 0.135 * S], [0, 0.155 * S]
  ], 12));
  const pegGeo = makeRoundedBox(0.055 * S, 0.036 * S, 0.036 * S, 0.006 * S, 1, 2.4);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const post = markNamedPart(makeMesh(`pillory_post_${tag}`, postGeo, matWood));
    post.position.set(sx * L.postX, L.postBaseY + L.postH * 0.5, 0);
    animGroup.add(post);

    const botCollar = makeMesh(`post_collar_bot_${tag}`, collarGeo, matIron);
    botCollar.position.set(sx * L.postX, L.postBaseY + 0.08 * S, 0);
    animGroup.add(botCollar);

    const topCollar = makeMesh(`post_collar_top_${tag}`, collarGeo, matIron);
    topCollar.position.set(sx * L.postX, L.postTopY - 0.045 * S, 0);
    animGroup.add(topCollar);

    const finial = makeMesh(`post_finial_${tag}`, finialGeo, matWoodDark);
    finial.position.set(sx * L.postX, L.postTopY - 0.012 * S, 0);
    animGroup.add(finial);

    const peg = makeMesh(`crossbeam_peg_${tag}`, pegGeo, matWoodDark);
    peg.position.set(sx * (L.postX + L.postW * 0.5 + 0.015 * S), L.crossBeamY, 0);
    animGroup.add(peg);

    // Front & rear diagonal knee braces
    const braceTopY = L.postBaseY + 0.54 * S;
    const braceBotY = hasStepPlatform ? L.deckTopY - 0.012 * S : L.skidH * 0.65;
    for (const sz of [-1, 1]) {
      makeStrutBetween(
        `knee_brace_${tag}_${sz > 0 ? 'f' : 'b'}`,
        [sx * L.postX, braceTopY, sz * (L.postD * 0.35)],
        [sx * L.postX, braceBotY, sz * 0.36 * S],
        [0.036 * S, 0.040 * S],
        matWoodDark,
        { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
      );
    }

    // Rear shackle ring & hanging chain links (back_34 storytelling detail)
    const ringAnchor = makeMesh(`rear_ring_plate_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.056 * S, 0.018 * S, 0.006 * S, 1, 2.6)), matIron);
    ringAnchor.position.set(sx * L.postX, L.postBaseY + 0.72 * S, -L.postD * 0.5 - 0.004 * S);
    animGroup.add(ringAnchor);

    const rLink = 0.026 * S;
    const chainRingGeo = new THREE.TorusGeometry(rLink, 0.0075 * S, 6, 12);
    for (let ci = 0; ci < 3; ci++) {
      const link = makeMesh(`rear_chain_${tag}_${ci + 1}`, chainRingGeo, matIron);
      link.position.set(sx * L.postX, L.postBaseY + 0.695 * S - ci * 0.038 * S, -L.postD * 0.5 - 0.022 * S);
      link.rotation.y = ci % 2 === 0 ? 0 : Math.PI * 0.5;
      animGroup.add(link);
    }
    chainRingGeo.dispose();
  }
  postGeo.dispose();
  collarGeo.dispose();
  finialGeo.dispose();
  pegGeo.dispose();

  // Lower horizontal cross-beam & edict plaque
  const crossBeamGeo = makeRoundedBox(L.postX * 2, 0.115 * S, 0.088 * S, 0.014 * S, 2, smoothVal);
  const crossBeam = markNamedPart(makeMesh('lower_cross_beam', crossBeamGeo, matWoodDark));
  crossBeam.position.set(0, L.crossBeamY, 0);
  animGroup.add(crossBeam);
  crossBeamGeo.dispose();

  const plaqueW = 0.44 * S;
  const plaqueH = 0.18 * S;
  const plaqueGeo = makeRoundedBox(plaqueW, plaqueH, 0.024 * S, 0.008 * S, 1, 2.6);
  const plaqueMesh = markNamedPart(makeMesh('edict_plaque', plaqueGeo, matWood));
  plaqueMesh.position.set(0, L.crossBeamY, 0.052 * S);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_pillory_edict_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#4B321C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F5E4C3';
    ctx2d.font = 'bold 26px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ROYAL DECREE', w * 0.5, h * 0.36, w - 44);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 17px serif';
    ctx2d.fillText('PUBLIC PILLORY', w * 0.5, h * 0.68, w - 44);
  }, { width: 256, height: 128, roughness: 0.58, metalness: 0.06 });
  mountSurfaceDecal('edict_plaque_decal', plaqueMesh, matPlaqueDecal, [plaqueW * 0.88, plaqueH * 0.82], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // --- 3. Sculpted Lower Yoke Plank (Fixed, 3 Semicircular Cutouts) ---
  const buildCutoutArc = (cx, radius, startAng, endAng, ySign, steps = 10) => {
    const pts = [];
    for (let i = 0; i <= steps; i++) {
      const a = startAng + (endAng - startAng) * (i / steps);
      pts.push([cx + Math.cos(a) * radius, ySign * Math.sin(a) * radius]);
    }
    return pts;
  };

  const lowerPts = [
    [-L.lowerYokeW * 0.5, -L.plankH],
    [L.lowerYokeW * 0.5, -L.plankH],
    [L.lowerYokeW * 0.5, 0],
    ...buildCutoutArc(L.wristX, L.rWrist, 0, Math.PI, -1, 10),
    ...buildCutoutArc(0, L.rNeck, 0, Math.PI, -1, 14),
    ...buildCutoutArc(-L.wristX, L.rWrist, 0, Math.PI, -1, 10),
    [-L.lowerYokeW * 0.5, 0]
  ];
  const lowerYokeGeo = makeBeveledExtrude(lowerPts, L.yokeD, 0.011 * S, {
    axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 2
  });
  const lowerYoke = markNamedPart(makeMesh('lower_yoke_plank', lowerYokeGeo, matWood));
  lowerYoke.position.set(0, L.yokeSplitY - 0.003 * S, 0);
  animGroup.add(lowerYoke);
  lowerYokeGeo.dispose();

  // Iron reinforcement bands & rivets on lower yoke (between neck & wrist cutouts)
  const strapX = (L.rNeck + L.wristX - L.rWrist) * 0.5 + L.rNeck * 0.12;
  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, L.plankH - 0.016 * S, L.yokeD + 0.022 * S, 0.007 * S, 1, 2.8));
  const rRivet = 0.011 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const strap = makeMesh(`lower_yoke_strap_${tag}`, strapGeo, matIron);
    strap.position.set(sx * strapX, L.yokeSplitY - L.plankH * 0.5 - 0.003 * S, 0);
    animGroup.add(strap);

    for (const sz of [-1, 1]) {
      const riv = makeMesh(`lower_rivet_${tag}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      riv.position.set(sx * strapX, L.yokeSplitY - L.plankH * 0.72, sz * (L.yokeD * 0.5 + 0.012 * S));
      animGroup.add(riv);
    }
  }

  // Front iron lock staple mounted on lower yoke
  const stapleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.072 * S, 0.022 * S, 0.007 * S, 1, 2.6));
  const lockStaple = makeMesh('yoke_lock_staple', stapleGeo, matIron);
  lockStaple.position.set(0, L.yokeSplitY - L.plankH * 0.72, L.yokeD * 0.5 + 0.010 * S);
  animGroup.add(lockStaple);
  stapleGeo.dispose();

  // Rear iron hinge knuckles on lower yoke
  const hingeBarrelGeo = new THREE.CylinderGeometry(0.015 * S, 0.015 * S, 0.068 * S, 10);
  hingeBarrelGeo.rotateZ(Math.PI * 0.5);
  for (const sx of [-1, 1]) {
    const barrel = makeMesh(`hinge_barrel_${sx > 0 ? 'l' : 'r'}`, hingeBarrelGeo, matIron);
    barrel.position.set(sx * strapX, L.yokeSplitY, -L.yokeD * 0.5 - 0.008 * S);
    animGroup.add(barrel);
  }
  hingeBarrelGeo.dispose();

  // --- 4. Articulated Upper Yoke Plank (lid_pivot at upper-rear rim, opens around -X) ---
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.yokeSplitY, -L.yokeD * 0.5], {
    role: 'yoke_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.35, 0, 0] });

  const upperPts = [
    [-L.upperYokeW * 0.5, 0],
    ...buildCutoutArc(-L.wristX, L.rWrist, Math.PI, 0, 1, 10),
    ...buildCutoutArc(0, L.rNeck, Math.PI, 0, 1, 14),
    ...buildCutoutArc(L.wristX, L.rWrist, Math.PI, 0, 1, 10),
    [L.upperYokeW * 0.5, 0],
    [L.upperYokeW * 0.5, L.plankH],
    [L.upperYokeW * 0.24, L.plankH + 0.022 * S],
    [0, L.plankH + 0.032 * S],
    [-L.upperYokeW * 0.24, L.plankH + 0.022 * S],
    [-L.upperYokeW * 0.5, L.plankH]
  ];
  const upperYokeGeo = makeBeveledExtrude(upperPts, L.yokeD, 0.011 * S, {
    axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 2
  });
  const upperYoke = markNamedPart(makeMesh('upper_yoke_plank', upperYokeGeo, matWood));
  upperYoke.position.set(0, 0.004 * S, L.yokeD * 0.5);
  lidOffset.add(upperYoke);
  upperYokeGeo.dispose();

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const uStrap = makeMesh(`upper_yoke_strap_${tag}`, strapGeo, matIron);
    uStrap.position.set(sx * strapX, L.plankH * 0.5 + 0.008 * S, L.yokeD * 0.5);
    lidOffset.add(uStrap);

    for (const sz of [-1, 1]) {
      const riv = makeMesh(`upper_rivet_${tag}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      riv.position.set(sx * strapX, L.plankH * 0.72, L.yokeD * 0.5 + sz * (L.yokeD * 0.5 + 0.012 * S));
      lidOffset.add(riv);
    }
  }
  strapGeo.dispose();
  rivetGeo.dispose();

  // Heavy iron hasp & brass padlock with glowing lock rune on upper yoke front
  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.105 * S, 0.020 * S, 0.006 * S, 1, 2.8));
  const hasp = markNamedPart(makeMesh('yoke_front_hasp', haspGeo, matIron));
  hasp.position.set(0, L.plankH * 0.78, L.yokeD + 0.014 * S);
  lidOffset.add(hasp);
  haspGeo.dispose();

  const padlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.078 * S, 0.032 * S, 0.010 * S, 2, 2.4));
  const padlock = markNamedPart(makeMesh('yoke_padlock_body', padlockGeo, matBrass));
  padlock.position.set(0, L.plankH * 0.68, L.yokeD + 0.034 * S);
  lidOffset.add(padlock);
  padlockGeo.dispose();

  const shackleGeo = new THREE.TorusGeometry(0.022 * S, 0.0065 * S, 6, 12, Math.PI);
  const shackle = makeMesh('yoke_padlock_shackle', shackleGeo, matIron);
  shackle.position.set(0, L.plankH * 0.68 + 0.036 * S, L.yokeD + 0.034 * S);
  lidOffset.add(shackle);
  shackleGeo.dispose();

  const lockGem = makeMesh('yoke_lock_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.017 * S, 0))), matGlow, false);
  lockGem.position.set(0, L.plankH * 0.68, L.yokeD + 0.052 * S);
  lidOffset.add(lockGem);

  // --- 5. Optional Side Iron Lantern Jib (mounted high on right post, clear of yoke sweep) ---
  if (hasSideLantern) {
    const jibAnchorX = -L.postX - L.postW * 0.45;
    const jibTipX = -L.postX - 0.34 * S;
    const jibTopY = L.postTopY - 0.06 * S;

    makeStrutBetween('lantern_jib_arm', [jibAnchorX + 0.02 * S, jibTopY, 0], [jibTipX, jibTopY + 0.04 * S, 0], [0.018 * S, 0.014 * S], matIron, {
      embed: 0.018 * S, radialSeg: 8, parent: animGroup
    });
    makeStrutBetween('lantern_jib_brace', [jibAnchorX + 0.02 * S, jibTopY - 0.22 * S, 0], [jibTipX + 0.09 * S, jibTopY + 0.02 * S, 0], [0.014 * S, 0.012 * S], matIron, {
      embed: 0.016 * S, radialSeg: 8, parent: animGroup
    });

    const chainTopY = jibTopY + 0.025 * S;
    const lanternTopY = jibTopY - 0.095 * S;
    makeStrutBetween('lantern_hang_chain', [jibTipX + 0.01 * S, chainTopY, 0], [jibTipX + 0.01 * S, lanternTopY + 0.02 * S, 0], [0.010 * S, 0.010 * S], matIron, {
      embed: 0.012 * S, radialSeg: 6, parent: animGroup
    });

    const lanternX = jibTipX + 0.01 * S;
    const rLantern = 0.072 * S;
    const lanternCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [rLantern * 1.18, 0], [rLantern * 1.05, 0.022 * S], [rLantern * 0.46, 0.068 * S], [0, 0.088 * S]
    ], 8));
    const lanternCap = markNamedPart(makeMesh('side_lantern_cap', lanternCapGeo, matIron));
    lanternCap.position.set(lanternX, lanternTopY - 0.06 * S, 0);
    animGroup.add(lanternCap);
    lanternCapGeo.dispose();

    const lanternBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [rLantern * 0.85, 0], [rLantern * 1.04, 0.028 * S], [0, 0.028 * S]
    ], 8));
    const lanternBaseY = lanternTopY - 0.24 * S;
    const lanternBase = makeMesh('side_lantern_base', lanternBaseGeo, matIron);
    lanternBase.position.set(lanternX, lanternBaseY, 0);
    animGroup.add(lanternBase);
    lanternBaseGeo.dispose();

    const glassH = 0.155 * S;
    const lanternGlassGeo = new THREE.CylinderGeometry(rLantern * 0.88, rLantern * 0.78, glassH, 8);
    const lanternGlass = makeMesh('side_lantern_glass', lanternGlassGeo, matGlass, false);
    lanternGlass.position.set(lanternX, lanternBaseY + 0.026 * S + glassH * 0.5, 0);
    animGroup.add(lanternGlass);
    lanternGlassGeo.dispose();

    const flameGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0)));
    const flameCore = makeMesh('side_lantern_core', flameGeo, matGlow, false);
    flameCore.position.set(lanternX, lanternBaseY + 0.026 * S + glassH * 0.46, 0);
    flameCore.scale.set(0.85, 1.35, 0.85);
    animGroup.add(flameCore);
    flameGeo.dispose();

    for (let ri = 0; ri < 4; ri++) {
      const ang = (ri / 4) * Math.PI * 2 + Math.PI * 0.25;
      const rx = lanternX + Math.cos(ang) * rLantern * 0.92;
      const rz = Math.sin(ang) * rLantern * 0.92;
      makeStrutBetween(`lantern_cage_rod_${ri + 1}`, [rx, lanternBaseY + 0.02 * S, rz], [rx, lanternTopY - 0.055 * S, rz], 0.006 * S, matBrass, {
        embed: 0.010 * S, radialSeg: 6, parent: animGroup
      });
    }
  }

  // --- 6. Sockets & Analytical Physics Collider ---
  addSocket('interior_socket', animGroup, [0, L.yokeSplitY, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.plankH + 0.032 * S, L.yokeD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, L.deckTopY, 0.26 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_pillory_frame',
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