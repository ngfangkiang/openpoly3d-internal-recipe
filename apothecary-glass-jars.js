// Asset: apothecary_glass_jars | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Tiered oak apothecary caddy with sculpted blown-glass jars, luminous elixirs, cork stoppers, and parchment labels.

export const meta = {
  id: 'apothecary_glass_jars',
  name: 'Apothecary Glass Jars',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.45,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_tabletop', 'placeable_floor', 'crafting_ingredient', 'customizable_colorway'],
  sceneTags: ['apothecary', 'alchemy', 'glass', 'jars', 'herbs', 'potion', 'crafting', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Front center tray recess for an extra vial, mortar, or reagent pickup',
    top_stack: 'Top of the hero elixir jar stopper for floating rune or status VFX',
    slot_1: 'Front-left tray corner slot for small apothecary tools or labels'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'herbal_oak',
      options: ['herbal_oak', 'arcane_cobalt', 'victorian_amber']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    jarCount: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 3,
      max: 5,
      step: 1
    },
    hasApothecaryTools: {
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
      label: 'Herbalist Oak Caddy',
      values: { colorway: 'herbal_oak', accentColor: '', jarCount: 4, hasApothecaryTools: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Trio Set',
      values: { colorway: 'victorian_amber', accentColor: '', jarCount: 3, hasApothecaryTools: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Master Alchemist Tray',
      values: { colorway: 'herbal_oak', accentColor: '#FF9E2C', jarCount: 5, hasApothecaryTools: true, openAmount: 0.6, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Luminous Arcane Elixirs',
      values: { colorway: 'arcane_cobalt', accentColor: '#00E5FF', jarCount: 4, hasApothecaryTools: false, openAmount: 0.4, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Victorian Reagent Row',
      values: { colorway: 'victorian_amber', accentColor: '#FF3B6B', jarCount: 5, hasApothecaryTools: false, openAmount: 0.2, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'alchemy_mortar_pestle',
    'wooden_apothecary_shelf',
    'dried_herb_bundle',
    'brass_balance_scale'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['herbal_oak', 'arcane_cobalt', 'victorian_amber'], 'herbal_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const jarCount = clampInt(options.jarCount, 3, 5, 4);
  const hasApothecaryTools = options.hasApothecaryTools !== undefined ? Boolean(options.hasApothecaryTools) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, jarCount, hasApothecaryTools, openAmount, nightMode, scale: scaleVal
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
    herbal_oak:      { wood: '#8C5B34', woodDark: '#633D20', brass: '#D4A24C', glass: '#B8E4F2', cork: '#B8895A', herb: '#46874A', elixir: '#32D9A8', tincture: '#E8912E', crystal: '#FF5C8A', wax: '#B8343E', parchment: '#F3E5C8' },
    arcane_cobalt:   { wood: '#4E3F4C', woodDark: '#342A36', brass: '#B6C2D1', glass: '#9FD8F8', cork: '#9E7858', herb: '#3B8A72', elixir: '#00E5FF', tincture: '#9E6BFF', crystal: '#FF3B9A', wax: '#2F6FD6', parchment: '#ECE9F2' },
    victorian_amber: { wood: '#6B3D24', woodDark: '#472615', brass: '#CFA049', glass: '#D9C79E', cork: '#AD7C4E', herb: '#5D7B3E', elixir: '#FF9E2C', tincture: '#C9443B', crystal: '#F0C44C', wax: '#8A242B', parchment: '#EFE0BE' }
  };
  const pal = PALETTES[colorway] || PALETTES.herbal_oak;
  const elixirHex = resolveHex(accentColor, pal.elixir);

  const S = scaleVal;
  const trayW = (0.56 + (jarCount - 3) * 0.075) * S;
  const trayD = 0.40 * S;
  const trayH = 0.064 * S;
  const trayFootH = 0.026 * S;
  const trayBorder = 0.032 * S;
  const trayRecess = 0.036 * S;
  const trayCenterY = trayFootH + trayH * 0.5;
  const trayTopY = trayFootH + trayH;
  const cavityFloorY = trayTopY - trayRecess;
  const riserW = trayW - trayBorder * 2 - 0.016 * S;
  const riserD = 0.142 * S;
  const riserH = 0.044 * S;
  const riserZ = -trayD * 0.5 + trayBorder + riserD * 0.5 + 0.008 * S;
  const riserTopY = cavityFloorY + riserH - 0.004 * S;

  const rHero = 0.066 * S;
  const heroH = 0.255 * S;
  const rHerb = 0.064 * S;
  const herbH = 0.165 * S;
  const rCrystal = 0.056 * S;
  const crystalH = 0.185 * S;
  const rTincture = 0.044 * S;
  const tinctureH = 0.215 * S;
  const rSalve = 0.052 * S;
  const salveH = 0.125 * S;

  const zRear = riserZ;
  const zFront = 0.082 * S;
  const xHerb = -(trayW * 0.22);
  const xCrystal = trayW * 0.22;
  const xTincture = -(rHero + rTincture + 0.034 * S);
  const xSalve = rHero + rSalve + 0.034 * S;

  const L = strictLayout({
    S, jarCount, hasApothecaryTools,
    trayW, trayD, trayH, trayFootH, trayBorder, trayRecess, trayCenterY, trayTopY, cavityFloorY,
    riserW, riserD, riserH, riserZ, riserTopY,
    rHero, heroH, rHerb, herbH, rCrystal, crystalH, rTincture, tinctureH, rSalve, salveH,
    zRear, zFront, xHerb, xCrystal, xTincture, xSalve
  });

  const matWood = makeMat('mat_caddy_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matWoodDark = makeMat('mat_caddy_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.78, metalness: 0.02
  });
  const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGlass = makeMat('mat_blown_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.42, side: THREE.FrontSide, depthWrite: false,
    transparentLayer: 'outer', hdrClearcoat: 0.85, hdrClearcoatRoughness: 0.08
  });
  const matCork = makeMat('mat_natural_cork', 'secondary_trim', {
    color: pal.cork, roughness: 0.88, metalness: 0.01, microTexture: true, microKind: 'cork'
  });
  const matHerb = makeMat('mat_dried_herb', 'cloth_accent', {
    color: pal.herb, roughness: 0.84, metalness: 0.02, microTexture: true, microKind: 'cloth_fold'
  });
  const matWax = makeMat('mat_wax_seal', 'primary_surface', {
    color: pal.wax, roughness: 0.44, metalness: 0.04
  });
  const matParchment = makeMat('mat_parchment', 'secondary_trim', {
    color: pal.parchment, roughness: 0.82, metalness: 0.01
  });
  const matTincture = makeMat('mat_tincture_oil', 'primary_surface', {
    color: pal.tincture, roughness: 0.16, metalness: 0.08,
    emissive: pal.tincture, emissiveIntensity: nightMode ? 0.55 : 0.06,
    dayEmissive: pal.tincture, dayEmissiveIntensity: 0.06,
    nightEmissive: pal.tincture, nightEmissiveIntensity: 0.55
  });
  const matElixir = makeMat('mat_elixir_core', 'emissive_core', {
    color: elixirHex, roughness: 0.12, metalness: 0.10,
    emissive: elixirHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: elixirHex, dayEmissiveIntensity: 0.22,
    nightEmissive: elixirHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matCrystal = makeMat('mat_reagent_crystal', 'emissive_core', {
    color: pal.crystal, roughness: 0.14, metalness: 0.16,
    emissive: pal.crystal, emissiveIntensity: nightMode ? 1.10 : 0.14,
    dayEmissive: pal.crystal, dayEmissiveIntensity: 0.14,
    nightEmissive: pal.crystal, nightEmissiveIntensity: 1.10
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.herbal_oak;
    const eHex = rHex(applied.accentColor, p.elixir);
    if (matByName.mat_caddy_wood) matByName.mat_caddy_wood.color.set(p.wood);
    if (matByName.mat_caddy_wood_dark) matByName.mat_caddy_wood_dark.color.set(p.woodDark);
    if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
    if (matByName.mat_blown_glass) matByName.mat_blown_glass.color.set(p.glass);
    if (matByName.mat_natural_cork) matByName.mat_natural_cork.color.set(p.cork);
    if (matByName.mat_dried_herb) matByName.mat_dried_herb.color.set(p.herb);
    if (matByName.mat_wax_seal) matByName.mat_wax_seal.color.set(p.wax);
    if (matByName.mat_parchment) matByName.mat_parchment.color.set(p.parchment);
    if (matByName.mat_tincture_oil) {
      matByName.mat_tincture_oil.color.set(p.tincture);
      setDayEmissive(matByName.mat_tincture_oil, p.tincture, 0.06);
      setNightEmissive(matByName.mat_tincture_oil, p.tincture, 0.55);
    }
    if (matByName.mat_elixir_core) {
      matByName.mat_elixir_core.color.set(eHex);
      setDayEmissive(matByName.mat_elixir_core, eHex, 0.22);
      setNightEmissive(matByName.mat_elixir_core, eHex, 1.45);
    }
    if (matByName.mat_reagent_crystal) {
      matByName.mat_reagent_crystal.color.set(p.crystal);
      setDayEmissive(matByName.mat_reagent_crystal, p.crystal, 0.14);
      setNightEmissive(matByName.mat_reagent_crystal, p.crystal, 1.10);
    }
  });

  const makeJarLabelDecal = (decalName, title, subTitle, glyphColor) => makeCanvasDecal(decalName, (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F2E3C2';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#6E4726';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.strokeStyle = '#B88B4A';
    ctx2d.lineWidth = 2;
    ctx2d.strokeRect(16, 16, w - 32, h - 32);
    ctx2d.fillStyle = glyphColor;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.34, 18, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#3E2613';
    ctx2d.font = 'bold 28px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText(title, w * 0.5, h * 0.68, w - 48);
    ctx2d.font = 'italic 18px Georgia, serif';
    ctx2d.fillText(subTitle, w * 0.5, h * 0.85, w - 52);
  }, { width: 256, height: 160, roughness: 0.78, metalness: 0.02 });

  // 1. Primary Oak Apothecary Caddy & Tiered Riser
  const trayGeo = makeRecessedPanel(L.trayW, L.trayH, L.trayD, L.trayBorder, L.trayRecess, 0.011 * S, { upAxis: '+y' });
  const trayMesh = markNamedPart(makeMesh('apothecary_tray_base', trayGeo, matWood));
  trayMesh.position.set(0, L.trayCenterY, 0);
  animGroup.add(trayMesh);
  trayGeo.dispose();

  const riserGeo = makeRoundedBox(L.riserW, L.riserH, L.riserD, 0.008 * S, 2, 2.4);
  const riserMesh = markNamedPart(makeMesh('apothecary_riser_plinth', riserGeo, matWoodDark));
  riserMesh.position.set(0, L.cavityFloorY + L.riserH * 0.5 - 0.004 * S, L.riserZ);
  animGroup.add(riserMesh);
  riserGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0], [0.022 * S, 0], [0.028 * S, L.trayFootH * 0.45],
    [0.022 * S, L.trayFootH], [0, L.trayFootH]
  ], 12);
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.trayH + 0.008 * S, 0.036 * S, 0.006 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`tray_foot_${tag}`, footGeo, matBrass);
      foot.position.set(sx * (L.trayW * 0.5 - 0.044 * S), 0, sz * (L.trayD * 0.5 - 0.044 * S));
      animGroup.add(foot);

      const brk = makeMesh(`tray_corner_bracket_${tag}`, bracketGeo, matBrass);
      brk.position.set(sx * (L.trayW * 0.5 - 0.012 * S), L.trayCenterY, sz * (L.trayD * 0.5 - 0.012 * S));
      animGroup.add(brk);

      const riv = makeMesh(`tray_rivet_${tag}`, rivetGeo, matBrass);
      riv.position.set(sx * (L.trayW * 0.5 - 0.010 * S), L.trayCenterY + 0.012 * S, sz * (L.trayD * 0.5 + 0.007 * S));
      animGroup.add(riv);
    }

    const handlePts = [
      [sx * (L.trayW * 0.5 - 0.006 * S), L.trayCenterY + 0.006 * S, -0.056 * S],
      [sx * (L.trayW * 0.5 + 0.034 * S), L.trayCenterY + 0.018 * S, -0.042 * S],
      [sx * (L.trayW * 0.5 + 0.042 * S), L.trayCenterY + 0.022 * S, 0],
      [sx * (L.trayW * 0.5 + 0.034 * S), L.trayCenterY + 0.018 * S, 0.042 * S],
      [sx * (L.trayW * 0.5 - 0.006 * S), L.trayCenterY + 0.006 * S, 0.056 * S]
    ];
    const handleGeo = makeTaperedTube(handlePts, 0.0075 * S, 14, 8);
    const handleMesh = markNamedPart(makeMesh(`tray_handle_${sx > 0 ? 'l' : 'r'}`, handleGeo, matBrass));
    animGroup.add(handleMesh);
    handleGeo.dispose();
  }
  footGeo.dispose(); bracketGeo.dispose(); rivetGeo.dispose();

  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.028 * S, 0.010 * S, 0.004 * S, 1, 2.8));
  const frontPlaque = makeMesh('tray_front_plaque', plaqueGeo, matBrass);
  frontPlaque.position.set(0, L.trayCenterY, L.trayD * 0.5 + 0.004 * S);
  animGroup.add(frontPlaque);
  const backPlaque = makeMesh('tray_back_plaque', plaqueGeo, matBrass);
  backPlaque.position.set(0, L.trayCenterY, -L.trayD * 0.5 - 0.004 * S);
  animGroup.add(backPlaque);
  plaqueGeo.dispose();

  // 2. Hero Jar 1 — Tall Luminous Elixir Bottle (Center-Rear on Riser)
  const heroBaseY = L.riserTopY - 0.003 * S;
  const heroGlassGeo = makeLatheProfile([
    [0, 0], [L.rHero * 0.86, 0], [L.rHero, 0.018 * S],
    [L.rHero * 0.96, L.heroH * 0.56], [L.rHero * 0.82, L.heroH * 0.72],
    [L.rHero * 0.44, L.heroH * 0.80], [L.rHero * 0.42, L.heroH * 0.94],
    [L.rHero * 0.54, L.heroH * 0.96], [L.rHero * 0.52, L.heroH],
    [0, L.heroH]
  ], 20);
  const heroGlass = markNamedPart(makeMesh('jar_hero_elixir_glass', heroGlassGeo, matGlass));
  heroGlass.position.set(0, heroBaseY, L.zRear);
  animGroup.add(heroGlass);
  heroGlassGeo.dispose();

  const heroLiquidGeo = makeLatheProfile([
    [0, 0.012 * S], [L.rHero * 0.72, 0.012 * S], [L.rHero * 0.82, 0.028 * S],
    [L.rHero * 0.80, L.heroH * 0.54], [L.rHero * 0.68, L.heroH * 0.64],
    [0, L.heroH * 0.66]
  ], 18);
  const heroLiquid = markNamedPart(makeMesh('jar_hero_elixir_liquid', heroLiquidGeo, matElixir, false));
  heroLiquid.position.set(0, heroBaseY, L.zRear);
  animGroup.add(heroLiquid);
  heroLiquidGeo.dispose();

  const heroCollarGeo = new THREE.TorusGeometry(L.rHero * 0.46, 0.0075 * S, 8, 18);
  const heroCollar = makeMesh('jar_hero_neck_collar', heroCollarGeo, matBrass);
  heroCollar.rotation.x = Math.PI * 0.5;
  heroCollar.position.set(0, heroBaseY + L.heroH * 0.86, L.zRear);
  animGroup.add(heroCollar);
  heroCollarGeo.dispose();

  const heroSealGeo = makeLatheProfile([
    [0, 0], [0.016 * S, 0], [0.018 * S, 0.005 * S], [0.013 * S, 0.009 * S], [0, 0.009 * S]
  ], 12);
  const heroSeal = makeMesh('jar_hero_wax_seal', heroSealGeo, matWax);
  heroSeal.rotation.x = Math.PI * 0.5;
  heroSeal.position.set(0.012 * S, heroBaseY + L.heroH * 0.74, L.zRear + L.rHero * 0.78);
  animGroup.add(heroSeal);
  heroSealGeo.dispose();

  const stopperPivot = markNamedPart(mountPivotAtLocal('hero_stopper_pivot', animGroup, [0, heroBaseY + L.heroH, L.zRear], {
    role: 'stopper_slide',
    kind: 'prismatic_slide',
    axes: ['y'],
    limitsMeters: { y: [0, 0.10 * S] },
    defaultOpenRatio: openAmount
  }));
  const stopperOffset = makeOffsetGroup(stopperPivot, 'hero_stopper_offset', { pos: [0, openAmount * 0.08 * S, 0] });

  const heroCorkGeo = makeLatheProfile([
    [0, -0.022 * S], [L.rHero * 0.34, -0.022 * S], [L.rHero * 0.42, 0.012 * S],
    [L.rHero * 0.36, 0.024 * S], [0, 0.024 * S]
  ], 14);
  const heroCork = markNamedPart(makeMesh('jar_hero_cork_plug', heroCorkGeo, matCork));
  stopperOffset.add(heroCork);
  heroCorkGeo.dispose();

  const heroKnobGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0)));
  const heroKnob = markNamedPart(makeMesh('jar_hero_crystal_finial', heroKnobGeo, matBrass));
  heroKnob.position.set(0, 0.036 * S, 0);
  stopperOffset.add(heroKnob);
  heroKnobGeo.dispose();

  const matHeroLabel = makeJarLabelDecal('mat_label_elixir', 'ELIXIR', 'Aetheris IV', elixirHex);
  mountSurfaceDecal('jar_hero_label', heroGlass, matHeroLabel, [0.082 * S, 0.056 * S], {
    face: '+z',
    offsetUV: [0, -0.028 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // 3. Jar 2 — Squat Dried-Herb Apothecary Jar (Front-Left)
  const frontBaseY = L.cavityFloorY - 0.003 * S;
  const herbGlassGeo = makeLatheProfile([
    [0, 0], [L.rHerb * 0.84, 0], [L.rHerb, 0.024 * S],
    [L.rHerb * 0.98, L.herbH * 0.58], [L.rHerb * 0.72, L.herbH * 0.78],
    [L.rHerb * 0.56, L.herbH * 0.86], [L.rHerb * 0.64, L.herbH * 0.94],
    [L.rHerb * 0.60, L.herbH], [0, L.herbH]
  ], 18);
  const herbGlass = markNamedPart(makeMesh('jar_herb_glass', herbGlassGeo, matGlass));
  herbGlass.position.set(L.xHerb, frontBaseY, L.zFront);
  animGroup.add(herbGlass);
  herbGlassGeo.dispose();

  const herbCorkGeo = makeLatheProfile([
    [0, -0.018 * S], [L.rHerb * 0.46, -0.018 * S], [L.rHerb * 0.56, 0.016 * S],
    [L.rHerb * 0.52, 0.028 * S], [0, 0.028 * S]
  ], 14);
  const herbCork = markNamedPart(makeMesh('jar_herb_cork', herbCorkGeo, matCork));
  herbCork.position.set(L.xHerb, frontBaseY + L.herbH, L.zFront);
  animGroup.add(herbCork);
  herbCorkGeo.dispose();

  const herbFillGeo = makeSmoothBlob(L.rHerb * 0.72, {
    wSeg: 10, hSeg: 8, amp: 0.14, freq: 3.4, scaleX: 1.0, scaleY: 0.92, scaleZ: 1.0, seed: 11
  });
  const herbFill = markNamedPart(makeMesh('jar_herb_contents', herbFillGeo, matHerb));
  herbFill.position.set(L.xHerb, frontBaseY + L.herbH * 0.38, L.zFront);
  animGroup.add(herbFill);
  herbFillGeo.dispose();

  const leafGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)));
  for (let i = 0; i < 3; i++) {
    const ang = (i / 3) * Math.PI * 2 + 0.4;
    const leaf = makeMesh(`jar_herb_sprig_${i + 1}`, leafGeo, matHerb);
    leaf.position.set(
      L.xHerb + Math.cos(ang) * L.rHerb * 0.28,
      frontBaseY + L.herbH * (0.52 + i * 0.06),
      L.zFront + Math.sin(ang) * L.rHerb * 0.28
    );
    leaf.scale.set(0.65, 1.35, 0.45);
    leaf.rotation.set((rand() - 0.5) * 0.4, ang, (rand() - 0.5) * 0.4);
    animGroup.add(leaf);
  }
  leafGeo.dispose();

  const matHerbLabel = makeJarLabelDecal('mat_label_herbs', 'SALVIA', 'Folium Sicc.', pal.herb);
  mountSurfaceDecal('jar_herb_label', herbGlass, matHerbLabel, [0.076 * S, 0.048 * S], {
    face: '+z',
    offsetUV: [0, -0.012 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // 4. Jar 3 — Faceted Reagent Crystal Jar (Front-Right)
  const crystalGlassGeo = makeFaceted(makeLatheProfile([
    [0, 0], [L.rCrystal * 0.86, 0], [L.rCrystal, 0.020 * S],
    [L.rCrystal * 0.96, L.crystalH * 0.64], [L.rCrystal * 0.66, L.crystalH * 0.78],
    [L.rCrystal * 0.52, L.crystalH * 0.88], [L.rCrystal * 0.60, L.crystalH * 0.95],
    [L.rCrystal * 0.56, L.crystalH], [0, L.crystalH]
  ], 8));
  const crystalGlass = markNamedPart(makeMesh('jar_crystal_glass', crystalGlassGeo, matGlass));
  crystalGlass.position.set(L.xCrystal, frontBaseY, L.zFront);
  animGroup.add(crystalGlass);
  crystalGlassGeo.dispose();

  const crystalLidGeo = makeLatheProfile([
    [0, -0.012 * S], [L.rCrystal * 0.46, -0.012 * S], [L.rCrystal * 0.62, 0.008 * S],
    [L.rCrystal * 0.58, 0.022 * S], [L.rCrystal * 0.22, 0.026 * S],
    [L.rCrystal * 0.28, 0.042 * S], [0, 0.048 * S]
  ], 12);
  const crystalLid = markNamedPart(makeMesh('jar_crystal_stopper', crystalLidGeo, matBrass));
  crystalLid.position.set(L.xCrystal, frontBaseY + L.crystalH, L.zFront);
  animGroup.add(crystalLid);
  crystalLidGeo.dispose();

  const shardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0)));
  for (const [si, ox, oy, oz, sy] of [
    [1, -0.014, 0.045, 0.008, 1.65],
    [2, 0.015, 0.052, -0.006, 1.85],
    [3, 0.002, 0.068, 0.010, 1.45],
    [4, -0.008, 0.038, -0.014, 1.30]
  ]) {
    const shard = makeMesh(`jar_crystal_shard_${si}`, shardGeo, matCrystal, false);
    shard.position.set(L.xCrystal + ox * S, frontBaseY + oy * S, L.zFront + oz * S);
    shard.scale.set(0.62, sy, 0.58);
    shard.rotation.set(0.18 * si, 0.8 * si, -0.15 * si);
    animGroup.add(shard);
  }
  shardGeo.dispose();

  const matCrystalLabel = makeJarLabelDecal('mat_label_crystal', 'SALIS', 'Crystallum', pal.crystal);
  mountSurfaceDecal('jar_crystal_label', crystalGlass, matCrystalLabel, [0.068 * S, 0.046 * S], {
    face: '+z',
    offsetUV: [0, -0.014 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // 5. Optional Jar 4 — Tall Amber Tincture Vial (Rear-Left on Riser)
  if (L.jarCount >= 4) {
    const tincGlassGeo = makeLatheProfile([
      [0, 0], [L.rTincture * 0.85, 0], [L.rTincture, 0.016 * S],
      [L.rTincture * 0.94, L.tinctureH * 0.58], [L.rTincture * 0.52, L.tinctureH * 0.76],
      [L.rTincture * 0.44, L.tinctureH * 0.92], [L.rTincture * 0.54, L.tinctureH * 0.96],
      [L.rTincture * 0.50, L.tinctureH], [0, L.tinctureH]
    ], 16);
    const tincGlass = markNamedPart(makeMesh('jar_tincture_glass', tincGlassGeo, matGlass));
    tincGlass.position.set(L.xTincture, heroBaseY, L.zRear);
    animGroup.add(tincGlass);
    tincGlassGeo.dispose();

    const tincLiqGeo = makeLatheProfile([
      [0, 0.010 * S], [L.rTincture * 0.72, 0.010 * S], [L.rTincture * 0.78, L.tinctureH * 0.52],
      [0, L.tinctureH * 0.54]
    ], 14);
    const tincLiq = markNamedPart(makeMesh('jar_tincture_liquid', tincLiqGeo, matTincture, false));
    tincLiq.position.set(L.xTincture, heroBaseY, L.zRear);
    animGroup.add(tincLiq);
    tincLiqGeo.dispose();

    const tincCorkGeo = makeLatheProfile([
      [0, -0.015 * S], [L.rTincture * 0.36, -0.015 * S], [L.rTincture * 0.46, 0.018 * S], [0, 0.018 * S]
    ], 12);
    const tincCork = makeMesh('jar_tincture_cork', tincCorkGeo, matCork);
    tincCork.position.set(L.xTincture, heroBaseY + L.tinctureH, L.zRear);
    animGroup.add(tincCork);
    tincCorkGeo.dispose();

    const tincBand = makeMesh('jar_tincture_band', new THREE.TorusGeometry(L.rTincture * 0.48, 0.0055 * S, 6, 14), matBrass);
    tincBand.rotation.x = Math.PI * 0.5;
    tincBand.position.set(L.xTincture, heroBaseY + L.tinctureH * 0.84, L.zRear);
    animGroup.add(tincBand);
  }

  // 6. Optional Jar 5 — Squat Brass-Lidded Salve Pot (Rear-Right on Riser)
  if (L.jarCount >= 5) {
    const salveGlassGeo = makeLatheProfile([
      [0, 0], [L.rSalve * 0.88, 0], [L.rSalve, 0.016 * S],
      [L.rSalve * 0.96, L.salveH * 0.76], [L.rSalve * 0.78, L.salveH],
      [0, L.salveH]
    ], 16);
    const salveGlass = markNamedPart(makeMesh('jar_salve_glass', salveGlassGeo, matGlass));
    salveGlass.position.set(L.xSalve, heroBaseY, L.zRear);
    animGroup.add(salveGlass);
    salveGlassGeo.dispose();

    const salveBalmGeo = makeLatheProfile([
      [0, 0.010 * S], [L.rSalve * 0.78, 0.010 * S], [L.rSalve * 0.76, L.salveH * 0.66],
      [0, L.salveH * 0.70]
    ], 14);
    const salveBalm = makeMesh('jar_salve_balm', salveBalmGeo, matParchment);
    salveBalm.position.set(L.xSalve, heroBaseY, L.zRear);
    animGroup.add(salveBalm);
    salveBalmGeo.dispose();

    const salveLidGeo = makeLatheProfile([
      [0, -0.006 * S], [L.rSalve * 0.86, -0.006 * S], [L.rSalve * 0.88, 0.016 * S],
      [L.rSalve * 0.68, 0.026 * S], [0, 0.030 * S]
    ], 16);
    const salveLid = markNamedPart(makeMesh('jar_salve_brass_lid', salveLidGeo, matBrass));
    salveLid.position.set(L.xSalve, heroBaseY + L.salveH, L.zRear);
    animGroup.add(salveLid);
    salveLidGeo.dispose();
  }

  // 7. Optional Apothecary Brass Measuring Scoop & Wax-Sealed Formula Scroll
  if (L.hasApothecaryTools) {
    const scoopBowlGeo = makeSmoothBlob(0.018 * S, {
      wSeg: 10, hSeg: 8, amp: 0.03, freq: 2.0, scaleX: 1.0, scaleY: 0.55, scaleZ: 1.35, seed: 3
    });
    const scoopBowl = markNamedPart(makeMesh('tool_brass_scoop_bowl', scoopBowlGeo, matBrass));
    scoopBowl.position.set(-0.016 * S, L.cavityFloorY + 0.010 * S, L.zFront + 0.036 * S);
    animGroup.add(scoopBowl);
    scoopBowlGeo.dispose();

    const scoopStemGeo = makeTaperedTube([
      [-0.016 * S, L.cavityFloorY + 0.012 * S, L.zFront + 0.024 * S],
      [0.014 * S, L.cavityFloorY + 0.014 * S, L.zFront - 0.012 * S],
      [0.028 * S, L.cavityFloorY + 0.015 * S, L.zFront - 0.044 * S]
    ], [0.0045 * S, 0.0055 * S, 0.007 * S], 10, 8);
    const scoopStem = makeMesh('tool_brass_scoop_handle', scoopStemGeo, matBrass);
    animGroup.add(scoopStem);
    scoopStemGeo.dispose();

    const scrollGeo = makeLatheProfile([
      [0, -0.044 * S], [0.013 * S, -0.044 * S], [0.014 * S, 0],
      [0.013 * S, 0.044 * S], [0, 0.044 * S]
    ], 12);
    const scrollMesh = markNamedPart(makeMesh('tool_recipe_scroll', scrollGeo, matParchment));
    scrollMesh.rotation.set(0, 0.24, Math.PI * 0.5);
    scrollMesh.position.set(0.004 * S, L.cavityFloorY + 0.013 * S, L.zFront + 0.056 * S);
    animGroup.add(scrollMesh);
    scrollGeo.dispose();

    const ribbonMesh = makeMesh('tool_scroll_ribbon', new THREE.TorusGeometry(0.0145 * S, 0.0032 * S, 6, 12), matWax);
    ribbonMesh.rotation.set(0, Math.PI * 0.5 + 0.24, 0);
    ribbonMesh.position.set(0.004 * S, L.cavityFloorY + 0.013 * S, L.zFront + 0.056 * S);
    animGroup.add(ribbonMesh);
  }

  // 8. Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.cavityFloorY, L.zFront + 0.02 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', stopperOffset, [0, 0.056 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('slot_1', animGroup, [L.xHerb, L.trayTopY, L.trayD * 0.5 - L.trayBorder * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(trayMesh, {
    name: 'col_apothecary_tray',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([heroGlass, herbGlass, crystalGlass], {
    name: 'col_apothecary_jars',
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