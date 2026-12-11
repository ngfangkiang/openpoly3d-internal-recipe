// Asset: brick_chimney_pot | Pack: victorian_gothic | OpenPoly3D V1.0 Recipe
// Sculpted Victorian brick chimney stack with corbeled coping, octagonal terracotta pot(s), and optional iron rain cowl.
// Rig: static_diorama | Pivot: bottom-center | Align: bottom-only

export const meta = {
  id: 'brick_chimney_pot',
  name: 'Brick Chimney Pot',
  pack: 'victorian_gothic',
  archetype: 'nature_structure',
  rigClass: 'static_diorama',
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
  affordances: ['rooftop_accent', 'vfx_exhaust_emitter', 'night_hearth_glow', 'customizable_colorway'],
  sceneTags: ['chimney', 'brick', 'terracotta', 'victorian', 'rooftop', 'architecture', 'vinyl_chibi'],
  region: ['europe', 'uk'],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    vfx_exhaust: 'Primary terracotta flue mouth for rising smoke puffs or chimney steam VFX',
    roof_mount: 'Top crown anchor above the chimney cap for small rooftop props or birds',
    front_entry: 'Front base reference point in front of the cast-iron cleanout hatch'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'london_red',
      options: ['london_red', 'soot_charcoal', 'bath_limestone']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    stackHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.92,
      min: 0.68,
      max: 1.24,
      step: 0.08
    },
    potCount: {
      type: 'number',
      group: 'structure',
      default: 1,
      min: 1,
      max: 2,
      step: 1
    },
    hasRainCowl: {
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
      min: 0.75,
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'London Red Single Pot',
      values: { colorway: 'london_red', accentColor: '', stackHeight: 0.92, potCount: 1, hasRainCowl: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Cottage Flue',
      values: { colorway: 'bath_limestone', accentColor: '', stackHeight: 0.68, potCount: 1, hasRainCowl: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Twin Victorian Stack',
      values: { colorway: 'london_red', accentColor: '', stackHeight: 1.24, potCount: 2, hasRainCowl: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Hearth-Lit Charcoal Twin',
      values: { colorway: 'soot_charcoal', accentColor: '#FF7A24', stackHeight: 1.00, potCount: 2, hasRainCowl: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Limestone Twin Pots',
      values: { colorway: 'bath_limestone', accentColor: '#FF9E2C', stackHeight: 1.08, potCount: 2, hasRainCowl: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'victorian_dormer_window',
    'wrought_iron_weathervane',
    'slate_roof_ridge_crest',
    'cast_iron_gutter_downspout'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, rand,
    inferWorldTerrainRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeSmoothBlob, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['london_red', 'soot_charcoal', 'bath_limestone'], 'london_red');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const stackHeight = clamp(options.stackHeight, 0.68, 1.24, 0.92);
  const potCount = clampInt(options.potCount, 1, 2, 1);
  const hasRainCowl = options.hasRainCowl !== undefined ? Boolean(options.hasRainCowl) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, stackHeight, potCount, hasRainCowl, nightMode, scale: S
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
    london_red:     { brick: '#A64B3A', brickAlt: '#823628', mortar: '#D9CEBC', pot: '#C76846', iron: '#3A404A', brass: '#D4A24C', glow: '#FF8A2B' },
    soot_charcoal:  { brick: '#565A62', brickAlt: '#3F434B', mortar: '#9DA3AB', pot: '#B35E42', iron: '#2C313A', brass: '#C99748', glow: '#FF7A24' },
    bath_limestone: { brick: '#C7B598', brickAlt: '#A89476', mortar: '#E6DEC8', pot: '#D17A54', iron: '#414750', brass: '#D9AB54', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.london_red;
  const glowHex = resolveHex(accentColor, pal.glow);

  const stackWBase = (potCount === 2 ? 1.12 : 0.74) * S;
  const stackDBase = 0.72 * S;
  const stackH = stackHeight * S;
  const taper = 0.93;
  const plinthH = 0.14 * S;
  const plinthW = stackWBase + 0.24 * S;
  const plinthD = stackDBase + 0.24 * S;
  const stackBaseY = plinthH - 0.015 * S;
  const topW = stackWBase * taper;
  const topD = stackDBase * taper;
  const corbel1H = 0.082 * S;
  const corbel2H = 0.086 * S;
  const copingH = 0.076 * S;
  const flaunchH = 0.072 * S;
  const stackTopY = stackBaseY + stackH;
  const corbel1Y = stackTopY + corbel1H * 0.5 - 0.012 * S;
  const corbel2Y = stackTopY + corbel1H + corbel2H * 0.5 - 0.020 * S;
  const copingY = stackTopY + corbel1H + corbel2H + copingH * 0.5 - 0.026 * S;
  const copingTopY = copingY + copingH * 0.5;
  const flaunchY = copingTopY + flaunchH * 0.5 - 0.012 * S;
  const potBaseY = copingTopY + flaunchH - 0.036 * S;
  const potH = 0.62 * S;
  const rPotBase = 0.175 * S;
  const rPotTop = 0.142 * S;
  const potSpacing = 0.44 * S;
  const rCowl = 0.185 * S;
  const cowlRise = 0.15 * S;
  const cowlConeH = 0.145 * S;
  const hatchY = stackBaseY + stackH * 0.48;

  const L = strictLayout({
    S, stackWBase, stackDBase, stackH, taper,
    plinthW, plinthH, plinthD, stackBaseY, topW, topD,
    corbel1H, corbel2H, copingH, flaunchH,
    stackTopY, corbel1Y, corbel2Y, copingY, copingTopY, flaunchY,
    potBaseY, potH, rPotBase, rPotTop, potSpacing,
    rCowl, cowlRise, cowlConeH, hatchY
  });

  const matBrick = makeMat('mat_chimney_brick', 'stone_mineral', {
    color: pal.brick, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
  });
  const matBrickAlt = makeMat('mat_chimney_brick_alt', 'stone_mineral', {
    color: pal.brickAlt, roughness: 0.86, metalness: 0.02, microKind: 'stone', weathering: 'subtle'
  });
  const matMortar = makeMat('mat_chimney_mortar', 'secondary_trim', {
    color: pal.mortar, roughness: 0.90, metalness: 0.01, microKind: 'stone'
  });
  const matPot = makeMat('mat_terracotta_pot', 'primary_surface', {
    color: pal.pot, roughness: 0.52, metalness: 0.04, weathering: 'subtle'
  });
  const matFlashing = makeMat('mat_lead_flashing', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_foundry_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matSoot = makeMat('mat_flue_soot', 'secondary_trim', {
    color: '#22242A', roughness: 0.92, metalness: 0.02
  });
  const matMoss = makeMat('mat_roof_moss', 'primary_surface', {
    color: '#4F8A42', roughness: 0.82, metalness: 0.02
  });
  const matEmber = makeMat('mat_flue_ember', 'emissive_core', {
    color: glowHex, roughness: 0.16, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.14,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.london_red;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_chimney_brick) matByName.mat_chimney_brick.color.set(p.brick);
    if (matByName.mat_chimney_brick_alt) matByName.mat_chimney_brick_alt.color.set(p.brickAlt);
    if (matByName.mat_chimney_mortar) matByName.mat_chimney_mortar.color.set(p.mortar);
    if (matByName.mat_terracotta_pot) matByName.mat_terracotta_pot.color.set(p.pot);
    if (matByName.mat_lead_flashing) matByName.mat_lead_flashing.color.set(p.iron);
    if (matByName.mat_foundry_brass) matByName.mat_foundry_brass.color.set(p.brass);
    if (matByName.mat_flue_ember) {
      matByName.mat_flue_ember.color.set(g);
      setDayEmissive(matByName.mat_flue_ember, g, 0.14);
      setNightEmissive(matByName.mat_flue_ember, g, 1.45);
    }
  });

  // 1. Stepped Slate Roof Plinth & Weathered Lead Flashing Apron
  const plinthGeo = makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.036 * S, 2, 2.4);
  const plinthMesh = markNamedPart(makeMesh('chimney_roof_plinth', plinthGeo, matMortar));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const flashH = 0.115 * S;
  const flashGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.stackWBase + 0.10 * S, flashH, L.stackDBase + 0.10 * S, 0.022 * S, 2, 2.5, 0.90));
  const flashMesh = markNamedPart(makeMesh('chimney_lead_flashing', flashGeo, matFlashing));
  flashMesh.position.set(0, L.plinthH + flashH * 0.5 - 0.012 * S, 0);
  animGroup.add(flashMesh);
  flashGeo.dispose();

  const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.032 * S, 0.022 * S, 0.006 * S, 1, 2.6));
  for (const sz of [-1, 1]) {
    for (const sx of [-0.30, 0.30]) {
      const clip = makeMesh(`flashing_clip_${sz > 0 ? 'f' : 'b'}_${sx > 0 ? 'l' : 'r'}`, clipGeo, matBrass);
      clip.position.set(sx * L.stackWBase, L.plinthH + 0.045 * S, sz * (L.stackDBase * 0.5 + 0.044 * S));
      animGroup.add(clip);
    }
  }
  clipGeo.dispose();

  // 2. Tapered Brick Chimney Stack & Staggered Corner Quoins
  const stackGeo = makeRoundedBox(L.stackWBase, L.stackH, L.stackDBase, 0.036 * S, 2, 2.45, L.taper);
  const stackMesh = markNamedPart(makeMesh('chimney_brick_stack', stackGeo, matBrick));
  stackMesh.position.set(0, L.stackBaseY + L.stackH * 0.5, 0);
  animGroup.add(stackMesh);
  stackGeo.dispose();

  const quoinRows = Math.max(3, Math.min(5, Math.round(stackHeight / 0.22)));
  const quoinH = 0.095 * S;
  const quoinLongGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.145 * S, quoinH, 0.098 * S, 0.014 * S, 1, 2.5));
  const quoinShortGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.105 * S, quoinH, 0.138 * S, 0.014 * S, 1, 2.5));
  for (let row = 0; row < quoinRows; row++) {
    const u = (row + 0.65) / (quoinRows + 0.35);
    const qy = L.stackBaseY + 0.11 * S + u * (L.stackH - 0.20 * S);
    const tAtY = 1 - (1 - L.taper) * ((qy - L.stackBaseY) / L.stackH);
    const useLong = row % 2 === 0;
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const q = makeMesh(`brick_quoin_${row}_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, useLong ? quoinLongGeo : quoinShortGeo, matBrickAlt);
        const hx = L.stackWBase * 0.5 * tAtY;
        const hz = L.stackDBase * 0.5 * tAtY;
        q.position.set(sx * (hx - (useLong ? 0.048 : 0.032) * S), qy, sz * (hz - (useLong ? 0.028 : 0.044) * S));
        q.rotation.y = (rand() - 0.5) * 0.035;
        animGroup.add(q);
      }
    }
  }
  quoinLongGeo.dispose();
  quoinShortGeo.dispose();

  // 3. Stepped Corbel Crown, Limestone Coping Slab & Mortar Flaunching Bed
  const corbel1Geo = bakeConvexEdgeHighlight(makeRoundedBox(L.topW + 0.075 * S, L.corbel1H, L.topD + 0.075 * S, 0.018 * S, 2, 2.45));
  const corbel1 = markNamedPart(makeMesh('chimney_corbel_lower', corbel1Geo, matBrickAlt));
  corbel1.position.set(0, L.corbel1Y, 0);
  animGroup.add(corbel1);
  corbel1Geo.dispose();

  const corbel2Geo = bakeConvexEdgeHighlight(makeRoundedBox(L.topW + 0.145 * S, L.corbel2H, L.topD + 0.145 * S, 0.020 * S, 2, 2.45));
  const corbel2 = markNamedPart(makeMesh('chimney_corbel_upper', corbel2Geo, matBrick));
  corbel2.position.set(0, L.corbel2Y, 0);
  animGroup.add(corbel2);
  corbel2Geo.dispose();

  const copingGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.topW + 0.21 * S, L.copingH, L.topD + 0.21 * S, 0.022 * S, 2, 2.45));
  const copingMesh = markNamedPart(makeMesh('chimney_coping_slab', copingGeo, matMortar));
  copingMesh.position.set(0, L.copingY, 0);
  animGroup.add(copingMesh);
  copingGeo.dispose();

  const flaunchGeo = makeRoundedBox(L.topW + 0.04 * S, L.flaunchH, L.topD + 0.04 * S, 0.024 * S, 2, 2.35, 0.78);
  const flaunchMesh = markNamedPart(makeMesh('chimney_flaunching_bed', flaunchGeo, matMortar));
  flaunchMesh.position.set(0, L.flaunchY, 0);
  animGroup.add(flaunchMesh);
  flaunchGeo.dispose();

  // 4. Sculpted Octagonal Terracotta Chimney Pot(s), Recessed Flue Throat & Optional Rain Cowl
  const potProfile = [
    [0, 0],
    [L.rPotBase * 1.06, 0],
    [L.rPotBase * 1.06, 0.055 * S],
    [L.rPotBase * 0.94, 0.085 * S],
    [L.rPotBase * 0.96, 0.145 * S],
    [L.rPotBase * 1.03, 0.165 * S],
    [L.rPotBase * 0.92, 0.190 * S],
    [L.rPotTop * 0.98, L.potH * 0.72],
    [L.rPotTop * 1.12, L.potH * 0.80],
    [L.rPotTop * 1.04, L.potH * 0.86],
    [L.rPotTop * 1.18, L.potH * 0.95],
    [L.rPotTop * 1.16, L.potH],
    [L.rPotTop * 0.82, L.potH],
    [L.rPotTop * 0.72, L.potH - 0.11 * S],
    [0, L.potH - 0.11 * S]
  ];
  const potGeo = bakeConvexEdgeHighlight(makeLatheProfile(potProfile, 12, null, 36));

  const sootDiscGeo = makeLatheProfile([
    [0, 0],
    [L.rPotTop * 0.70, 0],
    [L.rPotTop * 0.70, 0.022 * S],
    [0, 0.022 * S]
  ], 10);

  const emberGeo = makeSmoothBlob(L.rPotTop * 0.42, {
    wSeg: 10, hSeg: 7, amp: 0.14, freq: 3.2, scaleX: 1.0, scaleY: 0.55, scaleZ: 1.0, seed: 11
  });

  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.064 * S, 0.036 * S, 0.008 * S, 1, 2.5));

  const cowlCapGeo = hasRainCowl ? bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0.022 * S],
    [L.rCowl * 0.88, 0.012 * S],
    [L.rCowl * 1.02, 0],
    [L.rCowl * 1.04, 0.024 * S],
    [L.rCowl * 0.62, L.cowlConeH * 0.65],
    [0.028 * S, L.cowlConeH],
    [0, L.cowlConeH]
  ], 14, null, 40)) : null;

  const finialGeo = hasRainCowl ? makeLatheProfile([
    [0, 0],
    [0.024 * S, 0],
    [0.026 * S, 0.022 * S],
    [0.014 * S, 0.040 * S],
    [0.022 * S, 0.062 * S],
    [0.009 * S, 0.105 * S],
    [0, 0.125 * S]
  ], 10) : null;

  const potXs = potCount === 2 ? [-L.potSpacing * 0.5, L.potSpacing * 0.5] : [0];
  for (const [idx, px] of potXs.entries()) {
    const potIdx = idx + 1;
    const potMesh = markNamedPart(makeMesh(`chimney_terracotta_pot_${potIdx}`, potGeo, matPot));
    potMesh.position.set(px, L.potBaseY, 0);
    potMesh.rotation.y = Math.PI / 12 + (idx === 1 ? 0.05 : -0.03);
    animGroup.add(potMesh);

    const neckBand = makeMesh(`pot_collar_band_${potIdx}`, new THREE.TorusGeometry(L.rPotTop * 1.04, 0.015 * S, 8, 16), matFlashing);
    neckBand.rotation.x = Math.PI / 2;
    neckBand.position.set(px, L.potBaseY + L.potH * 0.78, 0);
    animGroup.add(neckBand);

    for (let li = 0; li < 4; li++) {
      const ang = (li * Math.PI) / 2 + Math.PI / 4;
      const lug = makeMesh(`pot_crown_lug_${potIdx}_${li + 1}`, lugGeo, matPot);
      lug.position.set(px + Math.cos(ang) * L.rPotTop * 1.06, L.potBaseY + L.potH + 0.012 * S, Math.sin(ang) * L.rPotTop * 1.06);
      lug.rotation.y = -ang;
      animGroup.add(lug);
    }

    const sootDisc = makeMesh(`chimney_soot_throat_${potIdx}`, sootDiscGeo, matSoot, false);
    sootDisc.position.set(px, L.potBaseY + L.potH - 0.105 * S, 0);
    animGroup.add(sootDisc);

    const emberMesh = markNamedPart(makeMesh(`chimney_ember_core_${potIdx}`, emberGeo, matEmber, false));
    emberMesh.position.set(px, L.potBaseY + L.potH - 0.072 * S, 0);
    animGroup.add(emberMesh);

    if (hasRainCowl && cowlCapGeo && finialGeo) {
      const cowlY = L.potBaseY + L.potH + L.cowlRise;
      const capMesh = markNamedPart(makeMesh(`chimney_rain_cowl_${potIdx}`, cowlCapGeo, matFlashing));
      capMesh.position.set(px, cowlY, 0);
      animGroup.add(capMesh);

      const finial = makeMesh(`chimney_cowl_finial_${potIdx}`, finialGeo, matBrass);
      finial.position.set(px, cowlY + L.cowlConeH - 0.012 * S, 0);
      animGroup.add(finial);

      for (let si = 0; si < 4; si++) {
        const ang = (si * Math.PI) / 2;
        const rBot = L.rPotTop * 1.02;
        const rTop = L.rCowl * 0.72;
        makeStrutBetween(
          `cowl_strut_${potIdx}_${si + 1}`,
          [px + Math.cos(ang) * rBot, L.potBaseY + L.potH * 0.78, Math.sin(ang) * rBot],
          [px + Math.cos(ang) * rTop, cowlY + 0.025 * S, Math.sin(ang) * rTop],
          0.011 * S,
          matFlashing,
          { parent: animGroup, embed: 0.016 * S }
        );
      }
    }
  }
  potGeo.dispose();
  sootDiscGeo.dispose();
  emberGeo.dispose();
  lugGeo.dispose();
  if (cowlCapGeo) cowlCapGeo.dispose();
  if (finialGeo) finialGeo.dispose();

  // 5. Front Cast-Iron Cleanout Hatch + 512px Embossed Foundry Plaque (+Z)
  const hatchTaper = 1 - (1 - L.taper) * ((L.hatchY - L.stackBaseY) / L.stackH);
  const zWallHatch = L.stackDBase * 0.5 * hatchTaper;
  const hatchD = 0.076 * S;
  const hatchGeo = makeRecessedPanel(0.28 * S, 0.24 * S, hatchD, 0.034 * S, 0.036 * S, 0.010 * S);
  const hatchMesh = markNamedPart(makeMesh('chimney_cleanout_hatch', hatchGeo, matFlashing));
  hatchMesh.position.set(0, L.hatchY, zWallHatch + 0.024 * S);
  animGroup.add(hatchMesh);
  hatchGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.072 * S, 0.026 * S, 0.006 * S, 1, 2.6));
  const latchMesh = makeMesh('hatch_brass_latch', latchGeo, matBrass);
  latchMesh.position.set(0.095 * S, L.hatchY, zWallHatch + hatchD * 0.5 + 0.026 * S);
  animGroup.add(latchMesh);
  latchGeo.dispose();

  const matFoundryPlaque = makeCanvasDecal('mat_foundry_plaque', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B3038';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 14;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);
    ctx2d.strokeStyle = '#8A6D34';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(34, 34, w - 68, h - 68);
    ctx2d.fillStyle = '#E8C574';
    ctx2d.font = 'bold 58px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('VICTORIA', w * 0.5, h * 0.36, w - 96);
    ctx2d.font = 'bold 46px serif';
    ctx2d.fillText('FLUE 1884', w * 0.5, h * 0.66, w - 96);
  }, { width: 512, height: 384, roughness: 0.36, metalness: 0.32 });
  mountSurfaceDecal('chimney_foundry_plaque', hatchMesh, matFoundryPlaque, [0.19 * S, 0.15 * S], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.036 * S,
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  // 6. Back-3/4 Iron Tie-Ring & Hero Asymmetric Side Brace + Corner Moss
  const backWallZ = -zWallHatch;
  const backPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.12 * S, 0.032 * S, 0.008 * S, 1, 2.6));
  const backPlate = makeMesh('chimney_back_tie_plate', backPlateGeo, matFlashing);
  backPlate.position.set(0, L.hatchY + 0.06 * S, backWallZ - 0.006 * S);
  animGroup.add(backPlate);
  backPlateGeo.dispose();

  const backRing = makeMesh('chimney_back_tie_ring', new THREE.TorusGeometry(0.044 * S, 0.011 * S, 8, 14), matBrass);
  backRing.position.set(0, L.hatchY + 0.02 * S, backWallZ - 0.024 * S);
  backRing.rotation.x = 0.22;
  animGroup.add(backRing);

  if (hasRainCowl) {
    const braceXWall = L.stackWBase * 0.5 * hatchTaper;
    const bracePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.14 * S, 0.12 * S, 0.008 * S, 1, 2.6));
    const bracePlate = markNamedPart(makeMesh('chimney_wind_brace_plate', bracePlateGeo, matFlashing));
    bracePlate.position.set(braceXWall + 0.006 * S, L.stackBaseY + L.stackH * 0.68, -0.06 * S);
    animGroup.add(bracePlate);
    bracePlateGeo.dispose();

    makeStrutBetween(
      'chimney_wind_brace_strut',
      [braceXWall + 0.012 * S, L.stackBaseY + L.stackH * 0.68, -0.06 * S],
      [L.plinthW * 0.5 - 0.045 * S, L.plinthH - 0.01 * S, -0.06 * S],
      0.015 * S,
      matFlashing,
      { parent: animGroup, embed: 0.018 * S }
    );
  }

  const rMoss = 0.075 * S;
  const mossGeo1 = makeSmoothBlob(rMoss, { wSeg: 10, hSeg: 7, amp: 0.14, freq: 3.0, scaleX: 1.2, scaleY: 0.65, scaleZ: 1.1, seed: 5 });
  const mossGeo2 = makeSmoothBlob(rMoss * 0.74, { wSeg: 9, hSeg: 6, amp: 0.16, freq: 3.4, scaleX: 1.1, scaleY: 0.72, scaleZ: 1.0, seed: 9 });
  const mossX = -(L.plinthW * 0.5 - rMoss * 1.25);
  const mossZ = L.plinthD * 0.5 - rMoss * 1.25;
  const moss1 = makeMesh('chimney_corner_moss_1', mossGeo1, matMoss);
  moss1.position.set(mossX, L.plinthH + 0.025 * S, mossZ);
  const moss2 = makeMesh('chimney_corner_moss_2', mossGeo2, matMoss);
  moss2.position.set(mossX + 0.065 * S, L.plinthH + 0.020 * S, mossZ - 0.042 * S);
  animGroup.add(moss1, moss2);
  mossGeo1.dispose();
  mossGeo2.dispose();

  // 7. Standard Sockets & Analytical Collider
  const topCrownY = L.potBaseY + L.potH + (hasRainCowl ? L.cowlRise + L.cowlConeH + 0.12 * S : 0.02 * S);
  addSocket('vfx_exhaust', animGroup, [potXs[0], L.potBaseY + L.potH + 0.02 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_trail']
  });
  addSocket('roof_mount', animGroup, [0, topCrownY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('front_entry', animGroup, [0, L.plinthH, L.plinthD * 0.5 + 0.05 * S], [0, 0, 0], {
    accepts: ['prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_chimney_main',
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