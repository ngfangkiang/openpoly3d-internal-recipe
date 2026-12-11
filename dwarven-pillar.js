// Asset: dwarven_pillar | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Monumental dwarven runic stone pillar with stepped plinth, bronze bands, recessed rune plaques, and optional twin iron braziers.
// Target: interactive_prop | static_diorama | bottom-center | auto-bottom

export const meta = {
  id: 'dwarven_pillar',
  name: 'Dwarven Runic Pillar',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'architectural_column', 'ambient_light_source', 'customizable_colorway'],
  sceneTags: ['dungeon', 'dwarven', 'pillar', 'column', 'runes', 'brazier', 'fantasy', 'stone'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of pillar capital for ceiling beams, arches, statues, or braziers',
    wall_mount_f: 'Front (+Z) shaft face mount for banners, shields, or wall lanterns',
    wall_mount_b: 'Rear (-Z) shaft face mount for banners, shields, or wall lanterns'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'khazad_basalt',
      options: ['khazad_basalt', 'mithril_citadel', 'obsidian_forge']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    pillarHeight: {
      type: 'number',
      group: 'proportion',
      default: 3.4,
      min: 2.8,
      max: 4.2,
      step: 0.2
    },
    hasBraziers: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    capitalStyle: {
      type: 'select',
      group: 'structure',
      default: 'stepped_corbel',
      options: ['stepped_corbel', 'horned_anvil', 'plain_abacus']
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
      max: 1.3,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Khazad Hall Pillar',
      values: { colorway: 'khazad_basalt', accentColor: '', pillarHeight: 3.4, hasBraziers: true, capitalStyle: 'stepped_corbel', nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Short Crypt Column',
      values: { colorway: 'khazad_basalt', accentColor: '', pillarHeight: 2.8, hasBraziers: false, capitalStyle: 'plain_abacus', nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Mithril Monolith',
      values: { colorway: 'mithril_citadel', accentColor: '', pillarHeight: 4.2, hasBraziers: true, capitalStyle: 'horned_anvil', nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Lit Obsidian Forge',
      values: { colorway: 'obsidian_forge', accentColor: '#FF5722', pillarHeight: 3.6, hasBraziers: true, capitalStyle: 'stepped_corbel', nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Horned Mithril Spire',
      values: { colorway: 'mithril_citadel', accentColor: '#00E5FF', pillarHeight: 3.2, hasBraziers: false, capitalStyle: 'horned_anvil', nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'dwarven_forge_brazier',
    'dwarven_runic_archway',
    'dwarven_stone_throne',
    'dwarven_anvil_station'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
    makeLatheProfile, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['khazad_basalt', 'mithril_citadel', 'obsidian_forge'], 'khazad_basalt');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const pillarHeight = clamp(options.pillarHeight, 2.8, 4.2, 3.4);
  const hasBraziers = options.hasBraziers !== undefined ? Boolean(options.hasBraziers) : true;
  const capitalStyle = pick(options.capitalStyle, ['stepped_corbel', 'horned_anvil', 'plain_abacus'], 'stepped_corbel');
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.3, 1.0);

  setAppliedOptions({
    colorway, accentColor, pillarHeight, hasBraziers, capitalStyle, nightMode, scale: scaleVal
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
    khazad_basalt:   { stone: '#5B6370', trim: '#3E4550', bronze: '#CFA04E', iron: '#353B45', ember: '#FF9E2C' },
    mithril_citadel: { stone: '#8994A3', trim: '#5B6574', bronze: '#B8C4D0', iron: '#3A414A', ember: '#00E5FF' },
    obsidian_forge:  { stone: '#424750', trim: '#2C3038', bronze: '#D4824C', iron: '#2A2E35', ember: '#FF5722' }
  };
  const pal = PALETTES[colorway] || PALETTES.khazad_basalt;
  const emberHex = resolveHex(accentColor, pal.ember);

  const S = scaleVal;
  const H = pillarHeight * S;
  const plinthBotH = 0.20 * S;
  const plinthMidH = 0.24 * S;
  const plinthTopH = 0.14 * S;
  const shaftBotY = plinthBotH + plinthMidH + plinthTopH;
  const capNeckH = 0.12 * S;
  const capBodyH = 0.24 * S;
  const capAbacusH = 0.20 * S;
  const capTotalH = capNeckH + capBodyH + capAbacusH;
  const shaftH = H - shaftBotY - capTotalH;
  const shaftTopY = shaftBotY + shaftH;

  const L = strictLayout({
    S,
    H,
    plinthBotH,
    plinthBotW: 1.08 * S,
    plinthMidH,
    plinthMidW: 0.92 * S,
    plinthTopH,
    plinthTopW: 0.78 * S,
    shaftBotY,
    shaftH,
    shaftTopY,
    shaftW: 0.64 * S,
    capNeckH,
    capNeckW: 0.76 * S,
    capBodyH,
    capBodyW: 0.94 * S,
    capAbacusH,
    capAbacusW: 1.12 * S,
    rRivet: 0.017 * S,
    rBowl: 0.145 * S,
    rRim: 0.155 * S
  });

  const makeOctagonPts = (fullW, cutFrac = 0.24) => {
    const h = fullW * 0.5;
    const c = h * (1 - cutFrac * 2);
    return [
      [-c, -h], [c, -h], [h, -c], [h, c],
      [c, h], [-c, h], [-h, c], [-h, -c]
    ];
  };

  const matStone = makeMat('mat_pillar_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.03,
    weathering: roleProfile.weatheringPreset || 'subtle',
    aoYRange: [0, L.H]
  });
  const matTrim = makeMat('mat_pillar_trim', 'stone_mineral', {
    color: pal.trim, roughness: 0.84, metalness: 0.05,
    weathering: roleProfile.weatheringPreset || 'subtle',
    aoYRange: [0, L.H]
  });
  const matBronze = makeMat('mat_pillar_bronze', 'metal_hardware', {
    color: pal.bronze, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_pillar_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.84
  });
  const matEmber = makeMat('mat_pillar_ember', 'emissive_core', {
    color: emberHex, roughness: 0.14, metalness: 0.10,
    emissive: emberHex, emissiveIntensity: nightMode ? 1.65 : 0.25,
    dayEmissive: emberHex, dayEmissiveIntensity: 0.25,
    nightEmissive: emberHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  const matRuneDecal = makeCanvasDecal('mat_pillar_rune_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#252A33';
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = '#CFA04E';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(24, 24, w - 48, h - 48);

    ctx2d.strokeStyle = '#FFFFFF';
    ctx2d.lineWidth = 7;
    ctx2d.lineCap = 'square';
    ctx2d.lineJoin = 'miter';

    const cx = w * 0.5;
    const drawDiamond = (cy, rx, ry) => {
      ctx2d.beginPath();
      ctx2d.moveTo(cx, cy - ry);
      ctx2d.lineTo(cx + rx, cy);
      ctx2d.lineTo(cx, cy + ry);
      ctx2d.lineTo(cx - rx, cy);
      ctx2d.closePath();
      ctx2d.stroke();
    };

    ctx2d.beginPath();
    ctx2d.moveTo(cx, 54);
    ctx2d.lineTo(cx, h - 54);
    ctx2d.stroke();

    drawDiamond(h * 0.24, 42, 54);
    drawDiamond(h * 0.50, 52, 66);
    drawDiamond(h * 0.76, 42, 54);

    for (const cy of [h * 0.24, h * 0.50, h * 0.76]) {
      ctx2d.beginPath();
      ctx2d.moveTo(cx - 26, cy - 18);
      ctx2d.lineTo(cx, cy - 34);
      ctx2d.lineTo(cx + 26, cy - 18);
      ctx2d.moveTo(cx - 26, cy + 18);
      ctx2d.lineTo(cx, cy + 34);
      ctx2d.lineTo(cx + 26, cy + 18);
      ctx2d.stroke();
    }
  }, {
    width: 256, height: 512,
    tint: emberHex,
    roughness: 0.36, metalness: 0.18,
    transparent: false,
    emissive: emberHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: emberHex, dayEmissiveIntensity: 0.22,
    nightEmissive: emberHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.khazad_basalt;
    const eHex = rHex(applied.accentColor, p.ember);
    if (matByName.mat_pillar_stone) matByName.mat_pillar_stone.color.set(p.stone);
    if (matByName.mat_pillar_trim) matByName.mat_pillar_trim.color.set(p.trim);
    if (matByName.mat_pillar_bronze) matByName.mat_pillar_bronze.color.set(p.bronze);
    if (matByName.mat_pillar_iron) matByName.mat_pillar_iron.color.set(p.iron);
    if (matByName.mat_pillar_ember) {
      matByName.mat_pillar_ember.color.set(eHex);
      setDayEmissive(matByName.mat_pillar_ember, eHex, 0.25);
      setNightEmissive(matByName.mat_pillar_ember, eHex, 1.65);
    }
    if (matByName.mat_pillar_rune_decal) {
      matByName.mat_pillar_rune_decal.color.set(eHex);
      setDayEmissive(matByName.mat_pillar_rune_decal, eHex, 0.22);
      setNightEmissive(matByName.mat_pillar_rune_decal, eHex, 1.45);
    }
  });

  // ---- 1. Stepped Dwarven Plinth Base ----
  const plinthBotGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeOctagonPts(L.plinthBotW, 0.22), L.plinthBotH, 0.018 * S, { axis: 'y', bevelSegments: 2 }));
  const plinthBot = markNamedPart(makeMesh('pillar_plinth_base', plinthBotGeo, matStone));
  plinthBot.position.set(0, L.plinthBotH * 0.5, 0);
  animGroup.add(plinthBot);
  plinthBotGeo.dispose();

  const plinthMidGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeOctagonPts(L.plinthMidW, 0.24), L.plinthMidH, 0.016 * S, { axis: 'y', bevelSegments: 2 }));
  const plinthMid = markNamedPart(makeMesh('pillar_plinth_mid', plinthMidGeo, matTrim));
  plinthMid.position.set(0, L.plinthBotH + L.plinthMidH * 0.5, 0);
  animGroup.add(plinthMid);
  plinthMidGeo.dispose();

  const plinthTopGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeOctagonPts(L.plinthTopW, 0.25), L.plinthTopH, 0.014 * S, { axis: 'y', bevelSegments: 2 }));
  const plinthTop = markNamedPart(makeMesh('pillar_base_collar', plinthTopGeo, matBronze));
  plinthTop.position.set(0, L.plinthBotH + L.plinthMidH + L.plinthTopH * 0.5, 0);
  animGroup.add(plinthTop);
  plinthTopGeo.dispose();

  // 4 diagonal corner buttress spurs anchoring plinth into shaft
  const buttressPts = [
    [-0.10 * S, 0], [0.12 * S, 0], [0.12 * S, 0.09 * S],
    [0.03 * S, 0.26 * S], [-0.04 * S, 0.42 * S], [-0.10 * S, 0.42 * S]
  ];
  const buttressGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(buttressPts, 0.14 * S, 0.012 * S, { axis: 'x', bevelSegments: 1 }));
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
    const spur = makeMesh(`pillar_buttress_${i + 1}`, buttressGeo, matTrim);
    const dist = L.plinthMidW * 0.43;
    spur.position.set(Math.sin(ang) * dist, L.plinthBotH - 0.01 * S, Math.cos(ang) * dist);
    spur.rotation.y = ang;
    animGroup.add(spur);
  }
  buttressGeo.dispose();

  // ---- 2. Main Octagonal Shaft, Recessed Rune Bays & Bronze Binding Collars ----
  const shaftGeo = makeBeveledExtrude(makeOctagonPts(L.shaftW, 0.25), L.shaftH + 0.02 * S, 0.014 * S, { axis: 'y', bevelSegments: 2 });
  const shaftMesh = markNamedPart(makeMesh('pillar_shaft_core', shaftGeo, matStone));
  shaftMesh.position.set(0, L.shaftBotY + L.shaftH * 0.5, 0);
  animGroup.add(shaftMesh);
  shaftGeo.dispose();

  // 4 diagonal corner pilaster ribs
  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.shaftH - 0.04 * S, 0.065 * S, 0.012 * S, 2, 2.5));
  const ribDist = L.shaftW * 0.42;
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
    const rib = makeMesh(`pillar_corner_rib_${i + 1}`, ribGeo, matTrim);
    rib.position.set(Math.sin(ang) * ribDist, L.shaftBotY + L.shaftH * 0.5, Math.cos(ang) * ribDist);
    rib.rotation.y = ang;
    animGroup.add(rib);
  }
  ribGeo.dispose();

  // 4 cardinal recessed rune bays + rune plaque tablets (4-view detail on +Z, -Z, +X, -X)
  const bayW = L.shaftW * 0.48;
  const bayH = Math.min(L.shaftH * 0.66, 1.52 * S);
  const bayD = 0.052 * S;
  const bayGeoZ = makeRecessedPanel(bayW, bayH, bayD, 0.036 * S, 0.028 * S, 0.008 * S, { upAxis: '+z' });
  const bayGeoNegZ = makeRecessedPanel(bayW, bayH, bayD, 0.036 * S, 0.028 * S, 0.008 * S, { upAxis: '-z' });
  const bayGeoX = makeRecessedPanel(bayD, bayH, bayW, 0.036 * S, 0.028 * S, 0.008 * S, { upAxis: '+x' });
  const bayGeoNegX = makeRecessedPanel(bayD, bayH, bayW, 0.036 * S, 0.028 * S, 0.008 * S, { upAxis: '-x' });

  const tabletW = bayW - 0.082 * S;
  const tabletH = bayH - 0.082 * S;
  const tabletThick = 0.016 * S;
  const tabletGeoZ = makeRoundedBox(tabletW, tabletH, tabletThick, 0.004 * S, 1, 2.6);
  const tabletGeoX = makeRoundedBox(tabletThick, tabletH, tabletW, 0.004 * S, 1, 2.6);

  const baySpecs = [
    { tag: 'f', face: '+z', geo: bayGeoZ, tGeo: tabletGeoZ, pos: [0, L.shaftBotY + L.shaftH * 0.5, L.shaftW * 0.5 + 0.010 * S], tPos: [0, L.shaftBotY + L.shaftH * 0.5, L.shaftW * 0.5 + 0.014 * S] },
    { tag: 'b', face: '-z', geo: bayGeoNegZ, tGeo: tabletGeoZ, pos: [0, L.shaftBotY + L.shaftH * 0.5, -(L.shaftW * 0.5 + 0.010 * S)], tPos: [0, L.shaftBotY + L.shaftH * 0.5, -(L.shaftW * 0.5 + 0.014 * S)] },
    { tag: 'l', face: '+x', geo: bayGeoX, tGeo: tabletGeoX, pos: [L.shaftW * 0.5 + 0.010 * S, L.shaftBotY + L.shaftH * 0.5, 0], tPos: [L.shaftW * 0.5 + 0.014 * S, L.shaftBotY + L.shaftH * 0.5, 0] },
    { tag: 'r', face: '-x', geo: bayGeoNegX, tGeo: tabletGeoX, pos: [-(L.shaftW * 0.5 + 0.010 * S), L.shaftBotY + L.shaftH * 0.5, 0], tPos: [-(L.shaftW * 0.5 + 0.014 * S), L.shaftBotY + L.shaftH * 0.5, 0] }
  ];

  for (const bs of baySpecs) {
    const bayMesh = markNamedPart(makeMesh(`pillar_rune_bay_${bs.tag}`, bs.geo, matTrim));
    bayMesh.position.set(bs.pos[0], bs.pos[1], bs.pos[2]);
    animGroup.add(bayMesh);

    const tabletMesh = makeMesh(`pillar_rune_tablet_${bs.tag}`, bs.tGeo, matTrim);
    tabletMesh.position.set(bs.tPos[0], bs.tPos[1], bs.tPos[2]);
    animGroup.add(tabletMesh);

    mountSurfaceDecal(`pillar_rune_decal_${bs.tag}`, tabletMesh, matRuneDecal, [tabletW * 0.92, tabletH * 0.92], {
      face: bs.face,
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }
  bayGeoZ.dispose(); bayGeoNegZ.dispose(); bayGeoX.dispose(); bayGeoNegX.dispose();
  tabletGeoZ.dispose(); tabletGeoX.dispose();

  // 3 horizontal bronze binding collars + chunky 1.5x iron rivets
  const bandH = 0.088 * S;
  const bandW = L.shaftW + 0.082 * S;
  const bandGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeOctagonPts(bandW, 0.25), bandH, 0.012 * S, { axis: 'y', bevelSegments: 1 }));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  const bandFracs = [0.12, 0.50, 0.88];

  for (let bi = 0; bi < bandFracs.length; bi++) {
    const by = L.shaftBotY + L.shaftH * bandFracs[bi];
    const band = markNamedPart(makeMesh(`pillar_bronze_band_${bi + 1}`, bandGeo, matBronze));
    band.position.set(0, by, 0);
    animGroup.add(band);

    const rivetOff = bandW * 0.5 + 0.002 * S;
    for (let ri = 0; ri < 4; ri++) {
      const ang = ri * Math.PI * 0.5;
      const rivet = makeMesh(`pillar_band_${bi + 1}_rivet_${ri + 1}`, rivetGeo, matIron);
      rivet.position.set(Math.sin(ang) * rivetOff, by, Math.cos(ang) * rivetOff);
      animGroup.add(rivet);
    }
  }
  bandGeo.dispose();
  rivetGeo.dispose();

  // ---- 3. Stepped Dwarven Capital (Structure Knob: capitalStyle) ----
  const capNeckGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeOctagonPts(L.capNeckW, 0.25), L.capNeckH, 0.014 * S, { axis: 'y', bevelSegments: 2 }));
  const capNeck = markNamedPart(makeMesh('pillar_capital_neck', capNeckGeo, matBronze));
  capNeck.position.set(0, L.shaftTopY + L.capNeckH * 0.5, 0);
  animGroup.add(capNeck);
  capNeckGeo.dispose();

  const capBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.capBodyW, L.capBodyH, L.capBodyW, 0.022 * S, {
    segments: 2, smoothness: 2.5, taper: 1.15
  }));
  const capBody = markNamedPart(makeMesh('pillar_capital_body', capBodyGeo, matTrim));
  capBody.position.set(0, L.shaftTopY + L.capNeckH + L.capBodyH * 0.5, 0);
  animGroup.add(capBody);
  capBodyGeo.dispose();

  const capAbacusGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeOctagonPts(L.capAbacusW, 0.20), L.capAbacusH, 0.018 * S, { axis: 'y', bevelSegments: 2 }));
  const capAbacus = markNamedPart(makeMesh('pillar_capital_abacus', capAbacusGeo, matStone));
  capAbacus.position.set(0, L.shaftTopY + L.capNeckH + L.capBodyH + L.capAbacusH * 0.5, 0);
  animGroup.add(capAbacus);
  capAbacusGeo.dispose();

  // Top-down bronze geometric crest inlaid on capital crown
  const crownCapGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeOctagonPts(L.capAbacusW * 0.68, 0.24), 0.024 * S, 0.008 * S, { axis: 'y', bevelSegments: 1 }));
  const crownCap = markNamedPart(makeMesh('pillar_crown_medallion', crownCapGeo, matBronze));
  crownCap.position.set(0, L.H - 0.004 * S, 0);
  animGroup.add(crownCap);
  crownCapGeo.dispose();

  const capMidY = L.shaftTopY + L.capNeckH + L.capBodyH * 0.45;
  if (capitalStyle === 'stepped_corbel') {
    const corbelPts = [
      [-0.08 * S, -0.14 * S], [0.02 * S, -0.14 * S], [0.02 * S, -0.05 * S],
      [0.09 * S, -0.05 * S], [0.09 * S, 0.05 * S], [0.16 * S, 0.05 * S],
      [0.16 * S, 0.14 * S], [-0.08 * S, 0.14 * S]
    ];
    const corbelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(corbelPts, 0.16 * S, 0.010 * S, { axis: 'x', bevelSegments: 1 }));
    const corbelDist = L.capBodyW * 0.45;
    for (let i = 0; i < 4; i++) {
      const ang = i * Math.PI * 0.5;
      const corbel = markNamedPart(makeMesh(`pillar_corbel_${i + 1}`, corbelGeo, matBronze));
      corbel.position.set(Math.sin(ang) * corbelDist, capMidY, Math.cos(ang) * corbelDist);
      corbel.rotation.y = ang;
      animGroup.add(corbel);
    }
    corbelGeo.dispose();
  } else if (capitalStyle === 'horned_anvil') {
    const hornPts = [
      [-0.08 * S, -0.12 * S], [0.08 * S, -0.12 * S], [0.22 * S, 0.02 * S],
      [0.26 * S, 0.18 * S], [0.16 * S, 0.22 * S], [0.08 * S, 0.10 * S],
      [-0.08 * S, 0.10 * S]
    ];
    const hornGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hornPts, 0.12 * S, 0.012 * S, { axis: 'x', bevelSegments: 1 }));
    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.15 * S, 0.18 * S, 0.06 * S, 0.010 * S, 1, 2.6));
    const hornDist = L.capBodyW * 0.46;
    for (let i = 0; i < 4; i++) {
      const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
      const horn = markNamedPart(makeMesh(`pillar_anvil_horn_${i + 1}`, hornGeo, matBronze));
      horn.position.set(Math.sin(ang) * hornDist, capMidY + 0.04 * S, Math.cos(ang) * hornDist);
      horn.rotation.y = ang;
      animGroup.add(horn);

      const clampStrap = makeMesh(`pillar_horn_clamp_${i + 1}`, clampGeo, matIron);
      clampStrap.position.set(Math.sin(ang) * (hornDist - 0.04 * S), capMidY - 0.02 * S, Math.cos(ang) * (hornDist - 0.04 * S));
      clampStrap.rotation.y = ang;
      animGroup.add(clampStrap);
    }
    hornGeo.dispose();
    clampGeo.dispose();
  } else {
    const studGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.11 * S, 0.045 * S, 0.010 * S, 1, 2.6));
    const studDist = L.capAbacusW * 0.48;
    for (let i = 0; i < 4; i++) {
      const ang = i * Math.PI * 0.5;
      const stud = makeMesh(`pillar_abacus_stud_${i + 1}`, studGeo, matIron);
      stud.position.set(Math.sin(ang) * studDist, L.shaftTopY + L.capNeckH + L.capBodyH + L.capAbacusH * 0.5, Math.cos(ang) * studDist);
      stud.rotation.y = ang;
      animGroup.add(stud);
    }
    studGeo.dispose();
  }

  // ---- 4. Twin Forged Iron Side Braziers (Structure Knob: hasBraziers) ----
  if (hasBraziers) {
    const brazierY = L.shaftBotY + L.shaftH * 0.58;
    const brazierOutX = L.shaftW * 0.5 + 0.26 * S;
    const bowlProfile = [
      [0, -0.09 * S],
      [0.055 * S, -0.08 * S],
      [0.105 * S, -0.03 * S],
      [L.rBowl, 0.055 * S],
      [L.rBowl - 0.022 * S, 0.060 * S],
      [0.085 * S, -0.015 * S],
      [0, -0.025 * S]
    ];
    const bowlGeo = bakeConvexEdgeHighlight(makeLatheProfile(bowlProfile, 8));
    const rimGeo = new THREE.TorusGeometry(L.rRim, 0.018 * S, 8, 12);
    const backplateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.045 * S, 0.34 * S, 0.16 * S, 0.010 * S, 1, 2.6));
    const coalBedGeo = makeSmoothBlob(L.rBowl * 0.72, { wSeg: 10, hSeg: 7, amp: 0.12, freq: 3.4, scaleX: 1.0, scaleY: 0.42, scaleZ: 1.0, seed: 19 });
    const coalShardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.038 * S, 0)));

    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      const wallX = sgn * (L.shaftW * 0.5 + 0.012 * S);
      const bx = sgn * brazierOutX;

      const plate = markNamedPart(makeMesh(`brazier_plate_${tag}`, backplateGeo, matIron));
      plate.position.set(wallX, brazierY - 0.04 * S, 0);
      animGroup.add(plate);

      makeStrutBetween(
        `brazier_arm_upper_${tag}`,
        [wallX, brazierY + 0.04 * S, 0],
        [bx, brazierY - 0.01 * S, 0],
        [0.022 * S, 0.018 * S],
        matIron,
        { embed: 0.020 * S, radialSeg: 6, parent: animGroup }
      );
      makeStrutBetween(
        `brazier_arm_brace_${tag}`,
        [wallX, brazierY - 0.16 * S, 0],
        [bx - sgn * 0.02 * S, brazierY - 0.055 * S, 0],
        [0.020 * S, 0.016 * S],
        matIron,
        { embed: 0.020 * S, radialSeg: 6, parent: animGroup }
      );

      const bowl = markNamedPart(makeMesh(`brazier_bowl_${tag}`, bowlGeo, matIron));
      bowl.position.set(bx, brazierY, 0);
      animGroup.add(bowl);

      const rim = makeMesh(`brazier_rim_${tag}`, rimGeo, matBronze);
      rim.rotation.x = Math.PI * 0.5;
      rim.position.set(bx, brazierY + 0.052 * S, 0);
      animGroup.add(rim);

      const bed = makeMesh(`brazier_embers_${tag}`, coalBedGeo, matEmber, false);
      bed.position.set(bx, brazierY + 0.032 * S, 0);
      animGroup.add(bed);

      for (const [ci, ox, oy, oz] of [[1, 0.03, 0.068, 0.02], [2, -0.03, 0.072, -0.025], [3, 0.0, 0.088, 0.0]]) {
        const shard = makeMesh(`brazier_flame_${tag}_${ci}`, coalShardGeo, matEmber, false);
        shard.position.set(bx + ox * S, brazierY + oy * S, oz * S);
        shard.rotation.set(0.35 * ci, 0.8 * ci, 0.25 * ci);
        animGroup.add(shard);
      }
    }

    bowlGeo.dispose();
    rimGeo.dispose();
    backplateGeo.dispose();
    coalBedGeo.dispose();
    coalShardGeo.dispose();
  }

  // ---- 5. Standard Sockets & Analytical Collider ----
  addSocket('top_stack', animGroup, [0, L.H, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('wall_mount_f', animGroup, [0, L.shaftBotY + L.shaftH * 0.5, L.shaftW * 0.5 + 0.038 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('wall_mount_b', animGroup, [0, L.shaftBotY + L.shaftH * 0.5, -(L.shaftW * 0.5 + 0.038 * S)], [0, Math.PI, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_dwarven_pillar',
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
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}