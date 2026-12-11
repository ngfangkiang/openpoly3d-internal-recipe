// Asset: papier_mache_pinata | Pack: holiday | OpenPoly3D V1.0 Recipe
// Festive papier-mache burro pinata suspended from a painted fiesta arch gantry with hinged candy hatch.

export const meta = {
  id: 'papier_mache_pinata',
  name: 'Papier-Mache Pinata',
  pack: 'holiday',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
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
  affordances: ['placeable_floor', 'openable_container', 'loot_source', 'destructible_prop', 'customizable_colorway'],
  sceneTags: ['holiday', 'fiesta', 'pinata', 'party', 'candy', 'celebration', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside the pinata candy chamber for loot drops or glowing party treats',
    top_stack: 'Top center of the fiesta gantry crossbar for lanterns or party props',
    slot_1: 'Center floor catch zone or woven basket for spilled candy pickups'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'fiesta_rainbow',
      options: ['fiesta_rainbow', 'marigold_gold', 'berry_pastel']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    gantryHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.05,
      min: 1.75,
      max: 2.40,
      step: 0.05
    },
    hasCandyBasket: {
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
      label: 'Fiesta Rainbow Pinata',
      values: { colorway: 'fiesta_rainbow', accentColor: '', gantryHeight: 2.05, hasCandyBasket: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Pastel Pinata',
      values: { colorway: 'berry_pastel', accentColor: '', gantryHeight: 1.75, hasCandyBasket: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Marigold Fiesta',
      values: { colorway: 'marigold_gold', accentColor: '', gantryHeight: 2.40, hasCandyBasket: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Lantern-Lit Fiesta Night',
      values: { colorway: 'fiesta_rainbow', accentColor: '#FF9E2C', gantryHeight: 2.10, hasCandyBasket: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Minimal Arch Marigold',
      values: { colorway: 'marigold_gold', accentColor: '#00E5FF', gantryHeight: 1.95, hasCandyBasket: false, openAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'fiesta_bunting_garland',
    'wooden_pinata_bat',
    'woven_candy_basket',
    'paper_star_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    wrapRibbonOnSurface, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['fiesta_rainbow', 'marigold_gold', 'berry_pastel'], 'fiesta_rainbow');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const gantryHeight = clamp(options.gantryHeight, 1.75, 2.40, 2.05);
  const hasCandyBasket = options.hasCandyBasket !== undefined ? Boolean(options.hasCandyBasket) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, gantryHeight, hasCandyBasket, openAmount, nightMode, scale: scaleVal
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
    fiesta_rainbow: {
      wood: '#9C6B3F', woodDark: '#6E4726', brass: '#D4A24C', rope: '#D7B98A',
      paperA: '#E83F6F', paperB: '#FFBF00', paperC: '#2EC4B6', paperD: '#6A4C93',
      cream: '#FFF4E0', basket: '#B8844C', candy: '#FF595E', glow: '#FF9E2C'
    },
    marigold_gold: {
      wood: '#8C5830', woodDark: '#5C371C', brass: '#E2B44C', rope: '#DFC59B',
      paperA: '#F48C06', paperB: '#FFBA08', paperC: '#D00000', paperD: '#38B000',
      cream: '#FFF6E5', basket: '#A9743E', candy: '#FF4D6D', glow: '#FFB703'
    },
    berry_pastel: {
      wood: '#A67C58', woodDark: '#78563A', brass: '#D6AE60', rope: '#E2CEB0',
      paperA: '#FF6B9D', paperB: '#56CFE1', paperC: '#C77DFF', paperD: '#FFE066',
      cream: '#FFF8F0', basket: '#C79B68', candy: '#48BFE3', glow: '#FF70A6'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.fiesta_rainbow;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const gantryH = gantryHeight * S;
  const footH = 0.072 * S;
  const footW = 0.21 * S;
  const footD = 0.62 * S;
  const postW = 0.092 * S;
  const postHalfSpan = 0.56 * S;
  const beamH = 0.105 * S;
  const beamD = 0.115 * S;
  const beamY = gantryH - beamH * 0.5 - 0.06 * S;
  const beamBotY = beamY - beamH * 0.5;
  const beamLen = postHalfSpan * 2 + 0.34 * S;
  const ropeLen = Math.max(0.28 * S, gantryH * 0.22);
  const bodyW = 0.29 * S;
  const bodyH = 0.30 * S;
  const bodyL = 0.50 * S;
  const pinataCenterY = -ropeLen - bodyH * 0.5 - 0.04 * S;
  const hatchW = bodyW * 0.62;
  const hatchL = bodyL * 0.44;
  const hatchH = 0.048 * S;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.35);

  const L = strictLayout({
    S, gantryH, footH, footW, footD, postW, postHalfSpan,
    beamH, beamD, beamY, beamBotY, beamLen, ropeLen,
    bodyW, bodyH, bodyL, pinataCenterY, hatchW, hatchL, hatchH, smooth,
    hasCandyBasket: hasCandyBasket ? 1 : 0
  });

  const matWood = makeMat('mat_pinata_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, weathering: 'subtle'
  });
  const matWoodDark = makeMat('mat_pinata_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.78, metalness: 0.02, weathering: 'subtle'
  });
  const matBrass = makeMat('mat_pinata_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRope = makeMat('mat_pinata_rope', 'wood_natural', {
    color: pal.rope, roughness: 0.88, metalness: 0.0, microTexture: true, microKind: 'woven_basket'
  });
  const matPaperA = makeMat('mat_pinata_paper_a', 'primary_surface', {
    color: pal.paperA, roughness: 0.86, metalness: 0.0, microTexture: true, microKind: 'cloth_fold'
  });
  const matPaperB = makeMat('mat_pinata_paper_b', 'cloth_accent', {
    color: pal.paperB, roughness: 0.86, metalness: 0.0, microTexture: true, microKind: 'cloth_fold'
  });
  const matPaperC = makeMat('mat_pinata_paper_c', 'secondary_trim', {
    color: pal.paperC, roughness: 0.86, metalness: 0.0, microTexture: true, microKind: 'cloth_fold'
  });
  const matPaperD = makeMat('mat_pinata_paper_d', 'cloth_accent', {
    color: pal.paperD, roughness: 0.86, metalness: 0.0, microTexture: true, microKind: 'cloth_fold'
  });
  const matCream = makeMat('mat_pinata_cream', 'organic_skin', {
    color: pal.cream, roughness: 0.72, metalness: 0.0, microTexture: true, microKind: 'cloth_fold'
  });
  const matBasket = makeMat('mat_pinata_basket', 'wood_natural', {
    color: pal.basket, roughness: 0.80, metalness: 0.02, microTexture: true, microKind: 'woven_basket'
  });
  const matCandy = makeMat('mat_pinata_candy', 'primary_surface', {
    color: pal.candy, roughness: 0.16, metalness: 0.14
  });
  const matEyeDark = makeMat('mat_pinata_eye_dark', 'organic_skin', {
    color: '#1E222B', roughness: 0.10, metalness: 0.10
  });
  const matEyeSpark = makeMat('mat_pinata_eye_spark', 'glass_clear', {
    color: '#FFFFFF', roughness: 0.08, metalness: 0.12
  });
  const matGlow = makeMat('mat_pinata_glow', 'emissive_core', {
    color: glowHex, roughness: 0.18, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.fiesta_rainbow;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_pinata_wood) matByName.mat_pinata_wood.color.set(p.wood);
    if (matByName.mat_pinata_wood_dark) matByName.mat_pinata_wood_dark.color.set(p.woodDark);
    if (matByName.mat_pinata_brass) matByName.mat_pinata_brass.color.set(p.brass);
    if (matByName.mat_pinata_rope) matByName.mat_pinata_rope.color.set(p.rope);
    if (matByName.mat_pinata_paper_a) matByName.mat_pinata_paper_a.color.set(p.paperA);
    if (matByName.mat_pinata_paper_b) matByName.mat_pinata_paper_b.color.set(p.paperB);
    if (matByName.mat_pinata_paper_c) matByName.mat_pinata_paper_c.color.set(p.paperC);
    if (matByName.mat_pinata_paper_d) matByName.mat_pinata_paper_d.color.set(p.paperD);
    if (matByName.mat_pinata_cream) matByName.mat_pinata_cream.color.set(p.cream);
    if (matByName.mat_pinata_basket) matByName.mat_pinata_basket.color.set(p.basket);
    if (matByName.mat_pinata_candy) matByName.mat_pinata_candy.color.set(p.candy);
    if (matByName.mat_pinata_glow) {
      matByName.mat_pinata_glow.color.set(gHex);
      setDayEmissive(matByName.mat_pinata_glow, gHex, 0.18);
      setNightEmissive(matByName.mat_pinata_glow, gHex, 1.35);
    }
  });

  const footGeo = makeRoundedBox(L.footW, L.footH, L.footD, 0.016 * S, 2, L.smooth, 0.90);
  const postH = L.beamY - L.footH * 0.65;
  const postGeo = makeRoundedBox(L.postW, postH, L.postW, 0.014 * S, 2, L.smooth, 0.96);
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.022 * S, 0.068 * S, L.postW + 0.022 * S, 0.010 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);

  const leftPostGroup = makeGroup('gantry_left_assembly');
  const rightPostGroup = makeGroup('gantry_right_assembly');
  animGroup.add(leftPostGroup, rightPostGroup);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const hostGrp = sx > 0 ? leftPostGroup : rightPostGroup;
    const px = sx * L.postHalfSpan;

    const foot = markNamedPart(makeMesh(`gantry_foot_${tag}`, footGeo, matWoodDark));
    foot.position.set(px, L.footH * 0.5, 0);
    hostGrp.add(foot);

    const post = markNamedPart(makeMesh(`gantry_post_${tag}`, postGeo, matWood));
    post.position.set(px, L.footH * 0.65 + postH * 0.5, 0);
    hostGrp.add(post);

    const botBracket = makeMesh(`gantry_bot_bracket_${tag}`, bracketGeo, matBrass);
    botBracket.position.set(px, L.footH + 0.028 * S, 0);
    hostGrp.add(botBracket);

    const topBracket = makeMesh(`gantry_top_bracket_${tag}`, bracketGeo, matBrass);
    topBracket.position.set(px, L.beamBotY - 0.022 * S, 0);
    hostGrp.add(topBracket);

    for (const sz of [-1, 1]) {
      const rivBot = makeMesh(`gantry_rivet_bot_${tag}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      rivBot.position.set(px, L.footH + 0.032 * S, sz * (L.postW * 0.5 + 0.014 * S));
      hostGrp.add(rivBot);

      const rivTop = makeMesh(`gantry_rivet_top_${tag}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      rivTop.position.set(px, L.beamBotY - 0.020 * S, sz * (L.postW * 0.5 + 0.014 * S));
      hostGrp.add(rivTop);
    }

    makeStrutBetween(
      `gantry_knee_brace_${tag}`,
      [px - sx * 0.02 * S, L.beamBotY - 0.24 * S, 0],
      [px - sx * 0.24 * S, L.beamBotY + 0.01 * S, 0],
      [0.024 * S, 0.024 * S],
      matWoodDark,
      { embed: 0.022 * S, radialSeg: 8, parent: hostGrp }
    );
  }
  footGeo.dispose(); postGeo.dispose(); bracketGeo.dispose(); rivetGeo.dispose();

  const beamGeo = makeRoundedBox(L.beamLen, L.beamH, L.beamD, 0.018 * S, 2, L.smooth);
  const beamMesh = markNamedPart(makeMesh('gantry_crossbar', beamGeo, matWood));
  beamMesh.position.set(0, L.beamY, 0);
  animGroup.add(beamMesh);
  beamGeo.dispose();

  const finialGeo = makeLatheProfile([
    [0, 0],
    [0.044 * S, 0],
    [0.046 * S, 0.028 * S],
    [0.028 * S, 0.056 * S],
    [0.036 * S, 0.088 * S],
    [0.016 * S, 0.118 * S],
    [0, 0.128 * S]
  ], 12);
  for (const sx of [-1, 1]) {
    const finial = makeMesh(`gantry_finial_${sx > 0 ? 'l' : 'r'}`, finialGeo, matBrass);
    finial.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    finial.position.set(sx * (L.beamLen * 0.5 - 0.015 * S), L.beamY, 0);
    animGroup.add(finial);
  }
  finialGeo.dispose();

  const plaqueW = 0.44 * S;
  const plaqueH = 0.125 * S;
  const plaqueD = 0.034 * S;
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, plaqueD, 0.010 * S, 2, 2.4));
  const plaqueFront = markNamedPart(makeMesh('gantry_sign_plaque_f', plaqueGeo, matWoodDark));
  plaqueFront.position.set(0, L.beamY + 0.012 * S, L.beamD * 0.5 + plaqueD * 0.45);
  animGroup.add(plaqueFront);

  const plaqueBack = makeMesh('gantry_sign_plaque_b', plaqueGeo, matWoodDark);
  plaqueBack.position.set(0, L.beamY + 0.012 * S, -(L.beamD * 0.5 + plaqueD * 0.45));
  animGroup.add(plaqueBack);
  plaqueGeo.dispose();

  const matSignDecal = makeCanvasDecal('mat_fiesta_sign_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2314';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#F4B942';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(7, 7, w - 14, h - 14);
    const triCols = ['#E83F6F', '#FFBF00', '#2EC4B6', '#6A4C93', '#FF595E', '#38B000'];
    const triW = (w - 28) / triCols.length;
    for (let i = 0; i < triCols.length; i++) {
      ctx2d.fillStyle = triCols[i];
      ctx2d.beginPath();
      ctx2d.moveTo(14 + i * triW, 11);
      ctx2d.lineTo(14 + (i + 1) * triW, 11);
      ctx2d.lineTo(14 + (i + 0.5) * triW, 30);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('FIESTA!', w * 0.5, h * 0.66, w - 40);
  }, { width: 256, height: 96, roughness: 0.36, metalness: 0.12 });

  mountSurfaceDecal('gantry_sign_front_decal', plaqueFront, matSignDecal, [plaqueW * 0.90, plaqueH * 0.84], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });
  mountSurfaceDecal('gantry_sign_back_decal', plaqueBack, matSignDecal, [plaqueW * 0.90, plaqueH * 0.84], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const lanternCapGeo = makeLatheProfile([
    [0, 0], [0.032 * S, 0], [0.026 * S, 0.022 * S], [0, 0.028 * S]
  ], 10);
  const lanternCoreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.056 * S, 0)));
  for (const sx of [-1, 1]) {
    const lx = sx * (L.postHalfSpan - 0.18 * S);
    const lTag = sx > 0 ? 'l' : 'r';
    const lanternY = L.beamBotY - 0.16 * S;
    makeStrutBetween(
      `gantry_lantern_cord_${lTag}`,
      [lx, L.beamBotY + 0.015 * S, 0],
      [lx, lanternY + 0.045 * S, 0],
      [0.007 * S, 0.007 * S],
      matBrass,
      { embed: 0.010 * S, radialSeg: 6, parent: animGroup }
    );
    const capTop = makeMesh(`gantry_lantern_cap_t_${lTag}`, lanternCapGeo, matBrass);
    capTop.position.set(lx, lanternY + 0.044 * S, 0);
    animGroup.add(capTop);

    const core = markNamedPart(makeMesh(`gantry_lantern_core_${lTag}`, lanternCoreGeo, matGlow, false));
    core.position.set(lx, lanternY, 0);
    core.rotation.y = sx * 0.4;
    animGroup.add(core);

    const capBot = makeMesh(`gantry_lantern_cap_b_${lTag}`, lanternCapGeo, matBrass);
    capBot.rotation.z = Math.PI;
    capBot.position.set(lx, lanternY - 0.044 * S, 0);
    animGroup.add(capBot);
  }
  lanternCapGeo.dispose(); lanternCoreGeo.dispose();

  const eyeBoltGeo = new THREE.TorusGeometry(0.028 * S, 0.008 * S, 8, 14);
  const eyeBolt = makeMesh('gantry_center_eyebolt', eyeBoltGeo, matBrass);
  eyeBolt.position.set(0, L.beamBotY - 0.012 * S, 0);
  animGroup.add(eyeBolt);
  eyeBoltGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.beamBotY - 0.012 * S, 0], {
    role: 'pendulum_swing',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-32, 32], z: [-28, 28] },
    defaultOpenRatio: openAmount
  }));
  const swingOffset = makeOffsetGroup(leverPivot, 'pinata_swing_offset', {
    rot: [openAmount * 0.14, 0, openAmount * 0.20]
  });

  makeStrutBetween(
    'pinata_hang_rope',
    [0, 0.012 * S, 0],
    [0, -L.ropeLen - 0.045 * S, 0],
    [0.013 * S, 0.013 * S],
    matRope,
    { embed: 0.012 * S, radialSeg: 8, parent: swingOffset }
  );

  const harnessRingGeo = new THREE.TorusGeometry(0.026 * S, 0.007 * S, 8, 14);
  const harnessRing = makeMesh('pinata_harness_ring', harnessRingGeo, matBrass);
  harnessRing.position.set(0, -L.ropeLen - 0.022 * S, 0);
  swingOffset.add(harnessRing);
  harnessRingGeo.dispose();

  const torsoGeo = makeRecessedPanel(L.bodyW, L.bodyH, L.bodyL, 0.046 * S, L.bodyH * 0.56, 0.026 * S, { upAxis: '+y' });
  const torsoMesh = markNamedPart(makeMesh('pinata_torso', torsoGeo, matPaperA));
  torsoMesh.position.set(0, L.pinataCenterY, 0);
  swingOffset.add(torsoMesh);
  torsoGeo.dispose();

  const fringeMats = [matPaperB, matPaperC, matPaperD, matPaperA];
  for (let i = 0; i < 4; i++) {
    const zBand = -L.bodyL * 0.34 + i * (L.bodyL * 0.225);
    const bandW = L.bodyW + (0.026 + (i % 2) * 0.010) * S;
    const bandH = L.bodyH * 0.74;
    const bandD = L.bodyL * 0.20;
    const bandGeo = makeRoundedBox(bandW, bandH, bandD, 0.018 * S, 2, L.smooth, 0.94);
    const band = makeMesh(`pinata_fringe_tier_${i + 1}`, bandGeo, fringeMats[i]);
    band.position.set(0, L.pinataCenterY - 0.024 * S, zBand);
    band.rotation.z = (rand() - 0.5) * 0.05;
    swingOffset.add(band);
    bandGeo.dispose();
  }

  const matMedallionDecal = makeCanvasDecal('mat_pinata_medallion_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.45, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#E83F6F';
    ctx2d.lineWidth = 8;
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFBF00';
    ctx2d.beginPath();
    for (let k = 0; k < 10; k++) {
      const ang = (k * Math.PI) / 5 - Math.PI * 0.5;
      const rad = k % 2 === 0 ? w * 0.34 : w * 0.15;
      const x = w * 0.5 + Math.cos(ang) * rad;
      const y = h * 0.5 + Math.sin(ang) * rad;
      if (k === 0) ctx2d.moveTo(x, y); else ctx2d.lineTo(x, y);
    }
    ctx2d.closePath();
    ctx2d.fill();
  }, { size: 128, clipCircle: true, roughness: 0.42, metalness: 0.08 });

  mountSurfaceDecal('pinata_flank_star_l', torsoMesh, matMedallionDecal, [0.13 * S, 0.13 * S], {
    face: '+x', shape: 'circle', surfaceOffset: 0.022 * S, offsetUV: [0, -0.01 * S], parent: swingOffset
  });
  mountSurfaceDecal('pinata_flank_star_r', torsoMesh, matMedallionDecal, [0.13 * S, 0.13 * S], {
    face: '-x', shape: 'circle', surfaceOffset: 0.022 * S, offsetUV: [0, -0.01 * S], parent: swingOffset
  });

  const candyMoundGeo = makeSmoothBlob(0.082 * S, {
    wSeg: 10, hSeg: 8, amp: 0.12, freq: 3.4, scaleX: 1.05, scaleY: 0.55, scaleZ: 1.45, seed: 11
  });
  const candyMound = makeMesh('pinata_interior_candy', candyMoundGeo, matCandy);
  candyMound.position.set(0, L.pinataCenterY + 0.032 * S, 0);
  swingOffset.add(candyMound);
  candyMoundGeo.dispose();

  const innerGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0)));
  for (const [ci, cx, cz] of [[1, -0.045, 0.055], [2, 0.048, -0.038], [3, 0.0, 0.010]]) {
    const cg = makeMesh(`pinata_inner_sweet_${ci}`, innerGemGeo, ci === 3 ? matGlow : matPaperB, false);
    cg.position.set(cx * S, L.pinataCenterY + 0.072 * S, cz * S);
    cg.rotation.set(0.4 * ci, 0.8 * ci, 0.2 * ci);
    swingOffset.add(cg);
  }
  innerGemGeo.dispose();

  const hatchHingeY = L.pinataCenterY + L.bodyH * 0.5;
  const hatchHingeZ = -L.hatchL * 0.5;
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', swingOffset, [0, hatchHingeY, hatchHingeZ], {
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

  const hatchGeo = makeVaultedChestBox(L.hatchW, L.hatchW * 0.96, L.hatchH, L.hatchL, L.hatchL * 0.96, 0.028 * S, {
    hollow: true, wallThickness: 0.018 * S
  });
  const hatchMesh = markNamedPart(makeMesh('pinata_candy_hatch', hatchGeo, matPaperC));
  hatchMesh.position.set(0, L.hatchH * 0.5, L.hatchL * 0.5);
  lidOffset.add(hatchMesh);
  hatchGeo.dispose();

  const pullTabGeo = new THREE.TorusGeometry(0.018 * S, 0.005 * S, 6, 12);
  const pullTab = makeMesh('pinata_hatch_pull', pullTabGeo, matBrass);
  pullTab.position.set(0, L.hatchH * 0.55, L.hatchL + 0.008 * S);
  lidOffset.add(pullTab);
  pullTabGeo.dispose();

  const neckGeo = makeLatheProfile([
    [0, 0],
    [0.088 * S, 0],
    [0.082 * S, 0.095 * S],
    [0.068 * S, 0.205 * S],
    [0.056 * S, 0.245 * S],
    [0, 0.252 * S]
  ], 14);
  const neckMesh = markNamedPart(makeMesh('pinata_neck', neckGeo, matPaperB));
  neckMesh.position.set(0, L.pinataCenterY + L.bodyH * 0.20, L.bodyL * 0.34);
  neckMesh.rotation.x = 0.24;
  swingOffset.add(neckMesh);
  neckGeo.dispose();

  const headY = L.pinataCenterY + L.bodyH * 0.20 + 0.265 * S;
  const headZ = L.bodyL * 0.34 + 0.082 * S;
  const headGeo = makeRoundedBox(0.185 * S, 0.175 * S, 0.215 * S, 0.044 * S, 2, 2.25, 0.92);
  const headMesh = markNamedPart(makeMesh('pinata_head', headGeo, matPaperC));
  headMesh.position.set(0, headY, headZ);
  swingOffset.add(headMesh);
  headGeo.dispose();

  const muzzleGeo = makeRoundedBox(0.132 * S, 0.108 * S, 0.135 * S, 0.036 * S, 2, 2.2, 0.94);
  const muzzleMesh = markNamedPart(makeMesh('pinata_muzzle', muzzleGeo, matCream));
  muzzleMesh.position.set(0, headY - 0.022 * S, headZ + 0.118 * S);
  swingOffset.add(muzzleMesh);
  muzzleGeo.dispose();

  const eyeGeo = new THREE.SphereGeometry(0.022 * S, 10, 8);
  const sparkGeo = new THREE.SphereGeometry(0.008 * S, 6, 6);
  const nostrilGeo = new THREE.SphereGeometry(0.010 * S, 6, 6);
  for (const sx of [-1, 1]) {
    const eTag = sx > 0 ? 'l' : 'r';
    const eye = makeMesh(`pinata_eye_${eTag}`, eyeGeo, matEyeDark);
    eye.position.set(sx * 0.078 * S, headY + 0.020 * S, headZ + 0.068 * S);
    swingOffset.add(eye);

    const spark = makeMesh(`pinata_eye_spark_${eTag}`, sparkGeo, matEyeSpark, false);
    spark.position.set(sx * 0.088 * S, headY + 0.028 * S, headZ + 0.082 * S);
    swingOffset.add(spark);

    const nostril = makeMesh(`pinata_nostril_${eTag}`, nostrilGeo, matEyeDark);
    nostril.position.set(sx * 0.032 * S, headY - 0.012 * S, headZ + 0.178 * S);
    swingOffset.add(nostril);
  }
  eyeGeo.dispose(); sparkGeo.dispose(); nostrilGeo.dispose();

  const earOuterGeo = makeBeveledExtrude(
    [[-0.026 * S, 0], [0.026 * S, 0], [0.034 * S, 0.11 * S], [0.008 * S, 0.215 * S], [-0.018 * S, 0.195 * S], [-0.034 * S, 0.095 * S]],
    0.024 * S, 0.007 * S, { axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 1 }
  );
  const earInnerGeo = makeBeveledExtrude(
    [[-0.014 * S, 0.028 * S], [0.014 * S, 0.028 * S], [0.018 * S, 0.105 * S], [0.0, 0.165 * S], [-0.018 * S, 0.105 * S]],
    0.012 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  );
  for (const sx of [-1, 1]) {
    const eTag = sx > 0 ? 'l' : 'r';
    const earGrp = makeGroup(`pinata_ear_grp_${eTag}`);
    earGrp.position.set(sx * 0.056 * S, headY + 0.068 * S, headZ - 0.028 * S);
    earGrp.rotation.set(-0.14 + (sx > 0 ? 0.08 : -0.04), sx * 0.18, sx * (sx > 0 ? -0.22 : 0.34));
    swingOffset.add(earGrp);

    const earOut = markNamedPart(makeMesh(`pinata_ear_${eTag}`, earOuterGeo, matPaperA));
    earGrp.add(earOut);

    const earIn = makeMesh(`pinata_ear_inner_${eTag}`, earInnerGeo, matCream);
    earIn.position.set(0, 0, 0.014 * S);
    earGrp.add(earIn);
  }
  earOuterGeo.dispose(); earInnerGeo.dispose();

  const maneGeo = makeBeveledExtrude(
    [[-0.016 * S, 0], [0.016 * S, 0], [0.012 * S, 0.058 * S], [0, 0.072 * S], [-0.012 * S, 0.058 * S]],
    0.044 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 1 }
  );
  for (let m = 0; m < 4; m++) {
    const mane = makeMesh(`pinata_mane_tuft_${m + 1}`, maneGeo, fringeMats[m]);
    mane.position.set(0, headY - 0.015 * S - m * 0.048 * S, headZ - 0.088 * S - m * 0.018 * S);
    mane.rotation.x = -0.65;
    swingOffset.add(mane);
  }
  maneGeo.dispose();

  const legGeo = makeLatheProfile([
    [0, 0],
    [0.034 * S, 0],
    [0.036 * S, 0.045 * S],
    [0.044 * S, 0.125 * S],
    [0.052 * S, 0.215 * S],
    [0, 0.222 * S]
  ], 12);
  const hoofGeo = makeLatheProfile([
    [0, 0],
    [0.038 * S, 0],
    [0.040 * S, 0.032 * S],
    [0.034 * S, 0.048 * S],
    [0, 0.050 * S]
  ], 12);
  const legSpecs = [
    ['fl', 1, 1, matPaperD],
    ['fr', -1, 1, matPaperB],
    ['bl', 1, -1, matPaperB],
    ['br', -1, -1, matPaperC]
  ];
  for (const [lTag, sx, sz, lMat] of legSpecs) {
    const legGrp = makeGroup(`pinata_leg_grp_${lTag}`);
    legGrp.position.set(sx * (L.bodyW * 0.34), L.pinataCenterY - L.bodyH * 0.42, sz * (L.bodyL * 0.32));
    legGrp.rotation.set(sz * 0.14, 0, sx * 0.12);
    swingOffset.add(legGrp);

    const leg = markNamedPart(makeMesh(`pinata_leg_${lTag}`, legGeo, lMat));
    leg.position.set(0, -0.195 * S, 0);
    legGrp.add(leg);

    const hoof = makeMesh(`pinata_hoof_${lTag}`, hoofGeo, matWoodDark);
    hoof.position.set(0, -0.222 * S, 0);
    legGrp.add(hoof);
  }
  legGeo.dispose(); hoofGeo.dispose();

  const tailPts = [
    [0, L.pinataCenterY + 0.02 * S, -L.bodyL * 0.44],
    [0, L.pinataCenterY - 0.03 * S, -L.bodyL * 0.56],
    [0.018 * S, L.pinataCenterY - 0.14 * S, -L.bodyL * 0.62],
    [0.024 * S, L.pinataCenterY - 0.24 * S, -L.bodyL * 0.60]
  ];
  const tailGeo = makeTaperedTube(tailPts, [0.024 * S, 0.018 * S, 0.014 * S, 0.012 * S], 12, 8);
  const tailMesh = markNamedPart(makeMesh('pinata_tail', tailGeo, matPaperD));
  swingOffset.add(tailMesh);
  tailGeo.dispose();

  const tasselGeo = makeLatheProfile([
    [0, 0],
    [0.044 * S, 0.008 * S],
    [0.032 * S, 0.055 * S],
    [0.016 * S, 0.095 * S],
    [0, 0.102 * S]
  ], 10);
  const tassel = makeMesh('pinata_tail_tassel', tasselGeo, matPaperB);
  tassel.position.set(0.024 * S, L.pinataCenterY - 0.32 * S, -L.bodyL * 0.60);
  swingOffset.add(tassel);
  tasselGeo.dispose();

  if (hasCandyBasket) {
    const basketGeo = makeLatheProfile([
      [0, 0],
      [0.145 * S, 0],
      [0.188 * S, 0.045 * S],
      [0.215 * S, 0.155 * S],
      [0.228 * S, 0.178 * S],
      [0.205 * S, 0.188 * S],
      [0.182 * S, 0.165 * S],
      [0.156 * S, 0.042 * S],
      [0.125 * S, 0.028 * S],
      [0, 0.028 * S]
    ], 18);
    const basket = markNamedPart(makeMesh('fiesta_candy_basket', basketGeo, matBasket));
    basket.position.set(0, 0, 0.02 * S);
    animGroup.add(basket);
    basketGeo.dispose();

    const pileGeo = makeSmoothBlob(0.145 * S, {
      wSeg: 12, hSeg: 8, amp: 0.10, freq: 3.2, scaleX: 1.05, scaleY: 0.45, scaleZ: 1.05, seed: 23
    });
    const pile = makeMesh('basket_candy_pile', pileGeo, matCandy);
    pile.position.set(0, 0.125 * S, 0.02 * S);
    animGroup.add(pile);
    pileGeo.dispose();

    const bonbonGeo = makeLatheProfile([
      [0, 0], [0.022 * S, 0.008 * S], [0.010 * S, 0.022 * S],
      [0.028 * S, 0.042 * S], [0.028 * S, 0.068 * S],
      [0.010 * S, 0.088 * S], [0.022 * S, 0.102 * S], [0, 0.110 * S]
    ], 10);
    const bonbonSpots = [
      [-0.07, 0.175, 0.06, matPaperA],
      [0.06, 0.182, -0.02, matPaperB],
      [0.01, 0.192, 0.07, matPaperC],
      [-0.04, 0.178, -0.05, matPaperD]
    ];
    for (let bi = 0; bi < bonbonSpots.length; bi++) {
      const [bx, by, bz, bMat] = bonbonSpots[bi];
      const bonbon = makeMesh(`basket_bonbon_${bi + 1}`, bonbonGeo, bMat);
      bonbon.position.set(bx * S, by * S, bz * S + 0.02 * S);
      bonbon.rotation.set(0.75 + bi * 0.22, bi * 1.1, 0.45);
      animGroup.add(bonbon);
    }
    bonbonGeo.dispose();

    const batLen = 0.78 * S;
    const batGeo = makeLatheProfile([
      [0, 0],
      [0.024 * S, 0.006 * S],
      [0.016 * S, 0.028 * S],
      [0.018 * S, 0.24 * S],
      [0.036 * S, 0.56 * S],
      [0.042 * S, 0.73 * S],
      [0.032 * S, batLen - 0.012 * S],
      [0, batLen]
    ], 14);
    const batGripGeo = wrapRibbonOnSurface(
      (y) => 0.017 * S + (y / (0.24 * S)) * 0.002 * S,
      0.035 * S, 0.22 * S,
      { turns: 5, samples: 40, thickness: 0.005 * S, width: 0.016 * S, embed: 0.002 * S, profile: 'strap' }
    );
    const batPivot = makeGroup('fiesta_bat_prop');
    const batTilt = 0.24;
    batPivot.position.set(-L.postHalfSpan + 0.21 * S, 0.026 * S, 0.14 * S);
    batPivot.rotation.set(-0.10, 0.22, batTilt);
    animGroup.add(batPivot);

    const batMesh = markNamedPart(makeMesh('fiesta_pinata_bat', batGeo, matWood));
    batPivot.add(batMesh);
    const batGrip = makeMesh('fiesta_bat_grip', batGripGeo, matPaperA);
    batPivot.add(batGrip);
    batGeo.dispose(); batGripGeo.dispose();
  }

  addSocket('interior_socket', swingOffset, [0, L.pinataCenterY + 0.04 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.beamY + L.beamH * 0.5, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, hasCandyBasket ? 0.18 * S : 0.02 * S, 0.02 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(leftPostGroup, {
    name: 'col_gantry_left',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(rightPostGroup, {
    name: 'col_gantry_right',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(swingOffset, {
    name: 'col_pinata_body',
    type: 'box',
    parentNode: swingOffset,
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