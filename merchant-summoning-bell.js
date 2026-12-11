// Asset: merchant_summoning_bell | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Interactive fantasy merchant summoning bell on a carved plinth & arched yoke with swinging clapper and offering lanterns.
// Rig: hinge_mechanism (lever_pivot -> bell_swing_offset -> clapper_pivot; core_pivot energy crystal).

export const meta = {
  id: 'merchant_summoning_bell',
  name: 'Merchant Summoning Bell',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.62,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_trigger', 'summon_npc', 'customizable_colorway'],
  sceneTags: ['merchant', 'bell', 'summoning', 'trigger', 'shop', 'fantasy', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Recessed front coin-offering tray for gold coins, tokens, or summoning charms',
    top_stack: 'Crown plinth atop the yoke arch for small charms or status VFX',
    slot_1: 'Bell mouth anchor moving with the bell swing for soundwave or chime VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'gilded_bazaar',
      options: ['gilded_bazaar', 'arcane_cobalt', 'iron_caravan']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bellHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.96,
      min: 0.76,
      max: 1.24,
      step: 0.04
    },
    hasOfferingLanterns: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    ringSwing: {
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Gilded Bazaar Bell',
      values: { colorway: 'gilded_bazaar', accentColor: '', bellHeight: 0.96, hasOfferingLanterns: true, ringSwing: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Roadside Bell',
      values: { colorway: 'iron_caravan', accentColor: '', bellHeight: 0.76, hasOfferingLanterns: false, ringSwing: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Guild Bell',
      values: { colorway: 'gilded_bazaar', accentColor: '', bellHeight: 1.24, hasOfferingLanterns: true, ringSwing: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Arcane Night Summoner',
      values: { colorway: 'arcane_cobalt', accentColor: '#00E5FF', bellHeight: 1.04, hasOfferingLanterns: true, ringSwing: -0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tall Iron Bell Stand',
      values: { colorway: 'iron_caravan', accentColor: '#FF9E2C', bellHeight: 1.12, hasOfferingLanterns: false, ringSwing: 0.4, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'traveling_merchant_cart',
    'merchant_coin_scale',
    'gold_coin_pouch',
    'roadside_guild_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, lodSeg, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['gilded_bazaar', 'arcane_cobalt', 'iron_caravan'], 'gilded_bazaar');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bellHeight = clamp(options.bellHeight, 0.76, 1.24, 0.96);
  const hasOfferingLanterns = options.hasOfferingLanterns !== undefined ? Boolean(options.hasOfferingLanterns) : true;
  const ringSwing = clamp(options.ringSwing, -1.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, bellHeight, hasOfferingLanterns, ringSwing, nightMode, scale: scaleVal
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
    gilded_bazaar: {
      wood: '#7E4D2A',
      brass: '#D8A648',
      iron: '#3A414C',
      gold: '#F4C44E',
      cloth: '#C93B4B',
      glass: '#9EE0F8',
      rune: '#FF9E2C'
    },
    arcane_cobalt: {
      wood: '#4B4458',
      brass: '#B8C4D4',
      iron: '#2E3442',
      gold: '#7EC8E3',
      cloth: '#2F6FD6',
      glass: '#8FD3F4',
      rune: '#00E5FF'
    },
    iron_caravan: {
      wood: '#5E3D26',
      brass: '#B88944',
      iron: '#323842',
      gold: '#E0AE42',
      cloth: '#3B8C5A',
      glass: '#B8DCEB',
      rune: '#FFB347'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.gilded_bazaar;
  const runeHex = resolveHex(accentColor, pal.rune);

  const S = scaleVal;
  const totalH = bellHeight * S;
  const footH = 0.036 * S;
  const plinthW = 0.68 * S;
  const plinthD = 0.46 * S;
  const plinthH = 0.13 * S;
  const upperPlinthW = plinthW - 0.07 * S;
  const upperPlinthD = plinthD - 0.06 * S;
  const upperPlinthH = 0.044 * S;
  const plinthTopY = footH + plinthH + upperPlinthH;

  const trayW = 0.24 * S;
  const trayD = 0.15 * S;
  const trayH = 0.032 * S;
  const trayZ = upperPlinthD * 0.5 - trayD * 0.5 - 0.022 * S;

  const pillarW = 0.068 * S;
  const pillarD = 0.076 * S;
  const yokeHalfW = 0.245 * S;
  const yokeAxleY = Math.max(plinthTopY + 0.42 * S, totalH - 0.19 * S);
  const pillarTopY = yokeAxleY + 0.075 * S;
  const pillarH = pillarTopY - plinthTopY;

  const beamW = yokeHalfW * 2 + pillarW + 0.12 * S;
  const beamH = 0.068 * S;
  const beamD = 0.105 * S;
  const beamY = pillarTopY + beamH * 0.45;
  const crestBaseY = beamY + beamH * 0.5;

  const bellBodyH = Math.min(0.28 * S, (yokeAxleY - plinthTopY) * 0.56);
  const rBellCrown = 0.068 * S;
  const rBellWaist = 0.088 * S;
  const rBellRim = 0.145 * S;
  const rAxle = 0.018 * S;
  const rClapper = 0.028 * S;
  const rLantern = 0.042 * S;
  const rCoin = 0.018 * S;
  const clapperDropY = -bellBodyH * 0.88;
  const swingRad = ringSwing * 0.68;
  const clapperSwingRad = ringSwing * 0.36;

  const L = strictLayout({
    S, totalH, footH, plinthW, plinthD, plinthH,
    upperPlinthW, upperPlinthD, upperPlinthH, plinthTopY,
    trayW, trayD, trayH, trayZ,
    pillarW, pillarD, yokeHalfW, yokeAxleY, pillarTopY, pillarH,
    beamW, beamH, beamD, beamY, crestBaseY,
    bellBodyH, rBellCrown, rBellWaist, rBellRim, rAxle, rClapper, rLantern, rCoin,
    clapperDropY, swingRad, clapperSwingRad
  });

  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.38);

  const matWood = makeMat('mat_bell_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02,
    microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matBrass = makeMat('mat_bell_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92,
    microTexture: true, microKind: 'metal', weathering: 'subtle'
  });
  const matIron = makeMat('mat_bell_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matGold = makeMat('mat_bell_gold', 'secondary_trim', {
    color: pal.gold, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matCloth = makeMat('mat_bell_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.84, metalness: 0.0,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matGlass = makeMat('mat_bell_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.12, metalness: 0.10,
    transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
  });
  const matRune = makeMat('mat_bell_rune', 'emissive_core', {
    color: runeHex, roughness: 0.14, metalness: 0.15,
    emissive: runeHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: runeHex, dayEmissiveIntensity: 0.22,
    nightEmissive: runeHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matFrontPlaque = makeCanvasDecal('mat_merchant_plaque_front', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2314';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 24);
    ctx2d.lineTo(w * 0.5, 62);
    ctx2d.moveTo(w * 0.34, 34);
    ctx2d.lineTo(w * 0.66, 34);
    ctx2d.stroke();
    ctx2d.fillStyle = '#F4C44E';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.34, 52, 10, 0, Math.PI);
    ctx2d.arc(w * 0.66, 52, 10, 0, Math.PI);
    ctx2d.fill();
    ctx2d.font = 'bold 24px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillStyle = '#FFF2CC';
    ctx2d.fillText('MERCHANT', w * 0.5, h - 30, w - 36);
  }, { width: 256, height: 128, roughness: 0.32, metalness: 0.28 });

  const matRearSeal = makeCanvasDecal('mat_merchant_seal_rear', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2F1D12';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C99842';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, 34, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#E6B84C';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.5 - 24);
    ctx2d.lineTo(w * 0.5 + 16, h * 0.5);
    ctx2d.lineTo(w * 0.5, h * 0.5 + 24);
    ctx2d.lineTo(w * 0.5 - 16, h * 0.5);
    ctx2d.closePath();
    ctx2d.fill();
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.24 });

  const matTrayRune = makeCanvasDecal('mat_tray_rune_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.strokeStyle = '#FFE4A0';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.40, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.27, 0, Math.PI * 2);
    ctx2d.stroke();
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * w * 0.27, cy + Math.sin(a) * w * 0.27);
      ctx2d.lineTo(cx + Math.cos(a) * w * 0.40, cy + Math.sin(a) * w * 0.40);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#FFF5D6';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.11, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 256, height: 256, clipCircle: true,
    roughness: 0.22, metalness: 0.15,
    dayEmissive: runeHex, dayEmissiveIntensity: 0.20,
    nightEmissive: runeHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.gilded_bazaar;
    const rColor = rHex(applied.accentColor, p.rune);
    if (matByName.mat_bell_wood) matByName.mat_bell_wood.color.set(p.wood);
    if (matByName.mat_bell_brass) matByName.mat_bell_brass.color.set(p.brass);
    if (matByName.mat_bell_iron) matByName.mat_bell_iron.color.set(p.iron);
    if (matByName.mat_bell_gold) matByName.mat_bell_gold.color.set(p.gold);
    if (matByName.mat_bell_cloth) matByName.mat_bell_cloth.color.set(p.cloth);
    if (matByName.mat_bell_glass) matByName.mat_bell_glass.color.set(p.glass);
    if (matByName.mat_bell_rune) {
      matByName.mat_bell_rune.color.set(rColor);
      setDayEmissive(matByName.mat_bell_rune, rColor, 0.22);
      setNightEmissive(matByName.mat_bell_rune, rColor, 1.45);
    }
    if (matByName.mat_tray_rune_decal) {
      setDayEmissive(matByName.mat_tray_rune_decal, rColor, 0.20);
      setNightEmissive(matByName.mat_tray_rune_decal, rColor, 1.35);
    }
  });

  // 1. Plinth & Feet
  const plinthGeo = makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.018 * S, {
    segments: 2, smoothness: smooth, taper: 0.94
  });
  const plinthMesh = markNamedPart(makeMesh('bell_plinth_base', plinthGeo, matWood));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const upperPlinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.upperPlinthW, L.upperPlinthH, L.upperPlinthD, 0.012 * S,
    { segments: 2, smoothness: smooth, taper: 0.96 }
  ));
  const upperPlinth = markNamedPart(makeMesh('bell_plinth_tier', upperPlinthGeo, matIron));
  upperPlinth.position.set(0, L.footH + L.plinthH + L.upperPlinthH * 0.5 - 0.004 * S, 0);
  animGroup.add(upperPlinth);
  upperPlinthGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, L.footH + 0.010 * S, 0.095 * S, 0.014 * S, {
    segments: 2, smoothness: smooth, taper: 0.86
  }));
  const cornerBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, L.plinthH * 0.82, 0.042 * S, 0.008 * S, 1, 2.5));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matIron);
      foot.position.set(sx * (L.plinthW * 0.5 - 0.056 * S), L.footH * 0.5, sz * (L.plinthD * 0.5 - 0.056 * S));
      animGroup.add(foot);

      const bracket = makeMesh(`plinth_bracket_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerBracketGeo, matBrass);
      bracket.position.set(sx * (L.plinthW * 0.5 - 0.022 * S), L.footH + L.plinthH * 0.5, sz * (L.plinthD * 0.5 - 0.022 * S));
      animGroup.add(bracket);
    }
  }
  footGeo.dispose();
  cornerBracketGeo.dispose();

  mountSurfaceDecal('plinth_front_plaque', plinthMesh, matFrontPlaque, [0.24 * S, 0.092 * S], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });
  mountSurfaceDecal('plinth_rear_seal', plinthMesh, matRearSeal, [0.22 * S, 0.088 * S], {
    face: '-z',
    offsetUV: [0, 0],
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // Recessed Offering Coin Tray
  const trayGeo = makeRecessedPanel(L.trayW, L.trayH, L.trayD, 0.022 * S, L.trayH * 0.58, 0.006 * S, { upAxis: '+y' });
  const trayMesh = markNamedPart(makeMesh('offering_coin_tray', trayGeo, matBrass));
  trayMesh.position.set(0, L.plinthTopY + L.trayH * 0.5 - 0.008 * S, L.trayZ);
  animGroup.add(trayMesh);
  trayGeo.dispose();

  mountSurfaceDecal('offering_tray_rune', trayMesh, matTrayRune, [0.095 * S, 0.095 * S], {
    face: '+y',
    shape: 'circle',
    insideRecess: true,
    recessDepth: L.trayH * 0.56,
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  // 2. Twin Yoke Pillars, Brackets & Ornate Crossbeam
  const pillarGeo = makeRoundedBox(L.pillarW, L.pillarH + 0.018 * S, L.pillarD, 0.014 * S, {
    segments: 2, smoothness: smooth, taper: 0.88
  });
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pillarW + 0.026 * S, 0.044 * S, L.pillarD + 0.026 * S, 0.010 * S, 2, smooth));
  const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pillarW + 0.022 * S, 0.036 * S, L.pillarD + 0.022 * S, 0.009 * S, 2, smooth));
  const trunnionGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.064 * S, 0.068 * S, 0.010 * S, 2, smooth));
  const rivetGeo = new THREE.SphereGeometry(0.010 * S, lodSeg(8, 6), lodSeg(6, 5));

  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const px = sx * L.yokeHalfW;

    const pillar = markNamedPart(makeMesh(`yoke_pillar_${sideTag}`, pillarGeo, matWood));
    pillar.position.set(px, L.plinthTopY + L.pillarH * 0.5 - 0.008 * S, 0);
    animGroup.add(pillar);

    const baseCollar = makeMesh(`pillar_collar_${sideTag}`, collarGeo, matIron);
    baseCollar.position.set(px, L.plinthTopY + 0.016 * S, 0);
    animGroup.add(baseCollar);

    const topCap = makeMesh(`pillar_cap_${sideTag}`, capGeo, matBrass);
    topCap.position.set(px, L.pillarTopY - 0.012 * S, 0);
    animGroup.add(topCap);

    const trunnion = makeMesh(`yoke_trunnion_${sideTag}`, trunnionGeo, matBrass);
    trunnion.position.set(px - sx * (L.pillarW * 0.45), L.yokeAxleY, 0);
    animGroup.add(trunnion);

    for (const sz of [-1, 1]) {
      const rv = makeMesh(`pillar_rivet_${sideTag}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matGold);
      rv.position.set(px, L.yokeAxleY, sz * (L.pillarD * 0.5 + 0.004 * S));
      animGroup.add(rv);
    }

    makeStrutBetween(
      `pillar_brace_${sideTag}`,
      [px - sx * 0.015 * S, L.plinthTopY + 0.15 * S, 0],
      [px - sx * 0.095 * S, L.plinthTopY + 0.005 * S, 0],
      0.014 * S,
      matIron,
      { embed: 0.016 * S, radialSeg: lodSeg(8, 6), parent: animGroup }
    );
  }
  pillarGeo.dispose();
  collarGeo.dispose();
  capGeo.dispose();
  trunnionGeo.dispose();
  rivetGeo.dispose();

  const beamGeo = makeRoundedBox(L.beamW, L.beamH, L.beamD, 0.016 * S, {
    segments: 2, smoothness: smooth, taper: 1.06
  });
  const beamMesh = markNamedPart(makeMesh('yoke_crossbeam', beamGeo, matWood));
  beamMesh.position.set(0, L.beamY, 0);
  animGroup.add(beamMesh);
  beamGeo.dispose();

  const beamTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.beamW + 0.016 * S, 0.018 * S, L.beamD + 0.016 * S, 0.006 * S, 1, 2.5));
  const beamTrim = makeMesh('yoke_crossbeam_trim', beamTrimGeo, matBrass);
  beamTrim.position.set(0, L.beamY + L.beamH * 0.42, 0);
  animGroup.add(beamTrim);
  beamTrimGeo.dispose();

  // Ornate Gable Crest & Energy Core Crystal
  const crestPts = [
    [-0.14 * S, 0],
    [-0.09 * S, 0.065 * S],
    [0, 0.115 * S],
    [0.09 * S, 0.065 * S],
    [0.14 * S, 0]
  ];
  const crestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(crestPts, 0.056 * S, 0.009 * S, {
    axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2
  }));
  const crestMesh = markNamedPart(makeMesh('yoke_crest_arch', crestGeo, matBrass));
  crestMesh.position.set(0, L.crestBaseY - 0.008 * S, 0);
  animGroup.add(crestMesh);
  crestGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.crestBaseY + 0.062 * S, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.006 * S, bobHz: 0.8 }
  }));
  const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0)));
  const crystalMesh = markNamedPart(makeMesh('summoning_core_crystal', crystalGeo, matRune, false));
  crystalMesh.scale.set(0.85, 1.28, 0.85);
  corePivot.add(crystalMesh);
  crystalGeo.dispose();

  // 3. Horizontal Axle & Swinging Bell Assembly (hinge_mechanism: lever_pivot)
  makeStrutBetween(
    'yoke_axle_bar',
    [-L.yokeHalfW, L.yokeAxleY, 0],
    [L.yokeHalfW, L.yokeAxleY, 0],
    L.rAxle,
    matIron,
    { embed: 0.015 * S, radialSeg: lodSeg(12, 8), parent: animGroup }
  );

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.yokeAxleY, 0], {
    role: 'bell_yoke_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-48, 48] },
    defaultOpenRatio: ringSwing
  }));
  const bellSwingOffset = makeOffsetGroup(leverPivot, 'bell_swing_offset', { rot: [L.swingRad, 0, 0] });

  const headstockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.062 * S, 0.072 * S, 0.014 * S, 2, smooth));
  const headstock = markNamedPart(makeMesh('bell_headstock', headstockGeo, matWood));
  headstock.position.set(0, 0.016 * S, 0);
  bellSwingOffset.add(headstock);
  headstockGeo.dispose();

  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.074 * S, 0.082 * S, 0.006 * S, 1, 2.5));
  for (const sx of [-1, 1]) {
    const strap = makeMesh(`bell_headstock_strap_${sx > 0 ? 'l' : 'r'}`, strapGeo, matBrass);
    strap.position.set(sx * 0.052 * S, 0.016 * S, 0);
    bellSwingOffset.add(strap);
  }
  strapGeo.dispose();

  // Watertight hollow cast-brass bell via closed makeLatheProfile
  const bH = L.bellBodyH;
  const wallT = 0.018 * S;
  const bellProfile = [
    [0, 0],
    [L.rBellCrown * 0.65, -0.004 * S],
    [L.rBellCrown, -bH * 0.14],
    [L.rBellWaist * 0.94, -bH * 0.42],
    [L.rBellWaist * 1.06, -bH * 0.68],
    [L.rBellRim * 0.92, -bH * 0.88],
    [L.rBellRim, -bH * 0.96],
    [L.rBellRim * 0.98, -bH],
    [L.rBellRim - wallT, -bH],
    [L.rBellRim * 0.88 - wallT, -bH * 0.84],
    [L.rBellWaist * 0.84 - wallT, -bH * 0.44],
    [L.rBellCrown * 0.68, -bH * 0.16],
    [0, -bH * 0.14]
  ];
  const bellGeo = makeLatheProfile(bellProfile, lodSeg(24, 16), null, 38);
  const bellMesh = markNamedPart(makeMesh('summoning_bell_body', bellGeo, matBrass));
  bellMesh.position.set(0, -0.014 * S, 0);
  bellSwingOffset.add(bellMesh);
  bellGeo.dispose();

  const bandGeo = new THREE.TorusGeometry(L.rBellWaist * 1.04, 0.011 * S, lodSeg(8, 6), lodSeg(24, 16));
  bandGeo.rotateX(Math.PI * 0.5);
  const bellBand = makeMesh('bell_rune_band', bandGeo, matGold);
  bellBand.position.set(0, -0.014 * S - bH * 0.64, 0);
  bellSwingOffset.add(bellBand);
  bandGeo.dispose();

  const rimBeadGeo = new THREE.TorusGeometry(L.rBellRim * 0.97, 0.009 * S, lodSeg(8, 6), lodSeg(24, 16));
  rimBeadGeo.rotateX(Math.PI * 0.5);
  const rimBead = makeMesh('bell_rim_bead', rimBeadGeo, matGold);
  rimBead.position.set(0, -0.014 * S - bH * 0.93, 0);
  bellSwingOffset.add(rimBead);
  rimBeadGeo.dispose();

  // Swinging Clapper & Silk Pull Tassel
  const clapperPivot = markNamedPart(mountPivotAtLocal('clapper_pivot', bellSwingOffset, [0, -0.014 * S - bH * 0.14, 0], {
    role: 'bell_clapper',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-34, 34] }
  }));
  const clapperOffset = makeOffsetGroup(clapperPivot, 'clapper_swing_offset', { rot: [L.clapperSwingRad, 0, 0] });

  makeStrutBetween(
    'bell_clapper_rod',
    [0, 0.008 * S, 0],
    [0, L.clapperDropY, 0],
    0.009 * S,
    matIron,
    { embed: 0.01 * S, radialSeg: lodSeg(8, 6), parent: clapperOffset }
  );

  const clapperBallGeo = new THREE.SphereGeometry(L.rClapper, lodSeg(12, 8), lodSeg(10, 8));
  const clapperBall = markNamedPart(makeMesh('bell_clapper_ball', clapperBallGeo, matGold));
  clapperBall.position.set(0, L.clapperDropY, 0);
  clapperOffset.add(clapperBall);
  clapperBallGeo.dispose();

  const cordLen = 0.088 * S;
  const cordGeo = makeTaperedTube(
    [[0, L.clapperDropY - L.rClapper * 0.7, 0], [0, L.clapperDropY - cordLen * 0.55, 0.008 * S], [0, L.clapperDropY - cordLen, 0.004 * S]],
    [0.007 * S, 0.006 * S, 0.008 * S],
    lodSeg(8, 6),
    lodSeg(8, 6)
  );
  const tasselCord = makeMesh('bell_tassel_cord', cordGeo, matCloth);
  clapperOffset.add(tasselCord);
  cordGeo.dispose();

  const tasselProfile = [
    [0, 0.016 * S],
    [0.016 * S, 0.012 * S],
    [0.012 * S, 0.002 * S],
    [0.026 * S, -0.048 * S],
    [0.022 * S, -0.056 * S],
    [0, -0.054 * S]
  ];
  const tasselGeo = makeLatheProfile(tasselProfile, lodSeg(14, 10));
  const tasselSkirt = markNamedPart(makeMesh('bell_pull_tassel', tasselGeo, matCloth));
  tasselSkirt.position.set(0, L.clapperDropY - cordLen, 0.004 * S);
  clapperOffset.add(tasselSkirt);
  tasselGeo.dispose();

  // 4. Optional Structure: Twin Caravan Offering Lanterns & Gold Coin Stacks
  if (hasOfferingLanterns) {
    const lanternCapGeo = makeLatheProfile([
      [0, 0.032 * S],
      [0.024 * S, 0.022 * S],
      [L.rLantern * 1.18, 0],
      [L.rLantern * 1.05, -0.008 * S],
      [0, -0.008 * S]
    ], lodSeg(12, 8));
    const lanternGlassGeo = makeLatheProfile([
      [0, 0],
      [L.rLantern * 0.92, -0.004 * S],
      [L.rLantern, -0.038 * S],
      [L.rLantern * 0.84, -0.072 * S],
      [0, -0.074 * S]
    ], lodSeg(12, 8));
    const lanternCoreGeo = new THREE.OctahedronGeometry(0.018 * S, 0);

    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const armStartX = sx * (L.yokeHalfW + L.pillarW * 0.42);
      const armEndX = sx * (L.yokeHalfW + L.pillarW * 0.5 + 0.095 * S);
      const armY = L.yokeAxleY + 0.035 * S;

      const bracketGeo = makeTaperedTube(
        [
          [armStartX, armY - 0.04 * S, 0],
          [armStartX + sx * 0.05 * S, armY + 0.015 * S, 0],
          [armEndX, armY - 0.012 * S, 0]
        ],
        [0.012 * S, 0.010 * S, 0.008 * S],
        lodSeg(10, 6),
        lodSeg(8, 6)
      );
      const bracketMesh = makeMesh(`lantern_bracket_${sideTag}`, bracketGeo, matIron);
      animGroup.add(bracketMesh);
      bracketGeo.dispose();

      const lanCap = markNamedPart(makeMesh(`offering_lantern_cap_${sideTag}`, lanternCapGeo, matBrass));
      lanCap.position.set(armEndX, armY - 0.040 * S, 0);
      animGroup.add(lanCap);

      const lanGlass = makeMesh(`offering_lantern_glass_${sideTag}`, lanternGlassGeo, matGlass, false);
      lanGlass.position.set(armEndX, armY - 0.046 * S, 0);
      animGroup.add(lanGlass);

      const lanCore = makeMesh(`offering_lantern_core_${sideTag}`, lanternCoreGeo, matRune, false);
      lanCore.position.set(armEndX, armY - 0.082 * S, 0);
      animGroup.add(lanCore);
    }
    lanternCapGeo.dispose();
    lanternGlassGeo.dispose();
    lanternCoreGeo.dispose();

    const coinGeo = new THREE.CylinderGeometry(L.rCoin, L.rCoin, 0.007 * S, lodSeg(12, 8));
    const coinStacks = [
      { id: 1, x: -0.056 * S, z: L.trayZ + 0.012 * S, count: 3 },
      { id: 2, x: 0.058 * S, z: L.trayZ - 0.010 * S, count: 2 },
      { id: 3, x: 0.022 * S, z: L.trayZ + 0.028 * S, count: 2 }
    ];
    for (const st of coinStacks) {
      for (let ci = 0; ci < st.count; ci++) {
        const coin = makeMesh(`offering_coin_${st.id}_${ci + 1}`, coinGeo, matGold);
        coin.position.set(
          st.x + (ci % 2 === 0 ? 0.002 * S : -0.002 * S),
          L.plinthTopY + 0.009 * S + ci * 0.0072 * S,
          st.z
        );
        animGroup.add(coin);
      }
    }
    coinGeo.dispose();
  }

  // 5. Sockets & Colliders
  addSocket('interior_socket', animGroup, [0, L.plinthTopY + 0.014 * S, L.trayZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.crestBaseY + 0.115 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', bellSwingOffset, [0, -0.014 * S - L.bellBodyH, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_impact']
  });

  addAutoCollider([plinthMesh, upperPlinth, beamMesh], {
    name: 'col_bell_stand',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(bellMesh, {
    name: 'col_bell_body',
    type: 'sphere',
    parentNode: bellSwingOffset,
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