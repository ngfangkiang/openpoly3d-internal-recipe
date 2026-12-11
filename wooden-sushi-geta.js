// Asset: wooden_sushi_geta | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Traditional Japanese hinoki sushi geta platter with twin mortise feet, bamboo sasa leaf,
// curated nigiri/maki sushi assortment, glazed shoyu dish, wasabi/gari, and resting chopsticks.

export const meta = {
  id: 'wooden_sushi_geta',
  name: 'Wooden Sushi Geta',
  pack: 'food_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.34,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'consumable_food', 'tabletop_prop', 'customizable_colorway'],
  sceneTags: ['sushi', 'geta', 'japanese', 'food', 'wood', 'platter', 'culinary', 'vinyl_chibi'],
  region: ['east_asia'],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center grab/pickup anchor for carrying or serving the sushi geta',
    top_stack: 'Top center of the wooden deck for stacking extra dishes or sake cups'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'hinoki_cypress',
      options: ['hinoki_cypress', 'charred_cedar', 'lacquer_crimson']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boardWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.48,
      min: 0.38,
      max: 0.58,
      step: 0.02
    },
    sushiCount: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 0,
      max: 4,
      step: 1
    },
    hasSidesAndChopsticks: {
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
      label: 'Hinoki Omakase Geta',
      values: { colorway: 'hinoki_cypress', accentColor: '', boardWidth: 0.48, sushiCount: 3, hasSidesAndChopsticks: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Bare Artisanal Geta',
      values: { colorway: 'hinoki_cypress', accentColor: '', boardWidth: 0.38, sushiCount: 0, hasSidesAndChopsticks: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Feast Platter',
      values: { colorway: 'lacquer_crimson', accentColor: '', boardWidth: 0.58, sushiCount: 4, hasSidesAndChopsticks: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Izakaya Night Set',
      values: { colorway: 'charred_cedar', accentColor: '#FF9E2C', boardWidth: 0.50, sushiCount: 3, hasSidesAndChopsticks: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Minimalist Maki Board',
      values: { colorway: 'charred_cedar', accentColor: '#E6B84C', boardWidth: 0.44, sushiCount: 2, hasSidesAndChopsticks: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'ceramic_sake_tokkuri_set',
    'bamboo_steamer_dumplings',
    'lacquer_ramen_bowl',
    'matcha_tea_whisk_set'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeSubdividedSheet, makeSmoothBlob, makeCurvedPatch, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['hinoki_cypress', 'charred_cedar', 'lacquer_crimson'], 'hinoki_cypress');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boardWidth = clamp(options.boardWidth, 0.38, 0.58, 0.48);
  const sushiCount = clampInt(options.sushiCount, 0, 4, 3);
  const hasSidesAndChopsticks = options.hasSidesAndChopsticks !== undefined ? Boolean(options.hasSidesAndChopsticks) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, boardWidth, sushiCount, hasSidesAndChopsticks, nightMode, scale: S
  });

  const roleProfile = inferPropVfxRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags
  });

  const PALETTES = {
    hinoki_cypress:  { wood: '#D9B382', woodDark: '#A67A4B', cleat: '#B98A56', ceramic: '#2D3A4A', accent: '#FF9E2C', leaf: '#3B7A47' },
    charred_cedar:   { wood: '#5A4132', woodDark: '#3B2A20', cleat: '#2D221C', ceramic: '#EAE2D2', accent: '#E6B84C', leaf: '#2E6B3E' },
    lacquer_crimson: { wood: '#9E2A2B', woodDark: '#261C1A', cleat: '#1E1818', ceramic: '#F5EFE2', accent: '#F2B83B', leaf: '#3F864E' }
  };
  const pal = PALETTES[colorway] || PALETTES.hinoki_cypress;
  const accentHex = resolveHex(accentColor, pal.accent);

  const boardW = boardWidth * S;
  const boardD = 0.28 * S;
  const footPadH = 0.008 * S;
  const footH = 0.046 * S;
  const deckH = 0.028 * S;
  const deckBotY = footPadH + footH - 0.004 * S;
  const deckTopY = deckBotY + deckH;
  const footOffsetX = boardW * 0.30;
  const footW = 0.036 * S;
  const footD = boardD * 0.84;
  const rDish = Math.min(0.050 * S, boardW * 0.11);

  const L = strictLayout({
    S, boardW, boardD, footPadH, footH, deckH, deckBotY, deckTopY,
    footOffsetX, footW, footD, rDish, sushiCount
  });

  const matWood = makeMat('mat_geta_wood', 'wood_natural', {
    color: pal.wood, roughness: colorway === 'lacquer_crimson' ? 0.36 : 0.72, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matWoodDark = makeMat('mat_geta_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.76, metalness: 0.02
  });
  const matCleat = makeMat('mat_geta_cleat', 'wood_natural', {
    color: pal.cleat, roughness: colorway === 'lacquer_crimson' ? 0.32 : 0.68, metalness: 0.03
  });
  const matFootPad = makeMat('mat_geta_foot_pad', 'secondary_trim', {
    color: '#2B2E33', roughness: 0.86, metalness: 0.04, microKind: 'rubber'
  });
  const matBrass = makeMat('mat_geta_brass', 'metal_hardware', {
    color: '#D4A24C', roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
  });
  const matLeaf = makeMat('mat_sasa_leaf', 'cloth_accent', {
    color: pal.leaf, roughness: 0.44, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matRice = makeMat('mat_sushi_rice', 'organic_skin', {
    color: '#FAF4E8', roughness: 0.76, metalness: 0.0
  });
  const matSalmon = makeMat('mat_sushi_salmon', 'organic_skin', {
    color: '#F26B43', roughness: 0.16, metalness: 0.04
  });
  const matSalmonStripe = makeMat('mat_salmon_stripe', 'organic_skin', {
    color: '#FFD8C4', roughness: 0.24, metalness: 0.02
  });
  const matTuna = makeMat('mat_sushi_tuna', 'organic_skin', {
    color: '#B82532', roughness: 0.14, metalness: 0.04
  });
  const matTamago = makeMat('mat_sushi_tamago', 'organic_skin', {
    color: '#F2C14E', roughness: 0.40, metalness: 0.02
  });
  const matNori = makeMat('mat_sushi_nori', 'cloth_accent', {
    color: '#1E2D24', roughness: 0.84, metalness: 0.0
  });
  const matCeramic = makeMat('mat_ceramic_dish', 'primary_surface', {
    color: pal.ceramic, roughness: 0.22, metalness: 0.06
  });
  const matSoy = makeMat('mat_soy_sauce', 'primary_surface', {
    color: '#24110A', roughness: 0.08, metalness: 0.05
  });
  const matWasabi = makeMat('mat_wasabi', 'organic_skin', {
    color: '#7FB04B', roughness: 0.78, metalness: 0.0
  });
  const matGinger = makeMat('mat_gari_ginger', 'organic_skin', {
    color: '#F5B8B4', roughness: 0.32, metalness: 0.02
  });
  const matAccentBead = makeMat('mat_geta_accent_bead', 'emissive_core', {
    color: accentHex, roughness: 0.14, metalness: 0.12,
    emissive: accentHex, emissiveIntensity: nightMode ? 1.30 : 0.15,
    dayEmissive: accentHex, dayEmissiveIntensity: 0.15,
    nightEmissive: accentHex, nightEmissiveIntensity: 1.30,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.hinoki_cypress;
    const aHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_geta_wood) matByName.mat_geta_wood.color.set(p.wood);
    if (matByName.mat_geta_wood_dark) matByName.mat_geta_wood_dark.color.set(p.woodDark);
    if (matByName.mat_geta_cleat) matByName.mat_geta_cleat.color.set(p.cleat);
    if (matByName.mat_ceramic_dish) matByName.mat_ceramic_dish.color.set(p.ceramic);
    if (matByName.mat_sasa_leaf) matByName.mat_sasa_leaf.color.set(p.leaf);
    if (matByName.mat_geta_accent_bead) {
      matByName.mat_geta_accent_bead.color.set(aHex);
      setDayEmissive(matByName.mat_geta_accent_bead, aHex, 0.15);
      setNightEmissive(matByName.mat_geta_accent_bead, aHex, 1.30);
    }
  });

  const deckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boardW, L.deckH, L.boardD, 0.008 * S, 2, 2.35));
  const deckMesh = markNamedPart(makeMesh('geta_deck_plank', deckGeo, matWood));
  deckMesh.position.set(0, L.deckBotY + L.deckH * 0.5, 0);
  animGroup.add(deckMesh);
  deckGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.footW, L.footH, L.footD, 0.006 * S, 2, 2.4, 0.86));
  const footPadGeo = makeRoundedBox(L.footW * 1.06, L.footPadH, L.footD * 0.96, 0.003 * S, 1, 2.6);
  const cleatGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, L.deckH + 0.008 * S, L.boardD + 0.006 * S, 0.005 * S, 2, 2.4));
  const studGeo = new THREE.SphereGeometry(0.007 * S, 8, 6);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const foot = markNamedPart(makeMesh(`geta_foot_${tag}`, footGeo, matWoodDark));
    foot.position.set(sx * L.footOffsetX, L.footPadH + L.footH * 0.5, 0);
    animGroup.add(foot);

    const pad = makeMesh(`geta_foot_pad_${tag}`, footPadGeo, matFootPad);
    pad.position.set(sx * L.footOffsetX, L.footPadH * 0.5, 0);
    animGroup.add(pad);

    const cleat = markNamedPart(makeMesh(`geta_side_cleat_${tag}`, cleatGeo, matCleat));
    cleat.position.set(sx * (L.boardW * 0.5 - 0.007 * S), L.deckBotY + L.deckH * 0.5, 0);
    animGroup.add(cleat);

    const accentStud = makeMesh(`geta_accent_stud_${tag}`, studGeo, matAccentBead, false);
    accentStud.position.set(sx * (L.boardW * 0.5 - 0.007 * S), L.deckBotY + L.deckH * 0.5, L.boardD * 0.5 + 0.005 * S);
    animGroup.add(accentStud);
  }
  footGeo.dispose(); footPadGeo.dispose(); cleatGeo.dispose(); studGeo.dispose();

  const battenLen = L.footOffsetX * 2 - L.footW * 0.35;
  const battenGeo = makeRoundedBox(battenLen, 0.015 * S, 0.022 * S, 0.004 * S, 1, 2.5);
  for (const sz of [-1, 1]) {
    const batten = makeMesh(`geta_cross_batten_${sz > 0 ? 'f' : 'b'}`, battenGeo, matWoodDark);
    batten.position.set(0, L.deckBotY - 0.005 * S, sz * L.boardD * 0.24);
    animGroup.add(batten);
  }
  battenGeo.dispose();

  const pegGeo = new THREE.CylinderGeometry(0.0055 * S, 0.0055 * S, 0.009 * S, 8);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const peg = makeMesh(`geta_joinery_peg_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pegGeo, matBrass);
      peg.position.set(sx * L.footOffsetX, L.deckTopY - 0.001 * S, sz * L.boardD * 0.34);
      animGroup.add(peg);
    }
  }
  pegGeo.dispose();

  const matHankoDecal = makeCanvasDecal('mat_geta_hanko_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#8F2424';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#F2C14E';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('OMAKASE', w * 0.5, h * 0.52, w - 28);
  }, { width: 192, height: 64, roughness: 0.42, metalness: 0.12 });
  mountSurfaceDecal('geta_front_hanko', deckMesh, matHankoDecal, [0.095 * S, L.deckH * 0.72], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0042 * S,
    parent: animGroup
  });

  const leafCenterX = hasSidesAndChopsticks ? -L.boardW * 0.10 : 0;
  const leafCenterZ = hasSidesAndChopsticks ? -L.boardD * 0.06 : 0;
  const leafW = hasSidesAndChopsticks ? L.boardW * 0.54 : L.boardW * 0.68;
  const leafD = L.boardD * 0.62;
  const leafGeo = makeSubdividedSheet(leafW, leafD, 0.003 * S, {
    segX: 8, segY: 6, topWidthRatio: 0.86, bottomWidthRatio: 0.90, curveZ: 0.004 * S, pleatAmp: 0.0015 * S, pleatCount: 4, centered: true
  });
  const leafMesh = markNamedPart(makeMesh('geta_sasa_leaf', leafGeo, matLeaf));
  leafMesh.rotation.x = -Math.PI * 0.5;
  leafMesh.rotation.z = 0.05;
  leafMesh.position.set(leafCenterX, L.deckTopY + 0.002 * S, leafCenterZ);
  animGroup.add(leafMesh);
  leafGeo.dispose();

  const stemGeo = makeTaperedTube([
    [leafCenterX - leafW * 0.48, L.deckTopY + 0.004 * S, leafCenterZ + 0.008 * S],
    [leafCenterX, L.deckTopY + 0.0045 * S, leafCenterZ],
    [leafCenterX + leafW * 0.48, L.deckTopY + 0.004 * S, leafCenterZ - 0.008 * S]
  ], [0.0025 * S, 0.003 * S, 0.0018 * S], 8, 6);
  animGroup.add(makeMesh('geta_sasa_leaf_midrib', stemGeo, matLeaf));
  stemGeo.dispose();

  if (L.sushiCount > 0) {
    const spanMinX = hasSidesAndChopsticks ? -L.boardW * 0.34 : -L.boardW * 0.30;
    const spanMaxX = hasSidesAndChopsticks ? L.boardW * 0.12 : L.boardW * 0.30;
    const stepX = L.sushiCount > 1 ? (spanMaxX - spanMinX) / (L.sushiCount - 1) : 0;
    const fitScale = L.sushiCount > 1 ? Math.min(1.0, (stepX * 0.84) / (0.054 * S)) : 1.0;

    const riceW = 0.044 * S * fitScale;
    const riceH = 0.026 * S * fitScale;
    const riceD = 0.086 * S * fitScale;
    const riceGeo = makeRoundedBox(riceW, riceH, riceD, 0.011 * S * fitScale, 2, 2.2);
    const fishGeo = makeCurvedPatch(riceW * 1.18, riceD * 1.14, 0.009 * S * fitScale, 0.38, 0.16, { segX: 8, segY: 8, oval: 0.32 });
    const tamagoGeo = bakeConvexEdgeHighlight(makeRoundedBox(riceW * 1.08, 0.016 * S * fitScale, riceD * 1.06, 0.004 * S * fitScale, 1, 2.5));
    const noriBandGeo = makeRoundedBox(riceW * 1.14, riceH + 0.020 * S * fitScale, 0.022 * S * fitScale, 0.003 * S * fitScale, 1, 2.6);

    const rMaki = 0.026 * S * fitScale;
    const makiH = 0.036 * S * fitScale;
    const makiNoriGeo = makeLatheProfile([[0, 0], [rMaki, 0], [rMaki, makiH], [0, makiH]], 14);
    const makiRiceGeo = makeLatheProfile([[0, 0.002 * S], [rMaki * 0.86, 0.002 * S], [rMaki * 0.86, makiH + 0.003 * S], [0, makiH + 0.003 * S]], 12);
    const makiCoreGeo = makeLatheProfile([[0, 0.004 * S], [rMaki * 0.42, 0.004 * S], [rMaki * 0.42, makiH + 0.006 * S], [0, makiH + 0.006 * S]], 10);

    for (let i = 0; i < L.sushiCount; i++) {
      const px = L.sushiCount === 1 ? (spanMinX + spanMaxX) * 0.5 : spanMinX + i * stepX;
      const pz = leafCenterZ + (rand() - 0.5) * 0.012 * S;
      const yaw = (rand() - 0.5) * 0.14;
      const kind = i % 4;

      if (kind === 3) {
        const makiGroup = new THREE.Group();
        makiGroup.position.set(px, L.deckTopY + 0.002 * S, pz);
        makiGroup.rotation.y = yaw;
        makiGroup.add(markNamedPart(makeMesh(`sushi_maki_nori_${i + 1}`, makiNoriGeo, matNori)));
        makiGroup.add(makeMesh(`sushi_maki_rice_${i + 1}`, makiRiceGeo, matRice));
        makiGroup.add(makeMesh(`sushi_maki_core_${i + 1}`, makiCoreGeo, matSalmon));
        animGroup.add(makiGroup);
      } else {
        const nigiriGroup = new THREE.Group();
        nigiriGroup.position.set(px, L.deckTopY + 0.002 * S, pz);
        nigiriGroup.rotation.y = yaw;

        const rice = markNamedPart(makeMesh(`sushi_rice_${i + 1}`, riceGeo, matRice));
        rice.position.set(0, riceH * 0.5, 0);
        nigiriGroup.add(rice);

        if (kind === 0) {
          const salmon = makeMesh(`sushi_salmon_neta_${i + 1}`, fishGeo, matSalmon);
          salmon.rotation.x = -Math.PI * 0.5;
          salmon.position.set(0, riceH + 0.003 * S * fitScale, 0);
          nigiriGroup.add(salmon);

          const stripeGeo = makeRoundedBox(riceW * 0.96, 0.0025 * S * fitScale, 0.0045 * S * fitScale, 0.001 * S, 1, 2.2);
          for (const sz of [-0.022, 0.0, 0.022]) {
            const st = makeMesh(`sushi_salmon_stripe_${i + 1}_${sz > 0 ? 'f' : sz < 0 ? 'b' : 'm'}`, stripeGeo, matSalmonStripe);
            st.position.set(0, riceH + 0.0085 * S * fitScale, sz * S * fitScale);
            st.rotation.y = 0.25;
            nigiriGroup.add(st);
          }
          stripeGeo.dispose();
        } else if (kind === 1) {
          const tuna = makeMesh(`sushi_tuna_neta_${i + 1}`, fishGeo, matTuna);
          tuna.rotation.x = -Math.PI * 0.5;
          tuna.position.set(0, riceH + 0.003 * S * fitScale, 0);
          nigiriGroup.add(tuna);

          const band = makeMesh(`sushi_tuna_nori_${i + 1}`, noriBandGeo, matNori);
          band.position.set(0, riceH * 0.58, 0);
          nigiriGroup.add(band);
        } else {
          const tamago = makeMesh(`sushi_tamago_neta_${i + 1}`, tamagoGeo, matTamago);
          tamago.position.set(0, riceH + 0.006 * S * fitScale, 0);
          nigiriGroup.add(tamago);

          const band = makeMesh(`sushi_tamago_nori_${i + 1}`, noriBandGeo, matNori);
          band.position.set(0, riceH * 0.58, 0);
          nigiriGroup.add(band);
        }
        animGroup.add(nigiriGroup);
      }
    }
    riceGeo.dispose(); fishGeo.dispose(); tamagoGeo.dispose(); noriBandGeo.dispose();
    makiNoriGeo.dispose(); makiRiceGeo.dispose(); makiCoreGeo.dispose();
  }

  if (hasSidesAndChopsticks) {
    const dishX = L.boardW * 0.30;
    const dishZ = -L.boardD * 0.14;
    const dishGeo = makeLatheProfile([
      [0, 0], [L.rDish * 0.68, 0], [L.rDish, 0.016 * S], [L.rDish * 1.02, 0.022 * S],
      [L.rDish * 0.90, 0.022 * S], [L.rDish * 0.72, 0.008 * S], [0, 0.008 * S]
    ], 18);
    const dishMesh = markNamedPart(makeMesh('shoyu_ceramic_dish', dishGeo, matCeramic));
    dishMesh.position.set(dishX, L.deckTopY - 0.001 * S, dishZ);
    animGroup.add(dishMesh);
    dishGeo.dispose();

    const soyGeo = makeLatheProfile([
      [0, 0.009 * S], [L.rDish * 0.76, 0.009 * S], [L.rDish * 0.80, 0.014 * S], [0, 0.014 * S]
    ], 16);
    const soyMesh = makeMesh('shoyu_liquid_pool', soyGeo, matSoy, false);
    soyMesh.position.set(dishX, L.deckTopY - 0.001 * S, dishZ);
    animGroup.add(soyMesh);
    soyGeo.dispose();

    const wasabiGeo = makeSmoothBlob(0.014 * S, {
      wSeg: 10, hSeg: 8, amp: 0.14, freq: 3.6, scaleX: 1.0, scaleY: 1.15, scaleZ: 1.0, seed: 19
    });
    const wasabiMesh = markNamedPart(makeMesh('garnish_wasabi_mound', wasabiGeo, matWasabi));
    wasabiMesh.position.set(L.boardW * 0.24, L.deckTopY + 0.010 * S, L.boardD * 0.14);
    animGroup.add(wasabiMesh);
    wasabiGeo.dispose();

    const gingerGeo = makeCurvedPatch(0.032 * S, 0.022 * S, 0.003 * S, 0.55, 0.25, { segX: 6, segY: 5, oval: 0.45 });
    for (const [gi, gx, gy, gz, ry] of [
      [1, L.boardW * 0.34, L.deckTopY + 0.005 * S, L.boardD * 0.13, 0.35],
      [2, L.boardW * 0.35, L.deckTopY + 0.009 * S, L.boardD * 0.16, -0.45]
    ]) {
      const gari = makeMesh(`garnish_gari_slice_${gi}`, gingerGeo, matGinger);
      gari.rotation.set(-Math.PI * 0.44, ry, 0.12 * gi);
      gari.position.set(gx, gy, gz);
      animGroup.add(gari);
    }
    gingerGeo.dispose();

    const restX = -L.boardW * 0.24;
    const restZ = L.boardD * 0.33;
    const restGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, 0.014 * S, 0.044 * S, 0.005 * S, 2, 2.3));
    const restMesh = markNamedPart(makeMesh('ceramic_hashioki_rest', restGeo, matCeramic));
    restMesh.position.set(restX, L.deckTopY + 0.006 * S, restZ);
    animGroup.add(restMesh);
    restGeo.dispose();

    const stickStartX = -L.boardW * 0.38;
    const stickEndX = L.boardW * 0.30;
    for (const [si, dz] of [[1, -0.009 * S], [2, 0.009 * S]]) {
      const stickGeo = makeTaperedTube([
        [stickStartX, L.deckTopY + 0.016 * S, restZ + dz],
        [restX, L.deckTopY + 0.0155 * S, restZ + dz],
        [stickEndX, L.deckTopY + 0.0045 * S, restZ + dz * 1.15]
      ], [0.0022 * S, 0.0030 * S, 0.0044 * S], 10, 6);
      animGroup.add(markNamedPart(makeMesh(`wooden_chopstick_${si}`, stickGeo, matWoodDark)));
      stickGeo.dispose();
    }
  }

  addSocket('pickup_center', animGroup, [0, L.deckTopY * 0.65, 0], [0, 0, 0], {
    provides: 'pickup'
  });
  addSocket('top_stack', animGroup, [0, L.deckTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_sushi_geta_main',
    type: 'box',
    parentNode: animGroup,
    layer: 'pickup'
  });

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