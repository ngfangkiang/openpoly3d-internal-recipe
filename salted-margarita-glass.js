// Asset: salted_margarita_glass | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Description: A stylized, high-quality salted margarita glass complete with transclucent green tequila, dual-layer lime wheel garnish, and a textured salt rim.

export const meta = {
  id: 'salted_margarita_glass',
  name: 'Salted Margarita Glass',
  pack: 'food_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.22,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'consumable_potion'],
  sceneTags: ['glass', 'margarita', 'drink', 'food', 'pickup', 'bar', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_lime',
      options: ['classic_lime', 'strawberry_red', 'blue_ocean']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    fillRatio: {
      type: 'number',
      group: 'proportion',
      default: 0.75,
      min: 0.40,
      max: 0.90,
      step: 0.05
    },
    hasLimeGarnish: {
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
      min: 0.8,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Lime Margarita',
      values: { colorway: 'classic_lime', accentColor: '', fillRatio: 0.75, hasLimeGarnish: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Small Bare Strawberry Shot',
      values: { colorway: 'strawberry_red', accentColor: '', fillRatio: 0.40, hasLimeGarnish: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Ocean Goblet',
      values: { colorway: 'blue_ocean', accentColor: '', fillRatio: 0.90, hasLimeGarnish: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Glow Neon Brew',
      values: { colorway: 'classic_lime', accentColor: '#00FFCC', fillRatio: 0.80, hasLimeGarnish: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Bare Blue Curacao',
      values: { colorway: 'blue_ocean', accentColor: '#00E5FF', fillRatio: 0.65, hasLimeGarnish: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'bar_wooden_stool',
    'cocktail_shaker_metallic',
    'nacho_platter_garnish',
    'neon_bar_sign'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    makeMat, makeMesh, makeLatheProfile, makeRoundedBox,
    bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_lime', 'strawberry_red', 'blue_ocean'], 'classic_lime');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const fillRatio = clamp(options.fillRatio, 0.40, 0.90, 0.75);
  const hasLimeGarnish = options.hasLimeGarnish !== undefined ? Boolean(options.hasLimeGarnish) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({ colorway, accentColor, fillRatio, hasLimeGarnish, nightMode, scale: S });

  const PALETTES = {
    classic_lime: { liquid: '#ACF13C', glass: '#E3F8FF', limeRind: '#2E6F40', limeFlesh: '#56A846' },
    strawberry_red: { liquid: '#FF2A54', glass: '#FFF0F3', limeRind: '#411C1C', limeFlesh: '#A6243A' },
    blue_ocean: { liquid: '#00A4E4', glass: '#E8FAFF', limeRind: '#1E4663', limeFlesh: '#2B83B3' }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_lime;
  const liqHex = resolveHex(accentColor, pal.liquid);

  // Height and Radius configuration
  const totalH = 0.36 * S;
  const baseR = 0.082 * S;
  const stemR = 0.012 * S;
  const stemBotY = 0.018 * S;
  const stemTopY = 0.16 * S;
  const bowlMinR = 0.046 * S;
  const bowlMaxR = 0.122 * S;
  const bowlStepY = 0.22 * S;
  const rimY = totalH;

  const L = strictLayout({
    S, totalH, baseR, stemR, stemBotY, stemTopY, bowlMinR, bowlMaxR, bowlStepY, rimY
  });

  // Materials with standard roughness spread
  const matGlass = makeMat('mat_margarita_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.08, metalness: 0.15, transparent: true, opacity: 0.42, side: THREE.FrontSide, depthWrite: false
  });
  const matLiquid = makeMat('mat_margarita_liquid', 'emissive_core', {
    color: liqHex, roughness: 0.15, metalness: 0.05,
    emissive: liqHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
    dayEmissive: liqHex, dayEmissiveIntensity: 0.35,
    nightEmissive: liqHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matSalt = makeMat('mat_margarita_salt', 'stone_mineral', {
    color: '#EEF5FB', roughness: 0.92, metalness: 0.05
  });
  const matLimeRind = makeMat('mat_garnish_rind', 'organic_skin', {
    color: pal.limeRind, roughness: 0.72, metalness: 0.05
  });
  const matLimeFlesh = makeMat('mat_garnish_flesh', 'organic_skin', {
    color: pal.limeFlesh, roughness: 0.42, metalness: 0.05
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_lime;
    const g = rHex(applied.accentColor, p.liquid);
    if (matByName.mat_margarita_glass) matByName.mat_margarita_glass.color.set(p.glass);
    if (matByName.mat_garnish_rind) matByName.mat_garnish_rind.color.set(p.limeRind);
    if (matByName.mat_garnish_flesh) matByName.mat_garnish_flesh.color.set(p.limeFlesh);
    if (matByName.mat_margarita_liquid) {
      matByName.mat_margarita_liquid.color.set(g);
      setDayEmissive(matByName.mat_margarita_liquid, g, 0.35);
      setNightEmissive(matByName.mat_margarita_liquid, g, 1.45);
    }
  });

  // Base, stem, and bowl glass profile
  const glassGeo = makeLatheProfile([
    [0, 0], [L.baseR * 0.92, 0], [L.baseR, 0.008 * S], [L.stemR * 1.5, L.stemBotY],
    [L.stemR, L.stemBotY + 0.02 * S], [L.stemR, L.stemTopY - 0.02 * S], [L.stemR * 1.5, L.stemTopY],
    [L.bowlMinR, L.bowlStepY], [L.bowlMaxR, L.rimY], [L.bowlMaxR * 0.94, L.rimY],
    [L.bowlMinR * 0.88, L.bowlStepY], [0.008 * S, L.stemTopY + 0.015 * S]
  ], 20);
  animGroup.add(markNamedPart(makeMesh('glass_outer_vessel', glassGeo, matGlass, false)));
  glassGeo.dispose();

  // Glass base detailing plinth
  const baseRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.baseR * 0.82, 0], [L.baseR * 1.02, 0.002 * S], [L.baseR * 1.02, 0.010 * S], [L.baseR * 0.82, 0.012 * S]
  ], 16));
  animGroup.add(makeMesh('glass_base_trim', baseRimGeo, matGlass));
  baseRimGeo.dispose();

  // Tequila Liquid Mesh (Fills the characteristic double-tier margarita bowl nicely)
  const bowlH = L.rimY - L.stemTopY;
  const liqTopY = L.stemTopY + 0.012 * S + (bowlH - 0.028 * S) * fillRatio;

  const evalLiquidRadius = (y) => {
    if (y <= L.bowlStepY) {
      const u = (y - L.stemTopY) / (L.bowlStepY - L.stemTopY);
      return L.bowlMinR * 0.85 * Math.max(0.2, u);
    } else {
      const u = (y - L.bowlStepY) / (L.rimY - L.bowlStepY);
      return L.bowlMinR * 0.85 + (L.bowlMaxR * 0.92 - L.bowlMinR * 0.85) * u;
    }
  };

  const liqGeo = makeLatheProfile([
    [0, L.stemTopY + 0.012 * S],
    [evalLiquidRadius(L.stemTopY + 0.02 * S) * 0.80, L.stemTopY + 0.02 * S],
    [evalLiquidRadius(L.bowlStepY) * 0.92, L.bowlStepY],
    [evalLiquidRadius(liqTopY) * 0.97, liqTopY],
    [0, liqTopY]
  ], 18);
  animGroup.add(markNamedPart(makeMesh('glass_inner_liquid', liqGeo, matLiquid, false)));
  liqGeo.dispose();

  // Chunky 3D Salt Rim (Generates beveled salt beads wrapping around the rim edge)
  const saltRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.bowlMaxR * 0.91, L.rimY - 0.008 * S],
    [L.bowlMaxR * 1.04, L.rimY - 0.006 * S],
    [L.bowlMaxR * 1.04, L.rimY + 0.008 * S],
    [L.bowlMaxR * 0.91, L.rimY + 0.008 * S]
  ], 22));
  animGroup.add(makeMesh('glass_salt_rim', saltRingGeo, matSalt));
  saltRingGeo.dispose();

  // Dynamic floating ice shards or lime segments
  const iceGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.016 * S, 0.024 * S, 0.006 * S, 1, 2.5));
  for (const [ii, ix, iy, iz, ir] of [
    [1, 0.035, liqTopY - 0.008 * S, 0.035, 0.4],
    [2, -0.045, liqTopY - 0.012 * S, -0.022, -0.6],
    [3, -0.012, liqTopY - 0.006 * S, 0.048, 1.2]
  ]) {
    const ice = makeMesh(`glass_ice_cube_${ii}`, iceGeo, matGlass, false);
    ice.position.set(ix * S, iy, iz * S);
    ice.rotation.set(ir * 1.5, ir * 0.7, ir * 2.1);
    animGroup.add(ice);
  }
  iceGeo.dispose();

  // Double-sided Lime Garnish Wheel hanging on the rim (X-aligned, slotted onto glass rim)
  if (hasLimeGarnish) {
    const garnishGroup = makeOffsetGroup(animGroup, 'lime_garnish_offset', {
      rot: [0.15, 0.3, -0.45],
      pos: [L.bowlMaxR * 0.94, L.rimY - 0.008 * S, 0]
    });

    const rindGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.082 * S, 0.082 * S, 0.004 * S, 1, {
      smoothness: 2.2, flatAxes: ['x']
    }));
    const rindMesh = makeMesh('lime_ rind', rindGeo, matLimeRind);
    garnishGroup.add(rindMesh);
    rindGeo.dispose();

    const fleshGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.015 * S, 0.072 * S, 0.072 * S, 0.004 * S, 1, {
      smoothness: 2.2, flatAxes: ['x']
    }));
    const fleshMesh = makeMesh('lime_flesh', fleshGeo, matLimeFlesh);
    garnishGroup.add(fleshMesh);
    fleshGeo.dispose();
  }

  // standard pickup point socket
  addSocket('pickup_center', animGroup, [0, L.totalH * 0.65, 0], [0, 0, 0], { provides: 'pickup' });
  addAutoCollider(animGroup, { name: 'col_margarita_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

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