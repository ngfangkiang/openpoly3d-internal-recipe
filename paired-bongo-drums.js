// Asset: paired_bongo_drums | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Paired Afro-Cuban macho & hembra bongo drums with chrome counter-hoops, tension lugs, hardwood bridge, and optional telescoping stage stand.

export const meta = {
  id: 'paired_bongo_drums',
  name: 'Paired Bongo Drums',
  pack: 'music_stage',
  archetype: 'ergonomic_furniture',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.42,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['musical_instrument', 'stage_equipment', 'percussion', 'customizable_colorway'],
  sceneTags: ['music', 'stage', 'bongo', 'drums', 'percussion', 'instrument', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Center bridge top between macho and hembra drums for clip-on mic or percussion mount',
    drum_macho_hit: 'Strike center on the smaller high-pitched macho drumhead',
    drum_hembra_hit: 'Strike center on the larger low-pitched hembra drumhead'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'havana_mahogany',
      options: ['havana_mahogany', 'tropical_teak', 'stage_crimson']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    shellHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.24,
      min: 0.19,
      max: 0.30,
      step: 0.01
    },
    hasStageStand: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    lugCount: {
      type: 'integer',
      group: 'structure',
      default: 4,
      min: 3,
      max: 6,
      step: 1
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
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Havana Stage Bongos',
      values: { colorway: 'havana_mahogany', accentColor: '', shellHeight: 0.24, hasStageStand: true, lugCount: 4, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Tabletop Bongos',
      values: { colorway: 'tropical_teak', accentColor: '', shellHeight: 0.19, hasStageStand: false, lugCount: 3, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Concert Pro Bongos',
      values: { colorway: 'stage_crimson', accentColor: '', shellHeight: 0.30, hasStageStand: true, lugCount: 6, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Neon Stage Set',
      values: { colorway: 'stage_crimson', accentColor: '#00E5FF', shellHeight: 0.25, hasStageStand: true, lugCount: 5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Acoustic Tabletop Pair',
      values: { colorway: 'havana_mahogany', accentColor: '#FF9E2C', shellHeight: 0.27, hasStageStand: false, lugCount: 5, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'conga_drum_pair',
    'stage_cymbal_stand',
    'acoustic_guitar_stand',
    'percussion_cowbell_rack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeGroup, makeRoundedBox, makeLatheProfile, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['havana_mahogany', 'tropical_teak', 'stage_crimson'], 'havana_mahogany');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const shellHeight = clamp(options.shellHeight, 0.19, 0.30, 0.24);
  const hasStageStand = options.hasStageStand !== undefined ? Boolean(options.hasStageStand) : true;
  const lugCount = clampInt(options.lugCount, 3, 6, 4);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, shellHeight, hasStageStand, lugCount, nightMode, scale: S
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
    havana_mahogany: { wood: '#7D3E24', band: '#D4A24C', skin: '#E9D6B5', chrome: '#C6D0DA', brass: '#D9A84E', dark: '#2E333B', glow: '#FF9E2C' },
    tropical_teak:   { wood: '#B0743B', band: '#5A341A', skin: '#EFE0C4', chrome: '#B8C4D0', brass: '#C99846', dark: '#343A42', glow: '#3FB950' },
    stage_crimson:   { wood: '#9E2432', band: '#E2B454', skin: '#F2E5CE', chrome: '#D0DAE4', brass: '#E6B84C', dark: '#262B33', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.havana_mahogany;
  const glowHex = resolveHex(accentColor, pal.glow);

  const shellH = shellHeight * S;
  const rMachoTop = 0.095 * S;
  const rMachoBelly = 0.108 * S;
  const rMachoBot = 0.072 * S;
  const rHembraTop = 0.118 * S;
  const rHembraBelly = 0.134 * S;
  const rHembraBot = 0.090 * S;
  const bridgeGap = 0.052 * S;
  const machoX = rMachoBelly + bridgeGap * 0.5;
  const hembraX = -(rHembraBelly + bridgeGap * 0.5);
  const drumBaseY = hasStageStand ? 0.62 * S : 0.014 * S;
  const headTopY = drumBaseY + shellH + 0.010 * S;
  const bridgeY = drumBaseY + shellH * 0.54;
  const bridgeW = bridgeGap + 0.064 * S;
  const bridgeH = Math.min(0.082 * S, shellH * 0.36);
  const bridgeD = 0.068 * S;
  const rMastLower = 0.019 * S;
  const rMastUpper = 0.014 * S;
  const tripodRadius = 0.29 * S;
  const tripodHubY = 0.25 * S;

  const L = strictLayout({
    S, shellH, rMachoTop, rMachoBelly, rMachoBot,
    rHembraTop, rHembraBelly, rHembraBot,
    bridgeGap, machoX, hembraX, drumBaseY, headTopY,
    bridgeY, bridgeW, bridgeH, bridgeD,
    rMastLower, rMastUpper, tripodRadius, tripodHubY
  });

  const matWood = makeMat('mat_bongo_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.44, metalness: 0.04,
    microTexture: true, microKind: 'wood', clearcoat: 0.25, clearcoatRoughness: 0.35
  });
  const matBand = makeMat('mat_bongo_band', 'secondary_trim', {
    color: pal.band, roughness: 0.34, metalness: 0.32, hdrMetalness: 0.65
  });
  const matSkin = makeMat('mat_bongo_skin', 'organic_skin', {
    color: pal.skin, roughness: 0.78, metalness: 0.02,
    microTexture: true, microKind: 'leather'
  });
  const matChrome = makeMat('mat_bongo_chrome', 'metal_hardware', {
    color: pal.chrome, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matBrass = makeMat('mat_bongo_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_bongo_rubber', 'secondary_trim', {
    color: pal.dark, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matGlow = makeMat('mat_bongo_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.15,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.15,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.havana_mahogany;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_bongo_wood) matByName.mat_bongo_wood.color.set(p.wood);
    if (matByName.mat_bongo_band) matByName.mat_bongo_band.color.set(p.band);
    if (matByName.mat_bongo_skin) matByName.mat_bongo_skin.color.set(p.skin);
    if (matByName.mat_bongo_chrome) matByName.mat_bongo_chrome.color.set(p.chrome);
    if (matByName.mat_bongo_brass) matByName.mat_bongo_brass.color.set(p.brass);
    if (matByName.mat_bongo_rubber) matByName.mat_bongo_rubber.color.set(p.dark);
    if (matByName.mat_bongo_glow) {
      matByName.mat_bongo_glow.color.set(g);
      setDayEmissive(matByName.mat_bongo_glow, g, 0.15);
      setNightEmissive(matByName.mat_bongo_glow, g, 1.45);
    }
  });

  const matHeadDecal = makeCanvasDecal('mat_bongo_head_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.48;
    const grd = ctx2d.createRadialGradient(cx, cy, rad * 0.12, cx, cy, rad);
    grd.addColorStop(0, '#F5E7CC');
    grd.addColorStop(0.68, '#E6CFA8');
    grd.addColorStop(1, '#CEB184');
    ctx2d.fillStyle = grd;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = 'rgba(122, 82, 46, 0.24)';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.84, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.fillStyle = 'rgba(102, 62, 34, 0.42)';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('RITMO', cx, cy + rad * 0.46, w * 0.55);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.74, metalness: 0.02 });

  const matBadgeDecal = makeCanvasDecal('mat_bongo_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2A1D14';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E2B454';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2CF7E';
    ctx2d.font = 'bold 40px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('RITMO PRO', w * 0.5, h * 0.52, w - 36);
  }, { width: 256, height: 128, roughness: 0.30, metalness: 0.35 });

  const drumsGroup = makeGroup('bongo_drums_assembly');
  animGroup.add(drumsGroup);

  const drumSpecs = [
    { key: 'macho', x: L.machoX, rTop: L.rMachoTop, rBelly: L.rMachoBelly, rBot: L.rMachoBot, bridgeDirX: -1 },
    { key: 'hembra', x: L.hembraX, rTop: L.rHembraTop, rBelly: L.rHembraBelly, rBot: L.rHembraBot, bridgeDirX: 1 }
  ];

  const lugBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, 0.026 * S, 0.022 * S, 0.005 * S, 1, 2.5));
  const lugNutGeo = new THREE.CylinderGeometry(0.0075 * S, 0.0075 * S, 0.016 * S, 6);

  for (const d of drumSpecs) {
    const shellProfile = [
      [0, 0.022 * S],
      [d.rBot * 0.84, 0.022 * S],
      [d.rBot * 0.88, 0],
      [d.rBot, 0],
      [d.rBot + (d.rBelly - d.rBot) * 0.45, L.shellH * 0.25],
      [d.rBelly, L.shellH * 0.56],
      [d.rTop + (d.rBelly - d.rTop) * 0.55, L.shellH * 0.82],
      [d.rTop, L.shellH],
      [0, L.shellH]
    ];
    const shellGeo = makeLatheProfile(shellProfile, 24);
    const shellMesh = markNamedPart(makeMesh(`bongo_${d.key}_shell`, shellGeo, matWood));
    shellMesh.position.set(d.x, L.drumBaseY, 0);
    drumsGroup.add(shellMesh);
    shellGeo.dispose();

    const bandGeo = makeLatheProfile([
      [d.rBelly - 0.004 * S, L.shellH * 0.48],
      [d.rBelly + 0.005 * S, L.shellH * 0.50],
      [d.rBelly + 0.005 * S, L.shellH * 0.60],
      [d.rBelly - 0.004 * S, L.shellH * 0.62]
    ], 24);
    const bandMesh = makeMesh(`bongo_${d.key}_belly_band`, bandGeo, matBand);
    bandMesh.position.set(d.x, L.drumBaseY, 0);
    drumsGroup.add(bandMesh);
    bandGeo.dispose();

    const headGeo = makeLatheProfile([
      [0, 0],
      [d.rTop * 0.99, 0],
      [d.rTop * 0.99, 0.007 * S],
      [d.rTop * 0.88, 0.010 * S],
      [0, 0.011 * S]
    ], 24);
    const headMesh = markNamedPart(makeMesh(`bongo_${d.key}_head`, headGeo, matSkin));
    headMesh.position.set(d.x, L.drumBaseY + L.shellH - 0.002 * S, 0);
    drumsGroup.add(headMesh);
    headGeo.dispose();

    mountSurfaceDecal(`bongo_${d.key}_head_decal`, headMesh, matHeadDecal, [d.rTop * 1.72, d.rTop * 1.72], {
      face: '+y',
      shape: 'circle',
      surfaceOffset: 0.0045 * S,
      conformToSurface: 'auto',
      parent: drumsGroup
    });

    const rimHoopGeo = new THREE.TorusGeometry(d.rTop + 0.009 * S, 0.011 * S, 10, 26);
    const rimHoop = markNamedPart(makeMesh(`bongo_${d.key}_rim`, rimHoopGeo, matChrome));
    rimHoop.rotation.x = Math.PI * 0.5;
    rimHoop.position.set(d.x, L.drumBaseY + L.shellH - 0.001 * S, 0);
    drumsGroup.add(rimHoop);
    rimHoopGeo.dispose();

    const rimCollarGeo = makeLatheProfile([
      [d.rTop + 0.002 * S, -0.022 * S],
      [d.rTop + 0.014 * S, -0.022 * S],
      [d.rTop + 0.016 * S, 0.004 * S],
      [d.rTop + 0.004 * S, 0.004 * S]
    ], 24);
    const rimCollar = makeMesh(`bongo_${d.key}_rim_collar`, rimCollarGeo, matChrome);
    rimCollar.position.set(d.x, L.drumBaseY + L.shellH - 0.002 * S, 0);
    drumsGroup.add(rimCollar);
    rimCollarGeo.dispose();

    const baseRingGeo = new THREE.TorusGeometry(d.rBot + 0.012 * S, 0.0075 * S, 8, 22);
    const baseRing = makeMesh(`bongo_${d.key}_base_ring`, baseRingGeo, matChrome);
    baseRing.rotation.x = Math.PI * 0.5;
    baseRing.position.set(d.x, L.drumBaseY + 0.026 * S, 0);
    drumsGroup.add(baseRing);
    baseRingGeo.dispose();

    const rubberRingGeo = new THREE.TorusGeometry(d.rBot - 0.003 * S, 0.012 * S, 8, 22);
    const rubberRing = makeMesh(`bongo_${d.key}_rubber_bumper`, rubberRingGeo, matRubber);
    rubberRing.rotation.x = Math.PI * 0.5;
    rubberRing.position.set(d.x, L.drumBaseY + 0.004 * S, 0);
    drumsGroup.add(rubberRing);
    rubberRingGeo.dispose();

    const awayAng = d.bridgeDirX < 0 ? 0 : Math.PI;
    const arcSpan = Math.PI * 1.48;
    for (let i = 0; i < lugCount; i++) {
      const u = lugCount === 1 ? 0.5 : i / (lugCount - 1);
      const ang = awayAng + (u - 0.5) * arcSpan;
      const ca = Math.cos(ang);
      const sa = Math.sin(ang);

      const rTopLug = d.rTop + 0.020 * S;
      const rBotLug = d.rBot + 0.016 * S;
      const topY = L.drumBaseY + L.shellH - 0.014 * S;
      const botY = L.drumBaseY + 0.022 * S;

      const lugBracket = makeMesh(`bongo_${d.key}_lug_${i + 1}`, lugBracketGeo, matChrome);
      lugBracket.position.set(d.x + ca * rTopLug, topY, sa * rTopLug);
      lugBracket.rotation.y = -ang;
      drumsGroup.add(lugBracket);

      makeStrutBetween(
        `bongo_${d.key}_rod_${i + 1}`,
        [d.x + ca * (rTopLug + 0.002 * S), topY - 0.004 * S, sa * (rTopLug + 0.002 * S)],
        [d.x + ca * rBotLug, botY - 0.008 * S, sa * rBotLug],
        0.0042 * S,
        matChrome,
        { parent: drumsGroup, embed: 0.004 * S, radialSeg: 8 }
      );

      const nut = makeMesh(`bongo_${d.key}_nut_${i + 1}`, lugNutGeo, matBrass);
      nut.position.set(d.x + ca * rBotLug, botY - 0.006 * S, sa * rBotLug);
      drumsGroup.add(nut);
    }
  }
  lugBracketGeo.dispose();
  lugNutGeo.dispose();

  const bridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bridgeW, L.bridgeH, L.bridgeD, 0.012 * S, 2, roleProfile.smoothness));
  const bridgeMesh = markNamedPart(makeMesh('bongo_center_bridge', bridgeGeo, matWood));
  bridgeMesh.position.set(0, L.bridgeY, 0);
  drumsGroup.add(bridgeMesh);
  bridgeGeo.dispose();

  const badgePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bridgeGap * 0.92, L.bridgeH * 0.56, 0.010 * S, 0.003 * S, 1, 2.6));
  const badgePlate = markNamedPart(makeMesh('bongo_bridge_badge', badgePlateGeo, matBrass));
  badgePlate.position.set(0, L.bridgeY + 0.004 * S, L.bridgeD * 0.5 + 0.004 * S);
  drumsGroup.add(badgePlate);
  badgePlateGeo.dispose();

  mountSurfaceDecal('bongo_badge_decal', badgePlate, matBadgeDecal, [L.bridgeGap * 0.80, L.bridgeH * 0.42], {
    face: '+z',
    surfaceOffset: 0.004 * S,
    parent: drumsGroup
  });

  const ledGemGeo = new THREE.OctahedronGeometry(0.0075 * S, 0);
  const bridgeLed = makeMesh('bongo_bridge_led', ledGemGeo, matGlow, false);
  bridgeLed.position.set(0, L.bridgeY + L.bridgeH * 0.5 + 0.004 * S, L.bridgeD * 0.34);
  drumsGroup.add(bridgeLed);
  ledGemGeo.dispose();

  const boltGeo = new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.014 * S, 8);
  for (const [bIdx, bz] of [[1, -L.bridgeD * 0.5 - 0.004 * S], [2, L.bridgeD * 0.5 + 0.002 * S]]) {
    const bolt = makeMesh(`bongo_bridge_bolt_${bIdx}`, boltGeo, matChrome);
    bolt.rotation.x = Math.PI * 0.5;
    bolt.position.set(0, L.bridgeY - L.bridgeH * 0.24, bz);
    drumsGroup.add(bolt);
  }
  boltGeo.dispose();

  const wrenchClipGeo = makeRoundedBox(0.032 * S, 0.016 * S, 0.016 * S, 0.004 * S, 1, 2.5);
  const wrenchClip = makeMesh('bongo_rear_wrench_clip', wrenchClipGeo, matRubber);
  wrenchClip.position.set(0, L.bridgeY + L.bridgeH * 0.14, -L.bridgeD * 0.5 - 0.006 * S);
  drumsGroup.add(wrenchClip);
  wrenchClipGeo.dispose();

  const wrenchShaft = makeMesh('bongo_tuning_wrench', bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, 0.072 * S, 0.006 * S, 0.002 * S, 1, 2.4)), matChrome);
  wrenchShaft.position.set(0, L.bridgeY + L.bridgeH * 0.12, -L.bridgeD * 0.5 - 0.015 * S);
  wrenchShaft.rotation.z = 0.12;
  drumsGroup.add(wrenchShaft);

  let standGroup = null;
  if (hasStageStand) {
    standGroup = makeGroup('bongo_stage_stand');
    animGroup.add(standGroup);

    const cradleBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bridgeGap + 0.044 * S, 0.028 * S, L.bridgeD + 0.024 * S, 0.007 * S, 2, 2.5));
    const cradleBase = markNamedPart(makeMesh('stand_bridge_cradle', cradleBaseGeo, matChrome));
    cradleBase.position.set(0, L.bridgeY - L.bridgeH * 0.5 - 0.010 * S, 0);
    standGroup.add(cradleBase);
    cradleBaseGeo.dispose();

    const clampPadGeo = makeRoundedBox(L.bridgeGap + 0.014 * S, 0.012 * S, L.bridgeD + 0.006 * S, 0.004 * S, 1, 2.5);
    const clampPad = makeMesh('stand_cradle_pad', clampPadGeo, matRubber);
    clampPad.position.set(0, L.bridgeY - L.bridgeH * 0.5 + 0.002 * S, 0);
    standGroup.add(clampPad);
    clampPadGeo.dispose();

    const tiltKnob = makeMesh('stand_tilt_wingknob', bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.018 * S, 0.016 * S, 0.005 * S, 1, 2.5)), matRubber);
    tiltKnob.position.set(0, L.bridgeY - L.bridgeH * 0.5 - 0.014 * S, -L.bridgeD * 0.5 - 0.026 * S);
    standGroup.add(tiltKnob);

    const mastTopY = L.bridgeY - L.bridgeH * 0.5 - 0.018 * S;
    const mastMidY = L.tripodHubY + 0.16 * S;
    const lowerMastGeo = makeLatheProfile([
      [0, 0.07 * S],
      [L.rMastLower, 0.07 * S],
      [L.rMastLower, mastMidY],
      [0, mastMidY]
    ], 14);
    const lowerMast = markNamedPart(makeMesh('stand_mast_lower', lowerMastGeo, matChrome));
    standGroup.add(lowerMast);
    lowerMastGeo.dispose();

    const upperMastGeo = makeLatheProfile([
      [0, mastMidY - 0.02 * S],
      [L.rMastUpper, mastMidY - 0.02 * S],
      [L.rMastUpper, mastTopY + 0.012 * S],
      [0, mastTopY + 0.012 * S]
    ], 14);
    const upperMast = markNamedPart(makeMesh('stand_mast_upper', upperMastGeo, matChrome));
    standGroup.add(upperMast);
    upperMastGeo.dispose();

    const collarGeo = makeLatheProfile([
      [0, 0],
      [L.rMastLower + 0.012 * S, 0],
      [L.rMastLower + 0.014 * S, 0.020 * S],
      [L.rMastLower + 0.014 * S, 0.046 * S],
      [L.rMastUpper + 0.008 * S, 0.058 * S],
      [0, 0.058 * S]
    ], 14);
    const heightCollar = markNamedPart(makeMesh('stand_height_collar', collarGeo, matRubber));
    heightCollar.position.set(0, mastMidY - 0.024 * S, 0);
    standGroup.add(heightCollar);
    collarGeo.dispose();

    const collarLedGeo = new THREE.TorusGeometry(L.rMastLower + 0.015 * S, 0.0045 * S, 8, 20);
    const collarLed = makeMesh('stand_collar_led_ring', collarLedGeo, matGlow, false);
    collarLed.rotation.x = Math.PI * 0.5;
    collarLed.position.set(0, mastMidY + 0.008 * S, 0);
    standGroup.add(collarLed);
    collarLedGeo.dispose();

    const collarWing = makeMesh('stand_collar_knob', bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.020 * S, 0.040 * S, 0.004 * S, 1, 2.5)), matBrass);
    collarWing.position.set(0, mastMidY + 0.005 * S, -L.rMastLower - 0.028 * S);
    standGroup.add(collarWing);

    const tripodHubGeo = makeLatheProfile([
      [0, 0],
      [L.rMastLower + 0.018 * S, 0],
      [L.rMastLower + 0.018 * S, 0.048 * S],
      [0, 0.048 * S]
    ], 14);
    const tripodHub = makeMesh('stand_tripod_hub', tripodHubGeo, matRubber);
    tripodHub.position.set(0, L.tripodHubY - 0.024 * S, 0);
    standGroup.add(tripodHub);

    const lowerHub = makeMesh('stand_brace_hub', tripodHubGeo, matRubber);
    lowerHub.position.set(0, 0.08 * S, 0);
    standGroup.add(lowerHub);
    tripodHubGeo.dispose();

    const footGeo = makeLatheProfile([
      [0, 0],
      [0.026 * S, 0],
      [0.024 * S, 0.018 * S],
      [0.015 * S, 0.036 * S],
      [0, 0.036 * S]
    ], 12);

    const legAngles = [Math.PI * 0.1667, Math.PI * 0.8333, Math.PI * 1.5];
    for (const [idx, ang] of legAngles.entries()) {
      const ca = Math.cos(ang);
      const sa = Math.sin(ang);
      const fx = ca * L.tripodRadius;
      const fz = sa * L.tripodRadius;
      const midX = ca * (L.tripodRadius * 0.56);
      const midZ = sa * (L.tripodRadius * 0.56);

      makeStrutBetween(
        `stand_tripod_leg_${idx + 1}`,
        [ca * 0.018 * S, L.tripodHubY, sa * 0.018 * S],
        [fx, 0.024 * S, fz],
        0.010 * S,
        matChrome,
        { parent: standGroup, embed: 0.014 * S, radialSeg: 10 }
      );

      makeStrutBetween(
        `stand_tripod_brace_${idx + 1}`,
        [ca * 0.018 * S, 0.104 * S, sa * 0.018 * S],
        [midX, 0.118 * S, midZ],
        0.0075 * S,
        matChrome,
        { parent: standGroup, embed: 0.012 * S, radialSeg: 8 }
      );

      const foot = makeMesh(`stand_rubber_foot_${idx + 1}`, footGeo, matRubber);
      foot.position.set(fx, 0, fz);
      standGroup.add(foot);
    }
    footGeo.dispose();
  }

  addSocket('tabletop_center', animGroup, [0, L.bridgeY + L.bridgeH * 0.5 + 0.006 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('drum_macho_hit', animGroup, [L.machoX, L.headTopY, 0], [0, 0, 0], {
    accepts: ['vfx_impact']
  });
  addSocket('drum_hembra_hit', animGroup, [L.hembraX, L.headTopY, 0], [0, 0, 0], {
    accepts: ['vfx_impact']
  });

  addAutoCollider(drumsGroup, {
    name: 'col_bongo_drums',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (standGroup) {
    addAutoCollider(standGroup, {
      name: 'col_bongo_stand',
      type: 'capsule',
      parentNode: animGroup,
      axis: 'y',
      layer: 'prop'
    });
  }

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