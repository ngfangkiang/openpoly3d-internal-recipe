// Asset: honor_pillar_katana_stand | Pack: feudal_japan | OpenPoly3D V1.0 Recipe
// Ceremonial Feudal Japan honor pillar with flared eaves cap, tiered katana-kake display cradles,
// sculpted katanas, clan wadang crest, rear honor plaque, hanging chochin lantern, and stone brazier.

export const meta = {
  id: 'honor_pillar_katana_stand',
  name: 'Honor Pillar Katana Stand',
  pack: 'feudal_japan',
  archetype: 'nature_structure',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'weapon_display_rack', 'night_lantern', 'customizable_colorway'],
  sceneTags: ['feudal_japan', 'samurai', 'katana', 'pillar', 'dojo', 'shrine', 'stand', 'vinyl_chibi'],
  region: ['east_asia'],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Ceremonial front plinth approach for offering props or floor markers',
    roof_mount: 'Crest of the flared honor pillar roof cap for finials or status markers',
    slot_1: 'Primary lower katana cradle slot accepting melee weapons',
    slot_2: 'Mid-tier katana cradle slot accepting melee weapons',
    slot_3: 'Upper ceremonial katana cradle slot accepting melee weapons'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'vermilion_shrine',
      options: ['vermilion_shrine', 'ebony_shogun', 'hinoki_dojo']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    pillarHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.05,
      min: 1.65,
      max: 2.45,
      step: 0.10
    },
    katanaTiers: {
      type: 'number',
      group: 'structure',
      default: 2,
      min: 1,
      max: 3,
      step: 1
    },
    hasShrineAccents: {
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
      label: 'Vermilion Shrine Pillar',
      values: {
        colorway: 'vermilion_shrine',
        accentColor: '',
        pillarHeight: 2.05,
        katanaTiers: 2,
        hasShrineAccents: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Dojo Stand',
      values: {
        colorway: 'hinoki_dojo',
        accentColor: '',
        pillarHeight: 1.65,
        katanaTiers: 1,
        hasShrineAccents: false,
        nightMode: false,
        scale: 0.85
      }
    },
    grand_max: {
      label: 'Grand Shogun Triple Rack',
      values: {
        colorway: 'ebony_shogun',
        accentColor: '',
        pillarHeight: 2.45,
        katanaTiers: 3,
        hasShrineAccents: true,
        nightMode: false,
        scale: 1.20
      }
    },
    night_or_state: {
      label: 'Lantern Lit Night Shrine',
      values: {
        colorway: 'vermilion_shrine',
        accentColor: '#FF9E2C',
        pillarHeight: 2.15,
        katanaTiers: 2,
        hasShrineAccents: true,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Tall Bare Triple Pillar',
      values: {
        colorway: 'hinoki_dojo',
        accentColor: '#C93B4B',
        pillarHeight: 2.25,
        katanaTiers: 3,
        hasShrineAccents: false,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'samurai_kabuto_stand',
    'shoji_dojo_screen',
    'torii_shrine_gate',
    'stone_garden_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferWorldTerrainRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeFlaredRoof, evalFlaredRoofY, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['vermilion_shrine', 'ebony_shogun', 'hinoki_dojo'], 'vermilion_shrine');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const pillarHeight = clamp(options.pillarHeight, 1.65, 2.45, 2.05);
  const katanaTiers = clampInt(options.katanaTiers, 1, 3, 2);
  const hasShrineAccents = options.hasShrineAccents !== undefined ? Boolean(options.hasShrineAccents) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, pillarHeight, katanaTiers, hasShrineAccents, nightMode, scale: S
  });

  const roleProfile = inferWorldTerrainRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    vermilion_shrine: {
      pillar: '#B9342D',
      wood: '#6B4226',
      stone: '#737B84',
      roof: '#2D3846',
      saya: '#262328',
      cloth: '#C93B4B',
      brass: '#D8A84E',
      iron: '#363C44',
      glow: '#FF9E2C'
    },
    ebony_shogun: {
      pillar: '#2A272C',
      wood: '#4B3221',
      stone: '#666E78',
      roof: '#25313E',
      saya: '#7E1E24',
      cloth: '#2F5FA8',
      brass: '#E4B854',
      iron: '#313740',
      glow: '#FFAE38'
    },
    hinoki_dojo: {
      pillar: '#A67547',
      wood: '#7A5130',
      stone: '#7E858C',
      roof: '#3B4854',
      saya: '#302B29',
      cloth: '#346E52',
      brass: '#CCA04C',
      iron: '#3C424A',
      glow: '#FFB347'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.vermilion_shrine;
  const glowHex = resolveHex(accentColor, pal.glow);

  const plinthH = 0.14 * S;
  const stepH = 0.08 * S;
  const deckH = 0.05 * S;
  const deckTopY = plinthH + stepH + deckH - 0.015 * S;
  const shaftH = (pillarHeight - 0.56) * S;
  const shaftBaseY = deckTopY - 0.01 * S;
  const roofBaseY = shaftBaseY + shaftH - 0.04 * S;

  const L = strictLayout({
    S,
    plinthW: 1.32 * S,
    plinthH,
    plinthD: 0.92 * S,
    stepW: 1.12 * S,
    stepH,
    stepD: 0.74 * S,
    deckW: 0.96 * S,
    deckH,
    deckD: 0.58 * S,
    deckTopY,
    shaftW: 0.30 * S,
    shaftH,
    shaftD: 0.28 * S,
    shaftBaseY,
    roofBaseY,
    roofW: 1.06 * S,
    roofD: 0.76 * S,
    pitchH: 0.32 * S,
    roofThick: 0.065 * S,
    roofSag: 0.048 * S,
    rackHalfX: 0.21 * S,
    rackFrontZ: 0.25 * S,
    tierBaseY: deckTopY + 0.34 * S,
    tierStepY: 0.22 * S,
    katanaTiers,
    hasShrineAccents,
    rRivet: 0.011 * S,
    rLantern: 0.105 * S,
    rBrazier: 0.125 * S
  });

  const matPillar = makeMat('mat_honor_pillar', 'primary_surface', {
    color: pal.pillar, roughness: 0.44, metalness: 0.06
  });
  const matWood = makeMat('mat_honor_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.03
  });
  const matStone = makeMat('mat_honor_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02
  });
  const matRoof = makeMat('mat_honor_roof', 'secondary_trim', {
    color: pal.roof, roughness: 0.62, metalness: 0.06, microKind: 'roof_tiles'
  });
  const matSaya = makeMat('mat_katana_saya', 'primary_surface', {
    color: pal.saya, roughness: 0.34, metalness: 0.08
  });
  const matCloth = makeMat('mat_katana_wrap', 'cloth_accent', {
    color: pal.cloth, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matBrass = makeMat('mat_honor_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_honor_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.86
  });
  const matGlow = makeMat('mat_lantern_glow', 'emissive_core', {
    color: glowHex, roughness: 0.18, metalness: 0.04,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.vermilion_shrine;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_honor_pillar) matByName.mat_honor_pillar.color.set(p.pillar);
    if (matByName.mat_honor_wood) matByName.mat_honor_wood.color.set(p.wood);
    if (matByName.mat_honor_stone) matByName.mat_honor_stone.color.set(p.stone);
    if (matByName.mat_honor_roof) matByName.mat_honor_roof.color.set(p.roof);
    if (matByName.mat_katana_saya) matByName.mat_katana_saya.color.set(p.saya);
    if (matByName.mat_katana_wrap) matByName.mat_katana_wrap.color.set(p.cloth);
    if (matByName.mat_honor_brass) matByName.mat_honor_brass.color.set(p.brass);
    if (matByName.mat_honor_iron) matByName.mat_honor_iron.color.set(p.iron);
    if (matByName.mat_lantern_glow) {
      matByName.mat_lantern_glow.color.set(g);
      setDayEmissive(matByName.mat_lantern_glow, g, 0.22);
      setNightEmissive(matByName.mat_lantern_glow, g, 1.45);
    }
  });

  const smoothEdge = roleProfile.smoothness || 2.45;

  // 1. Stepped Stone & Timber Plinth
  const plinthGeo = makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.032 * S, 2, smoothEdge);
  const plinthMesh = markNamedPart(makeMesh('honor_plinth_base', plinthGeo, matStone));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const stepGeo = makeRoundedBox(L.stepW, L.stepH, L.stepD, 0.024 * S, 2, smoothEdge);
  const stepMesh = markNamedPart(makeMesh('honor_plinth_step', stepGeo, matStone));
  stepMesh.position.set(0, L.plinthH + L.stepH * 0.5 - 0.008 * S, 0);
  animGroup.add(stepMesh);
  stepGeo.dispose();

  const deckGeo = makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.016 * S, 2, smoothEdge);
  const deckMesh = markNamedPart(makeMesh('honor_timber_deck', deckGeo, matWood));
  deckMesh.position.set(0, L.plinthH + L.stepH + L.deckH * 0.5 - 0.015 * S, 0);
  animGroup.add(deckMesh);
  deckGeo.dispose();

  const cornerShoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.056 * S, 0.064 * S, 0.010 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const shoe = makeMesh(`deck_corner_shoe_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerShoeGeo, matBrass);
      shoe.position.set(sx * (L.deckW * 0.5 - 0.022 * S), L.deckTopY - 0.022 * S, sz * (L.deckD * 0.5 - 0.022 * S));
      animGroup.add(shoe);
    }
  }
  cornerShoeGeo.dispose();

  // 2. Sculpted Pillar Base Collar, Tapered Honor Pillar & Torii-Inspired Lintels
  const baseCollarGeo = makeLatheProfile([
    [0, 0],
    [0.23 * S, 0],
    [0.24 * S, 0.04 * S],
    [0.21 * S, 0.09 * S],
    [0.19 * S, 0.14 * S],
    [0, 0.14 * S]
  ], 12);
  const baseCollar = markNamedPart(makeMesh('pillar_lotus_collar', baseCollarGeo, matStone));
  baseCollar.position.set(0, L.deckTopY - 0.012 * S, -0.04 * S);
  animGroup.add(baseCollar);
  baseCollarGeo.dispose();

  const pillarGeo = makeRoundedBox(L.shaftW, L.shaftH, L.shaftD, 0.028 * S, 2, smoothEdge, 0.92);
  const pillarMesh = markNamedPart(makeMesh('honor_pillar_shaft', pillarGeo, matPillar));
  pillarMesh.position.set(0, L.shaftBaseY + L.shaftH * 0.5, -0.04 * S);
  animGroup.add(pillarMesh);
  pillarGeo.dispose();

  const collarBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shaftW + 0.036 * S, 0.072 * S, L.shaftD + 0.036 * S, 0.012 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  for (const [ci, cyFrac] of [[1, 0.16], [2, 0.84]]) {
    const cy = L.shaftBaseY + L.shaftH * cyFrac;
    const band = makeMesh(`pillar_brass_band_${ci}`, collarBandGeo, matBrass);
    band.position.set(0, cy, -0.04 * S);
    animGroup.add(band);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const rv = makeMesh(`pillar_rivet_${ci}_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matIron);
        rv.position.set(sx * (L.shaftW * 0.34), cy, -0.04 * S + sz * (L.shaftD * 0.5 + 0.020 * S));
        animGroup.add(rv);
      }
    }
  }
  collarBandGeo.dispose();
  rivetGeo.dispose();

  // Upper Torii-style Kasagi Lintel Beam with upturned tips
  const lintelY = L.roofBaseY - 0.05 * S;
  const kasagiPts = [
    [-0.50 * S, 0.02 * S],
    [-0.44 * S, -0.055 * S],
    [0.44 * S, -0.055 * S],
    [0.50 * S, 0.02 * S],
    [0.46 * S, 0.075 * S],
    [0.0, 0.048 * S],
    [-0.46 * S, 0.075 * S]
  ];
  const kasagiGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(kasagiPts, 0.34 * S, 0.014 * S, {
    axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2
  }));
  const lintelBeam = markNamedPart(makeMesh('pillar_kasagi_lintel', kasagiGeo, matWood));
  lintelBeam.position.set(0, lintelY, -0.04 * S);
  animGroup.add(lintelBeam);
  kasagiGeo.dispose();

  // Lower Nuki Tie-Beam + Front Clan Wadang Medallion Decal
  const nukiGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, 0.095 * S, 0.14 * S, 0.016 * S, 2, 2.6));
  const nukiBeam = markNamedPart(makeMesh('pillar_nuki_beam', nukiGeo, matPillar));
  nukiBeam.position.set(0, lintelY - 0.18 * S, -0.04 * S);
  animGroup.add(nukiBeam);
  nukiGeo.dispose();

  const crestPlaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.20 * S, 0.036 * S, 0.012 * S, 2, 2.6));
  const crestPlaque = markNamedPart(makeMesh('pillar_crest_plaque', crestPlaqueGeo, matWood));
  crestPlaque.position.set(0, lintelY - 0.18 * S, -0.04 * S + L.shaftD * 0.5 + 0.022 * S);
  animGroup.add(crestPlaque);
  crestPlaqueGeo.dispose();

  const matWadangDecal = makeCanvasDecal('mat_wadang_crest_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'east_asian_wadang', {
      bgColor: pal.pillar,
      primaryColor: pal.brass,
      accentColor: pal.cloth
    });
  }, { width: 512, height: 512, roughness: 0.32, metalness: 0.24, clipCircle: true });
  mountSurfaceDecal('pillar_wadang_crest', crestPlaque, matWadangDecal, [0.155 * S, 0.155 * S], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  // 3. Flared Shingled Mini-Roof Cap + Gables + Ridge Finials
  const roofGeo = makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' });
  const roofMesh = markNamedPart(makeMesh('pillar_flared_roof', roofGeo, matRoof));
  roofMesh.position.set(0, L.roofBaseY, -0.04 * S);
  animGroup.add(roofMesh);
  roofGeo.dispose();

  const gHalfD = L.roofD * 0.34;
  const gablePts = [[-gHalfD, -0.01 * S]];
  for (let k = 0; k <= 6; k++) {
    const gz = -gHalfD + (k / 6) * gHalfD * 2;
    const gy = evalFlaredRoofY(L.roofW * 0.34, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.015 * S;
    gablePts.push([gz, gy]);
  }
  gablePts.push([gHalfD, -0.01 * S]);
  const gableGeo = makeBeveledExtrude(gablePts, 0.06 * S, 0.010 * S, { axis: 'x', cornerRadius: 0.008 * S });
  for (const sgn of [-1, 1]) {
    const gable = makeMesh(`roof_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matWood);
    gable.position.set(sgn * (L.roofW * 0.34), L.roofBaseY, -0.04 * S);
    animGroup.add(gable);
  }
  gableGeo.dispose();

  const ridgeBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.08 * S, 0.088 * S, 0.105 * S, 0.018 * S, 2, 2.5));
  const ridgeBeam = markNamedPart(makeMesh('roof_ridge_beam', ridgeBeamGeo, matWood));
  ridgeBeam.position.set(0, L.roofBaseY + L.pitchH + 0.025 * S, -0.04 * S);
  animGroup.add(ridgeBeam);
  ridgeBeamGeo.dispose();

  const finialGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, 0.125 * S, 0.125 * S, 0.014 * S, 2, 2.6, 1.15));
  for (const sgn of [-1, 1]) {
    const fin = makeMesh(`roof_finial_${sgn > 0 ? 'l' : 'r'}`, finialGeo, matBrass);
    fin.position.set(sgn * (L.roofW * 0.5 + 0.02 * S), L.roofBaseY + L.pitchH + 0.055 * S, -0.04 * S);
    animGroup.add(fin);
  }
  finialGeo.dispose();

  // Rear Structural Buttress Brace (Back 3/4 Polish)
  makeStrutBetween(
    'pillar_rear_buttress',
    [0, L.deckTopY + 0.02 * S, -L.deckD * 0.42],
    [0, L.shaftBaseY + L.shaftH * 0.42, -0.04 * S - L.shaftD * 0.44],
    [0.048 * S, 0.036 * S],
    matWood,
    { parent: animGroup, embed: 0.025 * S }
  );

  // 4. Tiered Katana-Kake Rack Uprights, Cradles & Sculpted Katanas
  const topTierY = L.tierBaseY + (L.katanaTiers - 1) * L.tierStepY;
  const uprightH = (topTierY - L.deckTopY) + 0.16 * S;
  const uprightGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, uprightH, 0.095 * S, 0.014 * S, 2, 2.6));
  const rackFootGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.055 * S, 0.24 * S, 0.012 * S, 2, 2.6));
  const cradleNotchPts = [
    [-0.048 * S, -0.040 * S],
    [0.048 * S, -0.040 * S],
    [0.052 * S, 0.034 * S],
    [0.028 * S, 0.034 * S],
    [0.018 * S, -0.002 * S],
    [-0.018 * S, -0.002 * S],
    [-0.028 * S, 0.034 * S],
    [-0.052 * S, 0.034 * S]
  ];
  const cradleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cradleNotchPts, 0.058 * S, 0.008 * S, {
    axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 1
  }));

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const ux = sgn * L.rackHalfX;
    const upright = markNamedPart(makeMesh(`rack_upright_${tag}`, uprightGeo, matWood));
    upright.position.set(ux, L.deckTopY + uprightH * 0.5 - 0.01 * S, L.rackFrontZ - 0.04 * S);
    animGroup.add(upright);

    const rFoot = makeMesh(`rack_foot_${tag}`, rackFootGeo, matWood);
    rFoot.position.set(ux, L.deckTopY + 0.022 * S, L.rackFrontZ - 0.04 * S);
    animGroup.add(rFoot);

    makeStrutBetween(
      `rack_tie_strut_${tag}`,
      [ux, L.deckTopY + uprightH * 0.62, L.rackFrontZ - 0.05 * S],
      [sgn * (L.shaftW * 0.36), L.deckTopY + uprightH * 0.72, -0.04 * S + L.shaftD * 0.38],
      0.026 * S,
      matWood,
      { parent: animGroup, embed: 0.02 * S }
    );
  }
  uprightGeo.dispose();
  rackFootGeo.dispose();

  const lowerRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rackHalfX * 2 + 0.06 * S, 0.052 * S, 0.046 * S, 0.010 * S, 2, 2.6));
  const lowerRail = makeMesh('rack_cross_rail', lowerRailGeo, matPillar);
  lowerRail.position.set(0, L.deckTopY + 0.14 * S, L.rackFrontZ - 0.04 * S);
  animGroup.add(lowerRail);
  lowerRailGeo.dispose();

  const tsubaPts = [
    [-0.036 * S, -0.018 * S], [-0.018 * S, -0.042 * S], [0.018 * S, -0.042 * S], [0.036 * S, -0.018 * S],
    [0.036 * S, 0.018 * S], [0.018 * S, 0.042 * S], [-0.018 * S, 0.042 * S], [-0.036 * S, 0.018 * S]
  ];
  const tsubaGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(tsubaPts, 0.014 * S, 0.004 * S, {
    axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 1
  }));
  const endCapGeo = makeLatheProfile([
    [0, 0], [0.022 * S, 0], [0.024 * S, 0.020 * S], [0.020 * S, 0.036 * S], [0, 0.036 * S]
  ], 10);

  for (let t = 0; t < L.katanaTiers; t++) {
    const ty = L.tierBaseY + t * L.tierStepY;
    const zK = L.rackFrontZ + 0.018 * S;
    const tierIdx = t + 1;

    for (const sgn of [-1, 1]) {
      const cradle = makeMesh(`rack_cradle_${tierIdx}_${sgn > 0 ? 'l' : 'r'}`, cradleGeo, matBrass);
      cradle.position.set(sgn * L.rackHalfX, ty, zK);
      animGroup.add(cradle);
    }

    // Sculpted Ceremonial Katana (Saya scabbard + Tsuba guard + Tsuka wrapped hilt + Brass fittings)
    const sayaPts = [
      [-0.25 * S, ty + 0.014 * S, zK],
      [-0.02 * S, ty + 0.006 * S, zK],
      [0.21 * S, ty + 0.014 * S, zK],
      [0.45 * S, ty + 0.042 * S, zK]
    ];
    const sayaGeo = makeTaperedTube(sayaPts, [0.023 * S, 0.022 * S, 0.020 * S, 0.016 * S], 14, 10, {
      profile: 'round', aspect: 1.38, normalHint: [0, 1, 0], capEnds: true
    });
    const sayaMesh = markNamedPart(makeMesh(`katana_saya_${tierIdx}`, sayaGeo, matSaya));
    animGroup.add(sayaMesh);
    sayaGeo.dispose();

    const tsukaPts = [
      [-0.27 * S, ty + 0.015 * S, zK],
      [-0.37 * S, ty + 0.020 * S, zK],
      [-0.47 * S, ty + 0.030 * S, zK]
    ];
    const tsukaGeo = makeTaperedTube(tsukaPts, [0.020 * S, 0.019 * S, 0.021 * S], 10, 10, {
      profile: 'round', aspect: 1.28, normalHint: [0, 1, 0], capEnds: true
    });
    const tsukaMesh = makeMesh(`katana_tsuka_${tierIdx}`, tsukaGeo, matCloth);
    animGroup.add(tsukaMesh);
    tsukaGeo.dispose();

    const tsubaMesh = makeMesh(`katana_tsuba_${tierIdx}`, tsubaGeo, matIron);
    tsubaMesh.position.set(-0.262 * S, ty + 0.015 * S, zK);
    animGroup.add(tsubaMesh);

    const kashira = makeMesh(`katana_kashira_${tierIdx}`, endCapGeo, matBrass);
    kashira.rotation.z = Math.PI * 0.5;
    kashira.position.set(-0.465 * S, ty + 0.030 * S, zK);
    animGroup.add(kashira);

    const kojiri = makeMesh(`katana_kojiri_${tierIdx}`, endCapGeo, matBrass);
    kojiri.rotation.z = -Math.PI * 0.5;
    kojiri.position.set(0.438 * S, ty + 0.041 * S, zK);
    animGroup.add(kojiri);

    const sageoKnot = makeMesh(`katana_sageo_${tierIdx}`, makeRoundedBox(0.056 * S, 0.044 * S, 0.052 * S, 0.012 * S, 1, 2.4), matCloth);
    sageoKnot.position.set(-0.08 * S, ty + 0.008 * S, zK);
    animGroup.add(sageoKnot);

    addSocket(`slot_${tierIdx}`, animGroup, [0, ty + 0.018 * S, zK], [0, 0, 0], {
      accepts: ['weapon_melee']
    });
  }
  cradleGeo.dispose();
  tsubaGeo.dispose();
  endCapGeo.dispose();

  // 5. Optional Shrine Accents (Asymmetric Hanging Chochin Lantern, Stone Brazier & Rear Honor Plaque)
  if (L.hasShrineAccents) {
    // +X Hanging Paper Lantern (Chochin)
    const armY = lintelY - 0.16 * S;
    const lanternX = 0.48 * S;
    const lanternZ = 0.04 * S;
    makeStrutBetween(
      'lantern_cantilever_arm',
      [L.shaftW * 0.42, armY, -0.04 * S],
      [lanternX + 0.06 * S, armY + 0.03 * S, lanternZ],
      0.022 * S,
      matIron,
      { parent: animGroup, embed: 0.025 * S }
    );
    makeStrutBetween(
      'lantern_hang_chain',
      [lanternX, armY + 0.02 * S, lanternZ],
      [lanternX, armY - 0.14 * S, lanternZ],
      0.010 * S,
      matIron,
      { parent: animGroup, embed: 0.015 * S }
    );

    const lanternBodyGeo = makeLatheProfile([
      [0, -0.14 * S],
      [0.062 * S, -0.14 * S],
      [0.095 * S, -0.09 * S],
      [L.rLantern, 0],
      [0.095 * S, 0.09 * S],
      [0.062 * S, 0.14 * S],
      [0, 0.14 * S]
    ], 14);
    const lanternMesh = markNamedPart(makeMesh('shrine_chochin_lantern', lanternBodyGeo, matGlow, false));
    lanternMesh.position.set(lanternX, armY - 0.28 * S, lanternZ);
    animGroup.add(lanternMesh);
    lanternBodyGeo.dispose();

    const lCapGeo = makeLatheProfile([
      [0, 0], [0.068 * S, 0], [0.072 * S, 0.026 * S], [0.045 * S, 0.034 * S], [0, 0.034 * S]
    ], 12);
    const lCapTop = makeMesh('lantern_cap_top', lCapGeo, matIron);
    lCapTop.position.set(lanternX, armY - 0.145 * S, lanternZ);
    const lCapBot = makeMesh('lantern_cap_bot', lCapGeo, matIron);
    lCapBot.rotation.x = Math.PI;
    lCapBot.position.set(lanternX, armY - 0.415 * S, lanternZ);
    animGroup.add(lCapTop, lCapBot);
    lCapGeo.dispose();

    const tasselGeo = makeLatheProfile([
      [0, -0.09 * S], [0.022 * S, -0.08 * S], [0.014 * S, -0.02 * S], [0.018 * S, 0], [0, 0]
    ], 8);
    const tassel = makeMesh('lantern_tassel', tasselGeo, matCloth);
    tassel.position.set(lanternX, armY - 0.44 * S, lanternZ);
    animGroup.add(tassel);
    tasselGeo.dispose();

    // -X Stone Offering / Incense Brazier (Clamped strictly inside plinth footprint)
    const brazierX = -0.44 * S;
    const brazierZ = 0.24 * S;
    const brazierGeo = makeLatheProfile([
      [0, 0],
      [0.095 * S, 0],
      [0.080 * S, 0.045 * S],
      [L.rBrazier, 0.11 * S],
      [0.118 * S, 0.175 * S],
      [0.092 * S, 0.175 * S],
      [0.082 * S, 0.125 * S],
      [0, 0.125 * S]
    ], 14);
    const brazier = markNamedPart(makeMesh('shrine_incense_brazier', brazierGeo, matStone));
    brazier.position.set(brazierX, L.plinthH + L.stepH - 0.012 * S, brazierZ);
    animGroup.add(brazier);
    brazierGeo.dispose();

    const emberGeo = new THREE.SphereGeometry(0.056 * S, 10, 8);
    emberGeo.scale(1.2, 0.45, 1.2);
    const ember = makeMesh('brazier_ember_core', emberGeo, matGlow, false);
    ember.position.set(brazierX, L.plinthH + L.stepH + 0.132 * S, brazierZ);
    animGroup.add(ember);
    emberGeo.dispose();

    // Rear (-Z) Recessed Honor Calligraphy Plaque
    const plaqueFrameGeo = makeRecessedPanel(0.24 * S, 0.56 * S, 0.048 * S, 0.024 * S, 0.022 * S, 0.008 * S, { upAxis: '-z' });
    const rearPlaqueFrame = markNamedPart(makeMesh('pillar_rear_plaque', plaqueFrameGeo, matWood));
    rearPlaqueFrame.position.set(0, L.shaftBaseY + L.shaftH * 0.56, -0.04 * S - L.shaftD * 0.5 - 0.014 * S);
    animGroup.add(rearPlaqueFrame);
    plaqueFrameGeo.dispose();

    const matCalligraphy = makeCanvasDecal('mat_honor_calligraphy', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#EFE3C8';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#B9342D';
      ctx2d.lineWidth = 10;
      ctx2d.strokeRect(14, 14, w - 28, h - 28);
      ctx2d.fillStyle = '#24201E';
      ctx2d.font = 'bold 74px serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      const glyphs = ['名', '誉', '武', '道'];
      glyphs.forEach((ch, idx) => {
        ctx2d.fillText(ch, w * 0.5, h * (0.20 + idx * 0.20), w - 56);
      });
      ctx2d.fillStyle = '#C93B4B';
      ctx2d.fillRect(w * 0.36, h * 0.87, w * 0.28, h * 0.06);
    }, { width: 256, height: 512, roughness: 0.65, metalness: 0.04 });
    mountSurfaceDecal('pillar_rear_calligraphy', rearPlaqueFrame, matCalligraphy, [0.18 * S, 0.48 * S], {
      face: '-z',
      insideRecess: true,
      recessDepth: 0.022 * S,
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  // 6. Standard Architecture Sockets & Analytical Collider
  addSocket('front_entry', animGroup, [0, L.plinthH, L.plinthD * 0.5 + 0.14 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('roof_mount', animGroup, [0, L.roofBaseY + L.pitchH + 0.08 * S, -0.04 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_honor_pillar_stand',
    type: 'box',
    parentNode: animGroup,
    layer: 'architecture'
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