// Asset: hieroglyph_tablet | Pack: ancient_egypt | OpenPoly3D V1.0 Recipe
// Monumental Ancient Egyptian sandstone hieroglyph stele on stepped miniature diorama plinth.

export const meta = {
  id: 'hieroglyph_tablet',
  name: 'Ancient Hieroglyph Tablet',
  pack: 'ancient_egypt',
  archetype: 'nature_structure',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.98,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'lore_monument', 'night_glow_runes', 'customizable_colorway'],
  sceneTags: ['egypt', 'ancient_egypt', 'hieroglyph', 'tablet', 'stele', 'sandstone', 'ruins', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Front plinth offering threshold facing +Z for relics or candles',
    roof_mount: 'Top apex of the stele arch for floating runes or status VFX',
    offering_slot: 'Stepped front altar ledge for small quest pickups or offerings'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'gilded_sandstone',
      options: ['gilded_sandstone', 'obsidian_lapis', 'weathered_limestone']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    tabletHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.85,
      min: 1.35,
      max: 2.35,
      step: 0.1
    },
    hasGuardianBraziers: {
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
      label: 'Gilded Sandstone Stele',
      values: { colorway: 'gilded_sandstone', accentColor: '', tabletHeight: 1.85, hasGuardianBraziers: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Weathered Desert Marker',
      values: { colorway: 'weathered_limestone', accentColor: '', tabletHeight: 1.35, hasGuardianBraziers: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Pharaoh Grand Stele',
      values: { colorway: 'gilded_sandstone', accentColor: '', tabletHeight: 2.35, hasGuardianBraziers: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Arcane Lapis Sanctuary',
      values: { colorway: 'obsidian_lapis', accentColor: '#00E5FF', tabletHeight: 1.95, hasGuardianBraziers: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Bare Obsidian Monolith',
      values: { colorway: 'obsidian_lapis', accentColor: '#FF9E2C', tabletHeight: 1.65, hasGuardianBraziers: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'sandstone_obelisk',
    'anubis_guardian_statue',
    'pharaoh_sarcophagus',
    'egyptian_temple_brazier'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeSmoothBlob, makeFaceted, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['gilded_sandstone', 'obsidian_lapis', 'weathered_limestone'], 'gilded_sandstone');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const tabletHeight = clamp(options.tabletHeight, 1.35, 2.35, 1.85);
  const hasGuardianBraziers = options.hasGuardianBraziers !== undefined ? Boolean(options.hasGuardianBraziers) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, tabletHeight, hasGuardianBraziers, nightMode, scale: S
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
    gilded_sandstone: {
      stone: '#D9B67E',
      stoneDark: '#A88250',
      lapis: '#244A86',
      gold: '#DFA944',
      bronze: '#6B4E31',
      terracotta: '#B5633E',
      glow: '#FF9E2C'
    },
    obsidian_lapis: {
      stone: '#484F5C',
      stoneDark: '#2E343E',
      lapis: '#1F5FA8',
      gold: '#E5B44C',
      bronze: '#4A433D',
      terracotta: '#7B543E',
      glow: '#00E5FF'
    },
    weathered_limestone: {
      stone: '#CFC5B2',
      stoneDark: '#998E7A',
      lapis: '#3A6B78',
      gold: '#C49A4B',
      bronze: '#5A4A3B',
      terracotta: '#A96B4F',
      glow: '#FFAE38'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.gilded_sandstone;
  const glowHex = resolveHex(accentColor, pal.glow);

  const plinthW = 1.68 * S;
  const plinthH = 0.14 * S;
  const plinthD = 1.18 * S;
  const plinthUpperW = 1.24 * S;
  const plinthUpperH = 0.12 * S;
  const plinthUpperD = 0.76 * S;
  const steleBaseY = plinthH + plinthUpperH - 0.025 * S;
  const steleH = tabletHeight * S;
  const steleW = 0.96 * S;
  const steleTopW = 0.84 * S;
  const steleD = 0.28 * S;
  const steleArchY = steleH - steleTopW * 0.48;
  const recessW = steleW * 0.72;
  const recessH = Math.max(0.62 * S, steleArchY * 0.76);
  const recessD = 0.056 * S;
  const recessDepth = 0.026 * S;
  const rColumn = 0.056 * S;
  const rBrazier = 0.135 * S;
  const rJar = 0.095 * S;

  const L = strictLayout({
    S,
    plinthW, plinthH, plinthD,
    plinthUpperW, plinthUpperH, plinthUpperD,
    steleBaseY, steleH, steleW, steleTopW, steleD, steleArchY,
    recessW, recessH, recessD, recessDepth,
    rColumn, rBrazier, rJar,
    hasGuardianBraziers
  });

  const matStone = makeMat('mat_stele_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.02,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset
  });
  const matStoneDark = makeMat('mat_stele_trim', 'stone_mineral', {
    color: pal.stoneDark,
    roughness: 0.82,
    metalness: 0.04,
    microKind: 'stone'
  });
  const matLapis = makeMat('mat_stele_lapis', 'secondary_trim', {
    color: pal.lapis,
    roughness: 0.42,
    metalness: 0.08
  });
  const matGold = makeMat('mat_stele_gold', 'metal_hardware', {
    color: pal.gold,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matBronze = makeMat('mat_stele_bronze', 'metal_hardware', {
    color: pal.bronze,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86
  });
  const matTerra = makeMat('mat_stele_terracotta', 'primary_surface', {
    color: pal.terracotta,
    roughness: 0.76,
    metalness: 0.02,
    microKind: 'stone'
  });
  const matGem = makeMat('mat_stele_gem', 'emissive_core', {
    color: glowHex,
    roughness: 0.12,
    metalness: 0.15,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.55 : 0.20,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.20,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  const drawHieroglyphTabletFace = (ctx2d, w, h, isFront) => {
    drawCivilizationMotif(ctx2d, w, h, 'arid_hieroglyph', {
      bgColor: pal.stoneDark,
      primaryColor: pal.gold,
      accentColor: pal.lapis
    });
    ctx2d.strokeStyle = pal.gold;
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);
    ctx2d.strokeStyle = pal.lapis;
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(32, 32, w - 64, h - 64);

    if (isFront) {
      // Horizontal register dividers
      const rows = 4;
      for (let r = 1; r < rows; r++) {
        const ry = Math.round(48 + ((h - 96) * r) / rows);
        ctx2d.strokeStyle = pal.gold;
        ctx2d.lineWidth = 4;
        ctx2d.beginPath();
        ctx2d.moveTo(42, ry);
        ctx2d.lineTo(w - 42, ry);
        ctx2d.stroke();
      }
      // Central royal cartouche oval
      ctx2d.fillStyle = 'rgba(20, 32, 54, 0.42)';
      ctx2d.strokeStyle = pal.gold;
      ctx2d.lineWidth = 7;
      ctx2d.beginPath();
      ctx2d.roundRect(w * 0.34, h * 0.14, w * 0.32, h * 0.70, 56);
      ctx2d.fill();
      ctx2d.stroke();

      // Stylized Ankh inside cartouche
      ctx2d.strokeStyle = glowHex;
      ctx2d.lineWidth = 8;
      ctx2d.beginPath();
      ctx2d.ellipse(w * 0.5, h * 0.34, 24, 32, 0, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.5, h * 0.40);
      ctx2d.lineTo(w * 0.5, h * 0.68);
      ctx2d.moveTo(w * 0.40, h * 0.48);
      ctx2d.lineTo(w * 0.60, h * 0.48);
      ctx2d.stroke();

      // Flanking Eye-of-Horus & solar dots
      ctx2d.fillStyle = glowHex;
      for (const sx of [0.20, 0.80]) {
        for (const sy of [0.24, 0.48, 0.72]) {
          ctx2d.beginPath();
          ctx2d.arc(w * sx, h * sy, 12, 0, Math.PI * 2);
          ctx2d.fill();
          ctx2d.strokeStyle = pal.gold;
          ctx2d.lineWidth = 4;
          ctx2d.beginPath();
          ctx2d.moveTo(w * sx - 24, h * sy + 20);
          ctx2d.lineTo(w * sx + 24, h * sy + 20);
          ctx2d.stroke();
        }
      }
    } else {
      // Back seal medallion
      ctx2d.strokeStyle = pal.gold;
      ctx2d.lineWidth = 8;
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, w * 0.24, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.fillStyle = glowHex;
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, w * 0.08, 0, Math.PI * 2);
      ctx2d.fill();
    }
  };

  const matFrontDecal = makeCanvasDecal('mat_stele_front_glyphs', (ctx2d, w, h) => {
    drawHieroglyphTabletFace(ctx2d, w, h, true);
  }, {
    width: 512,
    height: 512,
    roughness: 0.54,
    metalness: 0.14,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 0.55 : 0.06,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.06,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 0.55,
    nightUseAccent: true
  });

  const matBackDecal = makeCanvasDecal('mat_stele_back_glyphs', (ctx2d, w, h) => {
    drawHieroglyphTabletFace(ctx2d, w, h, false);
  }, {
    width: 512,
    height: 512,
    roughness: 0.58,
    metalness: 0.12,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 0.35 : 0.04,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.04,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 0.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.gilded_sandstone;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_stele_stone) matByName.mat_stele_stone.color.set(p.stone);
    if (matByName.mat_stele_trim) matByName.mat_stele_trim.color.set(p.stoneDark);
    if (matByName.mat_stele_lapis) matByName.mat_stele_lapis.color.set(p.lapis);
    if (matByName.mat_stele_gold) matByName.mat_stele_gold.color.set(p.gold);
    if (matByName.mat_stele_bronze) matByName.mat_stele_bronze.color.set(p.bronze);
    if (matByName.mat_stele_terracotta) matByName.mat_stele_terracotta.color.set(p.terracotta);
    if (matByName.mat_stele_gem) {
      matByName.mat_stele_gem.color.set(g);
      setDayEmissive(matByName.mat_stele_gem, g, 0.20);
      setNightEmissive(matByName.mat_stele_gem, g, 1.55);
    }
    if (matByName.mat_stele_front_glyphs) {
      setDayEmissive(matByName.mat_stele_front_glyphs, g, 0.06);
      setNightEmissive(matByName.mat_stele_front_glyphs, g, 0.55);
    }
    if (matByName.mat_stele_back_glyphs) {
      setDayEmissive(matByName.mat_stele_back_glyphs, g, 0.04);
      setNightEmissive(matByName.mat_stele_back_glyphs, g, 0.35);
    }
  });

  // --- Primary Base: Stepped Diorama Plinth ---
  const plinthLowerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.042 * S, 2, 2.45));
  const plinthLower = markNamedPart(makeMesh('plinth_lower', plinthLowerGeo, matStoneDark));
  plinthLower.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthLower);
  plinthLowerGeo.dispose();

  const plinthUpperGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthUpperW, L.plinthUpperH + 0.015 * S, L.plinthUpperD, 0.032 * S, 2, 2.45, 0.94));
  const plinthUpper = markNamedPart(makeMesh('plinth_upper', plinthUpperGeo, matStone));
  plinthUpper.position.set(0, L.plinthH + L.plinthUpperH * 0.5 - 0.008 * S, 0);
  animGroup.add(plinthUpper);
  plinthUpperGeo.dispose();

  const plinthInlayGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthUpperW + 0.024 * S, 0.032 * S, L.plinthUpperD + 0.024 * S, 0.008 * S, 1, 2.6));
  const plinthInlay = makeMesh('plinth_lapis_trim', plinthInlayGeo, matLapis);
  plinthInlay.position.set(0, L.plinthH + L.plinthUpperH * 0.52, 0);
  animGroup.add(plinthInlay);
  plinthInlayGeo.dispose();

  const frontStepGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.66 * S, 0.085 * S, 0.24 * S, 0.018 * S, 2, 2.5));
  const frontStep = markNamedPart(makeMesh('plinth_front_step', frontStepGeo, matStone));
  frontStep.position.set(0, L.plinthH + 0.035 * S, L.plinthUpperD * 0.5 + 0.075 * S);
  animGroup.add(frontStep);
  frontStepGeo.dispose();

  // --- Hero Monolith: Arched Egyptian Stele ---
  const stelePts = [
    [-L.steleW * 0.5, 0],
    [L.steleW * 0.5, 0],
    [L.steleTopW * 0.5, L.steleArchY]
  ];
  const archSteps = 12;
  const rArchX = L.steleTopW * 0.5;
  const rArchY = L.steleH - L.steleArchY;
  for (let i = 1; i < archSteps; i++) {
    const a = (i / archSteps) * Math.PI;
    stelePts.push([Math.cos(a) * rArchX, L.steleArchY + Math.sin(a) * rArchY]);
  }
  stelePts.push([-L.steleTopW * 0.5, L.steleArchY]);

  const steleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(stelePts, L.steleD, 0.024 * S, {
    axis: 'z',
    cornerRadius: 0.016 * S,
    bevelSegments: 2,
    smoothBevel: true
  }));
  const steleBody = markNamedPart(makeMesh('stele_body', steleGeo, matStone));
  steleBody.position.set(0, L.steleBaseY, 0);
  animGroup.add(steleBody);
  steleGeo.dispose();

  // --- Front & Back Recessed Hieroglyph Panels + 512px Decals ---
  const recessCenterY = L.steleBaseY + L.steleArchY * 0.48;
  const frontRecessGeo = makeRecessedPanel(L.recessW, L.recessH, L.recessD, 0.052 * S, L.recessDepth, 0.008 * S, { upAxis: '+z' });
  const frontRecess = markNamedPart(makeMesh('stele_recess_front', frontRecessGeo, matStoneDark));
  frontRecess.position.set(0, recessCenterY, L.steleD * 0.5 + L.recessD * 0.5 - 0.008 * S);
  animGroup.add(frontRecess);
  frontRecessGeo.dispose();

  mountSurfaceDecal('stele_front_glyph_decal', frontRecess, matFrontDecal, [L.recessW - 0.12 * S, L.recessH - 0.12 * S], {
    face: '+z',
    insideRecess: true,
    recessDepth: L.recessDepth,
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const backRecessGeo = makeRecessedPanel(L.recessW * 0.84, L.recessH * 0.78, L.recessD, 0.046 * S, L.recessDepth, 0.008 * S, { upAxis: '-z' });
  const backRecess = markNamedPart(makeMesh('stele_recess_back', backRecessGeo, matStoneDark));
  backRecess.position.set(0, recessCenterY + 0.04 * S, -(L.steleD * 0.5 + L.recessD * 0.5 - 0.008 * S));
  animGroup.add(backRecess);
  backRecessGeo.dispose();

  mountSurfaceDecal('stele_back_glyph_decal', backRecess, matBackDecal, [L.recessW * 0.84 - 0.11 * S, L.recessH * 0.78 - 0.11 * S], {
    face: '-z',
    insideRecess: true,
    recessDepth: L.recessDepth,
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Back structural bronze anchor clamps (back_34 detail)
  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.24 * S, 0.095 * S, 0.012 * S, 1, 2.8));
  for (const sgn of [-1, 1]) {
    const bc = makeMesh(`back_anchor_clamp_${sgn > 0 ? 'l' : 'r'}`, clampGeo, matBronze);
    bc.position.set(sgn * (L.steleW * 0.30), L.steleBaseY + 0.11 * S, -(L.steleD * 0.5 + 0.032 * S));
    animGroup.add(bc);
  }
  clampGeo.dispose();

  // --- Secondary Architectural Framing: Flanking Lotus Columns & Cornice Collar ---
  const colH = L.steleArchY + 0.04 * S;
  const colProfile = [
    [0, 0],
    [L.rColumn * 1.42, 0],
    [L.rColumn * 1.38, 0.05 * S],
    [L.rColumn * 1.05, 0.09 * S],
    [L.rColumn * 0.96, colH * 0.45],
    [L.rColumn * 0.86, colH * 0.82],
    [L.rColumn * 1.32, colH * 0.90],
    [L.rColumn * 1.18, colH * 0.97],
    [L.rColumn * 0.92, colH],
    [0, colH]
  ];
  const colGeo = makeLatheProfile(colProfile, 12);
  const colBandGeo = new THREE.TorusGeometry(L.rColumn * 0.98, 0.014 * S, 8, 14);
  for (const sgn of [-1, 1]) {
    const cx = sgn * (L.steleW * 0.5 + L.rColumn * 0.38);
    const col = markNamedPart(makeMesh(`stele_column_${sgn > 0 ? 'l' : 'r'}`, colGeo, matStoneDark));
    col.position.set(cx, L.steleBaseY, 0.015 * S);
    animGroup.add(col);

    for (const [bi, byFrac] of [[1, 0.24], [2, 0.78]]) {
      const band = makeMesh(`column_ring_${sgn > 0 ? 'l' : 'r'}_${bi}`, colBandGeo, matGold);
      band.rotation.x = Math.PI * 0.5;
      band.position.set(cx, L.steleBaseY + colH * byFrac, 0.015 * S);
      animGroup.add(band);
    }
  }
  colGeo.dispose();
  colBandGeo.dispose();

  // Shoulder gilded cornice collar (stepped cleanly proud of stele body)
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.steleTopW + 0.14 * S, 0.068 * S, L.steleD + 0.056 * S, 0.016 * S, 2, 2.5));
  const collar = markNamedPart(makeMesh('stele_shoulder_collar', collarGeo, matGold));
  collar.position.set(0, L.steleBaseY + L.steleArchY, 0);
  animGroup.add(collar);
  collarGeo.dispose();

  // Top-down visible apex lapis crest cap
  const crestGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.steleTopW * 0.44, 0.052 * S, L.steleD + 0.036 * S, 0.014 * S, 2, 2.4));
  const crest = markNamedPart(makeMesh('stele_apex_crest', crestGeo, matLapis));
  crest.position.set(0, L.steleBaseY + L.steleH - 0.012 * S, 0);
  animGroup.add(crest);
  crestGeo.dispose();

  // --- Lunette Focal Emblem: Winged Sun-Disk & Glowing Scarab Gem ---
  const lunetteY = L.steleBaseY + L.steleArchY + rArchY * 0.46;
  const lunetteZ = L.steleD * 0.5 + 0.018 * S;

  const sunRingGeo = new THREE.TorusGeometry(0.082 * S, 0.018 * S, 8, 16);
  const sunRing = markNamedPart(makeMesh('lunette_sun_ring', sunRingGeo, matGold));
  sunRing.position.set(0, lunetteY, lunetteZ);
  animGroup.add(sunRing);
  sunRingGeo.dispose();

  const scarabGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.064 * S, 1)));
  const scarabGem = markNamedPart(makeMesh('lunette_scarab_gem', scarabGemGeo, matGem, false));
  scarabGem.scale.set(1.0, 1.15, 0.55);
  scarabGem.position.set(0, lunetteY, lunetteZ + 0.012 * S);
  animGroup.add(scarabGem);
  scarabGemGeo.dispose();

  const wingPts = [
    [0.0, -0.025 * S],
    [0.24 * S, -0.042 * S],
    [0.31 * S, 0.015 * S],
    [0.22 * S, 0.055 * S],
    [0.0, 0.045 * S]
  ];
  const wingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(wingPts, 0.028 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }));
  for (const sgn of [-1, 1]) {
    const wing = makeMesh(`lunette_wing_${sgn > 0 ? 'l' : 'r'}`, wingGeo, matGold);
    wing.position.set(sgn * 0.072 * S, lunetteY, lunetteZ - 0.006 * S);
    if (sgn < 0) wing.rotation.y = Math.PI;
    animGroup.add(wing);
  }
  wingGeo.dispose();

  // --- Hero Asymmetry: Tilted Offering Jar & Desert Rubble (Front-Left) + Mini Obelisk (Rear-Right) ---
  const jarProfile = [
    [0, 0],
    [L.rJar * 0.62, 0],
    [L.rJar * 1.0, 0.11 * S],
    [L.rJar * 0.92, 0.21 * S],
    [L.rJar * 0.52, 0.27 * S],
    [L.rJar * 0.68, 0.31 * S],
    [L.rJar * 0.56, 0.32 * S],
    [0, 0.32 * S]
  ];
  const jarGeo = makeLatheProfile(jarProfile, 12);
  const jarTilt = 0.07;
  const offeringJar = markNamedPart(makeMesh('plinth_offering_jar', jarGeo, matTerra));
  offeringJar.position.set(-L.plinthW * 0.34, L.plinthH + L.rJar * Math.sin(jarTilt) - 0.006 * S, L.plinthD * 0.30);
  offeringJar.rotation.set(0.03, 0.4, jarTilt);
  animGroup.add(offeringJar);
  jarGeo.dispose();

  const rockGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.078 * S, {
    wSeg: 8, hSeg: 6, amp: 0.16, freq: 2.8, scaleX: 1.35, scaleY: 0.65, scaleZ: 1.05, seed: 19
  })));
  for (const [ri, rx, rz, ryRot, rScale] of [
    [1, -L.plinthW * 0.41, L.plinthD * 0.14, 0.6, 1.0],
    [2, L.plinthW * 0.38, -L.plinthD * 0.26, 2.1, 0.82]
  ]) {
    const rock = makeMesh(`desert_pebble_${ri}`, rockGeo, matStoneDark);
    rock.scale.setScalar(rScale);
    rock.position.set(rx, L.plinthH + 0.022 * S * rScale, rz);
    rock.rotation.y = ryRot;
    animGroup.add(rock);
  }
  rockGeo.dispose();

  const miniObeliskShaft = markNamedPart(makeMesh('plinth_mini_obelisk', bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.42 * S, 0.14 * S, 0.014 * S, 1, 2.6, 0.72)), matLapis));
  miniObeliskShaft.position.set(L.plinthW * 0.37, L.plinthH + 0.20 * S, -L.plinthD * 0.30);
  animGroup.add(miniObeliskShaft);

  const miniCapGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(0.072 * S, 0.11 * S, 4)));
  const miniCap = makeMesh('plinth_mini_obelisk_cap', miniCapGeo, matGold);
  miniCap.position.set(L.plinthW * 0.37, L.plinthH + 0.455 * S, -L.plinthD * 0.30);
  miniCap.rotation.y = Math.PI * 0.25;
  animGroup.add(miniCap);
  miniCapGeo.dispose();

  // --- Structure Knob: Flanking Guardian Braziers + Apex Ankh Finial ---
  let topApexY = L.steleBaseY + L.steleH + 0.02 * S;
  if (L.hasGuardianBraziers) {
    const bowlProfile = [
      [0, 0],
      [L.rBrazier * 0.42, 0],
      [L.rBrazier * 0.56, 0.05 * S],
      [L.rBrazier * 1.0, 0.13 * S],
      [L.rBrazier * 0.92, 0.15 * S],
      [L.rBrazier * 0.74, 0.10 * S],
      [0, 0.09 * S]
    ];
    const bowlGeo = makeLatheProfile(bowlProfile, 14);
    const coalGeo = makeSmoothBlob(L.rBrazier * 0.62, { wSeg: 10, hSeg: 7, amp: 0.14, scaleX: 1.0, scaleY: 0.52, scaleZ: 1.0, seed: 31 });
    const brazierX = L.plinthW * 0.37;
    const brazierZ = L.plinthD * 0.27;
    const bowlBaseY = L.plinthH + 0.26 * S;

    for (const sgn of [-1, 1]) {
      const side = sgn > 0 ? 'l' : 'r';
      const bx = sgn * brazierX;
      const bz = brazierZ;

      const bowl = markNamedPart(makeMesh(`guardian_brazier_${side}`, bowlGeo, matBronze));
      bowl.position.set(bx, bowlBaseY, bz);
      animGroup.add(bowl);

      const coals = makeMesh(`brazier_embers_${side}`, coalGeo, matGem, false);
      coals.position.set(bx, bowlBaseY + 0.115 * S, bz);
      animGroup.add(coals);

      for (let li = 0; li < 3; li++) {
        const ang = (li / 3) * Math.PI * 2 + 0.5;
        const pBot = [bx + Math.cos(ang) * L.rBrazier * 0.72, L.plinthH - 0.01 * S, bz + Math.sin(ang) * L.rBrazier * 0.72];
        const pTop = [bx + Math.cos(ang) * L.rBrazier * 0.42, bowlBaseY + 0.04 * S, bz + Math.sin(ang) * L.rBrazier * 0.42];
        makeStrutBetween(`brazier_leg_${side}_${li + 1}`, pBot, pTop, 0.018 * S, matBronze, { parent: animGroup, embed: 0.018 * S });
      }

      const ring = makeMesh(`plinth_front_ring_${side}`, new THREE.TorusGeometry(0.036 * S, 0.009 * S, 8, 12), matGold);
      ring.position.set(sgn * (L.plinthW * 0.30), L.plinthH * 0.52, L.plinthD * 0.5 + 0.008 * S);
      animGroup.add(ring);
    }
    bowlGeo.dispose();
    coalGeo.dispose();

    // Apex Golden Ankh Finial
    const ankhY = L.steleBaseY + L.steleH + 0.01 * S;
    const stemGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.18 * S, 0.036 * S, 0.008 * S, 1, 2.8));
    const ankhStem = markNamedPart(makeMesh('ankh_finial_stem', stemGeo, matGold));
    ankhStem.position.set(0, ankhY + 0.08 * S, 0);
    animGroup.add(ankhStem);
    stemGeo.dispose();

    const crossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.034 * S, 0.034 * S, 0.008 * S, 1, 2.8));
    const ankhCross = makeMesh('ankh_finial_cross', crossGeo, matGold);
    ankhCross.position.set(0, ankhY + 0.145 * S, 0);
    animGroup.add(ankhCross);
    crossGeo.dispose();

    const loopGeo = new THREE.TorusGeometry(0.056 * S, 0.015 * S, 8, 16);
    const ankhLoop = makeMesh('ankh_finial_loop', loopGeo, matGold);
    ankhLoop.scale.set(0.82, 1.18, 1.0);
    ankhLoop.position.set(0, ankhY + 0.215 * S, 0);
    animGroup.add(ankhLoop);
    loopGeo.dispose();

    topApexY = ankhY + 0.295 * S;
  }

  // --- Standard Sockets & Colliders ---
  addSocket('front_entry', animGroup, [0, L.plinthH, L.plinthD * 0.5 + 0.16 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('roof_mount', animGroup, [0, topApexY, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('offering_slot', animGroup, [0, L.plinthH + 0.08 * S, L.plinthUpperD * 0.5 + 0.075 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider([plinthLower, plinthUpper, frontStep], {
    name: 'col_stele_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'architecture'
  });
  addAutoCollider([steleBody, frontRecess, backRecess, collar], {
    name: 'col_stele_monolith',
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