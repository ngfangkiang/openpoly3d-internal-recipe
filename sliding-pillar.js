// Asset: sliding_pillar | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Kinetic temple/dungeon sliding stone pillar on recessed bronze guide rails with optional impact spike plates and arcane core.
// Rig: hinge_mechanism (prismatic_slide pillar_slide_pivot + rotary core_pivot) | Align: bottom-only

export const meta = {
  id: 'sliding_pillar',
  name: 'Sliding Pillar',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.45,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'prismatic_slide_obstacle', 'kinetic_trap', 'customizable_colorway'],
  sceneTags: ['dungeon', 'trap', 'pillar', 'sliding', 'obstacle', 'puzzle', 'temple', 'trigger'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top crown of the sliding pillar for stacking relics, braziers, or status VFX',
    slot_1: 'Center track channel anchor for floor trigger VFX or rune pickups'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'ancient_temple',
      options: ['ancient_temple', 'obsidian_crypt', 'jade_sanctuary']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    trackLength: {
      type: 'number',
      group: 'proportion',
      default: 2.4,
      min: 1.8,
      max: 3.2,
      step: 0.2
    },
    hasSpikePlates: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    slideAmount: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: -1.0,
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
      min: 0.7,
      max: 1.3,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Ancient Temple Crusher',
      values: { colorway: 'ancient_temple', accentColor: '', trackLength: 2.4, hasSpikePlates: true, slideAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Crypt Block',
      values: { colorway: 'obsidian_crypt', accentColor: '', trackLength: 1.8, hasSpikePlates: false, slideAmount: -0.6, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Jade Monolith',
      values: { colorway: 'jade_sanctuary', accentColor: '', trackLength: 3.2, hasSpikePlates: true, slideAmount: 0.7, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Arcane Night Sentinel',
      values: { colorway: 'obsidian_crypt', accentColor: '#00E5FF', trackLength: 2.6, hasSpikePlates: true, slideAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Smooth Puzzle Monolith',
      values: { colorway: 'jade_sanctuary', accentColor: '#FF9E2C', trackLength: 2.8, hasSpikePlates: false, slideAmount: -0.4, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'floor_pressure_plate',
    'swinging_pendulum_blade',
    'dungeon_spike_trap',
    'arcane_lever_switch'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeStrutBetween, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['ancient_temple', 'obsidian_crypt', 'jade_sanctuary'], 'ancient_temple');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const trackLength = clamp(options.trackLength, 1.8, 3.2, 2.4);
  const hasSpikePlates = options.hasSpikePlates !== undefined ? Boolean(options.hasSpikePlates) : true;
  const slideAmount = clamp(options.slideAmount, -1.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.3, 1.0);

  setAppliedOptions({
    colorway, accentColor, trackLength, hasSpikePlates, slideAmount, nightMode, scale: scaleVal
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
    ancient_temple: { stone: '#8B877E', stoneDark: '#565A62', bronze: '#D4A24C', iron: '#3A414A', rune: '#FF9E2C' },
    obsidian_crypt: { stone: '#545B68', stoneDark: '#323741', bronze: '#9AA6B5', iron: '#262B33', rune: '#00E5FF' },
    jade_sanctuary: { stone: '#688677', stoneDark: '#3C5248', bronze: '#E0B452', iron: '#323E39', rune: '#3FB950' }
  };
  const pal = PALETTES[colorway] || PALETTES.ancient_temple;
  const runeHex = resolveHex(accentColor, pal.rune);

  const S = scaleVal;
  const trackW = trackLength * S;
  const plinthH = 0.22 * S;
  const plinthD = 0.96 * S;
  const borderW = 0.14 * S;
  const recessDepth = plinthH * 0.56;
  const channelFloorY = plinthH - recessDepth;
  const trackInnerW = trackW - borderW * 2;
  const railH = 0.056 * S;
  const railD = 0.064 * S;
  const railZ = 0.22 * S;
  const bumperW = 0.20 * S;
  const bumperH = 0.28 * S;
  const bumperD = plinthD - 0.04 * S;

  const sledW = 0.74 * S;
  const sledH = 0.10 * S;
  const sledD = 0.68 * S;
  const sledBaseY = channelFloorY + railH - 0.008 * S;
  const maxSlide = Math.max(0.18 * S, trackInnerW * 0.5 - sledW * 0.5 - bumperW * 0.45 - 0.04 * S);

  const pedW = 0.68 * S;
  const pedH = 0.18 * S;
  const pedD = 0.64 * S;
  const shaftW = 0.58 * S;
  const shaftH = 1.48 * S;
  const shaftD = 0.56 * S;
  const capW = 0.66 * S;
  const capH = 0.18 * S;
  const capD = 0.64 * S;

  const pedY = sledH + pedH * 0.5 - 0.015 * S;
  const shaftY = sledH + pedH + shaftH * 0.5 - 0.030 * S;
  const capY = sledH + pedH + shaftH + capH * 0.5 - 0.045 * S;
  const pillarTopY = sledH + pedH + shaftH + capH - 0.045 * S;
  const coreY = pillarTopY + 0.14 * S;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.38);

  const L = strictLayout({
    S, trackW, plinthH, plinthD, borderW, recessDepth, channelFloorY, trackInnerW,
    railH, railD, railZ, bumperW, bumperH, bumperD,
    sledW, sledH, sledD, sledBaseY, maxSlide,
    pedW, pedH, pedD, shaftW, shaftH, shaftD, capW, capH, capD,
    pedY, shaftY, capY, pillarTopY, coreY, smooth
  });

  const matStone = makeMat('mat_pillar_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset
  });
  const matStoneDark = makeMat('mat_pillar_stone_dark', 'secondary_trim', {
    color: pal.stoneDark,
    roughness: 0.84,
    metalness: 0.04,
    microTexture: true,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset
  });
  const matBronze = makeMat('mat_pillar_bronze', 'metal_hardware', {
    color: pal.bronze,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_pillar_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86
  });
  const matRune = makeMat('mat_pillar_rune', 'emissive_core', {
    color: runeHex,
    roughness: 0.12,
    metalness: 0.16,
    emissive: runeHex,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: runeHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: runeHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.ancient_temple;
    const rColor = rHex(applied.accentColor, p.rune);
    if (matByName.mat_pillar_stone) matByName.mat_pillar_stone.color.set(p.stone);
    if (matByName.mat_pillar_stone_dark) matByName.mat_pillar_stone_dark.color.set(p.stoneDark);
    if (matByName.mat_pillar_bronze) matByName.mat_pillar_bronze.color.set(p.bronze);
    if (matByName.mat_pillar_iron) matByName.mat_pillar_iron.color.set(p.iron);
    if (matByName.mat_pillar_rune) {
      matByName.mat_pillar_rune.color.set(rColor);
      setDayEmissive(matByName.mat_pillar_rune, rColor, 0.22);
      setNightEmissive(matByName.mat_pillar_rune, rColor, 1.45);
    }
  });

  const plinthGeo = makeRecessedPanel(L.trackW, L.plinthH, L.plinthD, L.borderW, L.recessDepth, 0.022 * S, { upAxis: '+y' });
  const trackPlinth = markNamedPart(makeMesh('track_plinth', plinthGeo, matStoneDark));
  trackPlinth.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(trackPlinth);
  plinthGeo.dispose();

  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.trackInnerW + 0.02 * S, L.railH, L.railD, 0.012 * S, 1, 2.5));
  for (const [rTag, rz] of [['front', L.railZ], ['back', -L.railZ]]) {
    const rail = markNamedPart(makeMesh(`track_rail_${rTag}`, railGeo, matBronze));
    rail.position.set(0, L.channelFloorY + L.railH * 0.5 - 0.008 * S, rz);
    animGroup.add(rail);
  }
  railGeo.dispose();

  const tieCount = Math.max(4, Math.round(trackLength * 2.2));
  const tieGeo = makeRoundedBox(0.068 * S, 0.024 * S, L.railZ * 2 + 0.14 * S, 0.006 * S, 1, 2.6);
  for (let i = 0; i < tieCount; i++) {
    const u = tieCount > 1 ? (i / (tieCount - 1) - 0.5) : 0;
    const tie = makeMesh(`track_tie_${i + 1}`, tieGeo, matIron);
    tie.position.set(u * (L.trackInnerW - 0.22 * S), L.channelFloorY + 0.008 * S, 0);
    animGroup.add(tie);
  }
  tieGeo.dispose();

  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bumperW, L.bumperH, L.bumperD, 0.020 * S, 2, L.smooth, 0.90));
  const padGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, L.bumperH * 0.62, L.bumperD * 0.66, 0.010 * S, 1, 2.6));
  const bumperRuneGeo = makeRoundedBox(0.048 * S, 0.022 * S, L.bumperD * 0.52, 0.006 * S, 1, 2.5);
  let bumperL = null;
  let bumperR = null;
  for (const sx of [-1, 1]) {
    const tag = sx < 0 ? 'l' : 'r';
    const bx = sx * (L.trackW * 0.5 - L.bumperW * 0.5 - 0.012 * S);
    const bumper = markNamedPart(makeMesh(`track_bumper_${tag}`, bumperGeo, matStone));
    bumper.position.set(bx, L.plinthH + L.bumperH * 0.5 - 0.016 * S, 0);
    animGroup.add(bumper);
    if (sx < 0) bumperL = bumper;
    else bumperR = bumper;

    const pad = makeMesh(`bumper_pad_${tag}`, padGeo, matIron);
    pad.position.set(bx - sx * (L.bumperW * 0.5 + 0.008 * S), L.plinthH + L.bumperH * 0.44 - 0.016 * S, 0);
    animGroup.add(pad);

    const bRune = makeMesh(`bumper_rune_${tag}`, bumperRuneGeo, matRune, false);
    bRune.position.set(bx, L.plinthH + L.bumperH - 0.014 * S, 0);
    animGroup.add(bRune);
  }
  bumperGeo.dispose();
  padGeo.dispose();
  bumperRuneGeo.dispose();

  const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.075 * S, L.plinthH * 0.78, 0.075 * S, 0.012 * S, 1, 2.8));
  const rRivet = 0.013 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const clasp = makeMesh(`plinth_clasp_${tag}`, claspGeo, matBronze);
      clasp.position.set(sx * (L.trackW * 0.5 - 0.022 * S), L.plinthH * 0.48, sz * (L.plinthD * 0.5 - 0.022 * S));
      animGroup.add(clasp);

      const rivet = makeMesh(`plinth_rivet_${tag}`, rivetGeo, matIron);
      rivet.position.set(sx * (L.trackW * 0.5 - 0.022 * S), L.plinthH * 0.72, sz * (L.plinthD * 0.5 + 0.012 * S));
      animGroup.add(rivet);
    }
  }
  claspGeo.dispose();
  rivetGeo.dispose();

  const gearBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.22 * S, 0.14 * S, 0.016 * S, 1, 2.5));
  const gearBox = markNamedPart(makeMesh('trigger_gearbox', gearBoxGeo, matIron));
  gearBox.position.set(L.trackW * 0.5 - 0.22 * S, L.plinthH * 0.62, L.plinthD * 0.5 + 0.048 * S);
  animGroup.add(gearBox);
  gearBoxGeo.dispose();

  const indicatorGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0)));
  const indicator = makeMesh('trigger_indicator_gem', indicatorGeo, matRune, false);
  indicator.position.set(L.trackW * 0.5 - 0.22 * S, L.plinthH * 0.62 + 0.12 * S, L.plinthD * 0.5 + 0.056 * S);
  animGroup.add(indicator);
  indicatorGeo.dispose();

  const pillarSlidePivot = markNamedPart(mountPivotAtLocal('pillar_slide_pivot', animGroup, [0, L.sledBaseY, 0], {
    role: 'pillar_slide',
    kind: 'prismatic_slide',
    axes: ['x'],
    limitsMeters: { x: [-L.maxSlide, L.maxSlide] },
    defaultOpenRatio: (slideAmount + 1.0) * 0.5
  }));
  const pillarSlideOffset = makeOffsetGroup(pillarSlidePivot, 'pillar_slide_offset', {
    rot: [0, 0, 0],
    pos: [slideAmount * L.maxSlide, 0, 0]
  });

  const sledGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.sledW, L.sledH, L.sledD, 0.018 * S, 2, 2.45));
  const carriageSled = markNamedPart(makeMesh('carriage_sled', sledGeo, matIron));
  carriageSled.position.set(0, L.sledH * 0.5, 0);
  pillarSlideOffset.add(carriageSled);
  sledGeo.dispose();

  const shoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.12 * S, 0.072 * S, 0.11 * S, 0.012 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const shoe = makeMesh(`roller_shoe_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, shoeGeo, matBronze);
      shoe.position.set(sx * (L.sledW * 0.34), 0.012 * S, sz * L.railZ);
      pillarSlideOffset.add(shoe);
    }
  }
  shoeGeo.dispose();

  const pedGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pedW, L.pedH, L.pedD, 0.024 * S, 2, L.smooth, 0.92));
  const pillarPedestal = markNamedPart(makeMesh('pillar_pedestal', pedGeo, matStoneDark));
  pillarPedestal.position.set(0, L.pedY, 0);
  pillarSlideOffset.add(pillarPedestal);
  pedGeo.dispose();

  const shaftGeo = makeRoundedBox(L.shaftW, L.shaftH, L.shaftD, 0.032 * S, 2, L.smooth, 0.90);
  const pillarShaft = markNamedPart(makeMesh('pillar_shaft', shaftGeo, matStone));
  pillarShaft.position.set(0, L.shaftY, 0);
  pillarSlideOffset.add(pillarShaft);
  shaftGeo.dispose();

  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, L.shaftH * 0.92, 0.058 * S, 0.010 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const rib = makeMesh(`pillar_rib_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, ribGeo, matBronze);
      rib.position.set(sx * (L.shaftW * 0.46), L.shaftY, sz * (L.shaftD * 0.46));
      pillarSlideOffset.add(rib);
    }
  }
  ribGeo.dispose();

  const collarBotGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shaftW + 0.052 * S, 0.078 * S, L.shaftD + 0.052 * S, 0.014 * S, 1, 2.6));
  const collarBot = markNamedPart(makeMesh('pillar_collar_bot', collarBotGeo, matBronze));
  collarBot.position.set(0, L.shaftY - L.shaftH * 0.42, 0);
  pillarSlideOffset.add(collarBot);
  collarBotGeo.dispose();

  const collarTopGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shaftW * 0.94 + 0.048 * S, 0.072 * S, L.shaftD * 0.94 + 0.048 * S, 0.014 * S, 1, 2.6));
  const collarTop = markNamedPart(makeMesh('pillar_collar_top', collarTopGeo, matBronze));
  collarTop.position.set(0, L.shaftY + L.shaftH * 0.41, 0);
  pillarSlideOffset.add(collarTop);
  collarTopGeo.dispose();

  const runeBarGeo = makeRoundedBox(0.042 * S, L.shaftH * 0.24, 0.022 * S, 0.006 * S, 1, 2.5);
  for (const [fTag, sz] of [['front', 1], ['back', -1]]) {
    const runeTop = makeMesh(`pillar_rune_${fTag}_top`, runeBarGeo, matRune, false);
    runeTop.position.set(0, L.shaftY + L.shaftH * 0.23, sz * (L.shaftD * 0.48));
    pillarSlideOffset.add(runeTop);

    const runeBot = makeMesh(`pillar_rune_${fTag}_bot`, runeBarGeo, matRune, false);
    runeBot.position.set(0, L.shaftY - L.shaftH * 0.23, sz * (L.shaftD * 0.49));
    pillarSlideOffset.add(runeBot);
  }
  runeBarGeo.dispose();

  const matGlyphDecal = makeCanvasDecal('mat_pillar_glyph_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'arid_hieroglyph', {
      bgColor: '#2B2F38',
      primaryColor: '#D4A24C',
      accentColor: '#FF9E2C',
      transparentBg: false
    });
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
  }, { width: 256, height: 256, roughness: 0.42, metalness: 0.22 });

  mountSurfaceDecal('pillar_glyph_front', pillarShaft, matGlyphDecal, [0.24 * S, 0.24 * S], {
    face: '+z',
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: pillarSlideOffset
  });
  mountSurfaceDecal('pillar_glyph_back', pillarShaft, matGlyphDecal, [0.24 * S, 0.24 * S], {
    face: '-z',
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: pillarSlideOffset
  });

  if (hasSpikePlates) {
    const plateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [
        [-L.shaftD * 0.34, -L.shaftH * 0.32],
        [L.shaftD * 0.34, -L.shaftH * 0.32],
        [L.shaftD * 0.31, L.shaftH * 0.32],
        [-L.shaftD * 0.31, L.shaftH * 0.32]
      ],
      0.036 * S,
      0.008 * S,
      { axis: 'x', cornerRadius: 0.016 * S, bevelSegments: 1 }
    ));
    const rSpike = 0.038 * S;
    const spikeLen = 0.11 * S;
    const spikeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(rSpike, spikeLen, 4)));

    for (const sx of [-1, 1]) {
      const sTag = sx < 0 ? 'l' : 'r';
      const plate = markNamedPart(makeMesh(`spike_plate_${sTag}`, plateGeo, matIron));
      plate.position.set(sx * (L.shaftW * 0.48), L.shaftY, 0);
      pillarSlideOffset.add(plate);

      let spIdx = 0;
      for (const dy of [-0.28 * S, 0, 0.28 * S]) {
        for (const dz of [-0.10 * S, 0.10 * S]) {
          spIdx += 1;
          const spike = makeMesh(`impact_spike_${sTag}_${spIdx}`, spikeGeo, matBronze);
          spike.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
          spike.position.set(sx * (L.shaftW * 0.48 + 0.022 * S + spikeLen * 0.45), L.shaftY + dy, dz);
          pillarSlideOffset.add(spike);
        }
      }
    }
    plateGeo.dispose();
    spikeGeo.dispose();
  }

  const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.capW, L.capH, L.capD, 0.024 * S, 2, L.smooth, 1.12));
  const pillarCapital = markNamedPart(makeMesh('pillar_capital', capGeo, matStoneDark));
  pillarCapital.position.set(0, L.capY, 0);
  pillarSlideOffset.add(pillarCapital);
  capGeo.dispose();

  const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.19 * S, 0],
    [0.21 * S, 0.028 * S],
    [0.16 * S, 0.056 * S],
    [0.12 * S, 0.044 * S],
    [0, 0.044 * S]
  ], lodSeg(16, 10)));
  const crownBezel = markNamedPart(makeMesh('pillar_crown_bezel', bezelGeo, matBronze));
  crownBezel.position.set(0, L.pillarTopY - 0.012 * S, 0);
  pillarSlideOffset.add(crownBezel);
  bezelGeo.dispose();

  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
    const ca = Math.cos(ang);
    const sa = Math.sin(ang);
    makeStrutBetween(
      `crown_prong_${i + 1}`,
      [ca * 0.17 * S, L.pillarTopY + 0.015 * S, sa * 0.17 * S],
      [ca * 0.105 * S, L.coreY + 0.015 * S, sa * 0.105 * S],
      [0.018 * S, 0.012 * S],
      matBronze,
      { embed: 0.014 * S, radialSeg: 6, parent: pillarSlideOffset }
    );
  }

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', pillarSlideOffset, [0, L.coreY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 0.8 }
  }));
  const rCrystal = 0.092 * S;
  const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(rCrystal, 0)));
  crystalGeo.scale(0.85, 1.32, 0.85);
  const coreCrystal = markNamedPart(makeMesh('pillar_core_crystal', crystalGeo, matRune, false));
  corePivot.add(coreCrystal);
  crystalGeo.dispose();

  addSocket('top_stack', pillarSlideOffset, [0, L.pillarTopY + 0.044 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.channelFloorY + 0.02 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });

  addAutoCollider([trackPlinth, bumperL, bumperR], {
    name: 'col_track_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'architecture'
  });
  addAutoCollider([carriageSled, pillarShaft, pillarCapital], {
    name: 'col_sliding_pillar',
    type: 'box',
    parentNode: pillarSlideOffset,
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