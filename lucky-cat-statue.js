// Asset: lucky_cat_statue | Pack: holiday | OpenPoly3D V1.0 Recipe
// Vinyl Chibi Maneki-neko (Lucky Cat Statue) with hinged waving paw (lever_pivot), zabuton cushion, and engraved Koban coin.
// RigClass: hinge_mechanism | Pivot: bottom-center | AlignMode: bottom-only

export const meta = {
  id: 'lucky_cat_statue',
  name: 'Lucky Cat Statue',
  pack: 'holiday',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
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
  affordances: ['placeable_floor', 'interactive_lever', 'festive_charm', 'customizable_colorway'],
  sceneTags: ['holiday', 'lucky_cat', 'maneki_neko', 'statue', 'charm', 'fortune', 'prop', 'festive'],
  region: ['east_asia', 'japan'],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Crown of the lucky cat head for stacking mini hats, charms, or status VFX',
    interior_socket: 'Front Koban coin offering point for fortune aura VFX or small pickups',
    slot_1: 'Waving left paw tip for hanging talismans or sparkle VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'porcelain_white',
      options: ['porcelain_white', 'imperial_gold', 'obsidian_luck']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    plumpness: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.85,
      max: 1.18,
      step: 0.03
    },
    hasZabutonCushion: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    waveAngle: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: -1.0,
      max: 1.0,
      step: 0.2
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
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Porcelain Maneki-Neko',
      values: { colorway: 'porcelain_white', accentColor: '', plumpness: 1.0, hasZabutonCushion: true, waveAngle: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Obsidian Counter Charm',
      values: { colorway: 'obsidian_luck', accentColor: '', plumpness: 0.88, hasZabutonCushion: false, waveAngle: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Imperial Gold Fortune Cat',
      values: { colorway: 'imperial_gold', accentColor: '', plumpness: 1.15, hasZabutonCushion: true, waveAngle: 0.6, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Lantern-Lit Midnight Lucky Cat',
      values: { colorway: 'obsidian_luck', accentColor: '#FF9E2C', plumpness: 1.03, hasZabutonCushion: true, waveAngle: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Bare-Plinth Gilded Beckoner',
      values: { colorway: 'imperial_gold', accentColor: '#3FB950', plumpness: 1.12, hasZabutonCushion: false, waveAngle: -0.6, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'paper_red_lantern',
    'festive_daruma_doll',
    'lacquered_offering_tray',
    'bamboo_fortune_scroll'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeBeveledExtrude, makeTaperedTube, makeCurvedPatch, makeSmoothBlob,
    makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    inferSpatialPropRoleProfile, registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['porcelain_white', 'imperial_gold', 'obsidian_luck'], 'porcelain_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const plumpness = clamp(options.plumpness, 0.85, 1.18, 1.0);
  const hasZabutonCushion = options.hasZabutonCushion !== undefined ? Boolean(options.hasZabutonCushion) : true;
  const waveAngle = clamp(options.waveAngle, -1.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, plumpness, hasZabutonCushion, waveAngle, nightMode, scale: scaleVal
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
    porcelain_white: {
      ceramic: '#FFF7EA',
      patch: '#D9583B',
      patchAlt: '#333740',
      bib: '#C9323B',
      cushion: '#B82934',
      plinth: '#4A2B1D',
      gold: '#E4B143',
      blush: '#FF8E8A',
      ink: '#22262E',
      gem: '#3FB950',
      ceramicMetal: 0.04,
      ceramicRough: 0.36
    },
    imperial_gold: {
      ceramic: '#E9BA4A',
      patch: '#B62D38',
      patchAlt: '#FFF4DA',
      bib: '#A8222E',
      cushion: '#284B7A',
      plinth: '#3B2318',
      gold: '#F5CC5C',
      blush: '#FF867C',
      ink: '#2A1D18',
      gem: '#FF3B6B',
      ceramicMetal: 0.42,
      ceramicRough: 0.28
    },
    obsidian_luck: {
      ceramic: '#2A2F3A',
      patch: '#D4A24C',
      patchAlt: '#C93B4B',
      bib: '#C9323B',
      cushion: '#7A2438',
      plinth: '#231A17',
      gold: '#E5B44A',
      blush: '#E06C75',
      ink: '#15181F',
      gem: '#FF9E2C',
      ceramicMetal: 0.14,
      ceramicRough: 0.30
    }
  };
  const pal = PALETTES[colorway] || PALETTES.porcelain_white;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const P = plumpness;
  const plinthBotH = 0.024 * S;
  const plinthTopH = 0.032 * S;
  const plinthH = plinthBotH + plinthTopH;
  const plinthW = 0.42 * S * P;
  const plinthD = 0.40 * S * P;
  const cushionH = hasZabutonCushion ? 0.068 * S : 0;
  const cushionW = plinthW * 0.86;
  const cushionD = plinthD * 0.86;
  const cushionY = plinthH + cushionH * 0.5 - 0.008 * S;
  const seatY = hasZabutonCushion ? (plinthH + cushionH - 0.016 * S) : (plinthH - 0.008 * S);

  const bodyH = 0.285 * S;
  const rBody = 0.144 * S * P;
  const neckY = seatY + bodyH - 0.014 * S;
  const rHead = 0.132 * S * P;
  const rHeadY = 0.118 * S;
  const headCenterY = neckY + rHeadY * 0.86;
  const headZ = 0.008 * S;

  const shoulderX = rBody * 0.78;
  const shoulderY = seatY + bodyH * 0.76;
  const shoulderZ = rBody * 0.24;
  const armLen = 0.195 * S;

  const kobanW = 0.112 * S;
  const kobanH = 0.168 * S;
  const kobanThick = 0.022 * S;
  const kobanY = seatY + bodyH * 0.44;
  const kobanZ = rBody * 0.96;

  const L = strictLayout({
    S, P, plinthBotH, plinthTopH, plinthH, plinthW, plinthD,
    cushionH, cushionW, cushionD, cushionY, seatY,
    bodyH, rBody, neckY, rHead, rHeadY, headCenterY, headZ,
    shoulderX, shoulderY, shoulderZ, armLen,
    kobanW, kobanH, kobanThick, kobanY, kobanZ
  });

  const matCeramic = makeMat('mat_cat_ceramic', 'primary_surface', {
    color: pal.ceramic,
    roughness: pal.ceramicRough,
    metalness: pal.ceramicMetal,
    clearcoat: 0.55,
    clearcoatRoughness: 0.16,
    aoMode: 'warm'
  });
  const matPatch = makeMat('mat_cat_patch', 'secondary_trim', {
    color: pal.patch,
    roughness: 0.40,
    metalness: 0.04,
    clearcoat: 0.42,
    clearcoatRoughness: 0.20,
    aoMode: 'warm'
  });
  const matPatchAlt = makeMat('mat_cat_patch_alt', 'secondary_trim', {
    color: pal.patchAlt,
    roughness: 0.42,
    metalness: 0.04,
    aoMode: 'warm'
  });
  const matBib = makeMat('mat_bib_cloth', 'cloth_accent', {
    color: pal.bib,
    roughness: 0.80,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth_fold',
    aoMode: 'warm'
  });
  const matCushion = makeMat('mat_zabuton_cloth', 'cloth_accent', {
    color: pal.cushion,
    roughness: 0.84,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth_fold',
    aoMode: 'warm'
  });
  const matPlinth = makeMat('mat_plinth_wood', 'wood_natural', {
    color: pal.plinth,
    roughness: 0.64,
    metalness: 0.04,
    microTexture: true,
    microKind: 'wood',
    weathering: roleProfile.weatheringPreset
  });
  const matGold = makeMat('mat_gold_metal', 'metal_hardware', {
    color: pal.gold,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.92
  });
  const matBlush = makeMat('mat_blush_pink', 'organic_skin', {
    color: pal.blush,
    roughness: 0.48,
    metalness: 0.02,
    aoMode: 'warm'
  });
  const matInk = makeMat('mat_gloss_ink', 'secondary_trim', {
    color: pal.ink,
    roughness: 0.14,
    metalness: 0.10
  });
  const matGem = makeMat('mat_fortune_gem', 'emissive_core', {
    color: gemHex,
    roughness: 0.12,
    metalness: 0.15,
    emissive: gemHex,
    emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: gemHex,
    dayEmissiveIntensity: 0.18,
    nightEmissive: gemHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.porcelain_white;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_cat_ceramic) {
      matByName.mat_cat_ceramic.color.set(p.ceramic);
      setBasePbr(matByName.mat_cat_ceramic, { roughness: p.ceramicRough, metalness: p.ceramicMetal });
    }
    if (matByName.mat_cat_patch) matByName.mat_cat_patch.color.set(p.patch);
    if (matByName.mat_cat_patch_alt) matByName.mat_cat_patch_alt.color.set(p.patchAlt);
    if (matByName.mat_bib_cloth) matByName.mat_bib_cloth.color.set(p.bib);
    if (matByName.mat_zabuton_cloth) matByName.mat_zabuton_cloth.color.set(p.cushion);
    if (matByName.mat_plinth_wood) matByName.mat_plinth_wood.color.set(p.plinth);
    if (matByName.mat_gold_metal) matByName.mat_gold_metal.color.set(p.gold);
    if (matByName.mat_blush_pink) matByName.mat_blush_pink.color.set(p.blush);
    if (matByName.mat_gloss_ink) matByName.mat_gloss_ink.color.set(p.ink);
    if (matByName.mat_fortune_gem) {
      matByName.mat_fortune_gem.color.set(gHex);
      setDayEmissive(matByName.mat_fortune_gem, gHex, 0.18);
      setNightEmissive(matByName.mat_fortune_gem, gHex, 1.45);
    }
  });

  // ---- 1. Lacquered Display Plinth ----
  const plinthBotGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthBotH, L.plinthD, 0.008 * S, 2, 2.4));
  const plinthBot = markNamedPart(makeMesh('plinth_base_tier', plinthBotGeo, matPlinth));
  plinthBot.position.set(0, L.plinthBotH * 0.5, 0);
  animGroup.add(plinthBot);
  plinthBotGeo.dispose();

  const plinthTopGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW - 0.024 * S, L.plinthTopH + 0.006 * S, L.plinthD - 0.024 * S, 0.010 * S, 2, 2.35));
  const plinthTop = markNamedPart(makeMesh('plinth_upper_deck', plinthTopGeo, matPlinth));
  plinthTop.position.set(0, L.plinthBotH + L.plinthTopH * 0.5 - 0.003 * S, 0);
  animGroup.add(plinthTop);
  plinthTopGeo.dispose();

  const cornerCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, L.plinthBotH + 0.012 * S, 0.044 * S, 0.007 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const cap = makeMesh(`plinth_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerCapGeo, matGold);
      cap.position.set(sx * (L.plinthW * 0.5 - 0.018 * S), (L.plinthBotH + 0.012 * S) * 0.5, sz * (L.plinthD * 0.5 - 0.018 * S));
      animGroup.add(cap);
    }
  }
  cornerCapGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_plinth_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2216';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E4B143';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#F7D26A';
    ctx2d.font = 'bold 34px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('招福開運', w * 0.5, h * 0.52, w - 28);
  }, { width: 256, height: 64, roughness: 0.34, metalness: 0.28, transparent: false });
  mountSurfaceDecal('plinth_front_plaque', plinthTop, matPlaqueDecal, [0.135 * S, 0.024 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // ---- 2. Optional Brocade Zabuton Cushion & Tassels ----
  if (hasZabutonCushion) {
    const cushionGeo = makeRoundedBox(L.cushionW, L.cushionH, L.cushionD, 0.026 * S, 2, 2.15);
    const cushionMesh = markNamedPart(makeMesh('zabuton_cushion', cushionGeo, matCushion));
    cushionMesh.position.set(0, L.cushionY, 0);
    animGroup.add(cushionMesh);
    cushionGeo.dispose();

    const cx = L.cushionW * 0.5 - 0.006 * S;
    const cz = L.cushionD * 0.5 - 0.006 * S;
    const cordPts = [
      [-cx, L.cushionY, cz], [0, L.cushionY, cz + 0.006 * S], [cx, L.cushionY, cz],
      [cx + 0.006 * S, L.cushionY, 0], [cx, L.cushionY, -cz], [0, L.cushionY, -cz - 0.006 * S],
      [-cx, L.cushionY, -cz], [-cx - 0.006 * S, L.cushionY, 0]
    ];
    const cordGeo = makeTaperedTube(cordPts, 0.0085 * S, 36, 8, { closed: true });
    const cordMesh = makeMesh('zabuton_gold_piping', cordGeo, matGold);
    animGroup.add(cordMesh);
    cordGeo.dispose();

    const tasselGeo = makeLatheProfile([
      [0, 0], [0.018 * S, 0.004 * S], [0.015 * S, 0.026 * S], [0.008 * S, 0.044 * S], [0.011 * S, 0.052 * S], [0, 0.056 * S]
    ], 12);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const tassel = makeMesh(`zabuton_tassel_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, tasselGeo, matGold);
        tassel.position.set(sx * (L.cushionW * 0.48), L.cushionY - 0.044 * S, sz * (L.cushionD * 0.48));
        tassel.rotation.set(sz * 0.28, 0, -sx * 0.28);
        animGroup.add(tassel);
      }
    }
    tasselGeo.dispose();
  }

  // ---- 3. Seated Ceramic Torso, Haunches, Hind Paws & Curled Tail ----
  const bodyGeo = makeLatheProfile([
    [0, 0],
    [L.rBody * 0.76, 0.005 * S],
    [L.rBody * 0.97, 0.048 * S],
    [L.rBody * 1.03, 0.108 * S],
    [L.rBody * 0.96, 0.178 * S],
    [L.rBody * 0.78, 0.238 * S],
    [L.rBody * 0.60, 0.276 * S],
    [0, L.bodyH]
  ], 28, [1.0, 1.0, 0.95]);
  const bodyMesh = markNamedPart(makeMesh('cat_torso', bodyGeo, matCeramic));
  bodyMesh.position.set(0, L.seatY, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  const haunchGeo = makeSmoothBlob(L.rBody * 0.44, {
    wSeg: 14, hSeg: 10, amp: 0.03, freq: 2.0, scaleX: 0.85, scaleY: 0.92, scaleZ: 1.15, seed: 11
  });
  const hindPawGeo = makeRoundedBox(0.068 * S * P, 0.042 * S, 0.088 * S, 0.018 * S, 2, 2.2);
  const toeGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const haunch = makeMesh(`cat_haunch_${tag}`, haunchGeo, matCeramic);
    haunch.position.set(sx * (L.rBody * 0.72), L.seatY + 0.068 * S, -0.012 * S);
    haunch.rotation.y = sx * 0.22;
    animGroup.add(haunch);

    const paw = makeMesh(`cat_hind_paw_${tag}`, hindPawGeo, matCeramic);
    paw.position.set(sx * (L.rBody * 0.60), L.seatY + 0.022 * S, L.rBody * 0.72);
    paw.rotation.y = sx * 0.24;
    animGroup.add(paw);

    for (const [ti, tx] of [-0.016, 0, 0.016].entries()) {
      const toe = makeMesh(`cat_hind_toe_${tag}_${ti}`, toeGeo, matBlush);
      toe.position.set(sx * (L.rBody * 0.60) + tx * S, L.seatY + 0.020 * S, L.rBody * 0.72 + 0.042 * S);
      animGroup.add(toe);
    }
  }
  haunchGeo.dispose(); hindPawGeo.dispose(); toeGeo.dispose();

  // Asymmetric curled tail hugging the rear right flank (back_34 hero accent)
  const tailPts = [
    [0, L.seatY + 0.055 * S, -L.rBody * 0.82],
    [-0.045 * S * P, L.seatY + 0.068 * S, -L.rBody * 1.12],
    [-0.108 * S * P, L.seatY + 0.118 * S, -L.rBody * 0.96],
    [-0.128 * S * P, L.seatY + 0.182 * S, -L.rBody * 0.64],
    [-0.098 * S * P, L.seatY + 0.220 * S, -L.rBody * 0.44]
  ];
  const tailGeo = makeTaperedTube(tailPts, [0.026 * S, 0.028 * S, 0.030 * S, 0.027 * S, 0.022 * S], 22, 12, { capEnds: true });
  const tailMesh = markNamedPart(makeMesh('cat_curled_tail', tailGeo, matPatch));
  animGroup.add(tailMesh);
  tailGeo.dispose();

  // Calico glaze spot on upper back (back_34 asymmetry)
  const backSpotGeo = makeCurvedPatch(0.115 * S * P, 0.095 * S, 0.014 * S, 4.2, 2.0, { oval: 0.88, segX: 12, segY: 10 });
  const backSpot = makeMesh('cat_back_spot', backSpotGeo, matPatchAlt);
  backSpot.position.set(0.035 * S * P, L.seatY + L.bodyH * 0.62, -L.rBody * 0.84);
  backSpot.rotation.set(0.12, Math.PI - 0.28, 0.18);
  animGroup.add(backSpot);
  backSpotGeo.dispose();

  // Rear coin-bank slot plate on upper back (authentic ceramic bank detail)
  const bankSlotGeo = bakeConvexEdgeHighlight(makeRecessedPanel(0.068 * S, 0.028 * S, 0.018 * S, 0.008 * S, 0.011 * S, 0.003 * S, { upAxis: '-z' }));
  const bankSlot = markNamedPart(makeMesh('cat_coin_slot_plate', bankSlotGeo, matGold));
  bankSlot.position.set(0, L.neckY - 0.035 * S, -L.rBody * 0.70);
  animGroup.add(bankSlot);
  bankSlotGeo.dispose();

  // ---- 4. Red Silk Collar, Scalloped Bib, Back Knot & Golden Suzu Bell ----
  const collarGeo = new THREE.TorusGeometry(L.rBody * 0.64, 0.018 * S, 10, 26);
  const collarMesh = markNamedPart(makeMesh('cat_neck_collar', collarGeo, matBib));
  collarMesh.rotation.x = Math.PI * 0.5;
  collarMesh.position.set(0, L.neckY + 0.004 * S, 0.004 * S);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const bibGeo = makeCurvedPatch(0.158 * S * P, 0.092 * S, 0.014 * S, 5.2, 2.4, { oval: 0.72, segX: 14, segY: 10 });
  const bibMesh = markNamedPart(makeMesh('cat_silk_bib', bibGeo, matBib));
  bibMesh.position.set(0, L.neckY - 0.036 * S, L.rBody * 0.74);
  bibMesh.rotation.x = -0.26;
  animGroup.add(bibMesh);
  bibGeo.dispose();

  const bibTrimPts = [
    [-0.072 * S * P, L.neckY - 0.008 * S, L.rBody * 0.58],
    [-0.054 * S * P, L.neckY - 0.064 * S, L.rBody * 0.74],
    [0, L.neckY - 0.082 * S, L.rBody * 0.80],
    [0.054 * S * P, L.neckY - 0.064 * S, L.rBody * 0.74],
    [0.072 * S * P, L.neckY - 0.008 * S, L.rBody * 0.58]
  ];
  const bibTrimGeo = makeTaperedTube(bibTrimPts, 0.007 * S, 18, 8, { capEnds: true });
  const bibTrim = makeMesh('cat_bib_gold_trim', bibTrimGeo, matGold);
  animGroup.add(bibTrim);
  bibTrimGeo.dispose();

  // Rear collar ribbon bow (back_34 focal detail)
  const bowLoopGeo = makeRoundedBox(0.044 * S, 0.026 * S, 0.016 * S, 0.008 * S, 1, 2.4);
  for (const sx of [-1, 1]) {
    const loop = makeMesh(`collar_bow_loop_${sx > 0 ? 'l' : 'r'}`, bowLoopGeo, matBib);
    loop.position.set(sx * 0.026 * S, L.neckY + 0.004 * S, -L.rBody * 0.66);
    loop.rotation.set(0, sx * 0.25, -sx * 0.22);
    animGroup.add(loop);

    const ribbonGeo = makeTaperedTube([
      [sx * 0.012 * S, L.neckY, -L.rBody * 0.66],
      [sx * 0.028 * S, L.neckY - 0.045 * S, -L.rBody * 0.76],
      [sx * 0.042 * S, L.neckY - 0.088 * S, -L.rBody * 0.84]
    ], [0.011 * S, 0.012 * S, 0.014 * S], 10, 6, { profile: 'strap', capEnds: true });
    animGroup.add(makeMesh(`collar_bow_tail_${sx > 0 ? 'l' : 'r'}`, ribbonGeo, matBib));
    ribbonGeo.dispose();
  }
  bowLoopGeo.dispose();

  // Golden Suzu Bell + glowing fortune core
  const bellY = L.neckY - 0.026 * S;
  const bellZ = L.rBody * 0.82;
  const bellGeo = makeLatheProfile([
    [0, -0.026 * S], [0.016 * S, -0.023 * S], [0.026 * S, -0.008 * S],
    [0.029 * S, 0], [0.026 * S, 0.012 * S], [0.016 * S, 0.024 * S], [0, 0.028 * S]
  ], 18);
  const bellMesh = markNamedPart(makeMesh('cat_suzu_bell', bellGeo, matGold));
  bellMesh.position.set(0, bellY, bellZ);
  animGroup.add(bellMesh);
  bellGeo.dispose();

  const bellRingGeo = new THREE.TorusGeometry(0.028 * S, 0.0045 * S, 8, 18);
  const bellRing = makeMesh('cat_suzu_bell_ridge', bellRingGeo, matGold);
  bellRing.rotation.x = Math.PI * 0.5;
  bellRing.position.set(0, bellY, bellZ);
  animGroup.add(bellRing);
  bellRingGeo.dispose();

  const bellCoreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.013 * S, 0)));
  const bellCore = markNamedPart(makeMesh('cat_bell_fortune_gem', bellCoreGeo, matGem, false));
  bellCore.position.set(0, bellY - 0.004 * S, bellZ + 0.024 * S);
  animGroup.add(bellCore);
  bellCoreGeo.dispose();

  // ---- 5. Sculpted Cat Head, Pointed Ears & Expressive Face ----
  const headGeo = makeLatheProfile([
    [0, -L.rHeadY],
    [L.rHead * 0.62, -L.rHeadY * 0.90],
    [L.rHead * 0.96, -L.rHeadY * 0.45],
    [L.rHead * 1.02, -L.rHeadY * 0.06],
    [L.rHead * 0.96, L.rHeadY * 0.42],
    [L.rHead * 0.72, L.rHeadY * 0.82],
    [0, L.rHeadY]
  ], 28, [1.12, 1.0, 0.96]);
  const headMesh = markNamedPart(makeMesh('cat_head', headGeo, matCeramic));
  headMesh.position.set(0, L.headCenterY, L.headZ);
  animGroup.add(headMesh);
  headGeo.dispose();

  // Asymmetric calico ear/brow patch on left crown
  const browPatchGeo = makeCurvedPatch(0.088 * S * P, 0.068 * S, 0.012 * S, 5.6, 3.2, { oval: 0.9, segX: 12, segY: 8 });
  const browPatch = makeMesh('cat_head_calico_patch', browPatchGeo, matPatch);
  browPatch.position.set(L.rHead * 0.58, L.headCenterY + L.rHeadY * 0.48, L.headZ + L.rHead * 0.54);
  browPatch.rotation.set(-0.42, 0.56, -0.22);
  animGroup.add(browPatch);
  browPatchGeo.dispose();

  // Pointed cat ears with recessed inner pink dishes
  const earOuterGeo = makeBeveledExtrude([
    [-0.044 * S * P, 0], [0.044 * S * P, 0], [0.024 * S * P, 0.068 * S], [0, 0.092 * S], [-0.024 * S * P, 0.068 * S]
  ], 0.034 * S, 0.009 * S, { axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2 });
  const earInnerGeo = makeBeveledExtrude([
    [-0.024 * S * P, 0.012 * S], [0.024 * S * P, 0.012 * S], [0.012 * S * P, 0.056 * S], [0, 0.072 * S], [-0.012 * S * P, 0.056 * S]
  ], 0.012 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 });

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const earMat = sx > 0 ? matPatch : matCeramic;
    const earOuter = markNamedPart(makeMesh(`cat_ear_${tag}`, earOuterGeo, earMat));
    earOuter.position.set(sx * (L.rHead * 0.72), L.headCenterY + L.rHeadY * 0.62, L.headZ - 0.004 * S);
    earOuter.rotation.set(0.08, sx * 0.20, -sx * 0.36);
    animGroup.add(earOuter);

    const earInner = makeMesh(`cat_ear_inner_${tag}`, earInnerGeo, matBlush);
    earInner.position.set(sx * (L.rHead * 0.72), L.headCenterY + L.rHeadY * 0.62, L.headZ + 0.012 * S);
    earInner.rotation.set(0.08, sx * 0.20, -sx * 0.36);
    animGroup.add(earInner);
  }
  earOuterGeo.dispose(); earInnerGeo.dispose();

  // Happy smiling crescent eyes, cheek blushes, whiskers, nose & omega mouth
  const eyeZ = L.headZ + L.rHead * 0.90;
  const eyeY = L.headCenterY + L.rHeadY * 0.06;
  const blushGeo = makeRoundedBox(0.036 * S * P, 0.020 * S, 0.012 * S, 0.008 * S, 1, 2.2);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const ex = sx * L.rHead * 0.46;
    const eyePts = [
      [ex - sx * 0.026 * S, eyeY - 0.005 * S, eyeZ + 0.004 * S],
      [ex - sx * 0.006 * S, eyeY + 0.014 * S, eyeZ + 0.012 * S],
      [ex + sx * 0.016 * S, eyeY + 0.012 * S, eyeZ + 0.006 * S],
      [ex + sx * 0.030 * S, eyeY - 0.004 * S, eyeZ - 0.006 * S]
    ];
    const eyeGeo = makeTaperedTube(eyePts, [0.0055 * S, 0.0085 * S, 0.0080 * S, 0.0050 * S], 14, 8, { capEnds: true });
    animGroup.add(markNamedPart(makeMesh(`cat_happy_eye_${tag}`, eyeGeo, matInk)));
    eyeGeo.dispose();

    const blush = makeMesh(`cat_cheek_blush_${tag}`, blushGeo, matBlush);
    blush.position.set(sx * L.rHead * 0.68, L.headCenterY - L.rHeadY * 0.14, L.headZ + L.rHead * 0.78);
    blush.rotation.y = sx * 0.48;
    animGroup.add(blush);

    for (const [wi, wyOff] of [0.014, 0.0, -0.014].entries()) {
      const wGeo = makeTaperedTube([
        [sx * L.rHead * 0.62, L.headCenterY - L.rHeadY * 0.12 + wyOff * S, L.headZ + L.rHead * 0.80],
        [sx * L.rHead * 0.96, L.headCenterY - L.rHeadY * 0.11 + wyOff * 1.35 * S, L.headZ + L.rHead * 0.64],
        [sx * L.rHead * 1.16, L.headCenterY - L.rHeadY * 0.13 + wyOff * 1.70 * S, L.headZ + L.rHead * 0.46]
      ], [0.0042 * S, 0.0036 * S, 0.0024 * S], 8, 6, { capEnds: true });
      animGroup.add(makeMesh(`cat_whisker_${tag}_${wi}`, wGeo, matInk));
      wGeo.dispose();
    }
  }
  blushGeo.dispose();

  const noseGeo = makeBeveledExtrude([
    [-0.015 * S, 0.008 * S], [0.015 * S, 0.008 * S], [0, -0.012 * S]
  ], 0.014 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 });
  const noseMesh = markNamedPart(makeMesh('cat_nose', noseGeo, matBlush));
  noseMesh.position.set(0, L.headCenterY - L.rHeadY * 0.08, L.headZ + L.rHead * 0.945);
  animGroup.add(noseMesh);
  noseGeo.dispose();

  for (const sx of [-1, 1]) {
    const mouthGeo = makeTaperedTube([
      [0, L.headCenterY - L.rHeadY * 0.14, L.headZ + L.rHead * 0.94],
      [sx * 0.014 * S, L.headCenterY - L.rHeadY * 0.24, L.headZ + L.rHead * 0.92],
      [sx * 0.032 * S, L.headCenterY - L.rHeadY * 0.20, L.headZ + L.rHead * 0.88]
    ], 0.0048 * S, 10, 6, { capEnds: true });
    animGroup.add(makeMesh(`cat_mouth_${sx > 0 ? 'l' : 'r'}`, mouthGeo, matInk));
    mouthGeo.dispose();
  }

  // Forehead golden fortune medallion & glowing gem
  const crownBezelGeo = new THREE.TorusGeometry(0.018 * S, 0.0045 * S, 8, 16);
  const crownBezel = makeMesh('cat_forehead_bezel', crownBezelGeo, matGold);
  crownBezel.position.set(0, L.headCenterY + L.rHeadY * 0.44, L.headZ + L.rHead * 0.82);
  crownBezel.rotation.x = -0.38;
  animGroup.add(crownBezel);
  crownBezelGeo.dispose();

  const crownGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.014 * S, 0)));
  const crownGem = makeMesh('cat_forehead_gem', crownGemGeo, matGem, false);
  crownGem.position.set(0, L.headCenterY + L.rHeadY * 0.44, L.headZ + L.rHead * 0.835);
  animGroup.add(crownGem);
  crownGemGeo.dispose();

  // ---- 6. Held Right Arm & Engraved Gold Koban Coin ----
  const rightArmPts = [
    [-L.rBody * 0.74, L.seatY + L.bodyH * 0.74, L.rBody * 0.22],
    [-L.rBody * 0.92, L.seatY + L.bodyH * 0.56, L.rBody * 0.56],
    [-L.rBody * 0.64, L.seatY + L.bodyH * 0.44, L.rBody * 0.88],
    [-L.rBody * 0.34, L.seatY + L.bodyH * 0.44, L.rBody * 0.96]
  ];
  const rightArmGeo = makeTaperedTube(rightArmPts, [0.036 * S, 0.034 * S, 0.032 * S, 0.030 * S], 18, 12, { capEnds: true });
  const rightArm = markNamedPart(makeMesh('cat_right_arm', rightArmGeo, matCeramic));
  animGroup.add(rightArm);
  rightArmGeo.dispose();

  const kobanPts = [];
  for (let i = 0; i < 20; i++) {
    const a = (i / 20) * Math.PI * 2;
    kobanPts.push([Math.cos(a) * L.kobanW * 0.5, Math.sin(a) * L.kobanH * 0.5]);
  }
  const kobanGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(kobanPts, L.kobanThick, 0.005 * S, {
    axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 2
  }));
  const kobanMesh = markNamedPart(makeMesh('koban_gold_coin', kobanGeo, matGold));
  kobanMesh.position.set(0, L.kobanY, L.kobanZ);
  kobanMesh.rotation.x = -0.14;
  animGroup.add(kobanMesh);
  kobanGeo.dispose();

  const matKobanDecal = makeCanvasDecal('mat_koban_calligraphy_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#EAB844';
    ctx2d.beginPath();
    ctx2d.ellipse(w * 0.5, h * 0.5, w * 0.46, h * 0.47, 0, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#9E6E16';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.ellipse(w * 0.5, h * 0.5, w * 0.39, h * 0.41, 0, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#52340A';
    ctx2d.font = 'bold 62px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('千', w * 0.5, h * 0.28, w * 0.62);
    ctx2d.fillText('萬', w * 0.5, h * 0.52, w * 0.62);
    ctx2d.fillText('兩', w * 0.5, h * 0.76, w * 0.62);
  }, { width: 256, height: 384, roughness: 0.26, metalness: 0.48 });
  mountSurfaceDecal('koban_front_inscription', kobanMesh, matKobanDecal, [L.kobanW * 0.88, L.kobanH * 0.88], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // ---- 7. Hinged Waving Left Paw (Zeroed lever_pivot + lever_wave_offset) ----
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.shoulderX, L.shoulderY, L.shoulderZ], {
    role: 'wave_paw_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-35, 35] },
    defaultOpenRatio: waveAngle,
    idleMotion: { swayAmpDeg: 22, swayHz: 1.1 }
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_wave_offset', { rot: [waveAngle * 0.55, 0, 0] });

  const shoulderSocketGeo = new THREE.SphereGeometry(0.040 * S, 12, 10);
  const shoulderSocket = makeMesh('waving_shoulder_ball', shoulderSocketGeo, matCeramic);
  shoulderSocket.position.set(-0.012 * S, 0, -0.006 * S);
  leverOffset.add(shoulderSocket);
  shoulderSocketGeo.dispose();

  const waveArmPts = [
    [-0.022 * S, -0.008 * S, -0.008 * S],
    [0.026 * S, 0.048 * S, 0.016 * S],
    [0.044 * S, 0.126 * S, 0.036 * S],
    [0.042 * S, 0.184 * S, 0.068 * S],
    [0.038 * S, 0.194 * S, 0.094 * S]
  ];
  const waveArmGeo = makeTaperedTube(waveArmPts, [0.036 * S, 0.035 * S, 0.033 * S, 0.034 * S, 0.028 * S], 20, 12, { capEnds: true });
  const waveArmMesh = markNamedPart(makeMesh('waving_left_paw', waveArmGeo, matCeramic));
  leverOffset.add(waveArmMesh);
  waveArmGeo.dispose();

  const wristBangleGeo = new THREE.TorusGeometry(0.035 * S, 0.0055 * S, 8, 18);
  const wristBangle = makeMesh('waving_wrist_bangle', wristBangleGeo, matGold);
  wristBangle.position.set(0.043 * S, 0.132 * S, 0.039 * S);
  wristBangle.rotation.set(Math.PI * 0.44, 0, -0.08);
  leverOffset.add(wristBangle);
  wristBangleGeo.dispose();

  const palmPadGeo = makeRoundedBox(0.026 * S, 0.022 * S, 0.012 * S, 0.006 * S, 1, 2.2);
  const palmPad = makeMesh('waving_paw_pad', palmPadGeo, matBlush);
  palmPad.position.set(0.038 * S, 0.174 * S, 0.104 * S);
  palmPad.rotation.x = 0.25;
  leverOffset.add(palmPad);
  palmPadGeo.dispose();

  const pawToeGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
  for (const [ti, tx, ty] of [[0, -0.014, 0.014], [1, 0, 0.019], [2, 0.014, 0.014]]) {
    const toe = makeMesh(`waving_paw_toe_${ti}`, pawToeGeo, matBlush);
    toe.position.set(0.038 * S + tx * S, 0.176 * S + ty * S, 0.108 * S);
    leverOffset.add(toe);
  }
  pawToeGeo.dispose();

  // ---- 8. Strongly-Bound Sockets & Analytical Colliders ----
  addSocket('top_stack', animGroup, [0, L.headCenterY + L.rHeadY, L.headZ], [0, 0, 0], {
    accepts: ['hat', 'prop_small', 'vfx_status']
  });
  addSocket('interior_socket', animGroup, [0, L.kobanY, L.kobanZ + L.kobanThick * 0.8 + 0.02 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', leverOffset, [0.038 * S, L.armLen, 0.105 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_lucky_cat_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(leverOffset, {
    name: 'col_waving_paw',
    type: 'capsule',
    parentNode: leverOffset,
    layer: 'mechanism'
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