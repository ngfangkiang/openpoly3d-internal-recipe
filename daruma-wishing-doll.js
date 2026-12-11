// Asset: daruma_wishing_doll | Pack: holiday | OpenPoly3D V1.0 Recipe
// Traditional Japanese Takasaki Daruma wishing doll with authentic eye-painting wish states,
// weighted roly-poly wobble pivot, embroidered zabuton cushion, lacquer plinth, and festival ornaments.

export const meta = {
  id: 'daruma_wishing_doll',
  name: 'Daruma Wishing Doll',
  pack: 'holiday',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.42,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: [
    'placeable_floor',
    'tabletop_decor',
    'wish_ritual_state',
    'wobble_tumbler',
    'customizable_colorway'
  ],
  sceneTags: ['holiday', 'japanese', 'new_year', 'daruma', 'wishing_doll', 'shrine', 'lucky_charm', 'prop'],
  region: ['east_asia', 'japan'],
  cameraPreset: { fov: 35, azimuthDeg: 36, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Crown apex of the Daruma doll for tiny charms, status icons, or blessing sparkles',
    slot_1: 'Right-front display corner beside the zabuton cushion for small offerings or fortune slips',
    vfx_origin: 'Center of the Daruma body for wish-fulfillment aura or blessing particles'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'crimson_luck',
      options: ['crimson_luck', 'imperial_gold', 'matcha_health', 'obsidian_ward']
    },
    plumpness: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.85,
      max: 1.18,
      step: 0.03
    },
    scale: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.70,
      max: 1.40,
      step: 0.05
    },
    hasCushionStand: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    ornamentStyle: {
      type: 'select',
      group: 'structure',
      default: 'shimenawa_rope',
      options: ['classic', 'shimenawa_rope', 'festival_crown']
    },
    wishState: {
      type: 'select',
      group: 'state',
      default: 'wish_made',
      options: ['unpainted', 'wish_made', 'wish_fulfilled']
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Crimson Shrine Daruma',
      values: {
        colorway: 'crimson_luck',
        plumpness: 1.0,
        scale: 1.0,
        hasCushionStand: true,
        ornamentStyle: 'shimenawa_rope',
        wishState: 'wish_made',
        nightMode: false
      }
    },
    compact_min: {
      label: 'Pocket Tabletop Daruma',
      values: {
        colorway: 'matcha_health',
        plumpness: 0.88,
        scale: 0.72,
        hasCushionStand: false,
        ornamentStyle: 'classic',
        wishState: 'unpainted',
        nightMode: false
      }
    },
    grand_max: {
      label: 'Imperial Festival Daruma',
      values: {
        colorway: 'imperial_gold',
        plumpness: 1.15,
        scale: 1.32,
        hasCushionStand: true,
        ornamentStyle: 'festival_crown',
        wishState: 'wish_fulfilled',
        nightMode: false
      }
    },
    night_or_state: {
      label: 'Midnight Blessing Daruma',
      values: {
        colorway: 'obsidian_ward',
        plumpness: 1.04,
        scale: 1.05,
        hasCushionStand: true,
        ornamentStyle: 'shimenawa_rope',
        wishState: 'wish_fulfilled',
        nightMode: true
      }
    },
    alt_silhouette: {
      label: 'Chubby Fan-Crest Tumbler',
      values: {
        colorway: 'crimson_luck',
        plumpness: 1.14,
        scale: 0.92,
        hasCushionStand: false,
        ornamentStyle: 'festival_crown',
        wishState: 'wish_made',
        nightMode: false
      }
    }
  },
  relatedAssets: [
    'maneki_neko_lucky_cat',
    'omikuji_fortune_box',
    'kagami_mochi_offering',
    'shrine_ema_wish_rack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, rand, strictLayout,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['crimson_luck', 'imperial_gold', 'matcha_health', 'obsidian_ward'], 'crimson_luck');
  const plumpness = clamp(options.plumpness, 0.85, 1.18, 1.0);
  const scaleVal = clamp(options.scale, 0.70, 1.40, 1.0);
  const hasCushionStand = options.hasCushionStand !== undefined ? Boolean(options.hasCushionStand) : true;
  const ornamentStyle = pick(options.ornamentStyle, ['classic', 'shimenawa_rope', 'festival_crown'], 'shimenawa_rope');
  const wishState = pick(options.wishState, ['unpainted', 'wish_made', 'wish_fulfilled'], 'wish_made');
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway,
    plumpness,
    scale: scaleVal,
    hasCushionStand,
    ornamentStyle,
    wishState,
    nightMode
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
    crimson_luck: {
      lacquer: '#C4262E',
      lacquerDeep: '#7D161E',
      gold: '#E2B146',
      cushion: '#5E1B42',
      cushionTrim: '#E2B146',
      standWood: '#3A2118',
      glow: '#FF9E2C',
      kanji: '福'
    },
    imperial_gold: {
      lacquer: '#D89E2A',
      lacquerDeep: '#8A5C12',
      gold: '#F6D365',
      cushion: '#9E1F28',
      cushionTrim: '#F6D365',
      standWood: '#2E1E17',
      glow: '#FFD15C',
      kanji: '金'
    },
    matcha_health: {
      lacquer: '#2E7D52',
      lacquerDeep: '#1A4E33',
      gold: '#DFB14B',
      cushion: '#8C2F39',
      cushionTrim: '#E7C168',
      standWood: '#4A3122',
      glow: '#52F29D',
      kanji: '健'
    },
    obsidian_ward: {
      lacquer: '#242730',
      lacquerDeep: '#14161D',
      gold: '#E5B44A',
      cushion: '#7A1C28',
      cushionTrim: '#E5B44A',
      standWood: '#1D1B22',
      glow: '#FF9E2C',
      kanji: '厄'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.crimson_luck;

  const S = scaleVal;
  const footH = 0.024 * S;
  const standBaseH = 0.044 * S;
  const standDeckH = 0.030 * S;
  const standTotalH = footH + standBaseH + standDeckH;
  const cushionH = 0.072 * S;
  const dollH = 0.54 * S;
  const rDollMax = 0.242 * S * plumpness;
  const rDollBase = 0.156 * S * plumpness;
  const standW = 0.70 * S * Math.max(1.0, plumpness);
  const standD = 0.58 * S * Math.max(1.0, plumpness);
  const cushionW = 0.49 * S * Math.max(1.0, plumpness);
  const cushionD = 0.49 * S * Math.max(1.0, plumpness);
  const dollBaseY = hasCushionStand ? standTotalH + cushionH - 0.014 * S : 0;
  const faceCenterY = dollH * 0.625;
  const wishMade = wishState === 'wish_made' || wishState === 'wish_fulfilled';
  const wishFulfilled = wishState === 'wish_fulfilled';

  const L = strictLayout({
    S,
    plumpness,
    footH,
    standBaseH,
    standDeckH,
    standTotalH,
    cushionH,
    dollH,
    rDollMax,
    rDollBase,
    standW,
    standD,
    cushionW,
    cushionD,
    dollBaseY,
    faceCenterY,
    hasCushionStand,
    isShimenawa: ornamentStyle === 'shimenawa_rope',
    isFestivalCrown: ornamentStyle === 'festival_crown',
    wishMade,
    wishFulfilled
  });

  // Parametric Daruma body silhouette radii (normalized y in [0, 1])
  const BODY_PROFILE = [
    [0.00, 0.000],
    [0.00, L.rDollBase * 0.90],
    [0.03, L.rDollBase * 1.00],
    [0.10, L.rDollMax * 0.84],
    [0.22, L.rDollMax * 0.96],
    [0.36, L.rDollMax * 1.00],
    [0.52, L.rDollMax * 0.97],
    [0.68, L.rDollMax * 0.89],
    [0.82, L.rDollMax * 0.73],
    [0.92, L.rDollMax * 0.50],
    [0.98, L.rDollMax * 0.24],
    [1.00, 0.000]
  ];

  function evalDollRadius(yLocal) {
    const u = Math.max(0, Math.min(1, yLocal / L.dollH));
    for (let i = 2; i < BODY_PROFILE.length - 1; i++) {
      const [u0, r0] = BODY_PROFILE[i];
      const [u1, r1] = BODY_PROFILE[i + 1];
      if (u <= u1) {
        const t = u1 > u0 ? (u - u0) / (u1 - u0) : 0;
        return r0 + (r1 - r0) * t;
      }
    }
    return L.rDollBase;
  }

  function evalDollSurface(yLocal, azRad, offset = 0) {
    const r = evalDollRadius(yLocal) + offset;
    return [Math.sin(azRad) * r, yLocal, Math.cos(azRad) * r];
  }

  // ---- Materials (5-Tier PBR Roughness Ladder: 0.12 -> 0.90) ----
  const matLacquer = makeMat('mat_daruma_lacquer', 'primary_surface', {
    color: pal.lacquer,
    roughness: 0.24,
    metalness: 0.06,
    clearcoat: 0.68,
    clearcoatRoughness: 0.14,
    aoAxis: 'y',
    aoMode: 'warm'
  });
  const matLacquerDeep = makeMat('mat_daruma_lacquer_deep', 'secondary_trim', {
    color: pal.lacquerDeep,
    roughness: 0.34,
    metalness: 0.08,
    clearcoat: 0.45,
    clearcoatRoughness: 0.22
  });
  const matFace = makeMat('mat_daruma_face', 'organic_skin', {
    color: '#F7E7CE',
    roughness: 0.46,
    metalness: 0.02,
    aoMode: 'warm'
  });
  const matInk = makeMat('mat_daruma_ink', 'secondary_trim', {
    color: '#1C1D24',
    roughness: 0.56,
    metalness: 0.03
  });
  const matEyeWhite = makeMat('mat_daruma_eye_white', 'secondary_trim', {
    color: '#FDFBF5',
    roughness: 0.14,
    metalness: 0.04,
    clearcoat: 0.55,
    clearcoatRoughness: 0.10
  });
  const matEyePupil = makeMat('mat_daruma_eye_pupil', 'secondary_trim', {
    color: '#111217',
    roughness: 0.10,
    metalness: 0.08,
    clearcoat: 0.80,
    clearcoatRoughness: 0.08
  });
  const matGold = makeMat('mat_daruma_gold', 'metal_hardware', {
    color: pal.gold,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matStandWood = makeMat('mat_daruma_stand_wood', 'wood_natural', {
    color: pal.standWood,
    roughness: 0.66,
    metalness: 0.04,
    microTexture: true,
    microKind: 'wood',
    weathering: roleProfile.weatheringPreset
  });
  const matCushion = makeMat('mat_daruma_cushion', 'cloth_accent', {
    color: pal.cushion,
    roughness: 0.86,
    metalness: 0.0,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matStraw = makeMat('mat_daruma_straw', 'wood_natural', {
    color: '#D5B575',
    roughness: 0.90,
    metalness: 0.0,
    microTexture: true,
    microKind: 'woven_basket'
  });
  const matPaper = makeMat('mat_daruma_paper', 'cloth_accent', {
    color: '#FBF7EE',
    roughness: 0.84,
    metalness: 0.0
  });
  const matPine = makeMat('mat_daruma_pine', 'cloth_accent', {
    color: '#2E6F40',
    roughness: 0.72,
    metalness: 0.02
  });
  const matBlossom = makeMat('mat_daruma_blossom', 'cloth_accent', {
    color: '#F26B8A',
    roughness: 0.50,
    metalness: 0.02
  });
  const matGlow = makeMat('mat_daruma_blessing_glow', 'emissive_core', {
    color: pal.glow,
    roughness: 0.14,
    metalness: 0.12,
    emissive: pal.glow,
    emissiveIntensity: nightMode ? 1.45 : (L.wishFulfilled ? 0.34 : 0.14),
    dayEmissive: pal.glow,
    dayEmissiveIntensity: L.wishFulfilled ? 0.34 : 0.14,
    nightEmissive: pal.glow,
    nightEmissiveIntensity: 1.45
  });

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.crimson_luck;
    const fulfilled = applied.wishState === 'wish_fulfilled';
    if (matByName.mat_daruma_lacquer) matByName.mat_daruma_lacquer.color.set(p.lacquer);
    if (matByName.mat_daruma_lacquer_deep) matByName.mat_daruma_lacquer_deep.color.set(p.lacquerDeep);
    if (matByName.mat_daruma_gold) matByName.mat_daruma_gold.color.set(p.gold);
    if (matByName.mat_daruma_cushion) matByName.mat_daruma_cushion.color.set(p.cushion);
    if (matByName.mat_daruma_stand_wood) matByName.mat_daruma_stand_wood.color.set(p.standWood);
    if (matByName.mat_daruma_blessing_glow) {
      matByName.mat_daruma_blessing_glow.color.set(p.glow);
      setDayEmissive(matByName.mat_daruma_blessing_glow, p.glow, fulfilled ? 0.34 : 0.14);
      setNightEmissive(matByName.mat_daruma_blessing_glow, p.glow, 1.45);
    }
  });

  // ---- 1. Lacquered Plinth Stand, Zabuton Cushion & Side Blessing Lantern ----
  if (L.hasCushionStand) {
    const standGroup = makeGroup('daruma_stand_group');
    animGroup.add(standGroup);

    const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, L.footH, 0.088 * S, 0.008 * S, { segments: 1, smoothness: 2.8, taper: 1.08 }));
    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, L.standBaseH + 0.008 * S, 0.044 * S, 0.006 * S, { segments: 1, smoothness: 2.8 }));
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
        const foot = makeMesh(`stand_foot_${tag}`, footGeo, matStandWood);
        foot.position.set(sx * (L.standW * 0.5 - 0.068 * S), L.footH * 0.5, sz * (L.standD * 0.5 - 0.068 * S));
        standGroup.add(foot);

        const cap = makeMesh(`stand_corner_cap_${tag}`, capGeo, matGold);
        cap.position.set(sx * (L.standW * 0.5 - 0.018 * S), L.footH + L.standBaseH * 0.5, sz * (L.standD * 0.5 - 0.018 * S));
        standGroup.add(cap);
      }
    }
    footGeo.dispose();
    capGeo.dispose();

    const basePlinthGeo = makeRoundedBox(L.standW, L.standBaseH, L.standD, 0.012 * S, { segments: 2, smoothness: 2.4, taper: 0.97 });
    const basePlinth = markNamedPart(makeMesh('daruma_stand_base', basePlinthGeo, matStandWood));
    basePlinth.position.set(0, L.footH + L.standBaseH * 0.5, 0);
    standGroup.add(basePlinth);
    basePlinthGeo.dispose();

    const deckGeo = makeRoundedBox(L.standW - 0.046 * S, L.standDeckH, L.standD - 0.046 * S, 0.009 * S, { segments: 2, smoothness: 2.4, taper: 0.98 });
    const deckMesh = markNamedPart(makeMesh('daruma_stand_deck', deckGeo, matLacquerDeep));
    deckMesh.position.set(0, L.footH + L.standBaseH + L.standDeckH * 0.5, 0);
    standGroup.add(deckMesh);
    deckGeo.dispose();

    const goldTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.standW - 0.072 * S, 0.010 * S, L.standD - 0.072 * S, 0.004 * S, { segments: 1, smoothness: 2.6 }));
    const goldTrim = makeMesh('stand_gold_inlay', goldTrimGeo, matGold);
    goldTrim.position.set(0, L.standTotalH + 0.002 * S, 0);
    standGroup.add(goldTrim);
    goldTrimGeo.dispose();

    const plaquePts = [
      [-0.088 * S, 0.022 * S],
      [0.088 * S, 0.022 * S],
      [0.078 * S, -0.022 * S],
      [-0.078 * S, -0.022 * S]
    ];
    const plaqueGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(plaquePts, 0.014 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 }));
    const plaqueMesh = markNamedPart(makeMesh('stand_front_plaque', plaqueGeo, matGold));
    plaqueMesh.position.set(0, L.footH + L.standBaseH * 0.52, L.standD * 0.5 + 0.004 * S);
    standGroup.add(plaqueMesh);
    plaqueGeo.dispose();

    const matPlaqueDecal = makeCanvasDecal('mat_stand_plaque_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#2B1810';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = pal.gold;
      ctx2d.lineWidth = 5;
      ctx2d.strokeRect(6, 6, w - 12, h - 12);
      ctx2d.fillStyle = pal.gold;
      ctx2d.font = 'bold 28px serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('必勝 達磨', w * 0.5, h * 0.52, w - 28);
    }, { width: 256, height: 64, roughness: 0.30, metalness: 0.25 });
    mountSurfaceDecal('stand_plaque_text', plaqueMesh, matPlaqueDecal, [0.145 * S, 0.034 * S], {
      face: '+z',
      surfaceOffset: 0.004 * S,
      parent: standGroup
    });

    // Embroidered Zabuton Cushion
    const cushionGeo = makeRoundedBox(L.cushionW, L.cushionH, L.cushionD, 0.034 * S, { segments: 3, smoothness: 2.15, taper: 0.94 });
    const cushionMesh = markNamedPart(makeMesh('daruma_zabuton', cushionGeo, matCushion));
    cushionMesh.position.set(0, L.standTotalH + L.cushionH * 0.5, 0);
    standGroup.add(cushionMesh);
    cushionGeo.dispose();

    const pipeR = L.cushionW * 0.485;
    const pipePts = [];
    for (let i = 0; i < 20; i++) {
      const a = (i / 20) * Math.PI * 2;
      const ca = Math.cos(a);
      const sa = Math.sin(a);
      const sq = 1 / Math.pow(Math.pow(Math.abs(ca), 3.4) + Math.pow(Math.abs(sa), 3.4), 1 / 3.4);
      pipePts.push([ca * sq * pipeR, L.standTotalH + L.cushionH * 0.52, sa * sq * pipeR]);
    }
    const pipingGeo = makeTaperedTube(pipePts, 0.0085 * S, 32, 8, { closed: true, profile: 'round' });
    const pipingMesh = makeMesh('zabuton_gold_piping', pipingGeo, matGold);
    standGroup.add(pipingMesh);
    pipingGeo.dispose();

    const tasselBellGeo = makeLatheProfile([
      [0, 0.000],
      [0.015 * S, 0.004 * S],
      [0.012 * S, 0.028 * S],
      [0.006 * S, 0.044 * S],
      [0.009 * S, 0.052 * S],
      [0, 0.058 * S]
    ], 12);
    const knotBeadGeo = new THREE.SphereGeometry(0.011 * S, 10, 8);
    let tIdx = 0;
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        tIdx += 1;
        const cx = sx * (L.cushionW * 0.465);
        const cz = sz * (L.cushionD * 0.465);
        const cy = L.standTotalH + L.cushionH * 0.46;

        const knot = makeMesh(`zabuton_knot_${tIdx}`, knotBeadGeo, matGold);
        knot.position.set(cx, cy, cz);
        standGroup.add(knot);

        const tassel = makeMesh(`zabuton_tassel_${tIdx}`, tasselBellGeo, matGold);
        tassel.position.set(cx + sx * 0.020 * S, cy - 0.044 * S, cz + sz * 0.020 * S);
        tassel.rotation.set(sz * 0.34 + (rand() - 0.5) * 0.06, 0, -sx * 0.34 + (rand() - 0.5) * 0.06);
        standGroup.add(tassel);
      }
    }
    tasselBellGeo.dispose();
    knotBeadGeo.dispose();

    // Asymmetric Hero Accent: Miniature Shrine Chochin Blessing Lantern on right corner of stand
    const postX = -L.standW * 0.41;
    const postZ = L.standD * 0.28;
    const postBaseY = L.standTotalH - 0.008 * S;
    const postTopY = L.standTotalH + 0.24 * S;
    const lanternPost = makeStrutBetween('stand_lantern_post', [postX, postBaseY, postZ], [postX, postTopY, postZ], [0.011 * S, 0.009 * S], matStandWood, { embed: 0.012 * S, parent: standGroup });
    markNamedPart(lanternPost);
    makeStrutBetween('stand_lantern_arm', [postX - 0.005 * S, postTopY - 0.010 * S, postZ], [postX + 0.068 * S, postTopY - 0.010 * S, postZ], 0.007 * S, matGold, { embed: 0.008 * S, parent: standGroup });
    makeStrutBetween('stand_lantern_cord', [postX + 0.056 * S, postTopY - 0.012 * S, postZ], [postX + 0.056 * S, postTopY - 0.048 * S, postZ], 0.003 * S, matGold, { embed: 0.006 * S, parent: standGroup });

    const lanternGeo = makeLatheProfile([
      [0, 0.000],
      [0.018 * S, 0.002 * S],
      [0.032 * S, 0.024 * S],
      [0.036 * S, 0.052 * S],
      [0.032 * S, 0.080 * S],
      [0.018 * S, 0.100 * S],
      [0, 0.102 * S]
    ], 14);
    const lanternBody = markNamedPart(makeMesh('stand_mini_lantern', lanternGeo, matGlow, false));
    lanternBody.position.set(postX + 0.056 * S, postTopY - 0.146 * S, postZ);
    standGroup.add(lanternBody);
    lanternGeo.dispose();

    const lCapGeo = makeLatheProfile([
      [0, 0.000],
      [0.022 * S, 0.002 * S],
      [0.022 * S, 0.014 * S],
      [0, 0.016 * S]
    ], 12);
    const lCapTop = makeMesh('stand_lantern_cap_top', lCapGeo, matInk);
    lCapTop.position.set(postX + 0.056 * S, postTopY - 0.056 * S, postZ);
    standGroup.add(lCapTop);
    const lCapBot = makeMesh('stand_lantern_cap_bot', lCapGeo, matInk);
    lCapBot.position.set(postX + 0.056 * S, postTopY - 0.156 * S, postZ);
    standGroup.add(lCapBot);
    lCapGeo.dispose();

    addAutoCollider(standGroup, {
      name: 'col_daruma_stand',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
    });
  }

  // ---- 2. Roly-Poly Daruma Wobble Pivot & Primary Body ----
  const dollWobblePivot = markNamedPart(mountPivotAtLocal('doll_wobble_pivot', animGroup, [0, L.dollBaseY, 0], {
    role: 'wobble_tumbler',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-22, 22], z: [-22, 22] },
    idleMotion: { swayAmpDeg: 5, swayHz: 0.85 }
  }));
  const dollOffset = makeOffsetGroup(dollWobblePivot, 'doll_wobble_offset', { rot: [0, 0, 0] });

  const bodyPairs = BODY_PROFILE.map(([u, r]) => [r, u * L.dollH]);
  const bodyGeo = makeLatheProfile(bodyPairs, 28);
  const bodyMesh = markNamedPart(makeMesh('daruma_body', bodyGeo, matLacquer));
  dollOffset.add(bodyMesh);
  bodyGeo.dispose();

  const bottomRimGeo = makeLatheProfile([
    [0, 0.000],
    [L.rDollBase * 0.96, 0.000],
    [L.rDollBase * 1.03, 0.012 * S],
    [L.rDollBase * 1.01, 0.034 * S],
    [0, 0.036 * S]
  ], 24);
  const bottomRim = markNamedPart(makeMesh('daruma_weighted_base', bottomRimGeo, matLacquerDeep));
  dollOffset.add(bottomRim);
  bottomRimGeo.dispose();

  // Sculpted Crown Lotus Medallion (Top-Down Polish)
  const crownCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0.000],
    [0.064 * S, 0.002 * S],
    [0.056 * S, 0.012 * S],
    [0.024 * S, 0.018 * S],
    [0, 0.020 * S]
  ], 16));
  const crownCap = markNamedPart(makeMesh('daruma_crown_medallion', crownCapGeo, matGold));
  crownCap.position.set(0, L.dollH - 0.012 * S, 0);
  dollOffset.add(crownCap);
  crownCapGeo.dispose();

  // ---- 3. Recessed Oval Face Window & Iconic 3D Sculpted Features ----
  const faceRx = L.rDollMax * 0.62;
  const faceRy = L.dollH * 0.205;
  const facePlateGeo = makeSmoothBlob(1.0, {
    wSeg: 20,
    hSeg: 14,
    amp: 0.0,
    freq: 1.0,
    scaleX: faceRx,
    scaleY: faceRy,
    scaleZ: 0.055 * S,
    seed: 11
  });
  const faceCenterZ = evalDollRadius(L.faceCenterY) - 0.036 * S;
  const facePlate = markNamedPart(makeMesh('daruma_face_plate', facePlateGeo, matFace));
  facePlate.position.set(0, L.faceCenterY, faceCenterZ);
  dollOffset.add(facePlate);
  facePlateGeo.dispose();

  const rimPts = [];
  for (let i = 0; i < 28; i++) {
    const a = (i / 28) * Math.PI * 2;
    const x = Math.cos(a) * faceRx * 0.99;
    const y = L.faceCenterY + Math.sin(a) * faceRy * 0.99;
    const rAtY = evalDollRadius(y);
    const zSurf = Math.sqrt(Math.max(0.0004, rAtY * rAtY - x * x)) + 0.005 * S;
    rimPts.push([x, y, zSurf]);
  }
  const faceRimGeo = makeTaperedTube(rimPts, 0.011 * S, 36, 10, { closed: true, profile: 'round' });
  const faceRim = markNamedPart(makeMesh('daruma_face_gold_rim', faceRimGeo, matGold));
  dollOffset.add(faceRim);
  faceRimGeo.dispose();

  // Forehead Blessing Seal Gem (Localized Emissive Focal Accent)
  const browGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.019 * S, 0)));
  const browGemY = L.faceCenterY + faceRy + 0.022 * S;
  const browGemZ = evalDollRadius(browGemY) + 0.004 * S;
  const browGem = markNamedPart(makeMesh('daruma_brow_blessing_gem', browGemGeo, matGlow, false));
  browGem.position.set(0, browGemY, browGemZ);
  browGem.scale.set(1.0, 1.35, 0.65);
  dollOffset.add(browGem);
  browGemGeo.dispose();

  // Helper to project a point onto the convex face dome
  function evalFacePoint(nx, ny, extraZ = 0) {
    const x = nx * faceRx;
    const y = L.faceCenterY + ny * faceRy;
    const r2 = Math.min(0.95, nx * nx + ny * ny);
    const z = faceCenterZ + Math.sqrt(Math.max(0.02, 1 - r2)) * (0.055 * S) + extraZ;
    return [x, y, z];
  }

  // Expressive Daruma Eyes + Authentic Wish-Ritual Pupil State
  const rEye = 0.036 * S * Math.min(1.08, plumpness);
  const eyeGeo = makeSmoothBlob(rEye, { wSeg: 14, hSeg: 10, amp: 0.0, scaleX: 1.04, scaleY: 0.98, scaleZ: 0.42, seed: 3 });
  const eyeRingGeo = new THREE.TorusGeometry(rEye * 1.01, 0.0048 * S, 8, 18);
  const pupilGeo = makeSmoothBlob(rEye * 0.58, { wSeg: 12, hSeg: 8, amp: 0.0, scaleX: 1.0, scaleY: 1.0, scaleZ: 0.36, seed: 4 });
  const catchGeo = new THREE.SphereGeometry(rEye * 0.17, 8, 6);

  for (const sx of [-1, 1]) {
    const side = sx > 0 ? 'l' : 'r';
    const [ex, ey, ez] = evalFacePoint(sx * 0.38, 0.14, 0.002 * S);
    const eyeMesh = markNamedPart(makeMesh(`daruma_eye_${side}`, eyeGeo, matEyeWhite));
    eyeMesh.position.set(ex, ey, ez);
    eyeMesh.rotation.y = sx * 0.24;
    dollOffset.add(eyeMesh);

    const ringMesh = makeMesh(`daruma_eye_ring_${side}`, eyeRingGeo, matInk);
    ringMesh.position.set(ex, ey, ez + 0.004 * S);
    ringMesh.rotation.y = sx * 0.24;
    dollOffset.add(ringMesh);

    const paintThisEye = (sx > 0 && L.wishMade) || (sx < 0 && L.wishFulfilled);
    if (paintThisEye) {
      const pupil = markNamedPart(makeMesh(`daruma_pupil_${side}`, pupilGeo, matEyePupil));
      pupil.position.set(ex + sx * 0.002 * S, ey, ez + rEye * 0.34);
      pupil.rotation.y = sx * 0.24;
      dollOffset.add(pupil);

      const catchDot = makeMesh(`daruma_catchlight_${side}`, catchGeo, matEyeWhite, false);
      catchDot.position.set(ex + 0.007 * S, ey + 0.008 * S, ez + rEye * 0.56);
      dollOffset.add(catchDot);
    }
  }
  eyeGeo.dispose();
  eyeRingGeo.dispose();
  pupilGeo.dispose();
  catchGeo.dispose();

  // Sculpted Crane-Wing Eyebrows (Tsuru) & Tortoise-Shell Mustache (Kame)
  for (const sx of [-1, 1]) {
    const side = sx > 0 ? 'l' : 'r';
    const browPts = [
      evalFacePoint(sx * 0.10, 0.44, 0.009 * S),
      evalFacePoint(sx * 0.32, 0.62, 0.011 * S),
      evalFacePoint(sx * 0.58, 0.64, 0.010 * S),
      evalFacePoint(sx * 0.78, 0.46, 0.007 * S)
    ];
    const browGeo = makeTaperedTube(browPts, [0.008 * S, 0.014 * S, 0.012 * S, 0.004 * S], 14, 8, { profile: 'round' });
    const browMesh = markNamedPart(makeMesh(`daruma_brow_${side}`, browGeo, matInk));
    dollOffset.add(browMesh);
    browGeo.dispose();

    const browGoldPts = [
      evalFacePoint(sx * 0.22, 0.70, 0.009 * S),
      evalFacePoint(sx * 0.48, 0.74, 0.009 * S),
      evalFacePoint(sx * 0.72, 0.60, 0.007 * S)
    ];
    const browGoldGeo = makeTaperedTube(browGoldPts, [0.0035 * S, 0.0055 * S, 0.0025 * S], 10, 6, { profile: 'round' });
    dollOffset.add(makeMesh(`daruma_brow_gold_${side}`, browGoldGeo, matGold));
    browGoldGeo.dispose();

    const stachePts = [
      evalFacePoint(sx * 0.06, -0.24, 0.012 * S),
      evalFacePoint(sx * 0.28, -0.22, 0.013 * S),
      evalFacePoint(sx * 0.56, -0.34, 0.010 * S),
      evalFacePoint(sx * 0.74, -0.24, 0.007 * S)
    ];
    const stacheGeo = makeTaperedTube(stachePts, [0.007 * S, 0.014 * S, 0.011 * S, 0.004 * S], 14, 8, { profile: 'round' });
    const stacheMesh = markNamedPart(makeMesh(`daruma_mustache_${side}`, stacheGeo, matInk));
    dollOffset.add(stacheMesh);
    stacheGeo.dispose();

    const cheekWhiskerPts = [
      evalFacePoint(sx * 0.68, -0.02, 0.006 * S),
      evalFacePoint(sx * 0.80, -0.26, 0.006 * S),
      evalFacePoint(sx * 0.64, -0.58, 0.006 * S),
      evalFacePoint(sx * 0.34, -0.76, 0.007 * S)
    ];
    const cheekGeo = makeTaperedTube(cheekWhiskerPts, [0.005 * S, 0.010 * S, 0.011 * S, 0.006 * S], 12, 7, { profile: 'round' });
    dollOffset.add(makeMesh(`daruma_beard_side_${side}`, cheekGeo, matInk));
    cheekGeo.dispose();
  }

  // Sculpted Nose & Determined Mouth
  const [nx, ny, nz] = evalFacePoint(0, -0.05, 0.008 * S);
  const noseGeo = makeSmoothBlob(0.022 * S, { wSeg: 12, hSeg: 10, amp: 0.0, scaleX: 1.15, scaleY: 0.92, scaleZ: 0.85, seed: 5 });
  const noseMesh = markNamedPart(makeMesh('daruma_nose', noseGeo, matFace));
  noseMesh.position.set(nx, ny, nz);
  dollOffset.add(noseMesh);
  noseGeo.dispose();

  const mouthPts = [
    evalFacePoint(-0.20, -0.50, 0.009 * S),
    evalFacePoint(0.00, -0.44, 0.011 * S),
    evalFacePoint(0.20, -0.50, 0.009 * S)
  ];
  const mouthGeo = makeTaperedTube(mouthPts, [0.005 * S, 0.0085 * S, 0.005 * S], 10, 8, { profile: 'round' });
  const mouthMesh = markNamedPart(makeMesh('daruma_mouth', mouthGeo, matLacquerDeep));
  dollOffset.add(mouthMesh);
  mouthGeo.dispose();

  // ---- 4. Gold Belly Calligraphy Medallion, Robe Stripes & Back Seal ----
  const matBellyDecal = makeCanvasDecal('mat_daruma_belly_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = pal.lacquerDeep;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.45, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = pal.gold;
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.43, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.36, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = pal.gold;
    ctx2d.font = 'bold 126px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(pal.kanji, w * 0.5, h * 0.53, w * 0.62);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.28, metalness: 0.30 });

  mountSurfaceDecal('daruma_belly_kanji', bodyMesh, matBellyDecal, [0.155 * S, 0.155 * S], {
    face: '+z',
    shape: 'circle',
    offsetUV: [0, -0.105 * S],
    surfaceOffset: 0.0055 * S,
    conformToSurface: 'auto',
    parent: dollOffset
  });

  // Sculpted Gold Robe Flank Ribbons (Conformed to Lathe Body)
  for (const sx of [-1, 1]) {
    const side = sx > 0 ? 'l' : 'r';
    for (const [rIdx, azDeg] of [[1, 34], [2, 62]]) {
      const az = sx * (azDeg * Math.PI / 180);
      const ribPts = [
        evalDollSurface(L.dollH * 0.10, az, 0.004 * S),
        evalDollSurface(L.dollH * 0.24, az * 1.04, 0.004 * S),
        evalDollSurface(L.dollH * 0.40, az * 1.02, 0.004 * S)
      ];
      const ribGeo = makeTaperedTube(ribPts, [0.005 * S, 0.0085 * S, 0.004 * S], 12, 6, { profile: 'ribbon', aspect: 0.55 });
      dollOffset.add(makeMesh(`daruma_gold_rib_${side}_${rIdx}`, ribGeo, matGold));
      ribGeo.dispose();
    }
  }

  // Back-3/4 Polish: Gold Plum Crest Seal + Braided Mizuhiki Back Knot
  const matBackSeal = makeCanvasDecal('mat_daruma_back_seal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = pal.lacquerDeep;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = pal.gold;
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.41, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = pal.gold;
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2 - Math.PI * 0.5;
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5 + Math.cos(a) * w * 0.17, h * 0.5 + Math.sin(a) * w * 0.17, w * 0.10, 0, Math.PI * 2);
      ctx2d.fill();
    }
    ctx2d.fillStyle = pal.lacquerDeep;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.07, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.28, metalness: 0.30 });

  mountSurfaceDecal('daruma_back_crest', bodyMesh, matBackSeal, [0.145 * S, 0.145 * S], {
    face: '-z',
    shape: 'circle',
    offsetUV: [0, 0.045 * S],
    surfaceOffset: 0.0055 * S,
    conformToSurface: 'auto',
    parent: dollOffset
  });

  const backKnotY = L.dollH * 0.36;
  const backKnotZ = -evalDollRadius(backKnotY) - 0.006 * S;
  const backKnotMesh = markNamedPart(makeMesh('daruma_back_mizuhiki_knot', new THREE.TorusGeometry(0.022 * S, 0.007 * S, 8, 16), matGold));
  backKnotMesh.position.set(0, backKnotY, backKnotZ);
  dollOffset.add(backKnotMesh);

  for (const sx of [-1, 1]) {
    const tailPts = [
      [0, backKnotY - 0.006 * S, backKnotZ],
      [sx * 0.036 * S, backKnotY - 0.052 * S, backKnotZ - 0.012 * S],
      [sx * 0.052 * S, backKnotY - 0.105 * S, backKnotZ + 0.008 * S]
    ];
    const tailGeo = makeTaperedTube(tailPts, [0.006 * S, 0.005 * S, 0.0035 * S], 10, 6, { profile: 'round' });
    dollOffset.add(makeMesh(`daruma_back_cord_${sx > 0 ? 'l' : 'r'}`, tailGeo, matGold));
    tailGeo.dispose();
  }

  // ---- 5. Structural Ornament Variants (Shimenawa Rope / Festival Crown / Classic) ----
  if (L.isShimenawa) {
    const ropeY = L.dollH * 0.415;
    const ropeSegs = 32;
    for (const strand of [0, 1]) {
      const pts = [];
      const rads = [];
      for (let i = 0; i < ropeSegs; i++) {
        const a = (i / ropeSegs) * Math.PI * 2;
        const frontWeight = 0.5 + 0.5 * Math.cos(a);
        const yOff = Math.sin(a * 8 + strand * Math.PI) * 0.007 * S - frontWeight * 0.018 * S;
        const rOff = 0.016 * S + Math.cos(a * 8 + strand * Math.PI) * 0.005 * S;
        pts.push(evalDollSurface(ropeY + yOff, a, rOff));
        rads.push((0.011 + frontWeight * 0.008) * S);
      }
      const strandGeo = makeTaperedTube(pts, rads, 44, 8, { closed: true, profile: 'round' });
      const strandMesh = makeMesh(`shimenawa_strand_${strand + 1}`, strandGeo, matStraw);
      if (strand === 0) markNamedPart(strandMesh);
      dollOffset.add(strandMesh);
      strandGeo.dispose();
    }

    // 3 Folded Paper Shide Lightning Zigzags
    const shidePts = [
      [-0.010 * S, 0.000],
      [0.010 * S, 0.000],
      [0.016 * S, -0.022 * S],
      [0.002 * S, -0.022 * S],
      [0.014 * S, -0.048 * S],
      [-0.006 * S, -0.048 * S],
      [0.004 * S, -0.072 * S],
      [-0.012 * S, -0.068 * S],
      [-0.016 * S, -0.042 * S],
      [-0.004 * S, -0.042 * S],
      [-0.014 * S, -0.018 * S]
    ];
    const shideGeo = makeBeveledExtrude(shidePts, 0.005 * S, 0.0015 * S, { axis: 'z', bevelSegments: 1 });
    for (const [sIdx, azDeg] of [[1, -28], [2, 28], [3, 180]]) {
      const az = azDeg * Math.PI / 180;
      const [sx, sy, sz] = evalDollSurface(ropeY - 0.014 * S, az, 0.024 * S);
      const shide = makeMesh(`shimenawa_shide_${sIdx}`, shideGeo, matPaper);
      shide.position.set(sx, sy, sz);
      shide.rotation.set(0.08, az, (rand() - 0.5) * 0.08);
      dollOffset.add(shide);
    }
    shideGeo.dispose();

    // Central Brass Suzu Shrine Bell + Glowing Blessing Core
    const [bx, by, bz] = evalDollSurface(ropeY - 0.032 * S, 0, 0.028 * S);
    const bellGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.028 * S],
      [0.024 * S, -0.022 * S],
      [0.032 * S, -0.004 * S],
      [0.036 * S, 0.000],
      [0.032 * S, 0.006 * S],
      [0.024 * S, 0.024 * S],
      [0, 0.030 * S]
    ], 16));
    const bellMesh = markNamedPart(makeMesh('shimenawa_suzu_bell', bellGeo, matGold));
    bellMesh.position.set(bx, by, bz);
    dollOffset.add(bellMesh);
    bellGeo.dispose();

    const bellCore = makeMesh('shimenawa_bell_core', new THREE.SphereGeometry(0.012 * S, 10, 8), matGlow, false);
    bellCore.position.set(bx, by - 0.018 * S, bz + 0.014 * S);
    dollOffset.add(bellCore);
  } else if (L.isFestivalCrown) {
    // Braided Gold Festival Headband
    const bandY = L.dollH * 0.84;
    const bandPts = [];
    for (let i = 0; i < 24; i++) {
      const a = (i / 24) * Math.PI * 2;
      bandPts.push(evalDollSurface(bandY, a, 0.008 * S));
    }
    const bandGeo = makeTaperedTube(bandPts, 0.011 * S, 32, 8, { closed: true, profile: 'round' });
    const bandMesh = markNamedPart(makeMesh('festival_crown_band', bandGeo, matGold));
    dollOffset.add(bandMesh);
    bandGeo.dispose();

    // Asymmetric Golden Lucky Fan (Sensu) Crest on Crown
    const fanGroup = makeGroup('festival_lucky_fan');
    fanGroup.position.set(0.024 * S, L.dollH - 0.018 * S, -0.010 * S);
    fanGroup.rotation.set(-0.14, 0.12, -0.18);
    dollOffset.add(fanGroup);

    const fanPts = [[0, 0]];
    const fanSteps = 9;
    for (let i = 0; i <= fanSteps; i++) {
      const a = (-62 + (i / fanSteps) * 124) * Math.PI / 180;
      const rFan = (i % 2 === 0 ? 0.145 : 0.136) * S;
      fanPts.push([Math.sin(a) * rFan, Math.cos(a) * rFan]);
    }
    const fanGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(fanPts, 0.012 * S, 0.003 * S, { axis: 'z', bevelSegments: 1 }));
    const fanMesh = markNamedPart(makeMesh('festival_fan_blade', fanGeo, matGold));
    fanGroup.add(fanMesh);
    fanGeo.dispose();

    const sunDisk = makeMesh('festival_fan_sun', new THREE.CylinderGeometry(0.030 * S, 0.030 * S, 0.016 * S, 16), matLacquer);
    sunDisk.rotation.x = Math.PI / 2;
    sunDisk.position.set(0, 0.082 * S, 0);
    fanGroup.add(sunDisk);

    const fanPin = makeMesh('festival_fan_pivot_gem', new THREE.SphereGeometry(0.015 * S, 10, 8), matGlow, false);
    fanPin.position.set(0, 0.012 * S, 0.008 * S);
    fanGroup.add(fanPin);

    // Pine & Plum Blossom Hairpin Accent on Left Temple
    const [px, py, pz] = evalDollSurface(bandY + 0.010 * S, 0.68, 0.014 * S);
    const pineGeo = makeBeveledExtrude(
      [[0, 0], [0.022 * S, 0.048 * S], [0.004 * S, 0.038 * S], [-0.016 * S, 0.056 * S], [-0.018 * S, 0.022 * S]],
      0.007 * S, 0.002 * S, { axis: 'z', bevelSegments: 1 }
    );
    const pineSprig = makeMesh('festival_pine_sprig', pineGeo, matPine);
    pineSprig.position.set(px, py, pz);
    pineSprig.rotation.set(0.1, 0.68, -0.32);
    dollOffset.add(pineSprig);
    pineGeo.dispose();

    const petalGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2;
      const petal = makeMesh(`festival_blossom_petal_${i + 1}`, petalGeo, matBlossom);
      petal.position.set(px + Math.cos(a) * 0.013 * S, py + 0.006 * S + Math.sin(a) * 0.013 * S, pz + 0.014 * S);
      petal.scale.set(1.0, 1.0, 0.55);
      dollOffset.add(petal);
    }
    petalGeo.dispose();
  } else {
    // Classic Minimalist Gold Collar Ring
    const collarY = L.dollH * 0.42;
    const collarPts = [];
    for (let i = 0; i < 24; i++) {
      const a = (i / 24) * Math.PI * 2;
      collarPts.push(evalDollSurface(collarY, a, 0.005 * S));
    }
    const collarGeo = makeTaperedTube(collarPts, 0.007 * S, 32, 8, { closed: true, profile: 'round' });
    dollOffset.add(markNamedPart(makeMesh('classic_gold_collar', collarGeo, matGold)));
    collarGeo.dispose();
  }

  // ---- 6. Sockets & Analytical Colliders ----
  addSocket('top_stack', dollOffset, [0, L.dollH + 0.006 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('vfx_origin', dollOffset, [0, L.dollH * 0.55, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket(
    'slot_1',
    animGroup,
    L.hasCushionStand ? [L.standW * 0.36, L.standTotalH, L.standD * 0.28] : [L.rDollMax + 0.06 * S, 0, 0.06 * S],
    [0, 0, 0],
    { accepts: ['pickup', 'prop_small'] }
  );

  addAutoCollider(dollOffset, {
    name: 'col_daruma_body',
    type: 'capsule',
    parentNode: dollOffset,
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