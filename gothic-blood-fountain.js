// Asset: gothic_blood_fountain | Pack: victorian_gothic | OpenPoly3D V1.0 Recipe
// Monumental octagonal gothic courtyard blood fountain with tiered chalices, gargoyle spouts, parabolic blood arcs, and asymmetric wrought-iron lantern.
export const meta = {
  id: 'gothic_blood_fountain',
  name: 'Gothic Blood Fountain',
  pack: 'victorian_gothic',
  archetype: 'nature_structure',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 2.4,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['courtyard_centerpiece', 'night_emissive', 'equippable_sockets', 'customizable_colorway'],
  sceneTags: ['gothic', 'victorian', 'fountain', 'blood', 'courtyard', 'dark_fantasy', 'stone', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Front apron offering step in front of the octagonal gothic basin',
    roof_mount: 'Apex of the pointed gothic pinnacle spire for supernatural VFX or perched crows',
    top_stack: 'Front-left stone offering ledge for candles, chalices, or ritual pickups'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'obsidian_crimson',
      options: ['obsidian_crimson', 'weathered_basalt', 'gilded_cathedral']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    basinRadius: {
      type: 'number',
      group: 'proportion',
      default: 1.65,
      min: 1.35,
      max: 1.95,
      step: 0.15
    },
    tierCount: {
      type: 'number',
      group: 'structure',
      default: 2,
      min: 2,
      max: 3,
      step: 1
    },
    hasLanternAndSpire: {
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
      min: 0.85,
      max: 1.15,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Obsidian Crimson Fountain',
      values: { colorway: 'obsidian_crimson', accentColor: '', basinRadius: 1.65, tierCount: 2, hasLanternAndSpire: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Basalt Basin',
      values: { colorway: 'weathered_basalt', accentColor: '', basinRadius: 1.35, tierCount: 2, hasLanternAndSpire: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Cathedral Three-Tier',
      values: { colorway: 'gilded_cathedral', accentColor: '', basinRadius: 1.95, tierCount: 3, hasLanternAndSpire: true, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Blood Moon Vigil',
      values: { colorway: 'obsidian_crimson', accentColor: '#FF2A55', basinRadius: 1.65, tierCount: 3, hasLanternAndSpire: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Weathered Courtyard',
      values: { colorway: 'weathered_basalt', accentColor: '#FF9E2C', basinRadius: 1.80, tierCount: 2, hasLanternAndSpire: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'victorian_wrought_iron_gate',
    'gothic_gargoyle_lantern_post',
    'weathered_cathedral_crypt',
    'ornate_blood_ritual_altar'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferWorldTerrainRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeStrutBetween, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, registerMaterialEffect,
    markNamedPart, addSocket, addCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['obsidian_crimson', 'weathered_basalt', 'gilded_cathedral'], 'obsidian_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const basinRadius = clamp(options.basinRadius, 1.35, 1.95, 1.65);
  const tierCount = clampInt(options.tierCount, 2, 3, 2);
  const hasLanternAndSpire = options.hasLanternAndSpire !== undefined ? Boolean(options.hasLanternAndSpire) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({
    colorway, accentColor, basinRadius, tierCount, hasLanternAndSpire, nightMode, scale: S
  });

  const roleProfile = inferWorldTerrainRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    obsidian_crimson: {
      stone: '#525763', darkStone: '#323640', iron: '#2A2E36', brass: '#C89B4B',
      blood: '#8E0E1F', glow: '#FF3B6B', candle: '#EAE0CE'
    },
    weathered_basalt: {
      stone: '#6B727A', darkStone: '#464C54', iron: '#353B42', brass: '#B8925A',
      blood: '#7A111D', glow: '#FF6A3D', candle: '#E4DAC8'
    },
    gilded_cathedral: {
      stone: '#7B7774', darkStone: '#4C4646', iron: '#343238', brass: '#DFB054',
      blood: '#9E0B22', glow: '#FF9E2C', candle: '#F2E9D8'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.obsidian_crimson;
  const glowHex = resolveHex(accentColor, pal.glow);

  const octApothem = Math.cos(Math.PI / 8);
  const rPlinthLow = (basinRadius + 0.52) * S;
  const rPlinthHigh = (basinRadius + 0.24) * S;
  const plinthLowH = 0.16 * S;
  const plinthHighH = 0.14 * S;
  const plinthTopY = plinthLowH + plinthHighH;

  const rBasinOuter = basinRadius * S;
  const rBasinInner = (basinRadius - 0.26) * S;
  const basinH = 0.68 * S;
  const basinRimY = plinthTopY + basinH;
  const lowerPoolY = plinthTopY + basinH * 0.72;

  const rColBase = 0.48 * S;
  const midBowlY = basinRimY + 1.05 * S;
  const rMidBowl = (basinRadius * 0.54) * S;
  const topBowlY = midBowlY + (tierCount >= 3 ? 0.96 * S : 0);
  const rTopBowl = (basinRadius * 0.33) * S;
  const crownBaseY = tierCount >= 3 ? (topBowlY + 0.34 * S) : (midBowlY + 0.36 * S);
  const spireH = (hasLanternAndSpire ? 1.18 : 0.72) * S;
  const spireTopY = crownBaseY + spireH;

  const L = strictLayout({
    S, tierCount, hasLanternAndSpire, octApothem,
    rPlinthLow, rPlinthHigh, plinthLowH, plinthHighH, plinthTopY,
    rBasinOuter, rBasinInner, basinH, basinRimY, lowerPoolY,
    rColBase, midBowlY, rMidBowl, topBowlY, rTopBowl,
    crownBaseY, spireH, spireTopY
  });

  const matStone = makeMat('mat_fountain_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.03,
    weathering: roleProfile.weatheringPreset || 'subtle', aoMode: 'cool'
  });
  const matDarkStone = makeMat('mat_fountain_dark_stone', 'secondary_trim', {
    color: pal.darkStone, roughness: 0.84, metalness: 0.04,
    microKind: 'stone', weathering: 'subtle', aoMode: 'cool'
  });
  const matIron = makeMat('mat_fountain_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_fountain_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
  });
  const matBlood = makeMat('mat_fountain_blood', 'primary_surface', {
    color: pal.blood, roughness: 0.10, metalness: 0.12,
    clearcoat: 0.85, clearcoatRoughness: 0.08,
    emissive: pal.blood, emissiveIntensity: nightMode ? 0.42 : 0.08,
    dayEmissive: pal.blood, dayEmissiveIntensity: 0.08,
    nightEmissive: pal.blood, nightEmissiveIntensity: 0.42
  });
  const matGlow = makeMat('mat_fountain_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matCandle = makeMat('mat_fountain_candle', 'secondary_trim', {
    color: pal.candle, roughness: 0.62, metalness: 0.02
  });

  registerMaterialEffect(matBlood, { pulseHz: 0.45, pulseAmpRange: [0.88, 1.12] });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.obsidian_crimson;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_fountain_stone) matByName.mat_fountain_stone.color.set(p.stone);
    if (matByName.mat_fountain_dark_stone) matByName.mat_fountain_dark_stone.color.set(p.darkStone);
    if (matByName.mat_fountain_iron) matByName.mat_fountain_iron.color.set(p.iron);
    if (matByName.mat_fountain_brass) matByName.mat_fountain_brass.color.set(p.brass);
    if (matByName.mat_fountain_blood) {
      matByName.mat_fountain_blood.color.set(p.blood);
      setDayEmissive(matByName.mat_fountain_blood, p.blood, 0.08);
      setNightEmissive(matByName.mat_fountain_blood, p.blood, 0.42);
    }
    if (matByName.mat_fountain_glow) {
      matByName.mat_fountain_glow.color.set(gHex);
      setDayEmissive(matByName.mat_fountain_glow, gHex, 0.24);
      setNightEmissive(matByName.mat_fountain_glow, gHex, 1.45);
    }
    if (matByName.mat_fountain_candle) matByName.mat_fountain_candle.color.set(p.candle);
  });

  // 1. Stepped Octagonal Gothic Plinth (non-overlapping watertight tiers)
  const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rPlinthLow, 0],
    [L.rPlinthLow, L.plinthLowH - 0.025 * S],
    [L.rPlinthLow - 0.03 * S, L.plinthLowH],
    [L.rPlinthHigh, L.plinthLowH],
    [L.rPlinthHigh, L.plinthTopY - 0.025 * S],
    [L.rPlinthHigh - 0.03 * S, L.plinthTopY],
    [0, L.plinthTopY]
  ], 8, null, 28));
  const plinthMesh = markNamedPart(makeMesh('fountain_octagonal_plinth', plinthGeo, matDarkStone));
  plinthMesh.rotation.y = Math.PI / 8;
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  // 2. Hollow Octagonal Main Basin (single watertight lathe with flared gothic coping rim)
  const basinGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.plinthTopY - 0.02 * S],
    [L.rBasinOuter + 0.05 * S, L.plinthTopY - 0.02 * S],
    [L.rBasinOuter + 0.05 * S, L.plinthTopY + 0.10 * S],
    [L.rBasinOuter - 0.03 * S, L.plinthTopY + 0.16 * S],
    [L.rBasinOuter - 0.05 * S, L.basinRimY - 0.16 * S],
    [L.rBasinOuter + 0.07 * S, L.basinRimY - 0.09 * S],
    [L.rBasinOuter + 0.08 * S, L.basinRimY],
    [L.rBasinInner + 0.02 * S, L.basinRimY],
    [L.rBasinInner, L.basinRimY - 0.04 * S],
    [L.rBasinInner - 0.06 * S, L.plinthTopY + 0.14 * S],
    [0, L.plinthTopY + 0.14 * S]
  ], 8, null, 28));
  const basinMesh = markNamedPart(makeMesh('fountain_lower_basin', basinGeo, matStone));
  basinMesh.rotation.y = Math.PI / 8;
  animGroup.add(basinMesh);
  basinGeo.dispose();

  // 3. Lower Crimson Blood Pool & Concentric Ripples
  const poolGeo = makeLatheProfile([
    [0, L.lowerPoolY - 0.08 * S],
    [L.rBasinInner + 0.015 * S, L.lowerPoolY - 0.08 * S],
    [L.rBasinInner + 0.015 * S, L.lowerPoolY],
    [0, L.lowerPoolY]
  ], 16, null, 25);
  const lowerPool = markNamedPart(makeMesh('water_surface', poolGeo, matBlood, false));
  lowerPool.rotation.y = Math.PI / 8;
  animGroup.add(lowerPool);
  poolGeo.dispose();

  for (const [ri, rRip] of [[1, L.rBasinInner * 0.46], [2, L.rBasinInner * 0.72]]) {
    const ripGeo = new THREE.TorusGeometry(rRip, 0.014 * S, 8, 28);
    const rip = makeMesh(`blood_ripple_ring_${ri}`, ripGeo, matBlood, false);
    rip.rotation.x = Math.PI / 2;
    rip.position.set(0, L.lowerPoolY + 0.006 * S, 0);
    animGroup.add(rip);
    ripGeo.dispose();
  }

  // 4. Eight Corner Buttress Piers & Iron Finials around the Basin
  const pierGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, L.basinH + 0.10 * S, 0.24 * S, 0.03 * S, 2, 2.45, 0.88));
  const pierCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.08 * S, 0.28 * S, 0.02 * S, 1, 2.5));
  const finialGeo = makeLatheProfile([
    [0, 0], [0.055 * S, 0], [0.035 * S, 0.06 * S], [0.052 * S, 0.12 * S],
    [0.022 * S, 0.20 * S], [0, 0.28 * S]
  ], 8, null, 24);
  for (let i = 0; i < 8; i++) {
    const ang = (i + 0.5) * (Math.PI / 4);
    const px = Math.sin(ang) * (L.rBasinOuter + 0.01 * S);
    const pz = Math.cos(ang) * (L.rBasinOuter + 0.01 * S);
    const pier = makeMesh(`basin_corner_pier_${i + 1}`, pierGeo, matDarkStone);
    pier.position.set(px, L.plinthTopY + (L.basinH + 0.08 * S) * 0.5, pz);
    pier.rotation.y = ang;
    animGroup.add(pier);

    const pCap = makeMesh(`basin_pier_cap_${i + 1}`, pierCapGeo, matStone);
    pCap.position.set(px, L.basinRimY + 0.06 * S, pz);
    pCap.rotation.y = ang;
    animGroup.add(pCap);

    if (hasLanternAndSpire) {
      const fin = makeMesh(`basin_iron_finial_${i + 1}`, finialGeo, matIron);
      fin.position.set(px, L.basinRimY + 0.09 * S, pz);
      animGroup.add(fin);
    }
  }
  pierGeo.dispose(); pierCapGeo.dispose(); finialGeo.dispose();

  // 5. Front Heraldic Relief Plaque (+Z) & Back Drainage Grate (-Z)
  const zFlatBasin = L.rBasinOuter * L.octApothem;
  const frontPlaque = markNamedPart(makeMesh('fountain_front_plaque', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.44 * S, 0.10 * S, 0.02 * S, 2, 2.5)), matDarkStone));
  frontPlaque.position.set(0, L.plinthTopY + L.basinH * 0.48, zFlatBasin + 0.01 * S);
  animGroup.add(frontPlaque);

  const matCrest = makeCanvasDecal('mat_fountain_crest', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
      bgColor: pal.darkStone, primaryColor: pal.brass, accentColor: pal.blood
    });
  }, { width: 512, height: 512, roughness: 0.40, metalness: 0.24 });
  mountSurfaceDecal('fountain_front_crest', frontPlaque, matCrest, [0.40 * S, 0.34 * S], {
    face: '+z', surfaceOffset: 0.008 * S, parent: animGroup
  });

  const backGrate = markNamedPart(makeMesh('fountain_back_grate', makeRecessedPanel(0.46 * S, 0.36 * S, 0.09 * S, 0.05 * S, 0.05 * S, 0.015 * S, { upAxis: '-z' }), matIron));
  backGrate.position.set(0, L.plinthTopY + L.basinH * 0.44, -(zFlatBasin + 0.01 * S));
  animGroup.add(backGrate);
  for (const bx of [-0.10 * S, 0, 0.10 * S]) {
    makeStrutBetween(`back_grate_bar_${bx > 0 ? 'l' : (bx < 0 ? 'r' : 'c')}`,
      [bx, L.plinthTopY + L.basinH * 0.44 - 0.13 * S, -(zFlatBasin + 0.03 * S)],
      [bx, L.plinthTopY + L.basinH * 0.44 + 0.13 * S, -(zFlatBasin + 0.03 * S)],
      0.014 * S, matIron, { parent: animGroup, embed: 0.015 * S });
  }

  // 6. Central Gothic Pedestal Column & Middle Chalice Basin
  const colGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.plinthTopY + 0.10 * S],
    [L.rColBase * 1.18, L.plinthTopY + 0.10 * S],
    [L.rColBase * 1.08, L.lowerPoolY + 0.08 * S],
    [L.rColBase * 0.86, L.lowerPoolY + 0.22 * S],
    [L.rColBase * 0.72, L.midBowlY - 0.42 * S],
    [L.rColBase * 0.92, L.midBowlY - 0.24 * S],
    [L.rMidBowl * 0.76, L.midBowlY - 0.08 * S],
    [L.rMidBowl, L.midBowlY + 0.16 * S],
    [L.rMidBowl + 0.05 * S, L.midBowlY + 0.24 * S],
    [L.rMidBowl - 0.12 * S, L.midBowlY + 0.24 * S],
    [L.rMidBowl - 0.18 * S, L.midBowlY + 0.06 * S],
    [0, L.midBowlY + 0.06 * S]
  ], 8, null, 28));
  const centralCol = markNamedPart(makeMesh('fountain_central_pedestal', colGeo, matStone));
  centralCol.rotation.y = Math.PI / 8;
  animGroup.add(centralCol);
  colGeo.dispose();

  const midPoolY = L.midBowlY + 0.18 * S;
  const midPoolGeo = makeLatheProfile([
    [0, midPoolY - 0.06 * S],
    [L.rMidBowl - 0.11 * S, midPoolY - 0.06 * S],
    [L.rMidBowl - 0.11 * S, midPoolY],
    [0, midPoolY]
  ], 16, null, 25);
  const midPool = makeMesh('fountain_mid_blood_pool', midPoolGeo, matBlood, false);
  midPool.rotation.y = Math.PI / 8;
  animGroup.add(midPool);
  midPoolGeo.dispose();

  // Four Gothic Lancet Arch Ribs around the Lower Pedestal
  const lancetPts = [
    [-0.14 * S, 0], [0.14 * S, 0], [0.14 * S, 0.44 * S],
    [0.09 * S, 0.58 * S], [0, 0.68 * S], [-0.09 * S, 0.58 * S], [-0.14 * S, 0.44 * S]
  ];
  const lancetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(lancetPts, 0.08 * S, 0.015 * S, { axis: 'z', cornerRadius: 0.012 * S }));
  for (let i = 0; i < 4; i++) {
    const ang = i * (Math.PI / 2);
    const rArch = L.rColBase * 0.78;
    const arch = makeMesh(`pedestal_lancet_arch_${i + 1}`, lancetGeo, matDarkStone);
    arch.position.set(Math.sin(ang) * rArch, L.lowerPoolY + 0.04 * S, Math.cos(ang) * rArch);
    arch.rotation.y = ang;
    animGroup.add(arch);
  }
  lancetGeo.dispose();

  // 7. Four Sculpted Gargoyle Spouts & Parabolic Crimson Blood Streams (Middle Tier -> Lower Pool)
  const gargHeadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.20 * S, 0.26 * S, 0.04 * S, 2, 2.35, 0.86));
  const gargWingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0], [0.18 * S, 0.14 * S], [0.22 * S, 0.04 * S], [0.12 * S, -0.06 * S], [0, -0.05 * S]],
    0.036 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.01 * S }
  ));
  const gargEyeGeo = new THREE.SphereGeometry(0.022 * S, 8, 6);
  const splashGeo = new THREE.TorusGeometry(0.085 * S, 0.020 * S, 8, 16);

  for (let i = 0; i < 4; i++) {
    const ang = i * (Math.PI / 2);
    const dx = Math.sin(ang), dz = Math.cos(ang);
    const rSpoutMount = L.rMidBowl * 0.88;
    const ySpout = L.midBowlY + 0.06 * S;

    const gHead = markNamedPart(makeMesh(`gargoyle_spout_${i + 1}`, gargHeadGeo, matDarkStone));
    gHead.position.set(dx * rSpoutMount, ySpout, dz * rSpoutMount);
    gHead.rotation.y = ang;
    animGroup.add(gHead);

    for (const sgn of [-1, 1]) {
      const wing = makeMesh(`gargoyle_wing_${i + 1}_${sgn > 0 ? 'l' : 'r'}`, gargWingGeo, matDarkStone);
      wing.position.set(
        dx * (rSpoutMount - 0.06 * S) + dz * sgn * 0.08 * S,
        ySpout + 0.04 * S,
        dz * (rSpoutMount - 0.06 * S) - dx * sgn * 0.08 * S
      );
      wing.rotation.y = ang + (sgn < 0 ? Math.PI : 0);
      animGroup.add(wing);

      const eye = makeMesh(`gargoyle_eye_${i + 1}_${sgn > 0 ? 'l' : 'r'}`, gargEyeGeo, matGlow, false);
      eye.position.set(
        dx * (rSpoutMount + 0.11 * S) + dz * sgn * 0.055 * S,
        ySpout + 0.045 * S,
        dz * (rSpoutMount + 0.11 * S) - dx * sgn * 0.055 * S
      );
      animGroup.add(eye);
    }

    const rStart = rSpoutMount + 0.10 * S;
    const rLand = L.rBasinInner * 0.72;
    const arcPts = [];
    const arcRadii = [];
    for (let k = 0; k <= 6; k++) {
      const t = k / 6;
      const rr = rStart + (rLand - rStart) * t;
      const yy = (ySpout - 0.02 * S) * (1 - t * t) + (L.lowerPoolY - 0.03 * S) * (t * t);
      arcPts.push([dx * rr, yy, dz * rr]);
      arcRadii.push((0.038 - 0.010 * Math.sin(t * Math.PI) + 0.012 * t) * S);
    }
    const streamGeo = makeTaperedTube(arcPts, arcRadii, 12, 8, { capEnds: true });
    const streamMesh = markNamedPart(makeMesh(`blood_stream_mid_${i + 1}`, streamGeo, matBlood, false));
    animGroup.add(streamMesh);
    streamGeo.dispose();

    const splash = makeMesh(`blood_splash_ring_${i + 1}`, splashGeo, matBlood, false);
    splash.rotation.x = Math.PI / 2;
    splash.position.set(dx * rLand, L.lowerPoolY + 0.010 * S, dz * rLand);
    animGroup.add(splash);
  }
  gargHeadGeo.dispose(); gargWingGeo.dispose(); gargEyeGeo.dispose(); splashGeo.dispose();

  // 8. Optional Third Upper Chalice Tier + 4 Diagonal Blood Streams (tierCount >= 3)
  if (tierCount >= 3) {
    const upperTierGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, midPoolY - 0.06 * S],
      [L.rColBase * 0.64, midPoolY - 0.06 * S],
      [L.rColBase * 0.48, L.topBowlY - 0.34 * S],
      [L.rTopBowl * 0.68, L.topBowlY - 0.12 * S],
      [L.rTopBowl, L.topBowlY + 0.12 * S],
      [L.rTopBowl + 0.04 * S, L.topBowlY + 0.18 * S],
      [L.rTopBowl - 0.09 * S, L.topBowlY + 0.18 * S],
      [L.rTopBowl - 0.13 * S, L.topBowlY + 0.04 * S],
      [0, L.topBowlY + 0.04 * S]
    ], 8, null, 28));
    const upperTier = markNamedPart(makeMesh('fountain_upper_tier_basin', upperTierGeo, matStone));
    upperTier.rotation.y = Math.PI / 8;
    animGroup.add(upperTier);
    upperTierGeo.dispose();

    const topPoolY = L.topBowlY + 0.13 * S;
    const topPoolGeo = makeLatheProfile([
      [0, topPoolY - 0.04 * S],
      [L.rTopBowl - 0.08 * S, topPoolY - 0.04 * S],
      [L.rTopBowl - 0.08 * S, topPoolY],
      [0, topPoolY]
    ], 14, null, 25);
    const topPool = makeMesh('fountain_top_blood_pool', topPoolGeo, matBlood, false);
    topPool.rotation.y = Math.PI / 8;
    animGroup.add(topPool);
    topPoolGeo.dispose();

    for (let i = 0; i < 4; i++) {
      const ang = (i + 0.5) * (Math.PI / 2);
      const dx = Math.sin(ang), dz = Math.cos(ang);
      const rStart = L.rTopBowl * 0.94;
      const rLand = L.rMidBowl * 0.68;
      const uPts = [];
      const uRadii = [];
      for (let k = 0; k <= 5; k++) {
        const t = k / 5;
        const rr = rStart + (rLand - rStart) * t;
        const yy = (topPoolY + 0.01 * S) * (1 - t * t) + (midPoolY - 0.02 * S) * (t * t);
        uPts.push([dx * rr, yy, dz * rr]);
        uRadii.push((0.026 - 0.006 * Math.sin(t * Math.PI) + 0.008 * t) * S);
      }
      const uStreamGeo = makeTaperedTube(uPts, uRadii, 10, 7, { capEnds: true });
      animGroup.add(makeMesh(`blood_stream_upper_${i + 1}`, uStreamGeo, matBlood, false));
      uStreamGeo.dispose();
    }
  }

  // 9. Pointed Gothic Pinnacle Spire & Glowing Crimson Heart Crystal
  const spireBaseY = L.crownBaseY - 0.24 * S;
  const spireGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, spireBaseY],
    [0.24 * S, spireBaseY],
    [0.22 * S, L.crownBaseY],
    [0.15 * S, L.crownBaseY + L.spireH * 0.36],
    [0.19 * S, L.crownBaseY + L.spireH * 0.44],
    [0.09 * S, L.crownBaseY + L.spireH * 0.72],
    [0.04 * S, L.spireTopY - 0.14 * S],
    [0, L.spireTopY]
  ], 8, null, 28));
  const spireMesh = markNamedPart(makeMesh('fountain_gothic_spire', spireGeo, matDarkStone));
  spireMesh.rotation.y = Math.PI / 8;
  animGroup.add(spireMesh);
  spireGeo.dispose();

  const coreCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.14 * S, 0)));
  const coreCrystal = markNamedPart(makeMesh('beacon_core', coreCrystalGeo, matGlow, false));
  coreCrystal.position.set(0, L.crownBaseY + L.spireH * 0.28, 0);
  coreCrystal.scale.set(0.85, 1.45, 0.85);
  animGroup.add(coreCrystal);
  coreCrystalGeo.dispose();

  if (hasLanternAndSpire) {
    for (let i = 0; i < 4; i++) {
      const ang = i * (Math.PI / 2);
      const dx = Math.sin(ang), dz = Math.cos(ang);
      const ribPts = [
        [dx * 0.26 * S, L.crownBaseY - 0.08 * S, dz * 0.26 * S],
        [dx * 0.32 * S, L.crownBaseY + L.spireH * 0.26, dz * 0.32 * S],
        [dx * 0.20 * S, L.crownBaseY + L.spireH * 0.56, dz * 0.20 * S],
        [dx * 0.06 * S, L.spireTopY - 0.18 * S, dz * 0.06 * S]
      ];
      const ribGeo = makeTaperedTube(ribPts, [0.032 * S, 0.026 * S, 0.022 * S, 0.016 * S], 10, 6, { capEnds: true });
      animGroup.add(makeMesh(`spire_flying_rib_${i + 1}`, ribGeo, matIron));
      ribGeo.dispose();
    }

    // 10. Hero Asymmetry: Wrought-Iron Gothic Lantern Post on Front-Right Plinth Apron (clamped inside plinth)
    const lanX = L.rBasinOuter * 0.78;
    const lanZ = L.rBasinOuter * 0.78;
    const postH = 1.62 * S;
    const lanBase = markNamedPart(makeMesh('gothic_lantern_base', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.14 * S, 0.24 * S, 0.03 * S, 2, 2.5, 0.84)), matDarkStone));
    lanBase.position.set(lanX, L.plinthTopY + 0.06 * S, lanZ);
    animGroup.add(lanBase);

    const postTopY = L.plinthTopY + postH;
    makeStrutBetween('gothic_lantern_post', [lanX, L.plinthTopY + 0.08 * S, lanZ], [lanX, postTopY, lanZ], [0.034 * S, 0.024 * S], matIron, { parent: animGroup, embed: 0.03 * S });
    const armTipX = lanX - 0.28 * S;
    const armTipZ = lanZ + 0.14 * S;
    makeStrutBetween('gothic_lantern_arm', [lanX, postTopY - 0.04 * S, lanZ], [armTipX, postTopY + 0.06 * S, armTipZ], 0.018 * S, matIron, { parent: animGroup, embed: 0.02 * S });
    makeStrutBetween('gothic_lantern_brace', [lanX, postTopY - 0.26 * S, lanZ], [lanX - 0.14 * S, postTopY + 0.01 * S, lanZ + 0.07 * S], 0.013 * S, matIron, { parent: animGroup, embed: 0.02 * S });

    const cageY = postTopY - 0.22 * S;
    makeStrutBetween('gothic_lantern_chain', [armTipX, postTopY + 0.05 * S, armTipZ], [armTipX, cageY + 0.14 * S, armTipZ], 0.010 * S, matIron, { parent: animGroup, embed: 0.015 * S });

    const cageCap = makeMesh('gothic_lantern_cap', makeLatheProfile([[0, 0], [0.13 * S, 0], [0.05 * S, 0.10 * S], [0, 0.15 * S]], 6, null, 24), matIron);
    cageCap.position.set(armTipX, cageY + 0.08 * S, armTipZ);
    animGroup.add(cageCap);

    const cageFrame = markNamedPart(makeMesh('gothic_lantern_cage', makeRecessedPanel(0.18 * S, 0.22 * S, 0.18 * S, 0.032 * S, 0.06 * S, 0.01 * S, { upAxis: '+z' }), matIron));
    cageFrame.position.set(armTipX, cageY - 0.02 * S, armTipZ);
    animGroup.add(cageFrame);

    const cageCore = makeMesh('gothic_lantern_flame', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.062 * S, 0))), matGlow, false);
    cageCore.position.set(armTipX, cageY - 0.02 * S, armTipZ);
    cageCore.scale.set(0.85, 1.3, 0.85);
    animGroup.add(cageCore);
  }

  // 11. Front-Left Asymmetric Offering Ledge & Ritual Candle Cluster (strictly seated on plinth)
  const offX = -L.rBasinOuter * 0.76;
  const offZ = L.rBasinOuter * 0.76;
  const offLedge = markNamedPart(makeMesh('fountain_offering_ledge', bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.12 * S, 0.32 * S, 0.025 * S, 2, 2.5)), matStone));
  offLedge.position.set(offX, L.plinthTopY + 0.05 * S, offZ);
  offLedge.rotation.y = Math.PI / 4;
  animGroup.add(offLedge);

  const candleGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.034 * S, 0.16 * S], [0, 0.16 * S]], 8, null, 20);
  const flameGeo = makeLatheProfile([[0, 0], [0.016 * S, 0.012 * S], [0.012 * S, 0.036 * S], [0, 0.055 * S]], 6, null, 20);
  for (const [ci, cx, cz, chScale] of [[1, -0.06 * S, 0.02 * S, 1.0], [2, 0.05 * S, -0.04 * S, 0.72], [3, 0.02 * S, 0.07 * S, 0.86]]) {
    const cMesh = makeMesh(`ritual_candle_${ci}`, candleGeo, matCandle);
    cMesh.position.set(offX + cx, L.plinthTopY + 0.10 * S, offZ + cz);
    cMesh.scale.set(1, chScale, 1);
    cMesh.rotation.z = (rand() - 0.5) * 0.07;
    animGroup.add(cMesh);

    const fMesh = makeMesh(`ritual_candle_flame_${ci}`, flameGeo, matGlow, false);
    fMesh.position.set(offX + cx, L.plinthTopY + 0.10 * S + 0.16 * S * chScale, offZ + cz);
    animGroup.add(fMesh);
  }
  candleGeo.dispose(); flameGeo.dispose();

  // 12. Sockets & Analytical Physics Colliders
  addSocket('front_entry', animGroup, [0, L.plinthLowH, L.rPlinthLow * L.octApothem + 0.12 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('roof_mount', animGroup, [0, L.spireTopY, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('top_stack', animGroup, [offX, L.plinthTopY + 0.11 * S, offZ], [0, Math.PI / 4, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addCollider({
    name: 'col_fountain_basin',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.basinRimY * 0.5, 0],
    halfExtents: [L.rPlinthLow * 0.94, L.basinRimY * 0.5, L.rPlinthLow * 0.94],
    layer: 'architecture'
  });
  addCollider({
    name: 'col_fountain_spire',
    type: 'box',
    parentNode: animGroup,
    center: [0, (L.basinRimY + L.spireTopY) * 0.5, 0],
    halfExtents: [L.rMidBowl, (L.spireTopY - L.basinRimY) * 0.5, L.rMidBowl],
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