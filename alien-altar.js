// Asset: alien_altar | Pack: alien_exoplanet | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi alien exoplanet monolith altar with tiered dais, recessed rune basin,
// asymmetric xeno-crystal clusters, rear conduit housing, and levitating orbital relic core.

export const meta = {
  id: 'alien_altar',
  name: 'Alien Exoplanet Altar',
  pack: 'alien_exoplanet',
  archetype: 'nature_structure',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 2.1,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: [
    'placeable_floor',
    'ritual_shrine',
    'glowing_core',
    'equippable_sockets',
    'customizable_colorway'
  ],
  sceneTags: ['alien', 'altar', 'exoplanet', 'monolith', 'shrine', 'sci_fi', 'bioluminescent', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Front ceremonial stepped approach facing +Z',
    roof_mount: 'Upper crown anchor above the twin alien monoliths',
    interior_socket: 'Recessed ritual basin atop the central obsidian dais for relic pickups',
    vfx_emitter: 'Center of the levitating alien energy core for aura or beam effects'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'obsidian_cyan',
      options: ['obsidian_cyan', 'amethyst_void', 'emerald_xenon']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    monolithHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.8,
      min: 2.0,
      max: 3.6,
      step: 0.2
    },
    hasOrbitalCrown: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasCrystalClusters: {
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
      label: 'Obsidian Cyan Altar',
      values: {
        colorway: 'obsidian_cyan',
        accentColor: '',
        monolithHeight: 2.8,
        hasOrbitalCrown: true,
        hasCrystalClusters: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Dormant Void Shrine',
      values: {
        colorway: 'amethyst_void',
        accentColor: '',
        monolithHeight: 2.0,
        hasOrbitalCrown: false,
        hasCrystalClusters: false,
        nightMode: false,
        scale: 0.8
      }
    },
    grand_max: {
      label: 'Grand Xenon Sanctum',
      values: {
        colorway: 'emerald_xenon',
        accentColor: '',
        monolithHeight: 3.6,
        hasOrbitalCrown: true,
        hasCrystalClusters: true,
        nightMode: false,
        scale: 1.2
      }
    },
    night_or_state: {
      label: 'Awakened Crimson Rite',
      values: {
        colorway: 'obsidian_cyan',
        accentColor: '#FF3B6B',
        monolithHeight: 3.0,
        hasOrbitalCrown: true,
        hasCrystalClusters: true,
        nightMode: true,
        scale: 1.05
      }
    },
    alt_silhouette: {
      label: 'Bare Orbital Obelisk',
      values: {
        colorway: 'amethyst_void',
        accentColor: '#00E5FF',
        monolithHeight: 2.6,
        hasOrbitalCrown: true,
        hasCrystalClusters: false,
        nightMode: false,
        scale: 0.95
      }
    }
  },
  relatedAssets: [
    'alien_crystal_spire',
    'exoplanet_spore_pod',
    'alien_hover_beacon',
    'xenon_rune_obelisk'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferWorldTerrainRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeLoftSurface, makeSmoothBlob, makeImplicitBlob,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, registerMaterialEffect,
    markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['obsidian_cyan', 'amethyst_void', 'emerald_xenon'], 'obsidian_cyan');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const monolithHeight = clamp(options.monolithHeight, 2.0, 3.6, 2.8);
  const hasOrbitalCrown = options.hasOrbitalCrown !== undefined ? Boolean(options.hasOrbitalCrown) : true;
  const hasCrystalClusters = options.hasCrystalClusters !== undefined ? Boolean(options.hasCrystalClusters) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway,
    accentColor,
    monolithHeight,
    hasOrbitalCrown,
    hasCrystalClusters,
    nightMode,
    scale: S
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
    obsidian_cyan: {
      stone: '#39404D',
      slate: '#545E70',
      alloy: '#C4AF87',
      moss: '#364F54',
      crystal: '#7ADAF5',
      glow: '#00E5FF'
    },
    amethyst_void: {
      stone: '#3B344A',
      slate: '#5A4F70',
      alloy: '#CFA56B',
      moss: '#48395C',
      crystal: '#D6A4FF',
      glow: '#FF3B6B'
    },
    emerald_xenon: {
      stone: '#2F3D39',
      slate: '#4A615A',
      alloy: '#B8C4D0',
      moss: '#355A47',
      crystal: '#96F5C4',
      glow: '#39FF9E'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.obsidian_cyan;
  const glowHex = resolveHex(accentColor, pal.glow);

  const rPlinth = 1.66 * S;
  const plinthH = 0.26 * S;
  const rDais = 1.22 * S;
  const daisH = 0.22 * S;
  const daisTopY = plinthH + daisH - 0.015 * S;
  const tableW = 1.02 * S;
  const tableH = 0.78 * S;
  const tableD = 0.74 * S;
  const monoH = monolithHeight * S;
  const coreCenterY = daisTopY + tableH + Math.max(0.76 * S, monoH * 0.42);
  const rCore = 0.22 * S;
  const rRing = 0.64 * S;
  const rPylon = 0.12 * S;

  const L = strictLayout({
    S,
    rPlinth,
    plinthH,
    rDais,
    daisH,
    daisTopY,
    tableW,
    tableH,
    tableD,
    monoH,
    coreCenterY,
    rCore,
    rRing,
    rPylon,
    smoothness: roleProfile.smoothness || 2.45
  });

  const matStone = makeMat('mat_altar_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.04,
    microKind: 'stone'
  });
  const matSlate = makeMat('mat_altar_slate', 'secondary_trim', {
    color: pal.slate,
    roughness: 0.78,
    metalness: 0.06,
    microKind: 'stone'
  });
  const matAlloy = makeMat('mat_altar_alloy', 'metal_hardware', {
    color: pal.alloy,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90,
    microKind: 'metal'
  });
  const matMoss = makeMat('mat_altar_moss', 'primary_surface', {
    color: pal.moss,
    roughness: 0.90,
    metalness: 0.02,
    microKind: 'hide_wrinkle'
  });
  const matCrystal = makeMat('mat_altar_crystal', 'glass_clear', {
    color: pal.crystal,
    roughness: 0.12,
    metalness: 0.16,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 0.55 : 0.10,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.10,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 0.55,
    nightUseAccent: true
  });
  const matCoreGlow = makeMat('mat_altar_core_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.10,
    metalness: 0.12,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.65 : 0.35,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.35,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerMaterialEffect(matCoreGlow, {
    pulseHz: 0.85,
    pulseAmpRange: [0.78, 1.35]
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.obsidian_cyan;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_altar_stone) matByName.mat_altar_stone.color.set(p.stone);
    if (matByName.mat_altar_slate) matByName.mat_altar_slate.color.set(p.slate);
    if (matByName.mat_altar_alloy) matByName.mat_altar_alloy.color.set(p.alloy);
    if (matByName.mat_altar_moss) matByName.mat_altar_moss.color.set(p.moss);
    if (matByName.mat_altar_crystal) {
      matByName.mat_altar_crystal.color.set(p.crystal);
      setDayEmissive(matByName.mat_altar_crystal, gHex, 0.10);
      setNightEmissive(matByName.mat_altar_crystal, gHex, 0.55);
    }
    if (matByName.mat_altar_core_glow) {
      matByName.mat_altar_core_glow.color.set(gHex);
      setDayEmissive(matByName.mat_altar_core_glow, gHex, 0.35);
      setNightEmissive(matByName.mat_altar_core_glow, gHex, 1.65);
    }
  });

  // 1. Primary Stepped Alien Plinth & Dais (watertight lathe profiles)
  const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rPlinth, 0],
    [L.rPlinth * 0.98, L.plinthH * 0.68],
    [L.rPlinth * 0.92, L.plinthH],
    [0, L.plinthH]
  ], 8));
  const plinthMesh = markNamedPart(makeMesh('altar_plinth_base', plinthGeo, matStone));
  plinthMesh.rotation.y = Math.PI / 8;
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const daisGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rDais, 0],
    [L.rDais * 0.96, L.daisH * 0.72],
    [L.rDais * 0.90, L.daisH],
    [0, L.daisH]
  ], 8));
  const daisMesh = markNamedPart(makeMesh('altar_dais_mid', daisGeo, matSlate));
  daisMesh.position.set(0, L.plinthH - 0.015 * S, 0);
  daisMesh.rotation.y = Math.PI / 8;
  animGroup.add(daisMesh);
  daisGeo.dispose();

  const daisRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rDais * 0.84, 0],
    [L.rDais * 0.92, 0],
    [L.rDais * 0.92, 0.024 * S],
    [L.rDais * 0.84, 0.024 * S],
    [L.rDais * 0.84, 0]
  ], 8));
  const daisTrim = makeMesh('altar_dais_trim', daisRingGeo, matAlloy);
  daisTrim.position.set(0, L.daisTopY - 0.008 * S, 0);
  daisTrim.rotation.y = Math.PI / 8;
  animGroup.add(daisTrim);
  daisRingGeo.dispose();

  // Front ceremonial steps strictly clamped inside plinth footprint
  const step1 = makeMesh(
    'altar_step_lower',
    bakeConvexEdgeHighlight(makeRoundedBox(1.16 * S, 0.16 * S, 0.42 * S, 0.024 * S, 2, L.smoothness)),
    matStone
  );
  step1.position.set(0, 0.08 * S, L.rDais + 0.16 * S);
  const step2 = makeMesh(
    'altar_step_upper',
    bakeConvexEdgeHighlight(makeRoundedBox(0.96 * S, 0.18 * S, 0.32 * S, 0.022 * S, 2, L.smoothness)),
    matSlate
  );
  step2.position.set(0, L.plinthH + 0.05 * S, L.rDais - 0.02 * S);
  animGroup.add(step1, step2);

  // 2. Central Recessed Ritual Altar Table & Decals
  const tableGeo = makeRecessedPanel(
    L.tableW,
    L.tableH,
    L.tableD,
    0.095 * S,
    0.16 * S,
    0.022 * S,
    { upAxis: '+y' }
  );
  const tableMesh = markNamedPart(makeMesh('altar_pedestal_table', tableGeo, matStone));
  tableMesh.position.set(0, L.daisTopY + L.tableH * 0.5 - 0.02 * S, 0.04 * S);
  animGroup.add(tableMesh);
  tableGeo.dispose();

  const tableBaseCollar = makeMesh(
    'altar_table_collar',
    bakeConvexEdgeHighlight(makeRoundedBox(L.tableW + 0.12 * S, 0.14 * S, L.tableD + 0.12 * S, 0.024 * S, 2, L.smoothness)),
    matAlloy
  );
  tableBaseCollar.position.set(0, L.daisTopY + 0.055 * S, 0.04 * S);
  animGroup.add(tableBaseCollar);

  const basinGlowGeo = makeLatheProfile([
    [0, 0],
    [0.24 * S, 0],
    [0.22 * S, 0.025 * S],
    [0, 0.025 * S]
  ], 16);
  const basinPool = markNamedPart(makeMesh('altar_basin_pool', basinGlowGeo, matCoreGlow, false));
  basinPool.position.set(0, L.daisTopY + L.tableH - 0.18 * S, 0.04 * S);
  animGroup.add(basinPool);
  basinGlowGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.022 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const brace = makeMesh(
        `altar_table_brace_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
        bakeConvexEdgeHighlight(makeRoundedBox(0.09 * S, L.tableH * 0.86, 0.09 * S, 0.014 * S, 1, 2.6)),
        matAlloy
      );
      brace.position.set(sx * (L.tableW * 0.48), L.daisTopY + L.tableH * 0.44, 0.04 * S + sz * (L.tableD * 0.48));
      animGroup.add(brace);

      const rivet = makeMesh(`altar_table_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matAlloy);
      rivet.position.set(sx * (L.tableW * 0.49), L.daisTopY + L.tableH * 0.80, 0.04 * S + sz * (L.tableD * 0.51));
      animGroup.add(rivet);
    }
  }
  rivetGeo.dispose();

  const matFrontGlyph = makeCanvasDecal('mat_altar_front_glyph', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'cyber_hex', {
      bgColor: pal.stone,
      primaryColor: pal.alloy,
      accentColor: glowHex
    });
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.24, 0, Math.PI * 2);
    ctx2d.stroke();
  }, {
    width: 512,
    height: 256,
    roughness: 0.34,
    metalness: 0.28,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.14,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 0.85,
    nightUseAccent: true
  });
  mountSurfaceDecal('altar_front_glyph_plaque', tableMesh, matFrontGlyph, [L.tableW * 0.64, L.tableH * 0.42], {
    face: '+z',
    offsetUV: [0, 0.04 * S],
    surfaceOffset: 0.006 * S,
    parent: animGroup
  });

  const matBasinSigil = makeCanvasDecal('mat_altar_basin_sigil', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.alloy;
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 6;
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.5 + Math.cos(a) * w * 0.22, h * 0.5 + Math.sin(a) * h * 0.22);
      ctx2d.lineTo(w * 0.5 + Math.cos(a) * w * 0.42, h * 0.5 + Math.sin(a) * h * 0.42);
      ctx2d.stroke();
    }
  }, {
    width: 256,
    height: 256,
    clipCircle: true,
    roughness: 0.26,
    metalness: 0.35,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 0.95,
    nightUseAccent: true
  });
  mountSurfaceDecal('altar_basin_sigil_decal', tableMesh, matBasinSigil, [0.46 * S, 0.46 * S], {
    face: '+y',
    shape: 'circle',
    insideRecess: true,
    recessDepth: 0.145 * S,
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  // 3. Twin Sculpted Alien Monolith Arch Horns (asymmetric left-hero crest vs right fractured crown)
  const hexProfile = [];
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2 + Math.PI / 6;
    hexProfile.push([Math.cos(a) * 0.5, Math.sin(a) * 0.42]);
  }

  const buildMonolithHorn = (side, heightMult) => {
    const sgn = side === 'l' ? 1 : -1;
    const h = L.monoH * heightMult;
    const path = [
      [sgn * 0.92 * S, L.daisTopY - 0.04 * S, -0.22 * S],
      [sgn * 0.96 * S, L.daisTopY + h * 0.36, -0.34 * S],
      [sgn * 0.72 * S, L.daisTopY + h * 0.74, -0.38 * S],
      [sgn * 0.36 * S, L.daisTopY + h, -0.28 * S]
    ];
    const stations = [
      { t: 0.0, profile: hexProfile, scaleX: 0.56 * S, scaleY: 0.62 * S },
      { t: 0.38, profile: hexProfile, scaleX: 0.46 * S, scaleY: 0.52 * S },
      { t: 0.76, profile: hexProfile, scaleX: 0.32 * S, scaleY: 0.38 * S },
      { t: 1.0, profile: hexProfile, scaleX: 0.14 * S, scaleY: 0.18 * S }
    ];
    const geo = bakeConvexEdgeHighlight(makeLoftSurface(path, stations, {
      tubularSeg: 14,
      radialSeg: 6,
      normalHint: [0, 0, 1],
      smoothCapNormals: false
    }));
    const mesh = markNamedPart(makeMesh(`altar_monolith_${side}`, geo, matStone));
    animGroup.add(mesh);
    geo.dispose();

    const collar = makeMesh(
      `monolith_collar_${side}`,
      bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.11 * S, 0.46 * S, 0.018 * S, 1, 2.5)),
      matAlloy
    );
    collar.position.set(sgn * 0.92 * S, L.daisTopY + h * 0.34, -0.34 * S);
    collar.rotation.z = sgn * 0.14;
    animGroup.add(collar);

    const upperBand = makeMesh(
      `monolith_upper_band_${side}`,
      bakeConvexEdgeHighlight(makeRoundedBox(0.30 * S, 0.09 * S, 0.34 * S, 0.016 * S, 1, 2.5)),
      matAlloy
    );
    upperBand.position.set(sgn * 0.70 * S, L.daisTopY + h * 0.72, -0.37 * S);
    upperBand.rotation.z = sgn * 0.42;
    animGroup.add(upperBand);

    return mesh;
  };

  const monolithL = buildMonolithHorn('l', 1.06);
  const monolithR = buildMonolithHorn('r', 0.92);

  // Hero asymmetric transmitter fin on taller left monolith
  const finPts = [
    [0, 0],
    [0.14 * S, 0.12 * S],
    [0.06 * S, 0.54 * S],
    [-0.08 * S, 0.42 * S],
    [-0.06 * S, 0]
  ];
  const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(finPts, 0.055 * S, 0.012 * S, {
    axis: 'z',
    cornerRadius: 0.014 * S,
    bevelSegments: 1
  }));
  const heroFin = markNamedPart(makeMesh('altar_left_crest_fin', finGeo, matAlloy));
  heroFin.position.set(0.40 * S, L.daisTopY + L.monoH * 0.96, -0.29 * S);
  heroFin.rotation.z = 0.24;
  animGroup.add(heroFin);
  finGeo.dispose();

  const finBeacon = makeMesh(
    'altar_left_crest_beacon',
    bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.055 * S, 0))),
    matCoreGlow,
    false
  );
  finBeacon.position.set(0.28 * S, L.daisTopY + L.monoH * 1.06 + 0.36 * S, -0.29 * S);
  animGroup.add(finBeacon);

  // 4. Rear Conduit Housing & Structural Struts (back-3/4 detail)
  const rearHousing = markNamedPart(makeMesh(
    'altar_rear_conduit_housing',
    makeRecessedPanel(0.92 * S, 0.96 * S, 0.36 * S, 0.085 * S, 0.12 * S, 0.02 * S, { face: '-z' }),
    matSlate
  ));
  rearHousing.position.set(0, L.daisTopY + 0.46 * S, -0.66 * S);
  animGroup.add(rearHousing);

  const rearCell = makeMesh(
    'altar_rear_power_cell',
    bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.52 * S, 0.08 * S, 0.018 * S, 1, 2.5)),
    matCoreGlow,
    false
  );
  rearCell.position.set(0, L.daisTopY + 0.46 * S, -0.78 * S);
  animGroup.add(rearCell);

  for (const sgn of [-1, 1]) {
    makeStrutBetween(
      `altar_rear_brace_${sgn > 0 ? 'l' : 'r'}`,
      [sgn * 0.40 * S, L.daisTopY + 0.72 * S, -0.62 * S],
      [sgn * 0.88 * S, L.daisTopY + L.monoH * 0.32, -0.34 * S],
      [0.055 * S, 0.042 * S],
      matAlloy,
      { parent: animGroup, embed: 0.03 * S }
    );
  }

  // 5. Four Perimeter Energy Pylons seated strictly inside mid-dais
  const pylonGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(L.rPylon * 1.4, 0.56 * S, L.rPylon * 1.4, 0.022 * S, 1, 2.5, 0.78)));
  const pylonCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rPylon * 1.65, 0.09 * S, L.rPylon * 1.65, 0.016 * S, 1, 2.5));
  const pylonTipGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.052 * S, 0)));
  for (const [idx, px, pz] of [
    [1, 0.76 * S, 0.56 * S],
    [2, -0.76 * S, 0.56 * S],
    [3, 0.78 * S, -0.62 * S],
    [4, -0.78 * S, -0.62 * S]
  ]) {
    const shaft = makeMesh(`altar_pylon_shaft_${idx}`, pylonGeo, matStone);
    shaft.position.set(px, L.daisTopY + 0.26 * S, pz);
    const cap = makeMesh(`altar_pylon_cap_${idx}`, pylonCapGeo, matAlloy);
    cap.position.set(px, L.daisTopY + 0.54 * S, pz);
    const tip = makeMesh(`altar_pylon_tip_${idx}`, pylonTipGeo, matCoreGlow, false);
    tip.position.set(px, L.daisTopY + 0.63 * S, pz);
    animGroup.add(shaft, cap, tip);
  }
  pylonGeo.dispose();
  pylonCapGeo.dispose();
  pylonTipGeo.dispose();

  // Asymmetric tilted rune stela on front-left plinth apron
  const stela = markNamedPart(makeMesh(
    'altar_side_stela',
    bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.24 * S, 0.68 * S, 0.14 * S, 0.02 * S, 1, 2.4, 0.80))),
    matSlate
  ));
  stela.position.set(1.16 * S, L.plinthH + 0.28 * S, 0.54 * S);
  stela.rotation.set(0.04, -0.46, -0.06 + (rand() - 0.5) * 0.04);
  animGroup.add(stela);

  // 6. Optional Levitating Orbital Crown & Energy Core (Zeroed Rest Pose pivots)
  let corePivot = null;
  if (hasOrbitalCrown) {
    corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreCenterY, -0.10 * S], {
      role: 'energy_core',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-360, 360] },
      idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.04 * S, bobHz: 0.65 }
    }));

    const coreCrystal = markNamedPart(makeMesh(
      'altar_energy_core',
      bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0))),
      matCoreGlow,
      false
    ));
    coreCrystal.scale.set(0.85, 1.38, 0.85);
    coreCrystal.userData.allowFloat = true;
    corePivot.add(coreCrystal);

    const cageGeo = new THREE.TorusGeometry(L.rCore * 1.45, 0.024 * S, 8, 20);
    const cage1 = makeMesh('altar_core_cage_a', cageGeo, matAlloy);
    cage1.rotation.set(Math.PI * 0.28, 0.4, 0);
    cage1.userData.allowFloat = true;
    const cage2 = makeMesh('altar_core_cage_b', cageGeo, matAlloy);
    cage2.rotation.set(-Math.PI * 0.28, -0.4, Math.PI * 0.5);
    cage2.userData.allowFloat = true;
    corePivot.add(cage1, cage2);
    cageGeo.dispose();

    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.coreCenterY, -0.10 * S], {
      role: 'vfx_spinner',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-360, 360] },
      idleMotion: { spinRpm: -16, spinAxis: 'y' }
    }));
    const ringTiltOffset = makeOffsetGroup(ringOuterPivot, 'ring_tilt_offset', { rot: [0.24, 0, -0.18] });

    const haloGeo = new THREE.TorusGeometry(L.rRing, 0.042 * S, 10, 28);
    const haloMesh = markNamedPart(makeMesh('altar_orbital_ring', haloGeo, matAlloy));
    haloMesh.rotation.x = Math.PI * 0.5;
    haloMesh.userData.allowFloat = true;
    ringTiltOffset.add(haloMesh);
    haloGeo.dispose();

    const nodeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.12 * S, 0.09 * S, 0.14 * S, 0.018 * S, 1, 2.5));
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2;
      const glyphNode = makeMesh(`altar_orbital_node_${i + 1}`, nodeGeo, matSlate);
      glyphNode.position.set(Math.cos(a) * L.rRing, 0, Math.sin(a) * L.rRing);
      glyphNode.rotation.y = -a;
      glyphNode.userData.allowFloat = true;
      ringTiltOffset.add(glyphNode);
    }
    nodeGeo.dispose();

    const shardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.085 * S, 0)));
    for (const [side, sx, sy] of [['l', 0.44 * S, 0.34 * S], ['r', -0.46 * S, -0.26 * S]]) {
      const shard = makeMesh(`altar_float_shard_${side}`, shardGeo, matCrystal, false);
      shard.position.set(sx, sy, 0.12 * S);
      shard.scale.set(0.65, 1.55, 0.65);
      shard.rotation.set(0.25, 0.5, sx > 0 ? -0.22 : 0.22);
      shard.userData.allowFloat = true;
      ringTiltOffset.add(shard);
    }
    shardGeo.dispose();
  }

  // 7. Optional Exoplanet Crystal Clusters & Porous Xenolith Boulders
  if (hasCrystalClusters) {
    const rockGeo = bakeConvexEdgeHighlight(makeFaceted(makeImplicitBlob([
      { op: 'add', pos: [0, 0.16 * S, 0], r: 0.28 * S },
      { op: 'add', pos: [0.16 * S, 0.12 * S, 0.08 * S], r: 0.20 * S },
      { op: 'sub', pos: [-0.14 * S, 0.26 * S, 0.14 * S], r: 0.12 * S }
    ], { resolution: 14, blend: 0.12, noiseAmp: 0.025, seed: 19 })));

    const xenolithR = markNamedPart(makeMesh('altar_xenolith_r', rockGeo, matMoss));
    xenolithR.position.set(-1.14 * S, L.plinthH - 0.06 * S, 0.54 * S);
    xenolithR.rotation.y = 0.6;
    const xenolithBack = makeMesh('altar_xenolith_back', rockGeo, matMoss);
    xenolithBack.position.set(0.96 * S, L.plinthH - 0.06 * S, -0.96 * S);
    xenolithBack.scale.setScalar(0.86);
    xenolithBack.rotation.y = -1.2;
    animGroup.add(xenolithR, xenolithBack);
    rockGeo.dispose();

    const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
      [0, 0],
      [0.095 * S, 0],
      [0.082 * S, 0.42 * S],
      [0, 0.62 * S]
    ], 6)));
    for (const [ci, cx, cy, cz, sc, rx, rz] of [
      [1, -1.16 * S, L.plinthH + 0.04 * S, 0.52 * S, 1.05, 0.14, 0.26],
      [2, -1.02 * S, L.plinthH + 0.02 * S, 0.68 * S, 0.72, 0.28, 0.08],
      [3, -1.28 * S, L.plinthH + 0.01 * S, 0.42 * S, 0.64, -0.10, 0.36],
      [4, 0.94 * S, L.plinthH + 0.03 * S, -0.94 * S, 0.92, -0.22, -0.24],
      [5, 1.08 * S, L.plinthH + 0.01 * S, -0.82 * S, 0.62, -0.10, -0.34]
    ]) {
      const crys = makeMesh(`altar_crystal_${ci}`, crystalGeo, matCrystal, false);
      crys.position.set(cx, cy, cz);
      crys.scale.setScalar(sc);
      crys.rotation.set(rx + (rand() - 0.5) * 0.05, ci * 0.9, rz + (rand() - 0.5) * 0.05);
      animGroup.add(crys);
    }
    crystalGeo.dispose();

    const sporeGeo = makeSmoothBlob(0.14 * S, {
      wSeg: 10,
      hSeg: 8,
      amp: 0.10,
      scaleX: 1.15,
      scaleY: 0.76,
      scaleZ: 1.12,
      seed: 31
    });
    for (const [si, sx, sz] of [[1, -0.96 * S, 0.84 * S], [2, 1.08 * S, 0.76 * S]]) {
      const pod = makeMesh(`altar_spore_pod_${si}`, sporeGeo, matMoss);
      pod.position.set(sx, L.plinthH + 0.07 * S, sz);
      pod.rotation.y = si * 1.4;
      animGroup.add(pod);
    }
    sporeGeo.dispose();
  }

  // 8. Standard Sockets & Analytical Colliders
  addSocket('front_entry', animGroup, [0, 0, L.rPlinth + 0.14 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('roof_mount', animGroup, [0, L.daisTopY + L.monoH * 1.08, -0.26 * S], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('interior_socket', animGroup, [0, L.daisTopY + L.tableH - 0.14 * S, 0.04 * S], [0, 0, 0], {
    accepts: ['pickup', 'tome', 'prop_small']
  });
  addSocket('vfx_emitter', corePivot || animGroup, corePivot ? [0, 0, 0] : [0, L.coreCenterY, -0.10 * S], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_impact']
  });

  addAutoCollider([plinthMesh, daisMesh, tableMesh], {
    name: 'col_altar_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'architecture'
  });
  addAutoCollider([monolithL, monolithR], {
    name: 'col_altar_monoliths',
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