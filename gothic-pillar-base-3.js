// Asset: gothic_pillar_base | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center
// Stepped gothic plinth, recessed lancet niches, diagonal buttresses, and clustered column collar.

export const meta = {
  id: 'gothic_pillar_base',
  name: 'Gothic Pillar Base',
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
  affordances: ['placeable_floor', 'stackable_top', 'gothic_architecture', 'customizable_colorway'],
  sceneTags: ['gothic', 'pillar', 'column', 'base', 'plinth', 'dungeon', 'cathedral', 'stone', 'fantasy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center collar for stacking a gothic column shaft, statue, brazier, or relic',
    wall_mount: 'Front recessed gothic lancet niche for mounting torches, crests, or arcane relics'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cathedral_slate',
      options: ['cathedral_slate', 'obsidian_crypt', 'weathered_limestone']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    plinthHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.16,
      min: 0.88,
      max: 1.46,
      step: 0.06
    },
    hasCornerButtresses: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasRuneSconces: {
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
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Cathedral Pillar Base',
      values: { colorway: 'cathedral_slate', accentColor: '', plinthHeight: 1.16, hasCornerButtresses: true, hasRuneSconces: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Low Crypt Pedestal',
      values: { colorway: 'obsidian_crypt', accentColor: '', plinthHeight: 0.88, hasCornerButtresses: false, hasRuneSconces: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Nave Pier Base',
      values: { colorway: 'weathered_limestone', accentColor: '', plinthHeight: 1.46, hasCornerButtresses: true, hasRuneSconces: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Lit Obsidian Sanctum',
      values: { colorway: 'obsidian_crypt', accentColor: '#FF9E2C', plinthHeight: 1.22, hasCornerButtresses: true, hasRuneSconces: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Ruined Abbey Plinth',
      values: { colorway: 'weathered_limestone', accentColor: '#00E5FF', plinthHeight: 1.04, hasCornerButtresses: true, hasRuneSconces: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'gothic_pillar_shaft',
    'gothic_pointed_archway',
    'cathedral_iron_brazier',
    'carved_stone_gargoyle'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, rand, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cathedral_slate', 'obsidian_crypt', 'weathered_limestone'], 'cathedral_slate');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const plinthHeight = clamp(options.plinthHeight, 0.88, 1.46, 1.16);
  const hasCornerButtresses = options.hasCornerButtresses !== undefined ? Boolean(options.hasCornerButtresses) : true;
  const hasRuneSconces = options.hasRuneSconces !== undefined ? Boolean(options.hasRuneSconces) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, plinthHeight, hasCornerButtresses, hasRuneSconces, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    cathedral_slate:     { stone: '#6E7784', trim: '#505864', darkStone: '#434A55', iron: '#323842', brass: '#C89A4B', rune: '#FF9E2C' },
    obsidian_crypt:      { stone: '#4B505C', trim: '#363B46', darkStone: '#2B2F39', iron: '#282E38', brass: '#B68A4C', rune: '#00E5FF' },
    weathered_limestone: { stone: '#A99F8D', trim: '#827868', darkStone: '#6E6557', iron: '#3B3F46', brass: '#D4A24C', rune: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.cathedral_slate;
  const runeHex = resolveHex(accentColor, pal.rune);

  const S = scaleVal;
  const totalH = plinthHeight * S;
  const footW = 1.16 * S;
  const footH = 0.16 * S;
  const moldH = 0.14 * S;
  const collarH = 0.19 * S;
  const stubH = 0.24 * S;
  const dadoH = Math.max(0.30 * S, totalH - footH - moldH - collarH - stubH);
  const dadoW = 0.78 * S;
  const dadoBaseY = footH + moldH;
  const dadoCenterY = dadoBaseY + dadoH * 0.5;
  const collarBaseY = dadoBaseY + dadoH;
  const stubBaseY = collarBaseY + collarH;
  const topY = stubBaseY + stubH;

  const L = strictLayout({
    S, totalH, footW, footH, moldH, dadoH, dadoW, dadoBaseY, dadoCenterY,
    collarH, collarBaseY, stubH, stubBaseY, topY,
    rPlinthBot: 0.52 * S,
    rPlinthTop: 0.43 * S,
    rCollarBot: 0.44 * S,
    rCollarTop: 0.34 * S,
    rShaft: 0.27 * S,
    rColonnette: 0.088 * S,
    rFlame: 0.032 * S,
    nicheW: 0.44 * S,
    nicheH: Math.min(dadoH * 0.74, 0.44 * S),
    nicheD: 0.072 * S,
    buttressOut: 0.25 * S
  });

  const matStone = makeMat('mat_gothic_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_gothic_trim', 'stone_mineral', {
    color: pal.trim, roughness: 0.82, metalness: 0.04, weathering: roleProfile.weatheringPreset
  });
  const matDarkStone = makeMat('mat_gothic_dark', 'stone_mineral', {
    color: pal.darkStone, roughness: 0.90, metalness: 0.02
  });
  const matIron = makeMat('mat_gothic_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_gothic_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matRune = makeMat('mat_gothic_rune', 'emissive_core', {
    color: runeHex, roughness: 0.12, metalness: 0.10,
    emissive: runeHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
    dayEmissive: runeHex, dayEmissiveIntensity: 0.24,
    nightEmissive: runeHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cathedral_slate;
    const r = rHex(applied.accentColor, p.rune);
    if (matByName.mat_gothic_stone) matByName.mat_gothic_stone.color.set(p.stone);
    if (matByName.mat_gothic_trim) matByName.mat_gothic_trim.color.set(p.trim);
    if (matByName.mat_gothic_dark) matByName.mat_gothic_dark.color.set(p.darkStone);
    if (matByName.mat_gothic_iron) matByName.mat_gothic_iron.color.set(p.iron);
    if (matByName.mat_gothic_brass) matByName.mat_gothic_brass.color.set(p.brass);
    if (matByName.mat_gothic_rune) {
      matByName.mat_gothic_rune.color.set(r);
      setDayEmissive(matByName.mat_gothic_rune, r, 0.24);
      setNightEmissive(matByName.mat_gothic_rune, r, 1.55);
    }
  });

  // 1. Primary Sub-Plinth Footing & Chiseled Corner Quoins
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.footW, L.footH, L.footW, 0.018 * S, { segments: 2, smoothness: 2.45, taper: 0.96 }));
  const footMesh = markNamedPart(makeMesh('plinth_footing', footGeo, matTrim));
  footMesh.position.set(0, L.footH * 0.5, 0);
  animGroup.add(footMesh);
  footGeo.dispose();

  const quoinGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, L.footH * 0.82, 0.12 * S, 0.012 * S, 1, 2.5));
  const quoinSlots = [
    [-0.36, L.footW * 0.5 - 0.032, 0],
    [0.36, -L.footW * 0.5 + 0.032, Math.PI],
    [L.footW * 0.5 - 0.032, 0.34, Math.PI * 0.5],
    [-L.footW * 0.5 + 0.032, -0.34, -Math.PI * 0.5]
  ];
  for (let i = 0; i < quoinSlots.length; i++) {
    const q = makeMesh(`footing_quoin_${i + 1}`, quoinGeo, matDarkStone);
    const tilt = (rand() - 0.5) * 0.04;
    q.position.set(quoinSlots[i][0] * (i < 2 ? S : 1), L.footH * 0.44, quoinSlots[i][1] * (i >= 2 ? S : 1));
    q.rotation.set(0, quoinSlots[i][2] + tilt, 0);
    animGroup.add(q);
  }
  quoinGeo.dispose();

  // 2. Stepped Octagonal Chamfer Plinth Molding (Watertight Lathe)
  const moldGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rPlinthBot, 0],
    [L.rPlinthBot, L.moldH * 0.34],
    [L.rPlinthBot * 0.92, L.moldH * 0.56],
    [L.rPlinthTop * 1.04, L.moldH * 0.78],
    [L.rPlinthTop, L.moldH + 0.014 * S],
    [0, L.moldH + 0.014 * S]
  ], 8, null, 38));
  const moldMesh = markNamedPart(makeMesh('plinth_chamfer_molding', moldGeo, matStone));
  moldMesh.position.set(0, L.footH - 0.012 * S, 0);
  moldMesh.rotation.y = Math.PI / 8;
  animGroup.add(moldMesh);
  moldGeo.dispose();

  // 3. Central Dado Pedestal Block
  const dadoGeo = makeRoundedBox(L.dadoW, L.dadoH + 0.024 * S, L.dadoW, 0.016 * S, { segments: 2, smoothness: 2.5, taper: 0.97 });
  const dadoMesh = markNamedPart(makeMesh('dado_core', dadoGeo, matStone));
  dadoMesh.position.set(0, L.dadoCenterY, 0);
  animGroup.add(dadoMesh);
  dadoGeo.dispose();

  // 4. Four Cardinal Recessed Gothic Lancet Niches + Hood Moldings + Keystones
  const archW = L.nicheW * 0.54;
  const archH = 0.11 * S;
  const archGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-archW, 0], [archW, 0], [archW * 0.76, archH * 0.58], [0, archH], [-archW * 0.76, archH * 0.58]
  ], 0.068 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 1 }));
  const keyGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.036 * S, 0.048 * S], [0.036 * S, 0.048 * S], [0.024 * S, -0.044 * S], [-0.024 * S, -0.044 * S]
  ], 0.036 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }));

  const cardinalFaces = [
    { tag: 'f', face: '+z', dir: [0, 0, 1], rotY: 0 },
    { tag: 'b', face: '-z', dir: [0, 0, -1], rotY: Math.PI },
    { tag: 'l', face: '+x', dir: [1, 0, 0], rotY: Math.PI * 0.5 },
    { tag: 'r', face: '-x', dir: [-1, 0, 0], rotY: -Math.PI * 0.5 }
  ];
  let frontNicheMesh = null;
  let backNicheMesh = null;
  const nicheOffsetOut = L.dadoW * 0.5 + 0.014 * S;

  for (const cf of cardinalFaces) {
    const isX = cf.face === '+x' || cf.face === '-x';
    const pw = isX ? L.nicheD : L.nicheW;
    const pd = isX ? L.nicheW : L.nicheD;
    const panelGeo = makeRecessedPanel(pw, L.nicheH, pd, 0.046 * S, 0.040 * S, 0.008 * S, { upAxis: cf.face });
    const panel = markNamedPart(makeMesh(`dado_niche_${cf.tag}`, panelGeo, matTrim));
    panel.position.set(cf.dir[0] * nicheOffsetOut, L.dadoCenterY - 0.018 * S, cf.dir[2] * nicheOffsetOut);
    animGroup.add(panel);
    panelGeo.dispose();

    if (cf.tag === 'f') frontNicheMesh = panel;
    if (cf.tag === 'b') backNicheMesh = panel;

    const arch = makeMesh(`niche_arch_${cf.tag}`, archGeo, matTrim);
    arch.position.set(
      cf.dir[0] * (nicheOffsetOut + 0.008 * S),
      L.dadoCenterY - 0.018 * S + L.nicheH * 0.5 - 0.016 * S,
      cf.dir[2] * (nicheOffsetOut + 0.008 * S)
    );
    arch.rotation.y = cf.rotY;
    animGroup.add(arch);

    const key = makeMesh(`niche_keystone_${cf.tag}`, keyGeo, matDarkStone);
    key.position.set(
      cf.dir[0] * (nicheOffsetOut + 0.036 * S),
      L.dadoCenterY - 0.018 * S + L.nicheH * 0.5 + archH * 0.54,
      cf.dir[2] * (nicheOffsetOut + 0.036 * S)
    );
    key.rotation.y = cf.rotY;
    animGroup.add(key);
  }
  archGeo.dispose();
  keyGeo.dispose();

  // Front Heraldic Relief Decal & Back Mason Seal Decal
  const matHeraldryDecal = makeCanvasDecal('mat_gothic_heraldry_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
      bgColor: '#3A404B', primaryColor: '#C89A4B', accentColor: '#E6D6B8'
    });
  }, { width: 256, height: 256, roughness: 0.52, metalness: 0.22 });

  if (frontNicheMesh) {
    mountSurfaceDecal('gothic_front_heraldry', frontNicheMesh, matHeraldryDecal, [L.nicheW * 0.64, L.nicheH * 0.68], {
      face: '+z', insideRecess: true, recessDepth: 0.040 * S, surfaceOffset: 0.0045 * S, parent: animGroup
    });
  }

  const matMasonDecal = makeCanvasDecal('mat_gothic_mason_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#383E48';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9EA6B2';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 36);
    ctx2d.lineTo(w * 0.78, h * 0.5);
    ctx2d.lineTo(w * 0.5, h - 36);
    ctx2d.lineTo(w * 0.22, h * 0.5);
    ctx2d.closePath();
    ctx2d.stroke();
    ctx2d.fillStyle = '#C89A4B';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, 22, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, roughness: 0.66, metalness: 0.14 });

  if (backNicheMesh) {
    mountSurfaceDecal('gothic_back_seal', backNicheMesh, matMasonDecal, [L.nicheW * 0.62, L.nicheH * 0.66], {
      face: '-z', insideRecess: true, recessDepth: 0.040 * S, surfaceOffset: 0.0045 * S, parent: animGroup
    });
  }

  // 5. Upper Gothic Attic Torus & Scotia Collar (Watertight Lathe)
  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rCollarBot * 1.06, 0],
    [L.rCollarBot * 1.10, L.collarH * 0.22],
    [L.rCollarBot * 0.94, L.collarH * 0.42],
    [L.rCollarTop * 1.08, L.collarH * 0.58],
    [L.rCollarTop * 1.12, L.collarH * 0.78],
    [L.rCollarTop, L.collarH + 0.012 * S],
    [0, L.collarH + 0.012 * S]
  ], 16, null, 34));
  const collarMesh = markNamedPart(makeMesh('upper_torus_collar', collarGeo, matTrim));
  collarMesh.position.set(0, L.collarBaseY - 0.010 * S, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  // Forged Iron Tension Band & Domed Rivets
  const ironBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rCollarBot * 1.12, 0],
    [L.rCollarBot * 1.14, 0.046 * S],
    [L.rCollarBot * 1.11, 0.058 * S],
    [0, 0.058 * S]
  ], 8, null, 28));
  const ironBand = markNamedPart(makeMesh('iron_collar_band', ironBandGeo, matIron));
  ironBand.position.set(0, L.collarBaseY + 0.006 * S, 0);
  ironBand.rotation.y = Math.PI / 8;
  animGroup.add(ironBand);
  ironBandGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.016 * S, 8, 6);
  for (let i = 0; i < 8; i++) {
    const ang = (i * Math.PI) / 4;
    const rv = makeMesh(`iron_rivet_${i + 1}`, rivetGeo, matBrass);
    const rDist = L.rCollarBot * 1.05;
    rv.position.set(Math.sin(ang) * rDist, L.collarBaseY + 0.034 * S, Math.cos(ang) * rDist);
    animGroup.add(rv);
  }
  rivetGeo.dispose();

  // 6. Clustered Gothic Column Shaft Stub & Top Seating Medallion
  const shaftGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rShaft * 1.06, 0],
    [L.rShaft, L.stubH * 0.18],
    [L.rShaft * 0.98, L.stubH * 0.86],
    [L.rShaft * 1.03, L.stubH],
    [0, L.stubH]
  ], 8, null, 34));
  const shaftMesh = markNamedPart(makeMesh('shaft_core_stub', shaftGeo, matStone));
  shaftMesh.position.set(0, L.stubBaseY - 0.012 * S, 0);
  shaftMesh.rotation.y = Math.PI / 8;
  animGroup.add(shaftMesh);
  shaftGeo.dispose();

  const colGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rColonnette * 1.18, 0],
    [L.rColonnette * 0.96, L.stubH * 0.16],
    [L.rColonnette * 0.94, L.stubH * 0.84],
    [L.rColonnette * 1.12, L.stubH],
    [0, L.stubH]
  ], 10, null, 36));
  const colAngles = [0, Math.PI * 0.5, Math.PI, -Math.PI * 0.5];
  const colTags = ['f', 'l', 'b', 'r'];
  for (let i = 0; i < 4; i++) {
    const ang = colAngles[i];
    const col = markNamedPart(makeMesh(`engaged_colonnette_${colTags[i]}`, colGeo, matTrim));
    const dist = L.rShaft * 0.88;
    col.position.set(Math.sin(ang) * dist, L.stubBaseY - 0.010 * S, Math.cos(ang) * dist);
    animGroup.add(col);
  }
  colGeo.dispose();

  const seatRingGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.rShaft * 0.74, 0.022 * S, 8, 20));
  const seatRing = markNamedPart(makeMesh('shaft_seat_ring', seatRingGeo, matIron));
  seatRing.rotation.x = Math.PI * 0.5;
  seatRing.position.set(0, L.topY - 0.008 * S, 0);
  animGroup.add(seatRing);
  seatRingGeo.dispose();

  const dowelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rShaft * 0.42, 0], [L.rShaft * 0.36, 0.022 * S], [0, 0.022 * S]
  ], 8, null, 30));
  const dowelPlate = markNamedPart(makeMesh('top_dowel_plate', dowelGeo, matBrass));
  dowelPlate.position.set(0, L.topY - 0.014 * S, 0);
  animGroup.add(dowelPlate);
  dowelGeo.dispose();

  // 7. Structure Knob A: Four Diagonal Corner Buttress Spurs + Clamps
  const diagAngles = [
    { tag: 'fl', ang: Math.PI * 0.25 },
    { tag: 'fr', ang: -Math.PI * 0.25 },
    { tag: 'bl', ang: Math.PI * 0.75 },
    { tag: 'br', ang: -Math.PI * 0.75 }
  ];

  if (hasCornerButtresses) {
    const bH = L.moldH + L.dadoH * 0.86;
    const buttressGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [0, 0],
      [L.buttressOut, 0],
      [L.buttressOut, bH * 0.30],
      [L.buttressOut * 0.68, bH * 0.52],
      [L.buttressOut * 0.56, bH * 0.78],
      [0.02 * S, bH],
      [0, bH]
    ], 0.14 * S, 0.012 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 1 }));
    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.168 * S, 0.044 * S, 0.12 * S, 0.008 * S, 1, 2.8));

    for (const d of diagAngles) {
      const rStart = 0.44 * S;
      const bMesh = markNamedPart(makeMesh(`corner_buttress_${d.tag}`, buttressGeo, matTrim));
      bMesh.position.set(Math.sin(d.ang) * rStart, L.footH - 0.014 * S, Math.cos(d.ang) * rStart);
      bMesh.rotation.y = d.ang;
      animGroup.add(bMesh);

      const clampMesh = makeMesh(`buttress_clamp_${d.tag}`, clampGeo, matIron);
      const rClamp = rStart + L.buttressOut * 0.54;
      clampMesh.position.set(Math.sin(d.ang) * rClamp, L.footH + bH * 0.36, Math.cos(d.ang) * rClamp);
      clampMesh.rotation.y = d.ang;
      animGroup.add(clampMesh);
    }
    buttressGeo.dispose();
    clampGeo.dispose();
  }

  // 8. Structure Knob B: Four Corner Wrought-Iron Rune Sconces
  if (hasRuneSconces) {
    const cupGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [0.024 * S, 0], [0.048 * S, 0.056 * S], [0.056 * S, 0.072 * S], [0.036 * S, 0.072 * S], [0, 0.054 * S]
    ], 8, null, 32));
    const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rFlame, 0)));
    const rHost = hasCornerButtresses ? 0.52 * S : 0.49 * S;
    const rCup = rHost + 0.095 * S;
    const yHost = L.dadoBaseY + L.dadoH * 0.78;
    const yCup = yHost + 0.055 * S;

    for (const d of diagAngles) {
      const sx = Math.sin(d.ang);
      const sz = Math.cos(d.ang);
      makeStrutBetween(
        `sconce_arm_${d.tag}`,
        [sx * rHost, yHost, sz * rHost],
        [sx * rCup, yCup, sz * rCup],
        [0.016 * S, 0.013 * S],
        matIron,
        { embedA: 0.025 * S, embedB: 0.012 * S, radialSeg: 6, parent: animGroup }
      );

      const cup = markNamedPart(makeMesh(`sconce_cup_${d.tag}`, cupGeo, matBrass));
      cup.position.set(sx * rCup, yCup - 0.010 * S, sz * rCup);
      animGroup.add(cup);

      const crystal = makeMesh(`sconce_rune_${d.tag}`, crystalGeo, matRune, false);
      crystal.position.set(sx * rCup, yCup + 0.078 * S, sz * rCup);
      crystal.scale.set(0.85, 1.38, 0.85);
      crystal.rotation.y = d.ang;
      animGroup.add(crystal);
    }
    cupGeo.dispose();
    crystalGeo.dispose();
  }

  // 9. Sockets & Analytical Physics Collider
  addSocket('top_stack', animGroup, [0, L.topY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('wall_mount', animGroup, [0, L.dadoCenterY, L.dadoW * 0.5 + 0.024 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_gothic_pillar_base',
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