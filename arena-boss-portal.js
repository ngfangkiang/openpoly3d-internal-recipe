// Asset: arena_boss_portal | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'arena_boss_portal',
  name: 'Arena Boss Portal',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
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
  affordances: ['placeable_floor', 'boss_portal', 'gameplay_trigger', 'night_beacon', 'customizable_colorway'],
  sceneTags: ['arena', 'boss', 'portal', 'dungeon', 'trigger', 'arcane', 'gateway', 'fantasy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Front threshold of the boss portal facing +Z for player entry or boss spawn trigger',
    interior_socket: 'Center of the arcane portal aperture for boss vortex VFX or status emitters',
    top_stack: 'Keystone crest atop the portal arch for banners, sigils, or beacon VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'obsidian_crimson',
      options: ['obsidian_crimson', 'frost_citadel', 'gilded_sanctum']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    archHeight: {
      type: 'number',
      group: 'proportion',
      default: 3.8,
      min: 3.2,
      max: 4.6,
      step: 0.1
    },
    hasBraziers: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasRunicRings: {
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
      label: 'Obsidian Boss Gate',
      values: { colorway: 'obsidian_crimson', accentColor: '', archHeight: 3.8, hasBraziers: true, hasRunicRings: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Dormant Frost Arch',
      values: { colorway: 'frost_citadel', accentColor: '', archHeight: 3.2, hasBraziers: false, hasRunicRings: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Sanctum Portal',
      values: { colorway: 'gilded_sanctum', accentColor: '', archHeight: 4.6, hasBraziers: true, hasRunicRings: true, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Awakened Blood Rift',
      values: { colorway: 'obsidian_crimson', accentColor: '#FF3B6B', archHeight: 4.0, hasBraziers: true, hasRunicRings: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Runic Citadel Gate',
      values: { colorway: 'frost_citadel', accentColor: '#00E5FF', archHeight: 4.2, hasBraziers: false, hasRunicRings: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'arena_soul_brazier',
    'boss_key_pedestal',
    'dungeon_spike_barrier',
    'arcane_waypoint_obelisk'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, makeVfxAlphaGradient, placeOnPlinth,
    registerStyleUpdater, registerMaterialEffect, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset,
    inferSpatialPropRoleProfile
  } = K;

  const colorway = pick(options.colorway, ['obsidian_crimson', 'frost_citadel', 'gilded_sanctum'], 'obsidian_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const archHeight = clamp(options.archHeight, 3.2, 4.6, 3.8);
  const hasBraziers = options.hasBraziers !== undefined ? Boolean(options.hasBraziers) : true;
  const hasRunicRings = options.hasRunicRings !== undefined ? Boolean(options.hasRunicRings) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, archHeight, hasBraziers, hasRunicRings, nightMode, scale: S
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: 'interactive_prop', sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    obsidian_crimson: { stone: '#323742', stoneLight: '#525968', iron: '#2A2F38', brass: '#C99645', cloth: '#9E2A3B', glow: '#FF3B6B' },
    frost_citadel:    { stone: '#4B586B', stoneLight: '#7D8FA6', iron: '#344052', brass: '#B8C4D0', cloth: '#2F6FD6', glow: '#00E5FF' },
    gilded_sanctum:   { stone: '#686259', stoneLight: '#A89F91', iron: '#3E3A36', brass: '#D9A74A', cloth: '#B83B4A', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.obsidian_crimson;
  const glowHex = resolveHex(accentColor, pal.glow);

  const plinthW = 4.30 * S;
  const plinthH = 0.28 * S;
  const plinthD = 2.04 * S;
  const stepW = 3.56 * S;
  const stepH = 0.24 * S;
  const stepD = 1.62 * S;
  const baseY = plinthH + stepH;
  const pillarSpan = 2.38 * S;
  const pillarHalfX = pillarSpan * 0.5;
  const pillarW = 0.62 * S;
  const pillarD = 0.72 * S;
  const pillarH = Math.max(1.95 * S, (archHeight - 1.12) * S);
  const lintelY = baseY + pillarH;
  const lintelH = 0.56 * S;
  const portalCenterY = baseY + pillarH * 0.54;
  const rPortal = Math.min(pillarHalfX - pillarW * 0.5 - 0.14 * S, pillarH * 0.44);
  const rRingOuter = rPortal * 0.94;
  const rRingInner = rPortal * 0.68;
  const rBrazier = 0.28 * S;

  const L = strictLayout({
    S, plinthW, plinthH, plinthD, stepW, stepH, stepD, baseY,
    pillarSpan, pillarHalfX, pillarW, pillarD, pillarH, lintelY, lintelH,
    portalCenterY, rPortal, rRingOuter, rRingInner, rBrazier,
    smoothness: roleProfile.smoothness || 2.45
  });

  const matStone = makeMat('mat_portal_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.03,
    microTexture: true, microKind: 'stone', weathering: 'subtle'
  });
  const matStoneLight = makeMat('mat_portal_stone_light', 'stone_mineral', {
    color: pal.stoneLight, roughness: 0.84, metalness: 0.04,
    microTexture: true, microKind: 'stone'
  });
  const matIron = makeMat('mat_portal_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.32, metalness: 0.56, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_portal_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matCloth = makeMat('mat_portal_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.78, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matCore = makeMat('mat_portal_core', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.42,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.42,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  const vortexTex = makeVfxAlphaGradient('rune_ring', {
    size: 256, colorRamp: ['#FFFFFF', glowHex, pal.cloth, '#140C1E']
  });
  const matVortex = makeMat('mat_portal_vortex', 'emissive_core', {
    color: glowHex, map: vortexTex, roughness: 0.14, metalness: 0.06,
    transparent: true, opacity: 0.86, depthWrite: false, side: THREE.DoubleSide,
    renderOrder: 4,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.38,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });
  registerMaterialEffect(matVortex, { pulseHz: 0.65, pulseAmpRange: [0.82, 1.18] });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.obsidian_crimson;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_portal_stone) matByName.mat_portal_stone.color.set(p.stone);
    if (matByName.mat_portal_stone_light) matByName.mat_portal_stone_light.color.set(p.stoneLight);
    if (matByName.mat_portal_iron) matByName.mat_portal_iron.color.set(p.iron);
    if (matByName.mat_portal_brass) matByName.mat_portal_brass.color.set(p.brass);
    if (matByName.mat_portal_cloth) matByName.mat_portal_cloth.color.set(p.cloth);
    if (matByName.mat_portal_core) {
      matByName.mat_portal_core.color.set(gHex);
      setDayEmissive(matByName.mat_portal_core, gHex, 0.42);
      setNightEmissive(matByName.mat_portal_core, gHex, 1.55);
    }
    if (matByName.mat_portal_vortex) {
      matByName.mat_portal_vortex.color.set(gHex);
      setDayEmissive(matByName.mat_portal_vortex, gHex, 0.38);
      setNightEmissive(matByName.mat_portal_vortex, gHex, 1.35);
    }
  });

  // 1. Stepped Arena Plinth & Front/Rear Approach Stairs
  const plinth = markNamedPart(makeMesh(
    'portal_plinth_base',
    bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.06 * S, 2, L.smoothness)),
    matStone
  ));
  plinth.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinth);

  const stepSlab = markNamedPart(makeMesh(
    'portal_plinth_step',
    bakeConvexEdgeHighlight(makeRoundedBox(L.stepW, L.stepH, L.stepD, 0.05 * S, 2, L.smoothness)),
    matStoneLight
  ));
  stepSlab.position.set(0, L.plinthH + L.stepH * 0.5 - 0.015 * S, 0);
  animGroup.add(stepSlab);

  const stairGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.86 * S, 0.22 * S, 0.44 * S, 0.04 * S, 2, L.smoothness));
  for (const sz of [-1, 1]) {
    const stair = makeMesh(`portal_approach_stair_${sz > 0 ? 'f' : 'b'}`, stairGeo, matStoneLight);
    stair.position.set(0, 0.11 * S, sz * (L.plinthD * 0.5 + 0.16 * S));
    animGroup.add(stair);
  }
  stairGeo.dispose();

  const matFloorSigil = makeCanvasDecal('mat_portal_floor_sigil', (ctx2d, w, h) => {
    const cx = w * 0.5, cy = h * 0.5, rad = w * 0.44;
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.72, 0, Math.PI * 2);
    ctx2d.stroke();
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * rad * 0.72, cy + Math.sin(a) * rad * 0.72);
      ctx2d.lineTo(cx + Math.cos(a) * rad, cy + Math.sin(a) * rad);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = glowHex;
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ARENA', cx, cy, rad * 1.15);
  }, { size: 256, clipCircle: true, dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 1.2, nightUseAccent: true });

  mountSurfaceDecal('portal_threshold_sigil', stepSlab, matFloorSigil, [1.22 * S, 1.22 * S], {
    face: '+y', shape: 'circle', surfaceOffset: 0.008 * S, parent: animGroup
  });

  // 2. Twin Monolithic Pillars, Recessed Rune Niches, Clamps & Rear Buttresses
  const pillarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pillarW, L.pillarH, L.pillarD, 0.06 * S, 2, L.smoothness, 0.84));
  const collarBotGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pillarW + 0.18 * S, 0.28 * S, L.pillarD + 0.18 * S, 0.04 * S, 2, L.smoothness));
  const capitalGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pillarW + 0.24 * S, 0.30 * S, L.pillarD + 0.22 * S, 0.05 * S, 2, L.smoothness, 1.12));
  const nicheGeo = makeRecessedPanel(0.28 * S, L.pillarH * 0.56, 0.14 * S, 0.05 * S, 0.08 * S, 0.015 * S);
  const runeStripGeo = makeRoundedBox(0.08 * S, L.pillarH * 0.44, 0.05 * S, 0.015 * S, 1, 2.2);
  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pillarW + 0.08 * S, 0.14 * S, L.pillarD + 0.08 * S, 0.025 * S, 1, 2.4));
  const rivetGeo = new THREE.SphereGeometry(0.024 * S, 8, 6);
  const buttressGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.22 * S, 0], [0.22 * S, 0], [0.16 * S, 1.05 * S], [-0.18 * S, 1.35 * S]],
    0.26 * S, 0.025 * S, { axis: 'x', cornerRadius: 0.03 * S, bevelSegments: 1 }
  ));

  const pillarMeshes = [];
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const px = sx * L.pillarHalfX;

    const pillar = markNamedPart(makeMesh(`portal_pillar_${tag}`, pillarGeo, matStone));
    pillar.position.set(px, L.baseY + L.pillarH * 0.5 - 0.03 * S, 0);
    animGroup.add(pillar);
    pillarMeshes.push(pillar);

    const botCollar = makeMesh(`portal_pillar_base_${tag}`, collarBotGeo, matStoneLight);
    botCollar.position.set(px, L.baseY + 0.12 * S, 0);
    animGroup.add(botCollar);

    const capital = markNamedPart(makeMesh(`portal_capital_${tag}`, capitalGeo, matStoneLight));
    capital.position.set(px, L.lintelY - 0.06 * S, 0);
    animGroup.add(capital);

    for (const [ci, cyFrac] of [[1, 0.24], [2, 0.78]]) {
      const bandScale = 1 - 0.16 * cyFrac;
      const band = makeMesh(`portal_clamp_${tag}_${ci}`, clampGeo, matIron);
      band.scale.set(bandScale, 1, bandScale);
      band.position.set(px, L.baseY + L.pillarH * cyFrac, 0);
      animGroup.add(band);

      for (const sz of [-1, 1]) {
        const riv = makeMesh(`portal_rivet_${tag}_${ci}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
        riv.position.set(px, L.baseY + L.pillarH * cyFrac, sz * ((L.pillarD * 0.5 + 0.045 * S) * bandScale));
        animGroup.add(riv);
      }
    }

    for (const sz of [-1, 1]) {
      const fTag = sz > 0 ? 'f' : 'b';
      const niche = makeMesh(`portal_niche_${tag}_${fTag}`, nicheGeo, matIron);
      niche.position.set(px, L.baseY + L.pillarH * 0.52, sz * (L.pillarD * 0.5 + 0.015 * S));
      if (sz < 0) niche.rotation.y = Math.PI;
      animGroup.add(niche);

      const strip = makeMesh(`portal_rune_strip_${tag}_${fTag}`, runeStripGeo, matCore, false);
      strip.position.set(px, L.baseY + L.pillarH * 0.52, sz * (L.pillarD * 0.5 + 0.032 * S));
      animGroup.add(strip);
    }

    const buttress = makeMesh(`portal_buttress_${tag}`, buttressGeo, matStone);
    buttress.position.set(px, L.baseY - 0.02 * S, -(L.pillarD * 0.5 + 0.16 * S));
    animGroup.add(buttress);

    makeStrutBetween(
      `portal_tension_rod_${tag}`,
      [px, L.baseY + 0.96 * S, -(L.pillarD * 0.5 + 0.26 * S)],
      [px, L.baseY + L.pillarH * 0.74, -(L.pillarD * 0.42)],
      [0.032 * S, 0.028 * S],
      matIron,
      { embed: 0.04 * S, parent: animGroup }
    );
  }
  pillarGeo.dispose(); collarBotGeo.dispose(); capitalGeo.dispose();
  nicheGeo.dispose(); runeStripGeo.dispose(); clampGeo.dispose();
  rivetGeo.dispose(); buttressGeo.dispose();

  // 3. Vaulted Boss Arch Crown, Faceted Keystone & Horned Crest Spires
  const archSpanHalf = L.pillarHalfX + L.pillarW * 0.52;
  const archPts = [
    [-archSpanHalf, 0],
    [-archSpanHalf * 0.72, 0.34 * S],
    [-0.58 * S, L.lintelH],
    [0.58 * S, L.lintelH],
    [archSpanHalf * 0.72, 0.34 * S],
    [archSpanHalf, 0],
    [archSpanHalf - 0.32 * S, -0.14 * S],
    [0.64 * S, 0.14 * S],
    [-0.64 * S, 0.14 * S],
    [-(archSpanHalf - 0.32 * S), -0.14 * S]
  ];
  const archGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(archPts, L.pillarD * 0.94, 0.045 * S, {
    axis: 'z', cornerRadius: 0.04 * S, bevelSegments: 2
  }));
  const archBeam = markNamedPart(makeMesh('portal_arch_crown', archGeo, matStone));
  archBeam.position.set(0, L.lintelY + 0.04 * S, 0);
  animGroup.add(archBeam);
  archGeo.dispose();

  const crownTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.56 * S, 0.14 * S, L.pillarD + 0.10 * S, 0.03 * S, 2, 2.4));
  const crownTrim = makeMesh('portal_crown_trim', crownTrimGeo, matBrass);
  crownTrim.position.set(0, L.lintelY + L.lintelH + 0.04 * S, 0);
  animGroup.add(crownTrim);
  crownTrimGeo.dispose();

  const keystoneGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.68 * S, 0.72 * S, L.pillarD + 0.18 * S, 0.06 * S, 1, 2.2, 1.18)));
  const keystone = markNamedPart(makeMesh('portal_keystone', keystoneGeo, matStoneLight));
  keystone.position.set(0, L.lintelY + 0.34 * S, 0);
  animGroup.add(keystone);
  keystoneGeo.dispose();

  const keyGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.16 * S, 0)));
  const keyGem = makeMesh('portal_keystone_gem', keyGemGeo, matCore, false);
  keyGem.position.set(0, L.lintelY + L.lintelH + 0.24 * S, 0);
  animGroup.add(keyGem);
  keyGemGeo.dispose();

  const matKeySigil = makeCanvasDecal('mat_portal_keystone_sigil', (ctx2d, w, h) => {
    const cx = w * 0.5, cy = h * 0.5, rad = w * 0.42;
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#1D2028';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 10;
    ctx2d.stroke();
    ctx2d.fillStyle = glowHex;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - rad * 0.58);
    ctx2d.lineTo(cx + rad * 0.44, cy);
    ctx2d.lineTo(cx, cy + rad * 0.58);
    ctx2d.lineTo(cx - rad * 0.44, cy);
    ctx2d.closePath();
    ctx2d.fill();
  }, { size: 256, clipCircle: true, dayEmissive: glowHex, dayEmissiveIntensity: 0.30, nightEmissive: glowHex, nightEmissiveIntensity: 1.4, nightUseAccent: true });

  mountSurfaceDecal('portal_keystone_sigil_f', keystone, matKeySigil, [0.42 * S, 0.42 * S], {
    face: '+z', shape: 'circle', surfaceOffset: 0.008 * S, parent: animGroup
  });
  mountSurfaceDecal('portal_keystone_sigil_b', keystone, matKeySigil, [0.42 * S, 0.42 * S], {
    face: '-z', shape: 'circle', surfaceOffset: 0.008 * S, parent: animGroup
  });

  const hornGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.14 * S, 0], [0.16 * S, 0], [0.26 * S, 0.52 * S], [0.04 * S, 0.96 * S], [-0.10 * S, 0.42 * S]],
    0.22 * S, 0.025 * S, { axis: 'z', cornerRadius: 0.025 * S, bevelSegments: 1 }
  ));
  for (const sx of [-1, 1]) {
    const horn = makeMesh(`portal_crest_horn_${sx > 0 ? 'l' : 'r'}`, hornGeo, matIron);
    horn.position.set(sx * (L.pillarHalfX + 0.08 * S), L.lintelY + 0.14 * S, 0);
    horn.rotation.z = sx * -0.26;
    if (sx < 0) horn.rotation.y = Math.PI;
    animGroup.add(horn);
  }
  hornGeo.dispose();

  // 4. Hero Asymmetry: Left Pillar Battle Banner & Right Plinth Obsidian Shard
  const bannerRod = makeStrutBetween(
    'portal_banner_rod_l',
    [L.pillarHalfX + L.pillarW * 0.38, L.lintelY - 0.16 * S, 0],
    [L.pillarHalfX + L.pillarW * 0.94, L.lintelY - 0.20 * S, 0],
    0.026 * S, matIron, { embed: 0.04 * S, parent: animGroup }
  );
  bannerRod.name = 'portal_banner_rod_l';
  const bannerGeo = makeBeveledExtrude(
    [[-0.22 * S, 0], [0.22 * S, 0], [0.18 * S, -0.92 * S], [0, -1.16 * S], [-0.18 * S, -0.92 * S]],
    0.036 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.01 * S, bevelSegments: 1 }
  );
  const banner = markNamedPart(makeMesh('portal_boss_banner_l', bannerGeo, matCloth));
  banner.position.set(L.pillarHalfX + L.pillarW * 0.72, L.lintelY - 0.19 * S, 0);
  banner.rotation.z = 0.04;
  animGroup.add(banner);
  bannerGeo.dispose();

  const shardGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.24 * S, 0.78 * S, 0.22 * S, 0.03 * S, 1, 2.0, 0.36)));
  const shardR = markNamedPart(makeMesh('portal_flank_shard_r', shardGeo, matStone));
  shardR.position.set(-(L.pillarHalfX + L.pillarW * 0.74), L.plinthH + 0.34 * S, -0.28 * S);
  shardR.rotation.set(-0.08 + (rand() - 0.5) * 0.04, 0.32, 0.18);
  animGroup.add(shardR);
  shardGeo.dispose();

  // 5. Kinetic Portal Vortex Core & Concentric Runic Rings
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.portalCenterY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    idleMotion: { spinRpm: 14, spinAxis: 'z' }
  }));

  const vortexDisc = markNamedPart(makeMesh('portal_vortex_membrane', new THREE.CircleGeometry(L.rPortal * 0.88, 28), matVortex, false));
  vortexDisc.userData.allowFloat = true;
  corePivot.add(vortexDisc);

  const coreCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.18 * S, 0)));
  const coreCrystal = makeMesh('portal_core_crystal', coreCrystalGeo, matCore, false);
  coreCrystal.userData.allowFloat = true;
  corePivot.add(coreCrystal);
  coreCrystalGeo.dispose();

  if (hasRunicRings) {
    const outerRingPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.portalCenterY, 0], {
      role: 'vfx_spinner',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['z'],
      idleMotion: { spinRpm: -9, spinAxis: 'z' }
    }));

    const outerTorus = markNamedPart(makeMesh('portal_ring_outer', new THREE.TorusGeometry(L.rRingOuter, 0.055 * S, 8, 28), matBrass));
    outerTorus.userData.allowFloat = true;
    outerRingPivot.add(outerTorus);

    const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.16 * S, 0.10 * S, 0.02 * S, 1, 2.2));
    for (let i = 0; i < 8; i++) {
      const ang = (i / 8) * Math.PI * 2;
      const lug = makeMesh(`portal_ring_lug_${i + 1}`, lugGeo, i % 2 === 0 ? matIron : matCore, i % 2 === 0);
      lug.position.set(Math.cos(ang) * L.rRingOuter, Math.sin(ang) * L.rRingOuter, 0);
      lug.rotation.z = ang - Math.PI * 0.5;
      lug.userData.allowFloat = true;
      outerRingPivot.add(lug);
    }
    lugGeo.dispose();

    const innerRingPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, L.portalCenterY, 0], {
      role: 'vfx_spinner',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['z'],
      idleMotion: { spinRpm: 20, spinAxis: 'z' }
    }));
    const innerRingOffset = makeOffsetGroup(innerRingPivot, 'ring_inner_tilt_offset', { rot: [0.12, 0.08, 0] });
    const innerTorus = makeMesh('portal_ring_inner', new THREE.TorusGeometry(L.rRingInner, 0.036 * S, 8, 24), matIron);
    innerTorus.userData.allowFloat = true;
    innerRingOffset.add(innerTorus);

    const floatShardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.095 * S, 0)));
    for (let fi = 0; fi < 4; fi++) {
      const ang = (fi / 4) * Math.PI * 2 + Math.PI * 0.25;
      const fs = makeMesh(`portal_orbit_shard_${fi + 1}`, floatShardGeo, matStoneLight);
      fs.position.set(Math.cos(ang) * (L.rRingOuter + 0.16 * S), Math.sin(ang) * (L.rRingOuter + 0.16 * S), 0);
      fs.rotation.set(0.4 * fi, 0.5 * fi, ang);
      fs.userData.allowFloat = true;
      outerRingPivot.add(fs);
    }
    floatShardGeo.dispose();
  }

  // 6. Optional Flanking Soul Braziers & Iron Chains
  if (hasBraziers) {
    const bowlProfile = [
      [0, 0],
      [0.14 * S, 0],
      [0.16 * S, 0.08 * S],
      [0.09 * S, 0.18 * S],
      [0.10 * S, 0.44 * S],
      [L.rBrazier, 0.62 * S],
      [L.rBrazier * 1.08, 0.72 * S],
      [L.rBrazier * 0.82, 0.72 * S],
      [0, 0.62 * S]
    ];
    const brazierGeo = bakeConvexEdgeHighlight(makeLatheProfile(bowlProfile, 12));
    const emberGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.14 * S, 0)));

    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const brazier = markNamedPart(makeMesh(`portal_brazier_${tag}`, brazierGeo, matIron));
      placeOnPlinth(brazier, plinth, { xRatio: sx * 0.84, zRatio: 0.56, margin: 0.16 * S, embed: 0.03 * S });
      animGroup.add(brazier);

      const ember = makeMesh(`portal_brazier_ember_${tag}`, emberGeo, matCore, false);
      ember.position.set(brazier.position.x, brazier.position.y + 0.74 * S, brazier.position.z);
      animGroup.add(ember);

      makeStrutBetween(
        `portal_brazier_chain_${tag}`,
        [brazier.position.x, brazier.position.y + 0.58 * S, brazier.position.z],
        [sx * (L.pillarHalfX + L.pillarW * 0.36), L.baseY + 0.76 * S, L.pillarD * 0.36],
        0.022 * S, matBrass, { embed: 0.03 * S, parent: animGroup }
      );
    }
    brazierGeo.dispose(); emberGeo.dispose();
  }

  // 7. Sockets & Pass-Through Portal Colliders
  addSocket('front_entry', animGroup, [0, L.baseY, L.plinthD * 0.5 + 0.36 * S], [0, 0, 0], {
    accepts: ['character_rider', 'vfx_status']
  });
  addSocket('interior_socket', animGroup, [0, L.portalCenterY, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_impact', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, L.lintelY + L.lintelH + 0.44 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });

  addAutoCollider([plinth, stepSlab], { name: 'col_portal_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
  addAutoCollider(pillarMeshes[0], { name: 'col_portal_pillar_r', type: 'box', parentNode: animGroup, layer: 'architecture' });
  addAutoCollider(pillarMeshes[1], { name: 'col_portal_pillar_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
  addAutoCollider([archBeam, keystone], { name: 'col_portal_lintel', type: 'box', parentNode: animGroup, layer: 'architecture' });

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