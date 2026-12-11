// Asset: japanese_koto | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Traditional 13-string Japanese paulownia (kiri) koto with arched soundboard,
// hirajoshi movable ivory bridges (ji), silk brocade ogire, and convertible stage trestle stand.

export const meta = {
  id: 'japanese_koto',
  name: 'Japanese Concert Koto',
  pack: 'music_stage',
  archetype: 'ergonomic_furniture',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.05,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['musical_instrument', 'stage_prop', 'placeable_floor', 'customizable_colorway'],
  sceneTags: ['koto', 'japanese', 'music', 'instrument', 'zither', 'stage', 'traditional', 'wood'],
  region: ['JP'],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 26, fillRatio: 0.74 },
  socketDescriptions: {
    front_entry: 'Performer seated position on the +Z side facing the koto strings',
    top_stack: 'Right-end accessory tray or floor mat slot for plectrum box or tuning tools'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'kiri_vermilion',
      options: ['kiri_vermilion', 'urushi_black', 'imperial_gold']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    kotoLength: {
      type: 'number',
      group: 'proportion',
      default: 1.80,
      min: 1.50,
      max: 2.00,
      step: 0.10
    },
    hasStageStand: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasAccessorySet: {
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
      label: 'Concert Kiri Koto',
      values: { colorway: 'kiri_vermilion', accentColor: '', kotoLength: 1.80, hasStageStand: true, hasAccessorySet: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Traditional Tatami Koto',
      values: { colorway: 'kiri_vermilion', accentColor: '', kotoLength: 1.50, hasStageStand: false, hasAccessorySet: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Imperial Recital',
      values: { colorway: 'imperial_gold', accentColor: '', kotoLength: 2.00, hasStageStand: true, hasAccessorySet: true, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Evening Urushi Recital',
      values: { colorway: 'urushi_black', accentColor: '#FF9E2C', kotoLength: 1.90, hasStageStand: true, hasAccessorySet: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Floor Zither & Tsume Set',
      values: { colorway: 'imperial_gold', accentColor: '#E6B84C', kotoLength: 1.70, hasStageStand: false, hasAccessorySet: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'japanese_shamisen_lute',
    'taiko_concert_drum',
    'shakuhachi_flute_stand',
    'lacquered_byobu_screen'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, makeLoftSurface,
    makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['kiri_vermilion', 'urushi_black', 'imperial_gold'], 'kiri_vermilion');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const kotoLength = clamp(options.kotoLength, 1.50, 2.00, 1.80);
  const hasStageStand = options.hasStageStand !== undefined ? Boolean(options.hasStageStand) : true;
  const hasAccessorySet = options.hasAccessorySet !== undefined ? Boolean(options.hasAccessorySet) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({
    colorway, accentColor, kotoLength, hasStageStand, hasAccessorySet, nightMode, scale: S
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    kiri_vermilion: {
      wood: '#B98756',
      lacquer: '#2A1D19',
      silk: '#B8333A',
      ivory: '#F5EEDB',
      string: '#EFE2B8',
      brass: '#D8A648',
      glow: '#FF9E2C',
      brocadeBg: '#8E232A'
    },
    urushi_black: {
      wood: '#7E5434',
      lacquer: '#1B1D24',
      silk: '#9E2A32',
      ivory: '#F2EAD4',
      string: '#EBD9A8',
      brass: '#E2B34E',
      glow: '#FF9E2C',
      brocadeBg: '#2A1E24'
    },
    imperial_gold: {
      wood: '#C89658',
      lacquer: '#3C2318',
      silk: '#25426E',
      ivory: '#F8F2E2',
      string: '#F4E6BE',
      brass: '#E8BC52',
      glow: '#FFD166',
      brocadeBg: '#1D3354'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.kiri_vermilion;
  const silkHex = resolveHex(accentColor, pal.silk);
  const glowHex = resolveHex(accentColor, pal.glow);

  const bodyLen = kotoLength * S;
  const halfL = bodyLen * 0.5;
  const bodyW = 0.255 * S;
  const halfW = bodyW * 0.5;
  const bodyH = 0.082 * S;
  const deckHalfH = bodyH * 0.50;
  const archRise = 0.014 * S;
  const standH = hasStageStand ? 0.62 * S : 0.145 * S;
  const bodyY = standH + bodyH * 0.44;
  const standSpanX = halfL * 0.58;
  const nutHeadX = halfL * 0.78;
  const nutTailX = -halfL * 0.76;
  const ogireLen = bodyLen * 0.14;
  const stringCount = 13;
  const rString = 0.0022 * S;
  const bridgeH = 0.052 * S;
  const rTassel = 0.014 * S;

  const L = strictLayout({
    S, bodyLen, halfL, bodyW, halfW, bodyH, deckHalfH, archRise,
    standH, bodyY, standSpanX, nutHeadX, nutTailX, ogireLen,
    stringCount, rString, bridgeH, rTassel,
    hasStageStand, hasAccessorySet
  });

  const evalSoundboardCenterY = (x) => {
    const nx = clamp(x / L.halfL, -1, 1, 0);
    return L.bodyY + L.archRise * (1 - nx * nx);
  };
  const evalDeckTopY = (x) => evalSoundboardCenterY(x) + L.deckHalfH * 0.96;

  const matWood = makeMat('mat_koto_kiri_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matLacquer = makeMat('mat_koto_urushi_lacquer', 'primary_surface', {
    color: pal.lacquer, roughness: 0.26, metalness: 0.06,
    clearcoat: 0.65, clearcoatRoughness: 0.16, surfaceFinish: 'glossy'
  });
  const matSilk = makeMat('mat_koto_silk_brocade', 'cloth_accent', {
    color: silkHex, roughness: 0.84, metalness: 0.04, microKind: 'cloth_fold'
  });
  const matIvory = makeMat('mat_koto_ivory_ji', 'secondary_trim', {
    color: pal.ivory, roughness: 0.36, metalness: 0.04, microKind: 'horn_bone'
  });
  const matString = makeMat('mat_koto_silk_string', 'secondary_trim', {
    color: pal.string, roughness: 0.46, metalness: 0.08
  });
  const matBrass = makeMat('mat_koto_brass_trim', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matLanternGlow = makeMat('mat_koto_lantern_glow', 'emissive_core', {
    color: glowHex, roughness: 0.18, metalness: 0.04,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matOgireDecal = makeCanvasDecal('mat_koto_ogire_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.brocadeBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.lineWidth = 2.5;
    for (let row = 0; row < 5; row++) {
      const cy = 28 + row * 50;
      for (let col = 0; col < 5; col++) {
        const cx = 24 + col * 52 + (row % 2) * 26;
        for (const rArc of [10, 18, 26]) {
          ctx2d.beginPath();
          ctx2d.arc(cx, cy, rArc, Math.PI, 0);
          ctx2d.stroke();
        }
      }
    }
    ctx2d.fillStyle = pal.brass;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, 22, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = pal.brocadeBg;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, 11, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, roughness: 0.76, metalness: 0.14 });

  const matCrestDecal = makeCanvasDecal('mat_koto_crest_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'east_asian_wadang', {
      bgColor: pal.lacquer,
      primaryColor: pal.brass,
      accentColor: pal.silk,
      transparentBg: false
    });
  }, { width: 128, height: 128, roughness: 0.34, metalness: 0.25, clipCircle: true });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.kiri_vermilion;
    const sHex = rHex(applied.accentColor, p.silk);
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_koto_kiri_wood) matByName.mat_koto_kiri_wood.color.set(p.wood);
    if (matByName.mat_koto_urushi_lacquer) matByName.mat_koto_urushi_lacquer.color.set(p.lacquer);
    if (matByName.mat_koto_silk_brocade) matByName.mat_koto_silk_brocade.color.set(sHex);
    if (matByName.mat_koto_ivory_ji) matByName.mat_koto_ivory_ji.color.set(p.ivory);
    if (matByName.mat_koto_silk_string) matByName.mat_koto_silk_string.color.set(p.string);
    if (matByName.mat_koto_brass_trim) matByName.mat_koto_brass_trim.color.set(p.brass);
    if (matByName.mat_koto_lantern_glow) {
      matByName.mat_koto_lantern_glow.color.set(gHex);
      setDayEmissive(matByName.mat_koto_lantern_glow, gHex, 0.20);
      setNightEmissive(matByName.mat_koto_lantern_glow, gHex, 1.45);
    }
  });

  // --- Primary: Arched Paulownia (Kiri) Soundboard ---
  const boardStationsX = [-L.halfL, -L.halfL * 0.72, -L.halfL * 0.36, 0, L.halfL * 0.36, L.halfL * 0.72, L.halfL];
  const boardPath = boardStationsX.map((x) => [x, evalSoundboardCenterY(x), 0]);
  const boardStations = boardStationsX.map((x, idx) => {
    const t = idx / (boardStationsX.length - 1);
    const endTaper = 1 - 0.08 * Math.pow(Math.abs(x / L.halfL), 2.2);
    return {
      t,
      profile: 'd_trim',
      scaleX: L.deckHalfH * (0.86 + 0.14 * endTaper),
      scaleY: L.halfW * endTaper
    };
  });
  const soundboardGeo = makeLoftSurface(boardPath, boardStations, {
    tubularSeg: 24, radialSeg: 14, normalHint: [0, 1, 0], binormalHint: [0, 0, 1], smoothCapNormals: true
  });
  const soundboardMesh = markNamedPart(makeMesh('koto_soundboard', soundboardGeo, matWood));
  animGroup.add(soundboardMesh);
  soundboardGeo.dispose();

  // Lower iso rim & recessed underside resonance vents (details underside & back_34)
  const lowerRimGeo = makeRoundedBox(L.bodyLen * 0.94, 0.022 * S, L.bodyW * 0.96, 0.008 * S, 2, 2.5);
  const lowerRim = markNamedPart(makeMesh('koto_lower_rim', lowerRimGeo, matLacquer));
  lowerRim.position.set(0, L.bodyY - L.deckHalfH * 0.55, 0);
  animGroup.add(lowerRim);
  lowerRimGeo.dispose();

  const soundHoleGeo = makeRecessedPanel(L.bodyLen * 0.22, 0.020 * S, L.bodyW * 0.52, 0.018 * S, 0.014 * S, 0.004 * S, { upAxis: '-y' });
  for (const [hTag, hx] of [['head', L.halfL * 0.44], ['tail', -L.halfL * 0.44]]) {
    const hole = makeMesh(`koto_soundhole_${hTag}`, soundHoleGeo, matLacquer);
    hole.position.set(hx, L.bodyY - L.deckHalfH * 0.72, 0);
    animGroup.add(hole);
  }
  soundHoleGeo.dispose();

  // Side decorative ivory & brass edging rails along both +Z (front) and -Z (back) iso faces
  const isoTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyLen * 0.88, 0.012 * S, 0.010 * S, 0.003 * S, 1, 2.6));
  for (const [sTag, sz] of [['front', 1], ['back', -1]]) {
    const rail = makeMesh(`koto_iso_trim_${sTag}`, isoTrimGeo, matBrass);
    rail.position.set(0, L.bodyY - 0.008 * S, sz * (L.halfW - 0.002 * S));
    animGroup.add(rail);
  }
  isoTrimGeo.dispose();

  // --- Head (Ryuto +X) & Tail (Ryubi -X) Caps, Silk Ogire & Bridges ---
  const headCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyLen * 0.11, L.bodyH * 0.98, L.bodyW * 0.98, 0.016 * S, 2, 2.5));
  const headCap = markNamedPart(makeMesh('koto_head_ryuto', headCapGeo, matLacquer));
  headCap.position.set(L.halfL - L.bodyLen * 0.048, evalSoundboardCenterY(L.halfL * 0.92), 0);
  animGroup.add(headCap);
  headCapGeo.dispose();

  const headInlayGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, L.bodyH * 1.04, L.bodyW * 1.01, 0.006 * S, 1, 2.6));
  const headInlay = makeMesh('koto_head_inlay', headInlayGeo, matIvory);
  headInlay.position.set(L.halfL - L.bodyLen * 0.105, evalSoundboardCenterY(L.halfL * 0.88) + 0.002 * S, 0);
  animGroup.add(headInlay);
  headInlayGeo.dispose();

  // Tail brocade ogire wrap (-X) + brocade surface decal
  const ogireGeo = makeRoundedBox(L.ogireLen, L.bodyH * 1.04, L.bodyW * 1.02, 0.016 * S, 2, 2.4);
  const ogireMesh = markNamedPart(makeMesh('koto_tail_ogire', ogireGeo, matSilk));
  const ogireX = -L.halfL + L.ogireLen * 0.5 + 0.004 * S;
  ogireMesh.position.set(ogireX, evalSoundboardCenterY(ogireX) + 0.003 * S, 0);
  animGroup.add(ogireMesh);
  ogireGeo.dispose();

  mountSurfaceDecal('koto_ogire_brocade_decal', ogireMesh, matOgireDecal, [L.ogireLen * 0.84, L.bodyW * 0.84], {
    face: '+y', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // Brass end corner plates on head and tail
  const cornerPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, L.bodyH * 0.72, 0.032 * S, 0.006 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const cp = makeMesh(`koto_corner_${sx > 0 ? 'head' : 'tail'}_${sz > 0 ? 'f' : 'b'}`, cornerPlateGeo, matBrass);
      cp.position.set(sx * (L.halfL - 0.014 * S), evalSoundboardCenterY(sx * L.halfL) - 0.004 * S, sz * (L.halfW - 0.014 * S));
      animGroup.add(cp);
    }
  }
  cornerPlateGeo.dispose();

  // Hanging silk tassels on tail corners (-X)
  const tasselBellGeo = makeLatheProfile([
    [0, 0], [L.rTassel * 0.85, 0.004 * S], [L.rTassel, 0.032 * S],
    [L.rTassel * 0.55, 0.056 * S], [0.005 * S, 0.068 * S], [0, 0.070 * S]
  ], 10);
  for (const sz of [-1, 1]) {
    const tx = -L.halfL - 0.004 * S;
    const ty = evalSoundboardCenterY(-L.halfL) - 0.006 * S;
    const tz = sz * (L.halfW * 0.72);
    const cordPts = [
      [tx + 0.014 * S, ty + 0.006 * S, tz],
      [tx - 0.008 * S, ty - 0.030 * S, tz + sz * 0.008 * S],
      [tx - 0.012 * S, ty - 0.072 * S, tz + sz * 0.012 * S]
    ];
    const cordGeo = makeTaperedTube(cordPts, [0.0045 * S, 0.004 * S, 0.0045 * S], 8, 6);
    animGroup.add(makeMesh(`koto_tassel_cord_${sz > 0 ? 'f' : 'b'}`, cordGeo, matSilk));
    cordGeo.dispose();

    const bell = makeMesh(`koto_tassel_bell_${sz > 0 ? 'f' : 'b'}`, tasselBellGeo, matSilk);
    bell.position.set(tx - 0.012 * S, ty - 0.136 * S, tz + sz * 0.012 * S);
    const knot = makeMesh(`koto_tassel_knot_${sz > 0 ? 'f' : 'b'}`, new THREE.SphereGeometry(0.009 * S, 8, 6), matBrass);
    knot.position.set(tx - 0.012 * S, ty - 0.070 * S, tz + sz * 0.012 * S);
    animGroup.add(bell, knot);
  }
  tasselBellGeo.dispose();

  // Fixed Ivory Bridges: Ryukaku (head +X) and Unkaku (tail -X)
  const nutGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.024 * S, L.bodyW * 0.86, 0.005 * S, 1, 2.5));
  const ryukakuY = evalDeckTopY(L.nutHeadX) + 0.008 * S;
  const ryukaku = markNamedPart(makeMesh('koto_nut_ryukaku', nutGeo, matIvory));
  ryukaku.position.set(L.nutHeadX, ryukakuY, 0);
  const unkakuY = evalDeckTopY(L.nutTailX) + 0.008 * S;
  const unkaku = markNamedPart(makeMesh('koto_nut_unkaku', nutGeo, matIvory));
  unkaku.position.set(L.nutTailX, unkakuY, 0);
  animGroup.add(ryukaku, unkaku);
  nutGeo.dispose();

  // --- 13 Movable Ivory Bridges (Ji) & 13 Stretched Silk Strings ---
  const jiProfile = [
    [-0.022 * S, 0], [-0.011 * S, 0], [-0.005 * S, L.bridgeH * 0.42],
    [0.005 * S, L.bridgeH * 0.42], [0.011 * S, 0], [0.022 * S, 0],
    [0.009 * S, L.bridgeH * 0.92], [0, L.bridgeH], [-0.009 * S, L.bridgeH * 0.92]
  ];
  const jiGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(jiProfile, 0.011 * S, 0.0025 * S, {
    axis: 'x', cornerRadius: 0.002 * S, bevelSegments: 1
  }));
  const stringSpanZ = L.bodyW * 0.78;
  for (let i = 0; i < L.stringCount; i++) {
    const u = i / (L.stringCount - 1);
    const sz = -stringSpanZ * 0.5 + u * stringSpanZ;
    // Authentic hirajoshi diagonal/S-curve bridge progression across the soundboard
    const jiX = -L.halfL * 0.44 + u * (L.halfL * 0.86) + Math.sin(u * Math.PI * 1.4) * 0.055 * S;
    const deckY = evalDeckTopY(jiX);
    const ji = makeMesh(`koto_ji_${i + 1}`, jiGeo, matIvory);
    ji.position.set(jiX, deckY - 0.005 * S, sz);
    animGroup.add(ji);

    const apexY = deckY - 0.005 * S + L.bridgeH + L.rString * 0.6;
    const pTail = [L.nutTailX, unkakuY + 0.011 * S, sz];
    const pApex = [jiX, apexY, sz];
    const pHead = [L.nutHeadX, ryukakuY + 0.011 * S, sz];
    makeStrutBetween(`koto_string_l_${i + 1}`, pTail, pApex, L.rString, matString, {
      embed: 0.002 * S, radialSeg: 5, shadow: false, parent: animGroup
    });
    makeStrutBetween(`koto_string_r_${i + 1}`, pApex, pHead, L.rString, matString, {
      embed: 0.002 * S, radialSeg: 5, shadow: false, parent: animGroup
    });
  }
  jiGeo.dispose();

  // --- Support Structure: Elevated Concert Stage Stand OR Traditional Low Floor Feet ---
  const standGroup = markNamedPart(K.makeGroup('koto_stand_assembly'));
  animGroup.add(standGroup);

  if (L.hasStageStand) {
    const footW = 0.068 * S;
    const footD = L.bodyW * 1.56;
    const footH = 0.036 * S;
    const cradleY = L.standH;
    const legTopZ = L.halfW * 0.74;
    const legBotZ = footD * 0.40;

    const skidsGeo = bakeConvexEdgeHighlight(makeRoundedBox(footW, footH, footD, 0.010 * S, 2, 2.5));
    const cradleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.042 * S, L.bodyW * 1.08, 0.012 * S, 2, 2.4));
    const padGeo = makeRoundedBox(0.076 * S, 0.014 * S, L.bodyW * 0.96, 0.005 * S, 1, 2.4);
    const ferruleGeo = bakeConvexEdgeHighlight(makeRoundedBox(footW + 0.008 * S, footH + 0.004 * S, 0.046 * S, 0.006 * S, 1, 2.6));

    for (const [sTag, sx] of [['tail', -L.standSpanX], ['head', L.standSpanX]]) {
      const skid = makeMesh(`koto_stand_skid_${sTag}`, skidsGeo, matLacquer);
      skid.position.set(sx, footH * 0.5, 0);
      standGroup.add(skid);

      for (const sz of [-1, 1]) {
        const fer = makeMesh(`koto_stand_ferrule_${sTag}_${sz > 0 ? 'f' : 'b'}`, ferruleGeo, matBrass);
        fer.position.set(sx, footH * 0.5, sz * (footD * 0.5 - 0.026 * S));
        standGroup.add(fer);

        makeStrutBetween(
          `koto_stand_leg_${sTag}_${sz > 0 ? 'f' : 'b'}`,
          [sx, footH * 0.65, sz * legBotZ],
          [sx, cradleY - 0.008 * S, sz * legTopZ],
          [0.022 * S, 0.018 * S],
          matLacquer,
          { embed: 0.014 * S, radialSeg: 8, parent: standGroup }
        );
      }

      // Cross-brace bar between front & rear legs of each trestle
      makeStrutBetween(
        `koto_stand_cross_${sTag}`,
        [sx, L.standH * 0.34, -legBotZ * 0.82],
        [sx, L.standH * 0.34, legBotZ * 0.82],
        0.016 * S, matLacquer, { embed: 0.015 * S, radialSeg: 8, parent: standGroup }
      );

      const cradle = makeMesh(`koto_stand_cradle_${sTag}`, cradleGeo, matLacquer);
      cradle.position.set(sx, cradleY - 0.010 * S, 0);
      const pad = makeMesh(`koto_stand_pad_${sTag}`, padGeo, matSilk);
      pad.position.set(sx, cradleY + 0.014 * S, 0);
      standGroup.add(cradle, pad);
    }

    // Main horizontal stretcher beam + central lacquered crest plaque (visible front_34 & back_34)
    const stretcherY = L.standH * 0.34;
    makeStrutBetween(
      'koto_stand_stretcher_main',
      [-L.standSpanX, stretcherY, 0],
      [L.standSpanX, stretcherY, 0],
      0.020 * S, matLacquer, { embed: 0.020 * S, radialSeg: 8, parent: standGroup }
    );
    makeStrutBetween(
      'koto_stand_rear_rail',
      [-L.standSpanX, L.standH * 0.72, -legTopZ * 1.02],
      [L.standSpanX, L.standH * 0.72, -legTopZ * 1.02],
      0.013 * S, matLacquer, { embed: 0.018 * S, radialSeg: 8, parent: standGroup }
    );

    const crestHubGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.14 * S, 0.032 * S, 0.012 * S, 2, 2.5));
    const crestHub = markNamedPart(makeMesh('koto_stand_crest_hub', crestHubGeo, matLacquer));
    crestHub.position.set(0, stretcherY, 0);
    standGroup.add(crestHub);
    crestHubGeo.dispose();

    mountSurfaceDecal('koto_stand_crest_front', crestHub, matCrestDecal, [0.10 * S, 0.10 * S], {
      face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: standGroup
    });
    mountSurfaceDecal('koto_stand_crest_back', crestHub, matCrestDecal, [0.10 * S, 0.10 * S], {
      face: '-z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: standGroup
    });

    skidsGeo.dispose(); cradleGeo.dispose(); padGeo.dispose(); ferruleGeo.dispose();
  } else {
    // Traditional Low Floor Supports: Curved Nekoashi (Cat-Paw) Feet at Head (+X) & Torii-Dai at Tail (-X)
    const footBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, L.standH, L.bodyW * 1.12, 0.014 * S, 2, 2.4));
    const tailRest = markNamedPart(makeMesh('koto_floor_torii_tail', footBlockGeo, matLacquer));
    tailRest.position.set(-L.standSpanX, L.standH * 0.5, 0);
    standGroup.add(tailRest);
    footBlockGeo.dispose();

    const nekoProfile = [
      [-0.045 * S, 0], [0.045 * S, 0], [0.038 * S, 0.032 * S],
      [0.026 * S, L.standH * 0.58], [0.042 * S, L.standH],
      [-0.042 * S, L.standH], [-0.026 * S, L.standH * 0.58], [-0.038 * S, 0.032 * S]
    ];
    const nekoGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(nekoProfile, 0.056 * S, 0.008 * S, {
      axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 2
    }));
    for (const sz of [-1, 1]) {
      const neko = makeMesh(`koto_nekoashi_${sz > 0 ? 'f' : 'b'}`, nekoGeo, matLacquer);
      neko.position.set(L.standSpanX, 0, sz * (L.halfW * 0.68));
      standGroup.add(neko);
    }
    const nekoBridge = makeMesh('koto_nekoashi_bridge', makeRoundedBox(0.088 * S, 0.028 * S, L.bodyW * 1.06, 0.008 * S, 1, 2.4), matSilk);
    nekoBridge.position.set(L.standSpanX, L.standH - 0.008 * S, 0);
    standGroup.add(nekoBridge);
    nekoGeo.dispose();
  }

  // --- Optional Accompanying Accessory Set: Tsume Plectrum Box + Miniature Andon Stage Lantern ---
  const trayX = L.standSpanX + 0.16 * S;
  const trayY = L.hasStageStand ? L.standH * 0.42 : 0.0;
  const trayZ = L.hasStageStand ? 0 : L.halfW + 0.15 * S;

  if (L.hasAccessorySet) {
    if (L.hasStageStand) {
      const shelfGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.024 * S, 0.24 * S, 0.008 * S, 2, 2.5));
      const shelf = markNamedPart(makeMesh('koto_accessory_shelf', shelfGeo, matLacquer));
      shelf.position.set(trayX, trayY, trayZ);
      standGroup.add(shelf);
      shelfGeo.dispose();

      makeStrutBetween(
        'koto_shelf_bracket_1',
        [L.standSpanX, L.standH * 0.34, 0],
        [trayX, trayY - 0.006 * S, 0],
        0.014 * S, matBrass, { embed: 0.016 * S, radialSeg: 6, parent: standGroup }
      );
    }

    const surfaceY = L.hasStageStand ? trayY + 0.012 * S : 0;

    // Lacquered Tsume (Ivory Plectrum) Box + 3 Ivory Picks
    const boxW = 0.11 * S, boxH = 0.036 * S, boxD = 0.085 * S;
    const tsumeBox = markNamedPart(makeMesh('koto_tsume_box', makeRecessedPanel(boxW, boxH, boxD, 0.010 * S, boxH * 0.65, 0.004 * S, { upAxis: '+y' }), matLacquer));
    tsumeBox.position.set(trayX - 0.045 * S, surfaceY + boxH * 0.5, trayZ + 0.035 * S);
    tsumeBox.rotation.y = 0.14;
    animGroup.add(tsumeBox);

    const pickGeo = makeRoundedBox(0.014 * S, 0.010 * S, 0.026 * S, 0.003 * S, 1, 2.4);
    for (let p = 0; p < 3; p++) {
      const pk = makeMesh(`koto_tsume_pick_${p + 1}`, pickGeo, matIvory);
      pk.position.set(trayX - 0.070 * S + p * 0.024 * S, surfaceY + boxH * 0.58, trayZ + 0.035 * S);
      pk.rotation.y = 0.14;
      animGroup.add(pk);
    }
    pickGeo.dispose();

    // Miniature Stage Andon Lantern (Provides Warm Localized Night Glow)
    const lx = trayX + 0.055 * S;
    const lz = trayZ - 0.045 * S;
    const lanW = 0.082 * S, lanH = 0.145 * S;
    const lanBase = makeMesh('koto_andon_base', bakeConvexEdgeHighlight(makeRoundedBox(lanW, 0.018 * S, lanW, 0.005 * S, 1, 2.6)), matLacquer);
    lanBase.position.set(lx, surfaceY + 0.009 * S, lz);
    const lanTop = makeMesh('koto_andon_cap', bakeConvexEdgeHighlight(makeRoundedBox(lanW * 1.06, 0.016 * S, lanW * 1.06, 0.005 * S, 1, 2.6)), matLacquer);
    lanTop.position.set(lx, surfaceY + lanH, lz);
    const lanCore = markNamedPart(makeMesh('koto_andon_washi_core', makeRoundedBox(lanW * 0.72, lanH * 0.78, lanW * 0.72, 0.008 * S, 2, 2.4), matLanternGlow, false));
    lanCore.position.set(lx, surfaceY + lanH * 0.52, lz);
    animGroup.add(lanBase, lanTop, lanCore);

    const postGeo = makeRoundedBox(0.009 * S, lanH - 0.01 * S, 0.009 * S, 0.002 * S, 1, 2.6);
    for (const px of [-1, 1]) {
      for (const pz of [-1, 1]) {
        const post = makeMesh(`koto_andon_post_${px > 0 ? 'l' : 'r'}_${pz > 0 ? 'f' : 'b'}`, postGeo, matLacquer);
        post.position.set(lx + px * (lanW * 0.42), surfaceY + lanH * 0.52, lz + pz * (lanW * 0.42));
        animGroup.add(post);
      }
    }
    postGeo.dispose();
  }

  // --- Sockets & Colliders ---
  addSocket('front_entry', animGroup, [0, 0, L.halfW + 0.44 * S], [0, Math.PI, 0], {
    accepts: ['character_rider']
  });
  addSocket('top_stack', animGroup, [trayX, (L.hasStageStand ? trayY + 0.012 * S : 0), trayZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(soundboardMesh, {
    name: 'col_koto_soundboard', type: 'box', parentNode: animGroup, layer: 'prop'
  });
  addAutoCollider(standGroup, {
    name: 'col_koto_stand', type: 'box', parentNode: animGroup, layer: 'prop'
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