// Asset: artisan_weave_frame | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Upright artisan wooden tapestry weave frame with swinging beater comb, sliding boat shuttle,
// warp ratchet roller, woven tapestry cloth, side wicker yarn basket, and hanging workshop lantern.

export const meta = {
  id: 'artisan_weave_frame',
  name: 'Artisan Weave Frame',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.85,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'crafting_station', 'interactive_mechanism', 'customizable_colorway'],
  sceneTags: ['crafting', 'loom', 'weave_frame', 'textile', 'workshop', 'artisan', 'cozy', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the active weaving shed for textile crafting VFX or cloth previews',
    slot_1: 'Lower utility shelf slot for spare bobbins, shears, or dye jars',
    slot_2: 'Right side floor anchor beside the trestle foot for yarn baskets or fiber bundles',
    top_stack: 'Top crown crossbar center for hanging small charms, lamps, or workshop signage'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'artisan_oak',
      options: ['artisan_oak', 'indigo_atelier', 'gilded_tapestry']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    frameWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.96,
      min: 0.78,
      max: 1.22,
      step: 0.04
    },
    workshopAccessories: {
      type: 'select',
      group: 'structure',
      default: 'full_kit',
      options: ['full_kit', 'basket_only', 'lantern_only', 'frame_only']
    },
    loomAction: {
      type: 'number',
      group: 'state',
      default: 0.2,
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
      label: 'Artisan Oak Loom',
      values: { colorway: 'artisan_oak', accentColor: '', frameWidth: 0.96, workshopAccessories: 'full_kit', loomAction: 0.2, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Studio Frame',
      values: { colorway: 'indigo_atelier', accentColor: '', frameWidth: 0.78, workshopAccessories: 'frame_only', loomAction: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Tapestry Loom',
      values: { colorway: 'gilded_tapestry', accentColor: '', frameWidth: 1.22, workshopAccessories: 'full_kit', loomAction: 0.8, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Atelier Loom',
      values: { colorway: 'indigo_atelier', accentColor: '#FF9E2C', frameWidth: 1.02, workshopAccessories: 'lantern_only', loomAction: 0.6, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Guild Loom',
      values: { colorway: 'gilded_tapestry', accentColor: '#00E5FF', frameWidth: 1.10, workshopAccessories: 'basket_only', loomAction: 0.4, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wooden_spinning_wheel',
    'dyed_yarn_basket',
    'tailor_cutting_table',
    'rolled_linen_bolts'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeCogPoints, makeLatheProfile,
    makeTaperedTube, makeSubdividedSheet, makeSmoothBlob,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['artisan_oak', 'indigo_atelier', 'gilded_tapestry'], 'artisan_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const frameWidth = clamp(options.frameWidth, 0.78, 1.22, 0.96);
  const workshopAccessories = pick(options.workshopAccessories, ['full_kit', 'basket_only', 'lantern_only', 'frame_only'], 'full_kit');
  const loomAction = clamp(options.loomAction, 0.0, 1.0, 0.2);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, frameWidth, workshopAccessories, loomAction, nightMode, scale: scaleVal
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
    artisan_oak: {
      wood: '#9C6B3F',
      darkWood: '#6E4726',
      wicker: '#C99B63',
      cloth: '#C93B4B',
      yarnA: '#E8B84B',
      yarnB: '#3B8C5A',
      warp: '#F5EBD8',
      brass: '#D4A24C',
      iron: '#3A414A',
      glow: '#FF9E2C'
    },
    indigo_atelier: {
      wood: '#7E5A3C',
      darkWood: '#4F3725',
      wicker: '#B7926A',
      cloth: '#2F6FD6',
      yarnA: '#8FD3F4',
      yarnB: '#E2C285',
      warp: '#EEF5FB',
      brass: '#C5B082',
      iron: '#343D4B',
      glow: '#FFAE42'
    },
    gilded_tapestry: {
      wood: '#7B462B',
      darkWood: '#4C2918',
      wicker: '#C49154',
      cloth: '#8C2D52',
      yarnA: '#F2B83B',
      yarnB: '#2E6F40',
      warp: '#FFF6E5',
      brass: '#E2B44F',
      iron: '#3B363A',
      glow: '#FFB347'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.artisan_oak;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const hasBasket = workshopAccessories === 'full_kit' || workshopAccessories === 'basket_only';
  const hasLantern = workshopAccessories === 'full_kit' || workshopAccessories === 'lantern_only';

  const frameW = frameWidth * S;
  const frameH = 1.38 * S;
  const baseD = 0.62 * S;
  const footH = 0.068 * S;
  const footW = 0.096 * S;
  const postW = 0.072 * S;
  const postD = 0.078 * S;
  const postX = frameW * 0.5 - postW * 0.5;
  const innerSpan = frameW - postW * 2;
  const innerHalfW = innerSpan * 0.5;
  const lowerShelfY = 0.24 * S;
  const botRollerY = 0.44 * S;
  const topRollerY = 1.18 * S;
  const crownY = frameH - 0.055 * S;
  const rRoller = 0.042 * S;
  const clothTopY = botRollerY + (topRollerY - botRollerY) * 0.50;
  const beaterPivotY = topRollerY - 0.055 * S;
  const beaterBarY = clothTopY + 0.105 * S;
  const shedY = clothTopY + 0.022 * S;
  const shuttleZ = 0.044 * S;
  const shuttleTravel = Math.max(0.14 * S, innerHalfW - 0.13 * S);
  const rBasket = 0.145 * S;
  const basketH = 0.22 * S;
  const basketX = -(frameW * 0.5 + rBasket + 0.055 * S);
  const basketZ = 0.06 * S;
  const lanternArmOutX = frameW * 0.5 + 0.21 * S;
  const lanternMountY = frameH - 0.16 * S;

  const L = strictLayout({
    S, frameW, frameH, baseD, footH, footW, postW, postD, postX, innerSpan, innerHalfW,
    lowerShelfY, botRollerY, topRollerY, crownY, rRoller, clothTopY,
    beaterPivotY, beaterBarY, shedY, shuttleZ, shuttleTravel,
    rBasket, basketH, basketX, basketZ, lanternArmOutX, lanternMountY
  });

  const smoothVal = roleProfile.smoothness || 2.35;
  const matWood = makeMat('mat_loom_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.03, weathering: 'subtle'
  });
  const matDarkWood = makeMat('mat_loom_dark_wood', 'wood_natural', {
    color: pal.darkWood, roughness: 0.78, metalness: 0.02, weathering: 'subtle'
  });
  const matWicker = makeMat('mat_loom_wicker', 'wood_natural', {
    color: pal.wicker, roughness: 0.86, metalness: 0.01, microTexture: true, microKind: 'woven_basket'
  });
  const matCloth = makeMat('mat_loom_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.84, metalness: 0.01, microTexture: true, microKind: 'cloth_fold'
  });
  const matYarnA = makeMat('mat_loom_yarn_a', 'cloth_accent', {
    color: pal.yarnA, roughness: 0.82, metalness: 0.01, microTexture: true, microKind: 'cloth_fold'
  });
  const matYarnB = makeMat('mat_loom_yarn_b', 'cloth_accent', {
    color: pal.yarnB, roughness: 0.82, metalness: 0.01, microTexture: true, microKind: 'cloth_fold'
  });
  const matWarp = makeMat('mat_loom_warp', 'cloth_accent', {
    color: pal.warp, roughness: 0.86, metalness: 0.0
  });
  const matBrass = makeMat('mat_loom_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_loom_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matGlass = makeMat('mat_loom_glass', 'glass_clear', {
    color: '#FFF3D6', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.38,
    depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_loom_glow', 'emissive_core', {
    color: glowHex, roughness: 0.16, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.artisan_oak;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_loom_wood) matByName.mat_loom_wood.color.set(p.wood);
    if (matByName.mat_loom_dark_wood) matByName.mat_loom_dark_wood.color.set(p.darkWood);
    if (matByName.mat_loom_wicker) matByName.mat_loom_wicker.color.set(p.wicker);
    if (matByName.mat_loom_cloth) matByName.mat_loom_cloth.color.set(p.cloth);
    if (matByName.mat_loom_yarn_a) matByName.mat_loom_yarn_a.color.set(p.yarnA);
    if (matByName.mat_loom_yarn_b) matByName.mat_loom_yarn_b.color.set(p.yarnB);
    if (matByName.mat_loom_warp) matByName.mat_loom_warp.color.set(p.warp);
    if (matByName.mat_loom_brass) matByName.mat_loom_brass.color.set(p.brass);
    if (matByName.mat_loom_iron) matByName.mat_loom_iron.color.set(p.iron);
    if (matByName.mat_loom_glow) {
      matByName.mat_loom_glow.color.set(gHex);
      setDayEmissive(matByName.mat_loom_glow, gHex, 0.18);
      setNightEmissive(matByName.mat_loom_glow, gHex, 1.45);
    }
  });

  // 1. PRIMARY STRUCTURAL TRESTLE & UPRIGHT FRAME
  const footGeo = makeRoundedBox(L.footW, L.footH, L.baseD, 0.014 * S, 2, smoothVal, 0.90);
  const footPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.footW + 0.014 * S, 0.022 * S, 0.092 * S, 0.008 * S, 1, 2.8));
  const postH = L.frameH - L.footH * 0.75;
  const postGeo = makeRoundedBox(L.postW, postH, L.postD, 0.012 * S, 2, smoothVal, 0.96);
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.016 * S, 0.052 * S, L.postD + 0.016 * S, 0.008 * S, 1, 2.8));
  const rRivet = 0.0095 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);

  for (const [idx, sx] of [-1, 1].entries()) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const px = sx * L.postX;

    const foot = markNamedPart(makeMesh(`loom_foot_${sideTag}`, footGeo, matDarkWood));
    foot.position.set(px, L.footH * 0.5, 0);
    animGroup.add(foot);

    for (const sz of [-1, 1]) {
      const cap = makeMesh(`loom_foot_cap_${sideTag}_${sz > 0 ? 'f' : 'b'}`, footPadGeo, matIron);
      cap.position.set(px, 0.013 * S, sz * (L.baseD * 0.5 - 0.052 * S));
      animGroup.add(cap);
    }

    const post = markNamedPart(makeMesh(`loom_post_${sideTag}`, postGeo, matWood));
    post.position.set(px, L.footH * 0.78 + postH * 0.5, 0);
    animGroup.add(post);

    // Fore & aft angled trestle gussets for side/back-3/4 silhouette & structural stability
    makeStrutBetween(
      `loom_brace_front_${sideTag}`,
      [px, L.footH * 0.65, L.baseD * 0.38],
      [px, L.lowerShelfY + 0.14 * S, L.postD * 0.35],
      [0.022 * S, 0.019 * S],
      matDarkWood,
      { embed: 0.015 * S, radialSeg: 8, parent: animGroup }
    );
    makeStrutBetween(
      `loom_brace_rear_${sideTag}`,
      [px, L.footH * 0.65, -L.baseD * 0.38],
      [px, L.lowerShelfY + 0.22 * S, -L.postD * 0.35],
      [0.024 * S, 0.020 * S],
      matDarkWood,
      { embed: 0.015 * S, radialSeg: 8, parent: animGroup }
    );

    // Brass mortise collars at lower shelf, cloth roller, warp roller, and crown
    for (const [bIdx, by] of [L.footH + 0.03 * S, L.botRollerY, L.topRollerY, L.crownY - 0.03 * S].entries()) {
      const collar = makeMesh(`loom_collar_${sideTag}_${bIdx + 1}`, bracketGeo, matBrass);
      collar.position.set(px, by, 0);
      animGroup.add(collar);

      for (const sz of [-1, 1]) {
        const riv = makeMesh(`loom_rivet_${sideTag}_${bIdx + 1}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matIron);
        riv.position.set(px, by, sz * (L.postD * 0.5 + 0.009 * S));
        animGroup.add(riv);
      }
    }

    // Finial knob atop each upright post
    const finialGeo = makeLatheProfile([
      [0, 0], [0.032 * S, 0.006 * S], [0.024 * S, 0.024 * S],
      [0.034 * S, 0.048 * S], [0.018 * S, 0.072 * S], [0, 0.082 * S]
    ], 12);
    const finial = makeMesh(`loom_finial_${sideTag}`, finialGeo, matBrass);
    finial.position.set(px, L.frameH + 0.008 * S, 0);
    animGroup.add(finial);
    finialGeo.dispose();

    // Rear diagonal cross-tie pegs for back_34 craftsmanship
    if (idx === 0) {
      makeStrutBetween(
        'loom_rear_tie_diag_a',
        [-L.postX, L.lowerShelfY + 0.02 * S, -L.postD * 0.34],
        [L.postX, L.botRollerY + 0.28 * S, -L.postD * 0.34],
        0.013 * S,
        matDarkWood,
        { embed: 0.014 * S, radialSeg: 8, parent: animGroup }
      );
      makeStrutBetween(
        'loom_rear_tie_diag_b',
        [L.postX, L.lowerShelfY + 0.02 * S, -L.postD * 0.34],
        [-L.postX, L.botRollerY + 0.28 * S, -L.postD * 0.34],
        0.013 * S,
        matDarkWood,
        { embed: 0.014 * S, radialSeg: 8, parent: animGroup }
      );
    }
  }
  footGeo.dispose(); footPadGeo.dispose(); postGeo.dispose(); bracketGeo.dispose(); rivetGeo.dispose();

  // Arched Crown Crossbar & Lower Utility Shelf
  const crownHalfW = L.frameW * 0.5 + 0.035 * S;
  const crownGeo = makeBeveledExtrude([
    [-crownHalfW, -0.036 * S],
    [crownHalfW, -0.036 * S],
    [crownHalfW - 0.02 * S, 0.034 * S],
    [crownHalfW * 0.38, 0.054 * S],
    [0, 0.064 * S],
    [-crownHalfW * 0.38, 0.054 * S],
    [-crownHalfW + 0.02 * S, 0.034 * S]
  ], L.postD + 0.014 * S, 0.010 * S, { axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2 });
  const crownMesh = markNamedPart(makeMesh('loom_crown_beam', crownGeo, matWood));
  crownMesh.position.set(0, L.crownY, 0);
  animGroup.add(crownMesh);
  crownGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_loom_guild_plaque', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#4B2E18';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = '#F2B83B';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    for (let i = 0; i < 6; i++) {
      const lx = 30 + i * 38;
      ctx2d.moveTo(lx, 24);
      ctx2d.lineTo(lx + 19, h - 24);
      ctx2d.lineTo(lx + 38, 24);
    }
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 28px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('WEAVERS GUILD', w * 0.5, h * 0.5, w - 44);
  }, { width: 256, height: 96, roughness: 0.38, metalness: 0.18 });
  mountSurfaceDecal('loom_crown_plaque', crownMesh, matPlaqueDecal, [0.34 * S, 0.072 * S], {
    face: '+z',
    offsetUV: [0, 0.008 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const shelfGeo = makeRoundedBox(L.innerSpan + 0.028 * S, 0.036 * S, 0.22 * S, 0.010 * S, 2, smoothVal);
  const shelfMesh = markNamedPart(makeMesh('loom_lower_shelf', shelfGeo, matDarkWood));
  shelfMesh.position.set(0, L.lowerShelfY, 0.01 * S);
  animGroup.add(shelfMesh);
  shelfGeo.dispose();

  // Spare wooden bobbin & brass tension wedge resting on the lower shelf
  const spareBobbinGeo = makeLatheProfile([
    [0, -0.065 * S], [0.024 * S, -0.062 * S], [0.024 * S, -0.050 * S],
    [0.014 * S, -0.044 * S], [0.014 * S, 0.044 * S],
    [0.024 * S, 0.050 * S], [0.024 * S, 0.062 * S], [0, 0.065 * S]
  ], 10);
  const spareBobbin = makeMesh('loom_shelf_bobbin', spareBobbinGeo, matWood);
  spareBobbin.rotation.set(0, 0.22, Math.PI * 0.5);
  spareBobbin.position.set(-L.innerHalfW * 0.42, L.lowerShelfY + 0.018 * S + 0.022 * S, 0.035 * S);
  animGroup.add(spareBobbin);
  spareBobbinGeo.dispose();

  const spareYarnGeo = makeLatheProfile([
    [0, -0.042 * S], [0.022 * S, -0.038 * S], [0.027 * S, 0], [0.022 * S, 0.038 * S], [0, 0.042 * S]
  ], 10);
  const spareYarn = makeMesh('loom_shelf_yarn_spool', spareYarnGeo, matYarnA);
  spareYarn.rotation.set(0, 0.22, Math.PI * 0.5);
  spareYarn.position.set(-L.innerHalfW * 0.42, L.lowerShelfY + 0.018 * S + 0.022 * S, 0.035 * S);
  animGroup.add(spareYarn);
  spareYarnGeo.dispose();

  // 2. LOWER CLOTH ROLLER, TOP WARP ROLLER (PIVOT) & RATCHET CRANK
  const rollerHalfSpan = L.innerHalfW + 0.018 * S;
  const rollerGeo = makeLatheProfile([
    [0, -rollerHalfSpan],
    [L.rRoller * 0.72, -rollerHalfSpan],
    [L.rRoller, -rollerHalfSpan + 0.025 * S],
    [L.rRoller, rollerHalfSpan - 0.025 * S],
    [L.rRoller * 0.72, rollerHalfSpan],
    [0, rollerHalfSpan]
  ], 14);

  const botRoller = markNamedPart(makeMesh('loom_cloth_roller', rollerGeo, matDarkWood));
  botRoller.rotation.z = -Math.PI * 0.5;
  botRoller.position.set(0, L.botRollerY, 0);
  animGroup.add(botRoller);

  const clothRollHalfW = L.innerHalfW - 0.055 * S;
  const clothRollGeo = makeLatheProfile([
    [0, -clothRollHalfW],
    [L.rRoller + 0.018 * S, -clothRollHalfW + 0.012 * S],
    [L.rRoller + 0.026 * S, 0],
    [L.rRoller + 0.018 * S, clothRollHalfW - 0.012 * S],
    [0, clothRollHalfW]
  ], 14);
  const clothRoll = makeMesh('loom_rolled_cloth', clothRollGeo, matCloth);
  clothRoll.rotation.z = -Math.PI * 0.5;
  clothRoll.position.set(0, L.botRollerY, 0);
  animGroup.add(clothRoll);
  clothRollGeo.dispose();

  const warpRollerPivot = markNamedPart(mountPivotAtLocal('warp_roller_pivot', animGroup, [0, L.topRollerY, 0], {
    role: 'warp_roller',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-360, 360] }
  }));
  const warpRollerOffset = makeOffsetGroup(warpRollerPivot, 'warp_roller_offset', { rot: [loomAction * 0.45, 0, 0] });

  const topRoller = makeMesh('loom_warp_roller', rollerGeo, matDarkWood);
  topRoller.rotation.z = -Math.PI * 0.5;
  warpRollerOffset.add(topRoller);
  rollerGeo.dispose();

  // Brass ratchet gear & wooden crank handle mounted on the -X (right) end of warpRollerOffset
  const ratchetPts = makeCogPoints(12, 0.072 * S, 0.056 * S, 0.46);
  const ratchetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(ratchetPts, 0.018 * S, 0.004 * S, { axis: 'x', bevelSegments: 1 }));
  const ratchetWheel = markNamedPart(makeMesh('loom_ratchet_gear', ratchetGeo, matBrass));
  ratchetWheel.position.set(-(L.postX + L.postW * 0.5 + 0.018 * S), 0, 0);
  warpRollerOffset.add(ratchetWheel);
  ratchetGeo.dispose();

  const crankAxle = makeMesh('loom_crank_axle', new THREE.CylinderGeometry(0.014 * S, 0.014 * S, 0.075 * S, 8), matIron);
  crankAxle.rotation.z = Math.PI * 0.5;
  crankAxle.position.set(-(L.postX + L.postW * 0.5 + 0.025 * S), 0, 0);
  warpRollerOffset.add(crankAxle);

  const crankArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.135 * S, 0.028 * S, 0.005 * S, 1, 2.6));
  const crankArm = makeMesh('loom_crank_arm', crankArmGeo, matIron);
  crankArm.position.set(-(L.postX + L.postW * 0.5 + 0.058 * S), 0.052 * S, 0);
  warpRollerOffset.add(crankArm);
  crankArmGeo.dispose();

  const crankGripGeo = makeLatheProfile([
    [0, 0], [0.015 * S, 0.008 * S], [0.020 * S, 0.048 * S], [0.016 * S, 0.092 * S], [0, 0.098 * S]
  ], 10);
  const crankGrip = makeMesh('loom_crank_grip', crankGripGeo, matWood);
  crankGrip.rotation.z = Math.PI * 0.5;
  crankGrip.position.set(-(L.postX + L.postW * 0.5 + 0.064 * S), 0.105 * S, 0);
  warpRollerOffset.add(crankGrip);
  crankGripGeo.dispose();

  // Static brass ratchet pawl on right upright post engaging the ratchet wheel
  const pawlGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.012 * S, -0.010 * S], [0.062 * S, -0.008 * S], [0.072 * S, 0.008 * S], [-0.012 * S, 0.014 * S]
  ], 0.016 * S, 0.003 * S, { axis: 'x', bevelSegments: 1 }));
  const pawlMesh = makeMesh('loom_ratchet_pawl', pawlGeo, matIron);
  pawlMesh.position.set(-(L.postX + L.postW * 0.5 + 0.018 * S), L.topRollerY + 0.078 * S, -0.042 * S);
  pawlMesh.rotation.x = 0.24;
  animGroup.add(pawlMesh);
  pawlGeo.dispose();

  // 3. TENSIONED WARP THREADS & WOVEN TAPESTRY CLOTH
  const tapestryW = L.innerSpan - 0.12 * S;
  const warpCount = Math.max(9, Math.min(15, Math.round(frameWidth * 11)));
  const warpGeo = new THREE.CylinderGeometry(0.0036 * S, 0.0036 * S, L.topRollerY - L.botRollerY, 6);
  for (let i = 0; i < warpCount; i++) {
    const u = warpCount > 1 ? (i / (warpCount - 1)) - 0.5 : 0;
    const wx = u * (tapestryW - 0.02 * S);
    const shedZ = (i % 2 === 0 ? 1 : -1) * 0.010 * S;
    const thread = makeMesh(`loom_warp_${i + 1}`, warpGeo, matWarp, false);
    thread.position.set(wx, (L.botRollerY + L.topRollerY) * 0.5, shedZ);
    animGroup.add(thread);
  }
  warpGeo.dispose();

  const clothH = L.clothTopY - L.botRollerY;
  const tapestryGeo = makeSubdividedSheet(tapestryW, clothH, 0.018 * S, {
    segX: 10, segY: 8, topWidthRatio: 1.0, bottomWidthRatio: 1.0, pleatAmp: 0.003 * S, pleatCount: 6, centered: true
  });
  const tapestryMesh = markNamedPart(makeMesh('loom_tapestry_cloth', tapestryGeo, matCloth));
  tapestryMesh.position.set(0, L.botRollerY + clothH * 0.5, 0);
  animGroup.add(tapestryMesh);
  tapestryGeo.dispose();

  const matTapestryDecal = makeCanvasDecal('mat_loom_tapestry_pattern', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.cloth;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = pal.yarnA;
    ctx2d.fillRect(0, 14, w, 18);
    ctx2d.fillRect(0, h - 32, w, 18);
    ctx2d.fillStyle = pal.yarnB;
    ctx2d.fillRect(0, 38, w, 12);
    ctx2d.fillRect(0, h - 50, w, 12);
    // Geometric diamond & chevron artisan motif
    ctx2d.strokeStyle = pal.warp;
    ctx2d.lineWidth = 8;
    for (let col = 0; col < 4; col++) {
      const cx = (col + 0.5) * (w / 4);
      const cy = h * 0.5;
      ctx2d.beginPath();
      ctx2d.moveTo(cx, cy - 42);
      ctx2d.lineTo(cx + 24, cy);
      ctx2d.lineTo(cx, cy + 42);
      ctx2d.lineTo(cx - 24, cy);
      ctx2d.closePath();
      ctx2d.stroke();
      ctx2d.fillStyle = pal.yarnA;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, 9, 0, Math.PI * 2);
      ctx2d.fill();
    }
  }, { width: 256, height: 256, roughness: 0.84, metalness: 0.0, transparent: false });

  mountSurfaceDecal('loom_tapestry_front', tapestryMesh, matTapestryDecal, [tapestryW * 0.94, clothH * 0.90], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });
  mountSurfaceDecal('loom_tapestry_back', tapestryMesh, matTapestryDecal, [tapestryW * 0.94, clothH * 0.90], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 4. ARTICULATED SWINGING BEATER / HEDDLE FRAME (lever_pivot)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.beaterPivotY, 0], {
    role: 'beater_swing',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-24, 24] },
    defaultOpenRatio: loomAction
  }));
  const beatAngle = (loomAction - 0.5) * 0.34;
  const beaterOffset = makeOffsetGroup(leverPivot, 'beater_swing_offset', { rot: [beatAngle, 0, 0] });

  const armDrop = L.beaterPivotY - L.beaterBarY;
  const beaterArmX = L.innerHalfW - 0.028 * S;
  const armGeo = makeRoundedBox(0.026 * S, armDrop + 0.04 * S, 0.036 * S, 0.006 * S, 1, 2.4);
  for (const sx of [-1, 1]) {
    const arm = makeMesh(`loom_beater_arm_${sx > 0 ? 'l' : 'r'}`, armGeo, matDarkWood);
    arm.position.set(sx * beaterArmX, -armDrop * 0.5, 0);
    beaterOffset.add(arm);

    const hingeCap = makeMesh(`loom_beater_hinge_${sx > 0 ? 'l' : 'r'}`, new THREE.CylinderGeometry(0.018 * S, 0.018 * S, 0.038 * S, 8), matBrass);
    hingeCap.rotation.z = Math.PI * 0.5;
    hingeCap.position.set(sx * beaterArmX, 0, 0);
    beaterOffset.add(hingeCap);
  }
  armGeo.dispose();

  const beaterBarW = beaterArmX * 2 + 0.032 * S;
  const beaterTopGeo = makeRoundedBox(beaterBarW, 0.034 * S, 0.044 * S, 0.008 * S, 2, smoothVal);
  const beaterTop = markNamedPart(makeMesh('loom_beater_top_bar', beaterTopGeo, matWood));
  beaterTop.position.set(0, -armDrop + 0.046 * S, 0);
  beaterOffset.add(beaterTop);

  const beaterBot = makeMesh('loom_beater_bot_bar', beaterTopGeo, matWood);
  beaterBot.position.set(0, -armDrop - 0.046 * S, 0);
  beaterOffset.add(beaterBot);
  beaterTopGeo.dispose();

  // Brass reed comb teeth inside the beater frame
  const reedToothGeo = new THREE.BoxGeometry(0.0045 * S, 0.072 * S, 0.018 * S);
  const toothCount = Math.max(10, Math.min(16, Math.round(frameWidth * 12)));
  for (let t = 0; t < toothCount; t++) {
    const u = toothCount > 1 ? (t / (toothCount - 1)) - 0.5 : 0;
    const tooth = makeMesh(`loom_reed_tooth_${t + 1}`, reedToothGeo, matBrass, false);
    tooth.position.set(u * (tapestryW - 0.03 * S), -armDrop, 0);
    beaterOffset.add(tooth);
  }
  reedToothGeo.dispose();

  // Tactile colored grip handle on front of beater bar (clear interaction affordance)
  const gripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.026 * S, 0.030 * S, 0.008 * S, 1, 2.5));
  const beaterGrip = makeMesh('loom_beater_grip', gripGeo, matYarnA);
  beaterGrip.position.set(0, -armDrop + 0.046 * S, 0.028 * S);
  beaterOffset.add(beaterGrip);
  gripGeo.dispose();

  // 5. SLIDING WOODEN BOAT SHUTTLE (shuttle_pivot — prismatic_slide)
  const shuttlePivot = markNamedPart(mountPivotAtLocal('shuttle_pivot', animGroup, [0, L.shedY, L.shuttleZ], {
    role: 'shuttle_slide',
    kind: 'prismatic_slide',
    axes: ['x'],
    limitsMeters: { x: [-L.shuttleTravel, L.shuttleTravel] },
    defaultOpenRatio: loomAction
  }));
  const shuttlePosX = (loomAction - 0.5) * 2 * L.shuttleTravel * 0.78;
  const shuttleOffset = makeOffsetGroup(shuttlePivot, 'shuttle_slide_offset', { pos: [shuttlePosX, 0, 0] });

  const shuttlePts = [
    [-0.125 * S, 0],
    [-0.075 * S, 0.026 * S],
    [0.075 * S, 0.026 * S],
    [0.125 * S, 0],
    [0.075 * S, -0.026 * S],
    [-0.075 * S, -0.026 * S]
  ];
  const shuttleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(shuttlePts, 0.032 * S, 0.006 * S, {
    axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1
  }));
  const shuttleBody = markNamedPart(makeMesh('loom_boat_shuttle', shuttleGeo, matWood));
  shuttleOffset.add(shuttleBody);
  shuttleGeo.dispose();

  const pirnGeo = makeLatheProfile([
    [0, -0.048 * S], [0.015 * S, -0.042 * S], [0.019 * S, 0], [0.015 * S, 0.042 * S], [0, 0.048 * S]
  ], 10);
  const shuttleYarn = makeMesh('loom_shuttle_yarn', pirnGeo, matYarnA);
  shuttleYarn.rotation.z = Math.PI * 0.5;
  shuttleYarn.position.set(0, 0, 0.008 * S);
  shuttleOffset.add(shuttleYarn);
  pirnGeo.dispose();

  // 6. SIDE TOOL PEGS & TAPESTRY COMB (Left upright post outer detail)
  const pegGeo = new THREE.CylinderGeometry(0.009 * S, 0.011 * S, 0.068 * S, 8);
  const pegTop = makeMesh('loom_tool_peg_top', pegGeo, matDarkWood);
  pegTop.rotation.z = -Math.PI * 0.5;
  pegTop.position.set(L.postX + L.postW * 0.5 + 0.024 * S, L.botRollerY + 0.34 * S, 0);
  animGroup.add(pegTop);

  const combGeo = makeBeveledExtrude([
    [-0.032 * S, -0.065 * S], [0.032 * S, -0.065 * S],
    [0.024 * S, 0.010 * S], [0.015 * S, 0.068 * S],
    [-0.015 * S, 0.068 * S], [-0.024 * S, 0.010 * S]
  ], 0.014 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 1 });
  const combMesh = markNamedPart(makeMesh('loom_hanging_comb', combGeo, matBrass));
  combMesh.position.set(L.postX + L.postW * 0.5 + 0.044 * S, L.botRollerY + 0.29 * S, 0);
  combMesh.rotation.x = 0.08;
  animGroup.add(combMesh);
  pegGeo.dispose(); combGeo.dispose();

  // 7. OPTIONAL SIDE WICKER YARN BASKET (Structure Knob)
  if (hasBasket) {
    const basketGeo = makeLatheProfile([
      [0, 0],
      [L.rBasket * 0.78, 0],
      [L.rBasket * 0.94, L.basketH * 0.45],
      [L.rBasket, L.basketH * 0.92],
      [L.rBasket * 1.05, L.basketH],
      [L.rBasket * 0.88, L.basketH],
      [L.rBasket * 0.82, L.basketH * 0.20],
      [0, L.basketH * 0.16]
    ], 16);
    const basketMesh = markNamedPart(makeMesh('loom_yarn_basket', basketGeo, matWicker));
    basketMesh.position.set(L.basketX, 0, L.basketZ);
    animGroup.add(basketMesh);
    basketGeo.dispose();

    const yarnSpecs = [
      { id: 1, dx: -0.038 * S, dy: L.basketH * 0.78, dz: 0.026 * S, r: 0.064 * S, mat: matCloth },
      { id: 2, dx: 0.044 * S, dy: L.basketH * 0.82, dz: -0.018 * S, r: 0.060 * S, mat: matYarnA },
      { id: 3, dx: -0.004 * S, dy: L.basketH * 1.04, dz: -0.028 * S, r: 0.056 * S, mat: matYarnB }
    ];
    for (const ys of yarnSpecs) {
      const yGeo = makeSmoothBlob(ys.r, { wSeg: 12, hSeg: 8, amp: 0.06, freq: 3.2, seed: 11 + ys.id });
      const ball = makeMesh(`loom_yarn_ball_${ys.id}`, yGeo, ys.mat);
      ball.position.set(L.basketX + ys.dx, ys.dy, L.basketZ + ys.dz);
      ball.rotation.set(rand() * 0.4, rand() * 0.8, rand() * 0.4);
      animGroup.add(ball);
      yGeo.dispose();
    }

    // Protruding knitting/weaving needle pair in the basket
    for (const [nIdx, tilt] of [-0.22, 0.16].entries()) {
      const needle = makeMesh(`loom_basket_needle_${nIdx + 1}`, new THREE.CylinderGeometry(0.0048 * S, 0.0032 * S, 0.24 * S, 6), matDarkWood);
      needle.position.set(L.basketX + (nIdx === 0 ? -0.05 : 0.05) * S, L.basketH + 0.04 * S, L.basketZ + 0.03 * S);
      needle.rotation.set(0.18, 0, tilt);
      animGroup.add(needle);
    }
  }

  // 8. OPTIONAL HANGING WORKSHOP LANTERN (Structure Knob + Night Emissive Focal)
  if (hasLantern) {
    const bracketCurve = [
      [L.postX + L.postW * 0.32, L.lanternMountY - 0.08 * S, 0],
      [L.postX + L.postW * 0.5 + 0.06 * S, L.lanternMountY + 0.04 * S, 0],
      [L.lanternArmOutX - 0.04 * S, L.lanternMountY + 0.08 * S, 0],
      [L.lanternArmOutX, L.lanternMountY + 0.03 * S, 0]
    ];
    const bracketGeo = makeTaperedTube(bracketCurve, [0.015 * S, 0.012 * S, 0.010 * S, 0.009 * S], 12, 8);
    const lanternArm = markNamedPart(makeMesh('loom_lantern_bracket', bracketGeo, matIron));
    animGroup.add(lanternArm);
    bracketGeo.dispose();

    const lanternTopY = L.lanternMountY - 0.045 * S;
    makeStrutBetween(
      'loom_lantern_chain',
      [L.lanternArmOutX, L.lanternMountY + 0.03 * S, 0],
      [L.lanternArmOutX, lanternTopY, 0],
      0.006 * S,
      matIron,
      { embed: 0.010 * S, radialSeg: 6, parent: animGroup }
    );

    const lanternCapGeo = makeLatheProfile([
      [0, 0], [0.068 * S, -0.022 * S], [0.076 * S, -0.038 * S],
      [0.056 * S, -0.044 * S], [0, -0.044 * S]
    ], 12);
    const lanternCap = markNamedPart(makeMesh('loom_lantern_cap', lanternCapGeo, matBrass));
    lanternCap.position.set(L.lanternArmOutX, lanternTopY, 0);
    animGroup.add(lanternCap);
    lanternCapGeo.dispose();

    const lanternBaseGeo = makeLatheProfile([
      [0, -0.175 * S], [0.048 * S, -0.172 * S], [0.062 * S, -0.152 * S],
      [0.056 * S, -0.142 * S], [0, -0.142 * S]
    ], 12);
    const lanternBase = makeMesh('loom_lantern_base', lanternBaseGeo, matBrass);
    lanternBase.position.set(L.lanternArmOutX, lanternTopY, 0);
    animGroup.add(lanternBase);
    lanternBaseGeo.dispose();

    const lanternCore = makeMesh('loom_lantern_flame', new THREE.OctahedronGeometry(0.026 * S, 1), matGlow, false);
    lanternCore.scale.set(0.85, 1.45, 0.85);
    lanternCore.position.set(L.lanternArmOutX, lanternTopY - 0.095 * S, 0);
    animGroup.add(lanternCore);

    const lanternGlass = makeMesh('loom_lantern_glass', new THREE.CylinderGeometry(0.048 * S, 0.044 * S, 0.102 * S, 10), matGlass, false);
    lanternGlass.position.set(L.lanternArmOutX, lanternTopY - 0.094 * S, 0);
    animGroup.add(lanternGlass);

    for (let c = 0; c < 4; c++) {
      const ang = (c * Math.PI) / 2 + Math.PI / 4;
      const cx = L.lanternArmOutX + Math.cos(ang) * 0.052 * S;
      const cz = Math.sin(ang) * 0.052 * S;
      makeStrutBetween(
        `loom_lantern_cage_${c + 1}`,
        [cx, lanternTopY - 0.040 * S, cz],
        [cx, lanternTopY - 0.148 * S, cz],
        0.0045 * S,
        matIron,
        { embed: 0.008 * S, radialSeg: 6, parent: animGroup }
      );
    }
  }

  // 9. SOCKETS & ANALYTICAL COLLIDERS
  addSocket('interior_socket', animGroup, [0, L.shedY, 0.02 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.innerHalfW * 0.35, L.lowerShelfY + 0.018 * S, 0.01 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'tool']
  });
  addSocket('slot_2', animGroup, [L.basketX, hasBasket ? L.basketH + 0.08 * S : 0, L.basketZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.crownY + 0.064 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_weave_frame_main',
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