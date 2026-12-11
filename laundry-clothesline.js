// Asset: laundry_clothesline | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Twin wooden T-post outdoor laundry clothesline with catenary ropes, swaying garments, brass pulley, solar yard lantern, and optional wicker basket.
export const meta = {
  id: 'laundry_clothesline',
  name: 'Outdoor Laundry Clothesline',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.45,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'outdoor_prop', 'swaying_cloth', 'night_light_source', 'customizable_colorway'],
  sceneTags: ['laundry', 'clothesline', 'backyard', 'camp', 'cozy', 'outdoor', 'wood', 'cloth'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Front approach ground point facing the clothesline',
    slot_1: 'Ground spot beside the right post for a laundry basket or stool',
    top_stack: 'Top cap of the right T-post for a perched bird or small outdoor prop'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'sunny_cottage',
      options: ['sunny_cottage', 'coastal_linen', 'autumn_orchard']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    spanWidth: {
      type: 'number',
      group: 'proportion',
      default: 2.50,
      min: 1.90,
      max: 3.30,
      step: 0.10
    },
    lineCount: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 2,
      max: 3,
      step: 1
    },
    hasLaundryBasket: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    windSway: {
      type: 'number',
      group: 'state',
      default: 0.25,
      min: 0.0,
      max: 1.0,
      step: 0.05
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Sunny Cottage Washday',
      values: { colorway: 'sunny_cottage', accentColor: '', spanWidth: 2.50, lineCount: 3, hasLaundryBasket: true, windSway: 0.25, nightMode: false }
    },
    compact_min: {
      label: 'Compact Dual-Line',
      values: { colorway: 'coastal_linen', accentColor: '', spanWidth: 1.90, lineCount: 2, hasLaundryBasket: false, windSway: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Orchard Full Load',
      values: { colorway: 'autumn_orchard', accentColor: '', spanWidth: 3.30, lineCount: 3, hasLaundryBasket: true, windSway: 0.70, nightMode: false }
    },
    night_or_state: {
      label: 'Twilight Lantern Breeze',
      values: { colorway: 'coastal_linen', accentColor: '#FF9E2C', spanWidth: 2.60, lineCount: 3, hasLaundryBasket: true, windSway: 0.45, nightMode: true }
    },
    alt_silhouette: {
      label: 'Breezy Dual-Line Yard',
      values: { colorway: 'autumn_orchard', accentColor: '#00E5FF', spanWidth: 2.20, lineCount: 2, hasLaundryBasket: true, windSway: 0.85, nightMode: false }
    }
  },
  relatedAssets: [
    'wicker_laundry_basket',
    'wooden_washing_tub',
    'backyard_garden_bench',
    'rustic_water_pump'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, makeSubdividedSheet,
    makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['sunny_cottage', 'coastal_linen', 'autumn_orchard'], 'sunny_cottage');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const spanWidth = clamp(options.spanWidth, 1.90, 3.30, 2.50);
  const lineCount = clampInt(options.lineCount, 2, 3, 3);
  const hasLaundryBasket = options.hasLaundryBasket !== undefined ? Boolean(options.hasLaundryBasket) : true;
  const windSway = clamp(options.windSway, 0.0, 1.0, 0.25);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, spanWidth, lineCount, hasLaundryBasket, windSway, nightMode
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
    sunny_cottage: {
      wood: '#9C6B3F',
      woodDark: '#6E4726',
      stone: '#8B9098',
      iron: '#3A414A',
      brass: '#D4A24C',
      rope: '#D9C6A3',
      sheet: '#FFF6E5',
      shirt: '#C93B4B',
      towel: '#2F6FD6',
      accentCloth: '#3B8C5A',
      denim: '#435E82',
      wicker: '#B98A52',
      glow: '#FF9E2C'
    },
    coastal_linen: {
      wood: '#8A7968',
      woodDark: '#5E5146',
      stone: '#9BA3AD',
      iron: '#3E4B59',
      brass: '#CFA85B',
      rope: '#E2D8C4',
      sheet: '#F4F8FB',
      shirt: '#3C8DAD',
      towel: '#E07A5F',
      accentCloth: '#F2CC8F',
      denim: '#355070',
      wicker: '#C7A97B',
      glow: '#FFAE42'
    },
    autumn_orchard: {
      wood: '#7E4F2C',
      woodDark: '#54321B',
      stone: '#7A7E85',
      iron: '#343940',
      brass: '#D9A043',
      rope: '#CBB692',
      sheet: '#FAF0DC',
      shirt: '#D96B27',
      towel: '#6B8E4E',
      accentCloth: '#B5384B',
      denim: '#4A5568',
      wicker: '#9F6E3C',
      glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.sunny_cottage;
  const glowHex = resolveHex(accentColor, pal.glow);
  const sm = clamp(roleProfile.smoothness, 2.15, 2.65, 2.35);

  const L = strictLayout({
    spanWidth,
    spanHalf: spanWidth * 0.5,
    plinthW: 0.30,
    plinthH: 0.14,
    plinthD: 0.30,
    postW: 0.105,
    postH: 2.02,
    crossbarW: 0.088,
    crossbarH: 0.088,
    crossbarD: 0.68,
    crossbarY: 1.94,
    lineY: 1.90,
    lineSpacing: 0.24,
    lineSag: 0.075 + (spanWidth - 1.90) * 0.035,
    rRope: 0.0085,
    rPulley: 0.056,
    rBasketTop: 0.24,
    rBasketBot: 0.175,
    basketH: 0.30,
    lineCount,
    hasLaundryBasket,
    windSway
  });

  const matWood = makeMat('mat_post_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.03, weathering: 'subtle'
  });
  const matWoodDark = makeMat('mat_peg_wood', 'wood_natural', {
    color: pal.woodDark, roughness: 0.76, metalness: 0.02
  });
  const matStone = makeMat('mat_plinth_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: 'subtle'
  });
  const matIron = makeMat('mat_bracket_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_pulley_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRope = makeMat('mat_hemp_rope', 'secondary_trim', {
    color: pal.rope, roughness: 0.84, metalness: 0.0, microTexture: true, microKind: 'cloth'
  });
  const matSheet = makeMat('mat_cloth_sheet', 'cloth_accent', {
    color: pal.sheet, roughness: 0.82, metalness: 0.0, microTexture: true, microKind: 'cloth_fold'
  });
  const matShirt = makeMat('mat_cloth_shirt', 'cloth_accent', {
    color: pal.shirt, roughness: 0.80, metalness: 0.0, microTexture: true, microKind: 'cloth_fold'
  });
  const matTowel = makeMat('mat_cloth_towel', 'cloth_accent', {
    color: pal.towel, roughness: 0.84, metalness: 0.0, microTexture: true, microKind: 'cloth_fold'
  });
  const matAccentCloth = makeMat('mat_cloth_accent', 'cloth_accent', {
    color: pal.accentCloth, roughness: 0.80, metalness: 0.0, microTexture: true, microKind: 'cloth_fold'
  });
  const matDenim = makeMat('mat_cloth_denim', 'cloth_accent', {
    color: pal.denim, roughness: 0.83, metalness: 0.0, microTexture: true, microKind: 'cloth_fold'
  });
  const matWicker = makeMat('mat_basket_wicker', 'wood_natural', {
    color: pal.wicker, roughness: 0.80, metalness: 0.02, microTexture: true, microKind: 'woven_basket'
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#DFF4FF', roughness: 0.12, metalness: 0.10, transparent: true, opacity: 0.42,
    depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_lantern_core', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.14,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.sunny_cottage;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_post_wood) matByName.mat_post_wood.color.set(p.wood);
    if (matByName.mat_peg_wood) matByName.mat_peg_wood.color.set(p.woodDark);
    if (matByName.mat_plinth_stone) matByName.mat_plinth_stone.color.set(p.stone);
    if (matByName.mat_bracket_iron) matByName.mat_bracket_iron.color.set(p.iron);
    if (matByName.mat_pulley_brass) matByName.mat_pulley_brass.color.set(p.brass);
    if (matByName.mat_hemp_rope) matByName.mat_hemp_rope.color.set(p.rope);
    if (matByName.mat_cloth_sheet) matByName.mat_cloth_sheet.color.set(p.sheet);
    if (matByName.mat_cloth_shirt) matByName.mat_cloth_shirt.color.set(p.shirt);
    if (matByName.mat_cloth_towel) matByName.mat_cloth_towel.color.set(p.towel);
    if (matByName.mat_cloth_accent) matByName.mat_cloth_accent.color.set(p.accentCloth);
    if (matByName.mat_cloth_denim) matByName.mat_cloth_denim.color.set(p.denim);
    if (matByName.mat_basket_wicker) matByName.mat_basket_wicker.color.set(p.wicker);
    if (matByName.mat_lantern_core) {
      matByName.mat_lantern_core.color.set(gHex);
      setDayEmissive(matByName.mat_lantern_core, gHex, 0.14);
      setNightEmissive(matByName.mat_lantern_core, gHex, 1.55);
    }
  });

  const evalLineY = (xVal) => {
    const t = clamp((xVal + L.spanHalf) / L.spanWidth, 0, 1, 0.5);
    return L.lineY - L.lineSag * 4 * t * (1 - t);
  };

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.022, 2, sm, 0.88));
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.044, 0.055, L.postW + 0.044, 0.010, 1, sm));
  const postGeo = makeRoundedBox(L.postW, L.postH - L.plinthH + 0.02, L.postW, 0.016, 2, sm, 0.94);
  const crossbarGeo = makeRoundedBox(L.crossbarW, L.crossbarH, L.crossbarD, 0.014, 2, sm);
  const finialGeo = makeLatheProfile([
    [0, 0], [0.068, 0], [0.072, 0.018], [0.056, 0.036], [0.038, 0.068], [0.018, 0.088], [0, 0.095]
  ], 14);
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.024, 0.034, 0.16, 0.006, 1, sm));
  const boltGeo = new THREE.SphereGeometry(0.011, 8, 6);

  const postGroups = [];
  for (const [idx, sgn] of [[-1], [1]].map((v, i) => [i, v[0]])) {
    const side = sgn < 0 ? 'l' : 'r';
    const px = sgn * L.spanHalf;
    const pGrp = makeGroup(`post_assembly_${side}`);
    animGroup.add(pGrp);
    postGroups.push(pGrp);

    const plinth = markNamedPart(makeMesh(`plinth_${side}`, plinthGeo, matStone));
    plinth.position.set(px, L.plinthH * 0.5, 0);
    pGrp.add(plinth);

    const collar = makeMesh(`post_collar_${side}`, collarGeo, matIron);
    collar.position.set(px, L.plinthH + 0.018, 0);
    pGrp.add(collar);

    for (const bx of [-1, 1]) {
      for (const bz of [-1, 1]) {
        const bolt = makeMesh(`collar_bolt_${side}_${bx > 0 ? 'p' : 'n'}_${bz > 0 ? 'f' : 'b'}`, boltGeo, matBrass);
        bolt.position.set(px + bx * (L.postW * 0.5 + 0.012), L.plinthH + 0.044, bz * (L.postW * 0.5 + 0.012));
        pGrp.add(bolt);
      }
    }

    const post = markNamedPart(makeMesh(`t_post_${side}`, postGeo, matWood));
    post.position.set(px, L.plinthH + (L.postH - L.plinthH) * 0.5 - 0.01, 0);
    pGrp.add(post);

    const crossbar = markNamedPart(makeMesh(`crossbar_${side}`, crossbarGeo, matWood));
    crossbar.position.set(px, L.crossbarY, 0);
    pGrp.add(crossbar);

    const bracket = makeMesh(`crossbar_bracket_${side}`, bracketGeo, matIron);
    bracket.position.set(px, L.crossbarY - L.crossbarH * 0.5 - 0.010, 0);
    pGrp.add(bracket);

    const finial = makeMesh(`post_finial_${side}`, finialGeo, matBrass);
    finial.position.set(px, L.crossbarY + L.crossbarH * 0.5 - 0.006, 0);
    pGrp.add(finial);

    for (const sz of [-1, 1]) {
      makeStrutBetween(
        `knee_brace_${side}_${sz > 0 ? 'f' : 'b'}`,
        [px, L.crossbarY - 0.28, sz * (L.postW * 0.42)],
        [px, L.crossbarY - 0.01, sz * (L.crossbarD * 0.38)],
        0.022,
        matWoodDark,
        { embed: 0.02, radialSeg: 8, parent: pGrp }
      );
    }

    addAutoCollider(pGrp, { name: `col_post_${side}`, type: 'box', parentNode: animGroup, layer: 'prop' });
    void idx;
  }
  plinthGeo.dispose(); collarGeo.dispose(); postGeo.dispose(); crossbarGeo.dispose();
  finialGeo.dispose(); bracketGeo.dispose(); boltGeo.dispose();

  // Left post hero asymmetry: Brass Pulley Wheel + Cozy Solar Yard Lantern
  const pulleyPivot = markNamedPart(mountPivotAtLocal(
    'pulley_wheel_pivot', animGroup, [-L.spanHalf + L.postW * 0.5 + 0.045, L.lineY - 0.06, 0],
    { role: 'pulley_spin', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] } }
  ));
  const pulleyWheelGeo = makeLatheProfile([
    [0, -0.018], [L.rPulley, -0.018], [L.rPulley, -0.008], [L.rPulley * 0.76, 0],
    [L.rPulley, 0.008], [L.rPulley, 0.018], [0, 0.018]
  ], 16);
  const pulleyWheel = makeMesh('pulley_wheel', pulleyWheelGeo, matBrass);
  pulleyWheel.rotation.x = Math.PI * 0.5;
  pulleyPivot.add(pulleyWheel);
  pulleyWheelGeo.dispose();

  makeStrutBetween(
    'pulley_arm',
    [-L.spanHalf, L.lineY - 0.06, 0],
    [-L.spanHalf + L.postW * 0.5 + 0.045, L.lineY - 0.06, 0],
    0.014, matIron, { embed: 0.018, radialSeg: 8, parent: animGroup }
  );

  const lanternX = -L.spanHalf - 0.16;
  const lanternTopY = L.crossbarY - 0.24;
  makeStrutBetween(
    'lantern_bracket_arm',
    [-L.spanHalf, lanternTopY + 0.06, 0],
    [lanternX, lanternTopY + 0.06, 0],
    0.012, matIron, { embed: 0.016, radialSeg: 8, parent: animGroup }
  );
  makeStrutBetween(
    'lantern_bracket_brace',
    [-L.spanHalf, lanternTopY - 0.08, 0],
    [lanternX + 0.05, lanternTopY + 0.055, 0],
    0.009, matIron, { embed: 0.016, radialSeg: 6, parent: animGroup }
  );
  makeStrutBetween(
    'lantern_chain',
    [lanternX, lanternTopY + 0.06, 0],
    [lanternX, lanternTopY - 0.02, 0],
    0.007, matBrass, { embed: 0.010, radialSeg: 6, parent: animGroup }
  );

  const lanternCapGeo = makeLatheProfile([
    [0, 0], [0.068, 0], [0.058, 0.022], [0.028, 0.052], [0.012, 0.068], [0, 0.072]
  ], 12);
  const lanternCap = markNamedPart(makeMesh('yard_lantern_cap', lanternCapGeo, matBrass));
  lanternCap.position.set(lanternX, lanternTopY - 0.068, 0);
  animGroup.add(lanternCap);
  lanternCapGeo.dispose();

  const lanternGlassGeo = makeLatheProfile([
    [0, -0.055], [0.042, -0.055], [0.052, 0], [0.046, 0.055], [0, 0.055]
  ], 12);
  const lanternGlass = makeMesh('yard_lantern_glass', lanternGlassGeo, matGlass, false);
  lanternGlass.position.set(lanternX, lanternTopY - 0.12, 0);
  animGroup.add(lanternGlass);
  lanternGlassGeo.dispose();

  const lanternCoreGeo = makeSmoothBlob(0.024, { wSeg: 10, hSeg: 8, scaleX: 0.9, scaleY: 1.45, scaleZ: 0.9, seed: 3 });
  const lanternCore = markNamedPart(makeMesh('yard_lantern_core', lanternCoreGeo, matGlow, false));
  lanternCore.position.set(lanternX, lanternTopY - 0.125, 0);
  animGroup.add(lanternCore);
  lanternCoreGeo.dispose();

  const lanternBaseGeo = makeLatheProfile([
    [0, 0], [0.052, 0], [0.056, 0.016], [0.042, 0.026], [0, 0.026]
  ], 12);
  const lanternBase = makeMesh('yard_lantern_base', lanternBaseGeo, matIron);
  lanternBase.position.set(lanternX, lanternTopY - 0.195, 0);
  animGroup.add(lanternBase);
  lanternBaseGeo.dispose();

  // Right post asymmetric detail: Wooden Yard Plaque + Crisp Decal
  const plaqueGeo = makeRoundedBox(0.028, 0.18, 0.13, 0.006, 1, sm);
  const plaqueMesh = markNamedPart(makeMesh('yard_post_plaque', plaqueGeo, matWoodDark));
  plaqueMesh.position.set(L.spanHalf, 1.32, L.postW * 0.5 + 0.012);
  plaqueMesh.rotation.y = Math.PI * 0.5;
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matYardDecal = makeCanvasDecal('mat_yard_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#54321B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FFCA3A';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.34, 24, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('SUN DRY', w * 0.5, h * 0.78, w - 36);
  }, { width: 256, height: 256, roughness: 0.45, metalness: 0.08 });
  mountSurfaceDecal('yard_plaque_face', plaqueMesh, matYardDecal, [0.105, 0.15], {
    face: '+x',
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  // Catenary Clotheslines + Eye-Hooks
  const lineZs = L.lineCount === 3
    ? [-L.lineSpacing, 0, L.lineSpacing]
    : [-L.lineSpacing * 0.55, L.lineSpacing * 0.55];

  const hookGeo = new THREE.TorusGeometry(0.019, 0.0055, 8, 12);
  for (let li = 0; li < lineZs.length; li++) {
    const lz = lineZs[li];
    const pts = [];
    const segs = 12;
    for (let s = 0; s <= segs; s++) {
      const t = s / segs;
      const x = -L.spanHalf + t * L.spanWidth;
      pts.push([x, evalLineY(x), lz]);
    }
    const ropeGeo = makeTaperedTube(pts, L.rRope, 18, 8);
    const ropeMesh = markNamedPart(makeMesh(`clothesline_rope_${li + 1}`, ropeGeo, matRope));
    animGroup.add(ropeMesh);
    ropeGeo.dispose();

    for (const sgn of [-1, 1]) {
      const hook = makeMesh(`rope_hook_${li + 1}_${sgn < 0 ? 'l' : 'r'}`, hookGeo, matBrass);
      hook.position.set(sgn * (L.spanHalf - L.crossbarW * 0.5 - 0.008), L.lineY, lz);
      animGroup.add(hook);
    }
  }
  hookGeo.dispose();

  // Reusable Clothespin Builder
  const pegJawGeo = makeRoundedBox(0.016, 0.068, 0.012, 0.003, 1, 2.5);
  const pegSpringGeo = new THREE.TorusGeometry(0.009, 0.003, 6, 10);
  const addClothespin = (parent, name, x, y, z) => {
    const g = makeGroup(name);
    g.position.set(x, y + 0.012, z);
    g.rotation.z = (rand() - 0.5) * 0.08;
    const jawF = makeMesh(`${name}_f`, pegJawGeo, matWoodDark);
    jawF.position.set(0, 0, 0.008);
    jawF.rotation.x = -0.05;
    const jawB = makeMesh(`${name}_b`, pegJawGeo, matWoodDark);
    jawB.position.set(0, 0, -0.008);
    jawB.rotation.x = 0.05;
    const spr = makeMesh(`${name}_spr`, pegSpringGeo, matBrass);
    spr.rotation.y = Math.PI * 0.5;
    g.add(jawF, jawB, spr);
    parent.add(g);
  };

  const swayBaseRad = L.windSway * 0.42;

  // Garment 1 (Front Line): Cozy T-Shirt
  const frontZ = lineZs[lineZs.length - 1];
  const shirtX = -L.spanHalf * 0.42;
  const shirtPivot = markNamedPart(mountPivotAtLocal(
    'garment_shirt_pivot', animGroup, [shirtX, evalLineY(shirtX), frontZ],
    {
      role: 'cloth_sway', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
      limitsDeg: { x: [-35, 35] }, idleMotion: { swayAmpDeg: 11, swayHz: 0.65 }
    }
  ));
  const shirtOffset = makeOffsetGroup(shirtPivot, 'garment_shirt_offset', { rot: [swayBaseRad * 1.05, 0, 0.02] });
  const shirtBodyGeo = makeSubdividedSheet(0.42, 0.52, 0.032, {
    segX: 8, segY: 8, topWidthRatio: 0.94, bottomWidthRatio: 1.08,
    curveZ: 0.035 + L.windSway * 0.04, pleatAmp: 0.012, pleatCount: 3, centered: false
  });
  const shirtBody = markNamedPart(makeMesh('hanging_tshirt_body', shirtBodyGeo, matShirt));
  shirtOffset.add(shirtBody);
  shirtBodyGeo.dispose();

  const sleeveGeo = makeRoundedBox(0.18, 0.14, 0.048, 0.014, 1, sm, 0.86);
  for (const sgn of [-1, 1]) {
    const sleeve = makeMesh(`hanging_tshirt_sleeve_${sgn < 0 ? 'l' : 'r'}`, sleeveGeo, matShirt);
    sleeve.position.set(sgn * 0.25, -0.10, 0.008);
    sleeve.rotation.z = sgn * 0.52;
    shirtOffset.add(sleeve);
  }
  sleeveGeo.dispose();

  const collarRing = makeMesh('hanging_tshirt_collar', new THREE.TorusGeometry(0.072, 0.014, 8, 14, Math.PI), matSheet);
  collarRing.rotation.z = Math.PI;
  collarRing.position.set(0, -0.012, 0.018);
  shirtOffset.add(collarRing);

  addClothespin(shirtOffset, 'peg_shirt_l', -0.14, 0, 0);
  addClothespin(shirtOffset, 'peg_shirt_r', 0.14, 0, 0);

  // Garment 2 (Front Line): Fluffy Striped Bath Towel
  const towelX = L.spanHalf * 0.36;
  const towelPivot = markNamedPart(mountPivotAtLocal(
    'garment_towel_pivot', animGroup, [towelX, evalLineY(towelX), frontZ],
    {
      role: 'cloth_sway', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
      limitsDeg: { x: [-30, 30] }, idleMotion: { swayAmpDeg: 9, swayHz: 0.58 }
    }
  ));
  const towelOffset = makeOffsetGroup(towelPivot, 'garment_towel_offset', { rot: [swayBaseRad * 0.85, 0, -0.015] });
  const towelFoldGeo = makeRoundedBox(0.40, 0.048, 0.056, 0.020, 2, sm);
  const towelFold = makeMesh('hanging_towel_fold', towelFoldGeo, matTowel);
  towelFold.position.set(0, -0.008, 0);
  towelOffset.add(towelFold);
  towelFoldGeo.dispose();

  const towelSheetGeo = makeSubdividedSheet(0.39, 0.62, 0.028, {
    segX: 8, segY: 10, topWidthRatio: 1.0, bottomWidthRatio: 1.03,
    curveZ: 0.028 + L.windSway * 0.035, pleatAmp: 0.009, pleatCount: 3, centered: false
  });
  const towelBody = markNamedPart(makeMesh('hanging_towel_body', towelSheetGeo, matTowel));
  towelBody.position.set(0, -0.012, 0.006);
  towelOffset.add(towelBody);
  towelSheetGeo.dispose();

  const towelStripeGeo = makeRoundedBox(0.396, 0.052, 0.036, 0.006, 1, sm);
  const towelStripe = makeMesh('hanging_towel_stripe', towelStripeGeo, matSheet);
  towelStripe.position.set(0, -0.49, 0.026 + L.windSway * 0.024);
  towelOffset.add(towelStripe);
  towelStripeGeo.dispose();

  addClothespin(towelOffset, 'peg_towel_l', -0.15, 0, 0);
  addClothespin(towelOffset, 'peg_towel_r', 0.15, 0, 0);

  // Garment 3 (Middle or Rear Line): Hero Billowing Quilt / Bedsheet
  const midZ = lineZs.length === 3 ? lineZs[1] : lineZs[0];
  const sheetX = -0.08;
  const sheetPivot = markNamedPart(mountPivotAtLocal(
    'garment_sheet_pivot', animGroup, [sheetX, evalLineY(sheetX), midZ],
    {
      role: 'cloth_sway', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
      limitsDeg: { x: [-40, 40] }, idleMotion: { swayAmpDeg: 13, swayHz: 0.50 }
    }
  ));
  const sheetOffset = makeOffsetGroup(sheetPivot, 'garment_sheet_offset', { rot: [swayBaseRad * 1.15, 0, 0.01] });
  const sheetW = clamp(L.spanWidth * 0.34, 0.68, 1.05, 0.84);
  const sheetGeo = makeSubdividedSheet(sheetW, 0.92, 0.024, {
    segX: 12, segY: 12, topWidthRatio: 0.98, bottomWidthRatio: 1.06,
    curveZ: 0.065 + L.windSway * 0.08, pleatAmp: 0.018, pleatCount: 4, centered: false
  });
  const sheetMesh = markNamedPart(makeMesh('hanging_bedsheet', sheetGeo, matSheet));
  sheetOffset.add(sheetMesh);
  sheetGeo.dispose();

  const matQuiltDecal = makeCanvasDecal('mat_quilt_pattern_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.towel;
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);
    ctx2d.fillStyle = pal.accentCloth;
    for (let gy = 56; gy < h - 40; gy += 64) {
      for (let gx = 56; gx < w - 40; gx += 64) {
        ctx2d.beginPath();
        ctx2d.moveTo(gx, gy - 14);
        ctx2d.lineTo(gx + 14, gy);
        ctx2d.lineTo(gx, gy + 14);
        ctx2d.lineTo(gx - 14, gy);
        ctx2d.closePath();
        ctx2d.fill();
      }
    }
  }, { width: 256, height: 256, roughness: 0.82, metalness: 0.0 });
  mountSurfaceDecal('bedsheet_quilt_decal', sheetMesh, matQuiltDecal, [sheetW * 0.78, 0.72], {
    face: '+z',
    surfaceOffset: 0.005,
    conformToSurface: 'auto',
    parent: sheetOffset
  });

  addClothespin(sheetOffset, 'peg_sheet_l', -sheetW * 0.38, 0, 0);
  addClothespin(sheetOffset, 'peg_sheet_m', 0, 0, 0);
  addClothespin(sheetOffset, 'peg_sheet_r', sheetW * 0.38, 0, 0);

  // Pair of Cozy Hanging Socks on Middle/Back Line
  const sockXBase = L.spanHalf * 0.56;
  const sockCurve = [[0, 0, 0], [0, -0.15, 0], [0.02, -0.23, 0.02], [0.09, -0.26, 0.04]];
  const sockGeo = makeTaperedTube(sockCurve, [0.042, 0.040, 0.044, 0.036], 12, 10, { capEnds: true });
  for (let si = 0; si < 2; si++) {
    const sx = sockXBase + (si === 0 ? -0.09 : 0.09);
    const sockGrp = makeGroup(`hanging_sock_${si + 1}`);
    sockGrp.position.set(sx, evalLineY(sx), midZ);
    sockGrp.rotation.x = swayBaseRad * (0.95 + si * 0.15);
    const sockMesh = makeMesh(`sock_mesh_${si + 1}`, sockGeo, si === 0 ? matAccentCloth : matShirt);
    sockGrp.add(sockMesh);
    addClothespin(sockGrp, `peg_sock_${si + 1}`, 0, 0, 0);
    animGroup.add(sockGrp);
  }
  sockGeo.dispose();

  // Line 3 Extra Laundry (Structure Knob: lineCount === 3 -> Hanging Denim Shorts + Kitchen Apron)
  if (L.lineCount >= 3) {
    const backZ = lineZs[0];
    const denimX = -L.spanHalf * 0.35;
    const denimGrp = makeGroup('hanging_denim_shorts');
    denimGrp.position.set(denimX, evalLineY(denimX), backZ);
    denimGrp.rotation.x = swayBaseRad * 0.80;
    animGroup.add(denimGrp);

    const waistGeo = makeRoundedBox(0.38, 0.16, 0.044, 0.012, 1, sm);
    const waistMesh = markNamedPart(makeMesh('denim_waist', waistGeo, matDenim));
    waistMesh.position.set(0, -0.09, 0);
    denimGrp.add(waistMesh);
    waistGeo.dispose();

    const legGeo = makeRoundedBox(0.165, 0.24, 0.046, 0.014, 1, sm, 0.94);
    for (const sgn of [-1, 1]) {
      const legMesh = makeMesh(`denim_leg_${sgn < 0 ? 'l' : 'r'}`, legGeo, matDenim);
      legMesh.position.set(sgn * 0.095, -0.25, 0.005);
      legMesh.rotation.z = sgn * -0.06;
      denimGrp.add(legMesh);
    }
    legGeo.dispose();
    addClothespin(denimGrp, 'peg_denim_l', -0.14, 0, 0);
    addClothespin(denimGrp, 'peg_denim_r', 0.14, 0, 0);

    const apronX = L.spanHalf * 0.32;
    const apronGrp = makeGroup('hanging_garden_apron');
    apronGrp.position.set(apronX, evalLineY(apronX), backZ);
    apronGrp.rotation.x = swayBaseRad * 1.1;
    animGroup.add(apronGrp);

    const apronGeo = makeSubdividedSheet(0.40, 0.56, 0.022, {
      segX: 8, segY: 8, topWidthRatio: 0.72, bottomWidthRatio: 1.08,
      curveZ: 0.03 + L.windSway * 0.04, pleatAmp: 0.010, pleatCount: 2, centered: false
    });
    const apronMesh = markNamedPart(makeMesh('garden_apron_body', apronGeo, matAccentCloth));
    apronGrp.add(apronMesh);
    apronGeo.dispose();

    const pocketGeo = makeRoundedBox(0.18, 0.12, 0.020, 0.006, 1, sm);
    const pocketMesh = makeMesh('garden_apron_pocket', pocketGeo, matSheet);
    pocketMesh.position.set(0, -0.34, 0.026 + L.windSway * 0.018);
    apronGrp.add(pocketMesh);
    pocketGeo.dispose();

    addClothespin(apronGrp, 'peg_apron_l', -0.12, 0, 0);
    addClothespin(apronGrp, 'peg_apron_r', 0.12, 0, 0);
  }
  pegJawGeo.dispose(); pegSpringGeo.dispose();

  // Optional Ground Wicker Laundry Basket (Structure Knob: hasLaundryBasket)
  const basketX = L.spanHalf - 0.54;
  const basketZ = 0.28;
  if (L.hasLaundryBasket) {
    const basketGrp = makeGroup('wicker_laundry_basket');
    basketGrp.position.set(basketX, 0, basketZ);
    basketGrp.rotation.y = -0.35;
    animGroup.add(basketGrp);

    const basketGeo = makeLatheProfile([
      [0, 0], [L.rBasketBot, 0], [L.rBasketBot * 1.08, 0.05],
      [L.rBasketTop * 0.94, L.basketH * 0.65], [L.rBasketTop, L.basketH],
      [L.rBasketTop - 0.026, L.basketH], [L.rBasketBot - 0.02, 0.035], [0, 0.035]
    ], 18);
    const basketBody = markNamedPart(makeMesh('basket_wicker_shell', basketGeo, matWicker));
    basketGrp.add(basketBody);
    basketGeo.dispose();

    const rimGeo = new THREE.TorusGeometry(L.rBasketTop - 0.012, 0.020, 10, 22);
    const rimMesh = makeMesh('basket_wicker_rim', rimGeo, matWoodDark);
    rimMesh.rotation.x = Math.PI * 0.5;
    rimMesh.position.set(0, L.basketH, 0);
    basketGrp.add(rimMesh);
    rimGeo.dispose();

    for (const sgn of [-1, 1]) {
      const handlePts = [
        [sgn * (L.rBasketTop - 0.015), L.basketH - 0.01, -0.065],
        [sgn * (L.rBasketTop + 0.028), L.basketH + 0.055, 0],
        [sgn * (L.rBasketTop - 0.015), L.basketH - 0.01, 0.065]
      ];
      const hGeo = makeTaperedTube(handlePts, 0.014, 10, 8, { capEnds: true });
      const hMesh = makeMesh(`basket_handle_${sgn < 0 ? 'l' : 'r'}`, hGeo, matWoodDark);
      basketGrp.add(hMesh);
      hGeo.dispose();
    }

    const pileGeo = makeSmoothBlob(L.rBasketTop * 0.72, {
      wSeg: 12, hSeg: 8, amp: 0.09, freq: 2.8, scaleX: 1.02, scaleY: 0.52, scaleZ: 0.96, seed: 11
    });
    const pileMesh = markNamedPart(makeMesh('basket_laundry_pile', pileGeo, matSheet));
    pileMesh.position.set(0, L.basketH - 0.02, 0);
    basketGrp.add(pileMesh);
    pileGeo.dispose();

    const foldTowelGeo = makeRoundedBox(0.22, 0.065, 0.16, 0.024, 2, sm);
    const foldTowel1 = makeMesh('basket_folded_towel_1', foldTowelGeo, matTowel);
    foldTowel1.position.set(-0.04, L.basketH + 0.055, 0.03);
    foldTowel1.rotation.set(0.14, 0.35, -0.12);
    basketGrp.add(foldTowel1);

    const foldTowel2 = makeMesh('basket_folded_towel_2', foldTowelGeo, matShirt);
    foldTowel2.position.set(0.06, L.basketH + 0.075, -0.04);
    foldTowel2.rotation.set(-0.18, -0.45, 0.16);
    basketGrp.add(foldTowel2);
    foldTowelGeo.dispose();

    addAutoCollider(basketGrp, { name: 'col_laundry_basket', type: 'box', parentNode: animGroup, layer: 'prop' });
  }

  // Span overhead collider & Standard Sockets
  const spanColBounds = makeGroup('span_bounds_ref');
  const spanRefGeo = makeRoundedBox(L.spanWidth, 0.95, L.crossbarD, 0.02, 1, 2.0);
  const spanRefMesh = new THREE.Mesh(spanRefGeo);
  spanRefMesh.position.set(0, 1.48, 0);
  spanColBounds.add(spanRefMesh);
  addAutoCollider(spanColBounds, { name: 'col_clothesline_span', type: 'box', parentNode: animGroup, layer: 'prop' });
  spanRefGeo.dispose();

  addSocket('front_entry', animGroup, [0, 0, L.crossbarD * 0.5 + 0.35], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [basketX, 0, basketZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', animGroup, [L.spanHalf, L.crossbarY + L.crossbarH * 0.5 + 0.09, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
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