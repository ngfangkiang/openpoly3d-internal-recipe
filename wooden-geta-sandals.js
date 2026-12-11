// Asset: wooden_geta_sandals | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Traditional Japanese wooden geta sandals with sculpted hanao straps, optional tatami inlay & shrine charm.

export const meta = {
  id: 'wooden_geta_sandals',
  name: 'Wooden Geta Sandals',
  pack: 'loot_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.28,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'placeable_floor', 'customizable_colorway'],
  sceneTags: ['geta', 'sandals', 'footwear', 'japan', 'wood', 'traditional', 'loot', 'pickup', 'vinyl_chibi'],
  region: ['jp'],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'hinoki_crimson',
      options: ['hinoki_crimson', 'urushi_gold', 'burnt_cedar']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    toothHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.065,
      min: 0.045,
      max: 0.095,
      step: 0.01
    },
    toothStyle: {
      type: 'select',
      group: 'structure',
      default: 'twin_ha',
      options: ['twin_ha', 'tengu_single']
    },
    hasTatamiInlay: {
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
      min: 0.80,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Hinoki Festival Geta',
      values: { colorway: 'hinoki_crimson', accentColor: '', toothHeight: 0.065, toothStyle: 'twin_ha', hasTatamiInlay: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Low Everyday Hiyori',
      values: { colorway: 'burnt_cedar', accentColor: '', toothHeight: 0.045, toothStyle: 'twin_ha', hasTatamiInlay: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Tall Rain Ashida',
      values: { colorway: 'urushi_gold', accentColor: '', toothHeight: 0.095, toothStyle: 'twin_ha', hasTatamiInlay: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Shrine Night Geta',
      values: { colorway: 'urushi_gold', accentColor: '#00E5FF', toothHeight: 0.075, toothStyle: 'twin_ha', hasTatamiInlay: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tengu Single-Tooth Geta',
      values: { colorway: 'burnt_cedar', accentColor: '#FF3B6B', toothHeight: 0.095, toothStyle: 'tengu_single', hasTatamiInlay: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'lacquered_bento_box',
    'paper_wagasa_umbrella',
    'shrine_omamori_charm',
    'bamboo_tea_whisk_set'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferPropVfxRoleProfile,
    makeGroup, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['hinoki_crimson', 'urushi_gold', 'burnt_cedar'], 'hinoki_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const toothHeight = clamp(options.toothHeight, 0.045, 0.095, 0.065);
  const toothStyle = pick(options.toothStyle, ['twin_ha', 'tengu_single'], 'twin_ha');
  const hasTatamiInlay = options.hasTatamiInlay !== undefined ? Boolean(options.hasTatamiInlay) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, toothHeight, toothStyle, hasTatamiInlay, nightMode, scale: S
  });

  inferPropVfxRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags
  });

  const PALETTES = {
    hinoki_crimson: { wood: '#C89660', woodDark: '#8F6238', hanao: '#B92E3A', hanaoTrim: '#E2B454', tatami: '#D6C287', rubber: '#2D3138', brass: '#D4A24C', charm: '#FF9E2C', lacquerRough: 0.72 },
    urushi_gold:    { wood: '#262124', woodDark: '#191618', hanao: '#2B4C8C', hanaoTrim: '#E6B84C', tatami: '#CBB77E', rubber: '#1F2228', brass: '#E2B652', charm: '#00E5FF', lacquerRough: 0.36 },
    burnt_cedar:    { wood: '#5B3E2B', woodDark: '#3E291C', hanao: '#2F6F4E', hanaoTrim: '#D9A959', tatami: '#C9B47A', rubber: '#26282E', brass: '#B98C46', charm: '#FF3B6B', lacquerRough: 0.76 }
  };
  const pal = PALETTES[colorway] || PALETTES.hinoki_crimson;
  const charmHex = resolveHex(accentColor, pal.charm);

  const L = strictLayout({
    S,
    daiW: 0.142 * S,
    daiL: 0.304 * S,
    daiH: 0.034 * S,
    toothH: toothHeight * S,
    toothD: (toothStyle === 'tengu_single' ? 0.044 : 0.032) * S,
    shoeH: 0.009 * S,
    deckTopY: (toothHeight + 0.034) * S,
    pairHalfX: 0.104 * S,
    tatamiH: 0.010 * S,
    knotY: (toothHeight + 0.034 + 0.048) * S
  });

  const matWood = makeMat('mat_geta_wood', 'wood_natural', {
    color: pal.wood,
    roughness: pal.lacquerRough,
    metalness: 0.03,
    hdrClearcoat: colorway === 'urushi_gold' ? 0.65 : 0.0
  });
  const matWoodDark = makeMat('mat_geta_wood_dark', 'wood_natural', {
    color: pal.woodDark,
    roughness: Math.min(0.84, pal.lacquerRough + 0.08),
    metalness: 0.02
  });
  const matHanao = makeMat('mat_geta_hanao', 'cloth_accent', {
    color: pal.hanao,
    roughness: 0.78,
    metalness: 0.02,
    microKind: 'cloth_fold'
  });
  const matHanaoTrim = makeMat('mat_geta_hanao_trim', 'cloth_accent', {
    color: pal.hanaoTrim,
    roughness: 0.66,
    metalness: 0.06,
    microKind: 'cloth_fold'
  });
  const matTatami = makeMat('mat_geta_tatami', 'secondary_trim', {
    color: pal.tatami,
    roughness: 0.88,
    metalness: 0.0,
    microKind: 'woven_basket'
  });
  const matRubber = makeMat('mat_geta_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.90,
    metalness: 0.02,
    microKind: 'rubber'
  });
  const matBrass = makeMat('mat_geta_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matCharm = makeMat('mat_geta_charm', 'emissive_core', {
    color: charmHex,
    roughness: 0.12,
    metalness: 0.10,
    emissive: charmHex,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: charmHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: charmHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.hinoki_crimson;
    const cHex = rHex(applied.accentColor, p.charm);
    if (matByName.mat_geta_wood) {
      matByName.mat_geta_wood.color.set(p.wood);
      setBasePbr(matByName.mat_geta_wood, { roughness: p.lacquerRough });
    }
    if (matByName.mat_geta_wood_dark) matByName.mat_geta_wood_dark.color.set(p.woodDark);
    if (matByName.mat_geta_hanao) matByName.mat_geta_hanao.color.set(p.hanao);
    if (matByName.mat_geta_hanao_trim) matByName.mat_geta_hanao_trim.color.set(p.hanaoTrim);
    if (matByName.mat_geta_tatami) matByName.mat_geta_tatami.color.set(p.tatami);
    if (matByName.mat_geta_brass) matByName.mat_geta_brass.color.set(p.brass);
    if (matByName.mat_geta_charm) {
      matByName.mat_geta_charm.color.set(cHex);
      setDayEmissive(matByName.mat_geta_charm, cHex, 0.22);
      setNightEmissive(matByName.mat_geta_charm, cHex, 1.45);
    }
  });

  const matCrestDecal = makeCanvasDecal('mat_geta_kamon_decal', (ctx2d, w, h) => {
    const cx = w * 0.5, cy = h * 0.5, rOuter = w * 0.44;
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#2A1D15';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#E2B454';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter * 0.84, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#E2B454';
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2 - Math.PI * 0.5;
      ctx2d.beginPath();
      ctx2d.arc(cx + Math.cos(a) * rOuter * 0.36, cy + Math.sin(a) * rOuter * 0.36, rOuter * 0.18, 0, Math.PI * 2);
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#B92E3A';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter * 0.15, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.42, metalness: 0.20 });

  const makeFootContour = (inset) => {
    const hwFront = L.daiW * 0.50 - inset;
    const hwMid = L.daiW * 0.48 - inset;
    const hwHeel = L.daiW * 0.43 - inset;
    const hl = L.daiL * 0.50 - inset;
    return [
      [-hwHeel, -hl],
      [hwHeel, -hl],
      [hwMid, -hl * 0.10],
      [hwFront, hl * 0.58],
      [hwFront * 0.84, hl],
      [-hwFront * 0.84, hl],
      [-hwFront, hl * 0.58],
      [-hwMid, -hl * 0.10]
    ];
  };

  const daiGeo = makeBeveledExtrude(makeFootContour(0), L.daiH, 0.0055 * S, {
    axis: 'y', cornerRadius: 0.024 * S, cornerSegments: 4, bevelSegments: 2
  });
  const tatamiGeo = hasTatamiInlay
    ? makeBeveledExtrude(makeFootContour(0.013 * S), L.tatamiH, 0.0025 * S, {
        axis: 'y', cornerRadius: 0.016 * S, cornerSegments: 4, bevelSegments: 1
      })
    : null;
  const heriGeo = hasTatamiInlay
    ? makeBeveledExtrude(makeFootContour(0.008 * S), 0.007 * S, 0.002 * S, {
        axis: 'y', cornerRadius: 0.018 * S, cornerSegments: 4, bevelSegments: 1
      })
    : null;

  const rivetGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);
  const grommetGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0.005 * S, 0], [0.012 * S, 0], [0.012 * S, 0.006 * S], [0.005 * S, 0.006 * S]
  ], 10));

  const sandalDefs = [
    { side: 'l', sgn: 1, posX: L.pairHalfX, posZ: 0.016 * S, rotY: 0.10 },
    { side: 'r', sgn: -1, posX: -L.pairHalfX, posZ: -0.014 * S, rotY: -0.07 }
  ];

  for (const cfg of sandalDefs) {
    const { side, sgn } = cfg;
    const sandalGrp = markNamedPart(makeGroup(`geta_sandal_${side}`));
    sandalGrp.position.set(cfg.posX, 0, cfg.posZ);
    sandalGrp.rotation.y = cfg.rotY;
    animGroup.add(sandalGrp);

    // 1. Primary Wooden Footboard (Dai)
    const daiMesh = markNamedPart(makeMesh(`geta_dai_${side}`, daiGeo, matWood));
    daiMesh.position.set(0, L.toothH + L.daiH * 0.5, 0);
    sandalGrp.add(daiMesh);

    // Heel Brass Cap & Rivets (Back 3/4 craft detail)
    const heelCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.daiW * 0.62, L.daiH * 0.68, 0.014 * S, 0.004 * S, 2, 2.4));
    const heelCap = makeMesh(`geta_heel_cap_${side}`, heelCapGeo, matBrass);
    heelCap.position.set(0, L.toothH + L.daiH * 0.46, -L.daiL * 0.50 + 0.002 * S);
    sandalGrp.add(heelCap);
    heelCapGeo.dispose();

    for (const rx of [-1, 1]) {
      const rv = makeMesh(`geta_heel_rivet_${side}_${rx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
      rv.position.set(rx * L.daiW * 0.22, L.toothH + L.daiH * 0.48, -L.daiL * 0.50 - 0.004 * S);
      sandalGrp.add(rv);
    }

    // 2. Wooden Teeth (Ha) & Anti-Slip Rubber Wear Pads
    if (toothStyle === 'twin_ha') {
      const toothZPositions = [
        { tag: 'f', z: L.daiL * 0.25 },
        { tag: 'b', z: -L.daiL * 0.27 }
      ];
      const haGeo = makeRoundedBox(L.daiW * 0.88, L.toothH + 0.006 * S, L.toothD, 0.005 * S, 2, 2.35, 1.08);
      const shoeGeo = makeRoundedBox(L.daiW * 0.84, L.shoeH, L.toothD * 0.92, 0.003 * S, 1, 2.4);
      const tenonGeo = makeRoundedBox(L.daiW * 0.82, 0.014 * S, L.toothD + 0.012 * S, 0.004 * S, 2, 2.4);

      for (const tp of toothZPositions) {
        const ha = markNamedPart(makeMesh(`geta_ha_${tp.tag}_${side}`, haGeo, matWoodDark));
        ha.position.set(0, L.shoeH * 0.65 + (L.toothH + 0.006 * S) * 0.5, tp.z);
        sandalGrp.add(ha);

        const shoe = makeMesh(`geta_wear_pad_${tp.tag}_${side}`, shoeGeo, matRubber);
        shoe.position.set(0, L.shoeH * 0.5, tp.z);
        sandalGrp.add(shoe);

        const tenon = makeMesh(`geta_tenon_${tp.tag}_${side}`, tenonGeo, matWoodDark);
        tenon.position.set(0, L.toothH - 0.003 * S, tp.z);
        sandalGrp.add(tenon);
      }
      haGeo.dispose(); shoeGeo.dispose(); tenonGeo.dispose();
    } else {
      const tenguGeo = makeRoundedBox(L.daiW * 0.90, L.toothH + 0.008 * S, L.toothD, 0.006 * S, 2, 2.35, 1.12);
      const tenguTooth = markNamedPart(makeMesh(`geta_tengu_ha_${side}`, tenguGeo, matWoodDark));
      tenguTooth.position.set(0, L.shoeH * 0.65 + (L.toothH + 0.008 * S) * 0.5, -0.010 * S);
      sandalGrp.add(tenguTooth);
      tenguGeo.dispose();

      const shoeGeo = makeRoundedBox(L.daiW * 0.86, L.shoeH, L.toothD * 0.94, 0.003 * S, 1, 2.4);
      const shoe = makeMesh(`geta_tengu_pad_${side}`, shoeGeo, matRubber);
      shoe.position.set(0, L.shoeH * 0.5, -0.010 * S);
      sandalGrp.add(shoe);
      shoeGeo.dispose();

      const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.daiW * 0.93, 0.016 * S, L.toothD + 0.008 * S, 0.004 * S, 2, 2.5));
      const band = makeMesh(`geta_tengu_band_${side}`, bandGeo, matBrass);
      band.position.set(0, L.toothH - 0.010 * S, -0.010 * S);
      sandalGrp.add(band);
      bandGeo.dispose();

      for (const [gTag, gz] of [['f', 0.082 * S], ['b', -0.098 * S]]) {
        makeStrutBetween(
          `geta_tengu_brace_${gTag}_${side}`,
          [0, L.toothH * 0.45, -0.010 * S],
          [0, L.toothH + 0.004 * S, gz],
          [0.012 * S, 0.010 * S],
          matWoodDark,
          { embed: 0.008 * S, radialSeg: 8, parent: sandalGrp }
        );
      }
    }

    // 3. Top Footbed Surface (Tatami Inlay OR Carved Bare-Wood Toe Lip) + Kamon Heel Stamp
    let decalHost = daiMesh;
    if (hasTatamiInlay && tatamiGeo && heriGeo) {
      const heriMesh = makeMesh(`geta_heri_trim_${side}`, heriGeo, matHanao);
      heriMesh.position.set(0, L.deckTopY + 0.0015 * S, 0);
      sandalGrp.add(heriMesh);

      const tatamiMesh = markNamedPart(makeMesh(`geta_tatami_mat_${side}`, tatamiGeo, matTatami));
      tatamiMesh.position.set(0, L.deckTopY + L.tatamiH * 0.5 - 0.002 * S, 0);
      sandalGrp.add(tatamiMesh);
      decalHost = tatamiMesh;
    } else {
      const toeLipGeo = makeRoundedBox(L.daiW * 0.72, 0.008 * S, 0.016 * S, 0.004 * S, 2, 2.4);
      const toeLip = makeMesh(`geta_toe_lip_${side}`, toeLipGeo, matWoodDark);
      toeLip.position.set(0, L.deckTopY + 0.002 * S, L.daiL * 0.41);
      sandalGrp.add(toeLip);
      toeLipGeo.dispose();
    }

    mountSurfaceDecal(`geta_heel_kamon_${side}`, decalHost, matCrestDecal, [0.056 * S, 0.056 * S], {
      face: '+y',
      shape: 'circle',
      surfaceOffset: 0.0045 * S,
      offsetUV: [0, 0.088 * S],
      parent: sandalGrp
    });

    // 4. Sculpted Y-Shaped Hanao Brocade Straps & Underside Grommets
    const bigToeX = -sgn * 0.011 * S;
    const frontHoleZ = L.daiL * 0.26;
    const knotZ = L.daiL * 0.20;
    const rearAnchorZ = -L.daiL * 0.14;
    const strapTopY = L.deckTopY + (hasTatamiInlay ? L.tatamiH : 0.002 * S);

    // Front Maetsubo Toe-Post
    const toePostPts = [
      [bigToeX, L.toothH - 0.002 * S, frontHoleZ],
      [bigToeX, strapTopY + 0.018 * S, frontHoleZ - 0.008 * S],
      [bigToeX, L.knotY, knotZ]
    ];
    const toePostGeo = makeTaperedTube(toePostPts, [0.009 * S, 0.011 * S, 0.012 * S], 10, 8);
    sandalGrp.add(markNamedPart(makeMesh(`geta_maetsubo_${side}`, toePostGeo, matHanaoTrim)));
    toePostGeo.dispose();

    // Central Y-Knot Collar & Brass Keeper Ring
    const knotGeo = makeRoundedBox(0.032 * S, 0.022 * S, 0.032 * S, 0.009 * S, 2, 2.3);
    const knotMesh = makeMesh(`geta_hanao_knot_${side}`, knotGeo, matHanao);
    knotMesh.position.set(bigToeX, L.knotY + 0.002 * S, knotZ - 0.004 * S);
    sandalGrp.add(knotMesh);
    knotGeo.dispose();

    const keeperGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(0.013 * S, 0.0038 * S, 8, 14));
    const keeperMesh = makeMesh(`geta_knot_ring_${side}`, keeperGeo, matBrass);
    keeperMesh.rotation.x = Math.PI * 0.42;
    keeperMesh.position.set(bigToeX, L.knotY - 0.010 * S, knotZ + 0.005 * S);
    sandalGrp.add(keeperMesh);
    keeperGeo.dispose();

    // Underside Front Grommet
    const frontGrom = makeMesh(`geta_grommet_f_${side}`, grommetGeo, matBrass);
    frontGrom.position.set(bigToeX, L.toothH - 0.004 * S, frontHoleZ);
    sandalGrp.add(frontGrom);

    // Left & Right Arched Padded Hanao Side Straps
    for (const stSide of [-1, 1]) {
      const stTag = stSide > 0 ? 'in' : 'out';
      const anchorX = stSide * L.daiW * 0.40;
      const archMidX = bigToeX * 0.35 + anchorX * 0.65;
      const archMidZ = (knotZ + rearAnchorZ) * 0.5 + 0.018 * S;
      const archPeakY = L.knotY + 0.016 * S;

      const strapPts = [
        [bigToeX + stSide * 0.006 * S, L.knotY + 0.002 * S, knotZ - 0.004 * S],
        [bigToeX * 0.55 + anchorX * 0.45, archPeakY, knotZ * 0.65 + rearAnchorZ * 0.35],
        [archMidX, archPeakY - 0.004 * S, archMidZ],
        [anchorX * 0.96, strapTopY + 0.024 * S, rearAnchorZ + 0.022 * S],
        [anchorX, L.toothH - 0.002 * S, rearAnchorZ]
      ];
      const strapGeo = makeTaperedTube(
        strapPts,
        [0.012 * S, 0.017 * S, 0.018 * S, 0.014 * S, 0.010 * S],
        16,
        10,
        { profile: 'ribbon', aspect: 0.62, normalHint: [0, 1, 0] }
      );
      sandalGrp.add(markNamedPart(makeMesh(`geta_hanao_${stTag}_${side}`, strapGeo, matHanao)));
      strapGeo.dispose();

      // Brocade Contrast Wrap Band on Strap Arch
      const wrapPts = [
        [bigToeX * 0.55 + anchorX * 0.45, archPeakY + 0.001 * S, knotZ * 0.65 + rearAnchorZ * 0.35],
        [archMidX, archPeakY - 0.003 * S, archMidZ]
      ];
      const wrapGeo = makeTaperedTube(wrapPts, [0.019 * S, 0.019 * S], 6, 10, {
        profile: 'ribbon', aspect: 0.64, normalHint: [0, 1, 0]
      });
      sandalGrp.add(makeMesh(`geta_hanao_band_${stTag}_${side}`, wrapGeo, matHanaoTrim));
      wrapGeo.dispose();

      // Underside Rear Grommet
      const rearGrom = makeMesh(`geta_grommet_${stTag}_${side}`, grommetGeo, matBrass);
      rearGrom.position.set(anchorX, L.toothH - 0.004 * S, rearAnchorZ);
      sandalGrp.add(rearGrom);
    }

    // 5. Hero Asymmetry: Shrine Bell & Glowing Magatama Spirit Bead on Left Sandal Outer Strap
    if (side === 'l') {
      const charmX = L.daiW * 0.44;
      const charmZ = rearAnchorZ + 0.024 * S;
      const cordPts = [
        [L.daiW * 0.38, strapTopY + 0.022 * S, rearAnchorZ + 0.016 * S],
        [charmX + 0.012 * S, strapTopY + 0.014 * S, charmZ + 0.004 * S],
        [charmX + 0.016 * S, strapTopY + 0.008 * S, charmZ + 0.018 * S]
      ];
      const cordGeo = makeTaperedTube(cordPts, [0.0045 * S, 0.0042 * S, 0.0038 * S], 8, 6);
      sandalGrp.add(makeMesh('geta_charm_cord_l', cordGeo, matHanaoTrim));
      cordGeo.dispose();

      const bellGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.009 * S, 0.002 * S], [0.014 * S, 0.010 * S],
        [0.013 * S, 0.020 * S], [0.006 * S, 0.026 * S], [0, 0.028 * S]
      ], 12));
      const bellMesh = markNamedPart(makeMesh('geta_shrine_bell_l', bellGeo, matBrass));
      bellMesh.position.set(charmX + 0.010 * S, strapTopY - 0.004 * S, charmZ + 0.002 * S);
      bellMesh.rotation.z = -0.35;
      sandalGrp.add(bellMesh);
      bellGeo.dispose();

      const rBead = 0.013 * S;
      const beadGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(rBead, 0)));
      const beadMesh = markNamedPart(makeMesh('geta_spirit_charm_bead_l', beadGeo, matCharm, false));
      beadMesh.position.set(charmX + 0.016 * S, strapTopY + 0.008 * S, charmZ + 0.022 * S);
      beadMesh.rotation.set(0.3, 0.5, 0.2);
      sandalGrp.add(beadMesh);
      beadGeo.dispose();
    }
  }

  daiGeo.dispose();
  if (tatamiGeo) tatamiGeo.dispose();
  if (heriGeo) heriGeo.dispose();
  rivetGeo.dispose();
  grommetGeo.dispose();

  addSocket('pickup_center', animGroup, [0, L.deckTopY * 0.72, 0], [0, 0, 0], { provides: 'pickup' });
  addAutoCollider(animGroup, { name: 'col_geta_pair', type: 'box', parentNode: animGroup, layer: 'pickup' });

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