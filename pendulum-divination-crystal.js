// Asset: pendulum_divination_crystal | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Tabletop arcane divination stand with rune platter, keepsake drawer, arched brass arm, and swinging crystal pendulum.
export const meta = {
  id: 'pendulum_divination_crystal',
  name: 'Pendulum Divination Crystal',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.34,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_prop', 'openable_drawer', 'customizable_colorway'],
  sceneTags: ['dungeon', 'arcane', 'divination', 'crystal', 'pendulum', 'occult', 'alchemy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside the sliding velvet keepsake drawer for charms, keys, or tarot tokens',
    top_stack: 'Center of the engraved divination rune platter beneath the suspended crystal',
    slot_1: 'Lower point of the faceted divination crystal for arcane focus VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'amethyst_brass',
      options: ['amethyst_brass', 'moonstone_silver', 'obsidian_gold']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    standHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.62,
      min: 0.52,
      max: 0.78,
      step: 0.02
    },
    hasRitualAccents: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: 0.0,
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
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Amethyst & Brass Oracle',
      values: { colorway: 'amethyst_brass', accentColor: '', standHeight: 0.62, hasRitualAccents: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Travel Moonstone Stand',
      values: { colorway: 'moonstone_silver', accentColor: '', standHeight: 0.52, hasRitualAccents: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Obsidian Diviner',
      values: { colorway: 'obsidian_gold', accentColor: '', standHeight: 0.78, hasRitualAccents: true, openAmount: 0.7, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Midnight Seance Glow',
      values: { colorway: 'amethyst_brass', accentColor: '#00E5FF', standHeight: 0.66, hasRitualAccents: true, openAmount: 0.5, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Tall Minimalist Altar',
      values: { colorway: 'obsidian_gold', accentColor: '#FF9E2C', standHeight: 0.70, hasRitualAccents: false, openAmount: 0.4, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'arcane_tarot_deck',
    'alchemist_scrying_orb',
    'brass_ritual_candlestick',
    'carved_rune_tablet'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, makeBeveledExtrude, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['amethyst_brass', 'moonstone_silver', 'obsidian_gold'], 'amethyst_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const standHeight = clamp(options.standHeight, 0.52, 0.78, 0.62);
  const hasRitualAccents = options.hasRitualAccents !== undefined ? Boolean(options.hasRitualAccents) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, standHeight, hasRitualAccents, openAmount, nightMode, scale: scaleVal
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
    amethyst_brass:   { wood: '#5A3826', stone: '#363242', brass: '#D4A24C', iron: '#3A3D47', velvet: '#5C2348', crystal: '#B64DFF', wax: '#FFF2DC' },
    moonstone_silver: { wood: '#464E5E', stone: '#2D3748', brass: '#BCC7D6', iron: '#343C4A', velvet: '#243C66', crystal: '#5CE1E6', wax: '#EEF5FB' },
    obsidian_gold:    { wood: '#2B262B', stone: '#22242B', brass: '#E6B44C', iron: '#3A322C', velvet: '#6B1F2E', crystal: '#FF4B7D', wax: '#F7E7CE' }
  };
  const pal = PALETTES[colorway] || PALETTES.amethyst_brass;
  const crystalHex = resolveHex(accentColor, pal.crystal);

  const S = scaleVal;
  const baseW = 0.44 * S;
  const baseD = 0.44 * S;
  const baseH = 0.115 * S;
  const footH = 0.032 * S;
  const deckY = footH + baseH;
  const platterH = 0.024 * S;
  const platterTopY = deckY + platterH;
  const rPlatter = 0.175 * S;
  const rBezel = 0.184 * S;
  const drawerDepth = 0.17 * S;
  const drawerMaxSlide = 0.125 * S;
  const drawerW = baseW - 0.068 * S;
  const drawerH = baseH - 0.056 * S;
  const hookY = standHeight * S;
  const archBaseZ = -baseD * 0.36;
  const archPeakY = hookY + 0.068 * S;
  const dropSpan = hookY - platterTopY;
  const chainLen = dropSpan * 0.46;
  const crystalTopH = 0.044 * S;
  const crystalBotH = 0.088 * S;
  const rCrystal = 0.034 * S;
  const rFoot = 0.028 * S;
  const rCandle = 0.020 * S;

  const L = strictLayout({
    S, baseW, baseD, baseH, footH, deckY, platterH, platterTopY,
    rPlatter, rBezel, drawerDepth, drawerMaxSlide, drawerW, drawerH,
    hookY, archBaseZ, archPeakY, dropSpan, chainLen,
    crystalTopH, crystalBotH, rCrystal, rFoot, rCandle, hasRitualAccents
  });

  const smooth = roleProfile.smoothness || 2.35;
  const matWood = makeMat('mat_plinth_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.03, weathering: 'subtle'
  });
  const matStone = makeMat('mat_platter_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.82, metalness: 0.02
  });
  const matBrass = makeMat('mat_brass_frame', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_dark_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
  });
  const matVelvet = makeMat('mat_velvet_tray', 'cloth_accent', {
    color: pal.velvet, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matWax = makeMat('mat_wax_candle', 'primary_surface', {
    color: pal.wax, roughness: 0.58, metalness: 0.02
  });
  const matCrystal = makeMat('mat_crystal_core', 'emissive_core', {
    color: crystalHex, roughness: 0.10, metalness: 0.16,
    emissive: crystalHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
    dayEmissive: crystalHex, dayEmissiveIntensity: 0.28,
    nightEmissive: crystalHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matInnerCore = makeMat('mat_crystal_inner', 'emissive_core', {
    color: '#FFFFFF', roughness: 0.08, metalness: 0.08,
    emissive: crystalHex, emissiveIntensity: nightMode ? 1.85 : 0.45,
    dayEmissive: crystalHex, dayEmissiveIntensity: 0.45,
    nightEmissive: crystalHex, nightEmissiveIntensity: 1.85,
    nightUseAccent: true
  });
  const matFlame = makeMat('mat_candle_flame', 'emissive_core', {
    color: '#FF9E2C', roughness: 0.12, metalness: 0.0,
    emissive: '#FF9E2C', emissiveIntensity: nightMode ? 1.70 : 0.60,
    dayEmissive: '#FF9E2C', dayEmissiveIntensity: 0.60,
    nightEmissive: '#FF9E2C', nightEmissiveIntensity: 1.70
  });

  const matRuneDecal = makeCanvasDecal('mat_rune_board_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.46;
    ctx2d.fillStyle = '#241F30';
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.78, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.30, 0, Math.PI * 2);
    ctx2d.stroke();

    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * rad * 0.30, cy + Math.sin(a) * rad * 0.30);
      ctx2d.lineTo(cx + Math.cos(a) * rad * 0.78, cy + Math.sin(a) * rad * 0.78);
      ctx2d.stroke();
    }

    ctx2d.fillStyle = '#F5D38E';
    ctx2d.beginPath();
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4;
      const rPt = i % 2 === 0 ? rad * 0.24 : rad * 0.10;
      const px = cx + Math.cos(a) * rPt;
      const py = cy + Math.sin(a) * rPt;
      if (i === 0) ctx2d.moveTo(px, py);
      else ctx2d.lineTo(px, py);
    }
    ctx2d.closePath();
    ctx2d.fill();

    ctx2d.fillStyle = '#F5D38E';
    ctx2d.font = 'bold 34px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('YES', cx, cy - rad * 0.56, 110);
    ctx2d.fillText('NO', cx, cy + rad * 0.56, 110);
    ctx2d.font = 'bold 26px serif';
    ctx2d.fillText('WAIT', cx - rad * 0.54, cy, 90);
    ctx2d.fillText('SIGN', cx + rad * 0.54, cy, 90);

    for (let i = 0; i < 12; i++) {
      const a = (i * Math.PI) / 6;
      ctx2d.fillStyle = i % 3 === 0 ? '#F5D38E' : '#B68A3E';
      ctx2d.beginPath();
      ctx2d.arc(cx + Math.cos(a) * rad * 0.89, cy + Math.sin(a) * rad * 0.89, i % 3 === 0 ? 9 : 5, 0, Math.PI * 2);
      ctx2d.fill();
    }
  }, {
    size: 512,
    clipCircle: true,
    roughness: 0.42,
    metalness: 0.20,
    dayEmissive: crystalHex,
    dayEmissiveIntensity: 0.06,
    nightEmissive: crystalHex,
    nightEmissiveIntensity: 0.82,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.amethyst_brass;
    const cHex = rHex(applied.accentColor, p.crystal);
    if (matByName.mat_plinth_wood) matByName.mat_plinth_wood.color.set(p.wood);
    if (matByName.mat_platter_stone) matByName.mat_platter_stone.color.set(p.stone);
    if (matByName.mat_brass_frame) matByName.mat_brass_frame.color.set(p.brass);
    if (matByName.mat_dark_iron) matByName.mat_dark_iron.color.set(p.iron);
    if (matByName.mat_velvet_tray) matByName.mat_velvet_tray.color.set(p.velvet);
    if (matByName.mat_wax_candle) matByName.mat_wax_candle.color.set(p.wax);
    if (matByName.mat_crystal_core) {
      matByName.mat_crystal_core.color.set(cHex);
      setDayEmissive(matByName.mat_crystal_core, cHex, 0.28);
      setNightEmissive(matByName.mat_crystal_core, cHex, 1.55);
    }
    if (matByName.mat_crystal_inner) {
      setDayEmissive(matByName.mat_crystal_inner, cHex, 0.45);
      setNightEmissive(matByName.mat_crystal_inner, cHex, 1.85);
    }
    if (matByName.mat_rune_board_decal) {
      setDayEmissive(matByName.mat_rune_board_decal, cHex, 0.06);
      setNightEmissive(matByName.mat_rune_board_decal, cHex, 0.82);
    }
    if (matByName.mat_candle_flame) {
      setDayEmissive(matByName.mat_candle_flame, '#FF9E2C', 0.60);
      setNightEmissive(matByName.mat_candle_flame, '#FF9E2C', 1.70);
    }
  });

  // 1. Plinth base with recessed front drawer cavity (+Z)
  const plinthGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, 0.026 * S, L.drawerDepth, 0.012 * S, { face: '+z' });
  const plinthMesh = markNamedPart(makeMesh('plinth_body', plinthGeo, matWood));
  plinthMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0], [L.rFoot * 0.72, 0], [L.rFoot, L.footH * 0.45],
    [L.rFoot * 0.82, L.footH * 0.85], [L.rFoot * 0.95, L.footH], [0, L.footH]
  ], 12);
  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, L.baseH + 0.008 * S, 0.044 * S, 0.009 * S, 2, smooth));
  const rivetGeo = new THREE.SphereGeometry(0.008 * S, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matBrass);
      foot.position.set(sx * (L.baseW * 0.5 - 0.048 * S), 0, sz * (L.baseD * 0.5 - 0.048 * S));
      animGroup.add(foot);

      const bracket = makeMesh(`plinth_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerGeo, matBrass);
      bracket.position.set(sx * (L.baseW * 0.5 - 0.015 * S), L.footH + L.baseH * 0.5, sz * (L.baseD * 0.5 - 0.015 * S));
      animGroup.add(bracket);

      const rivet = makeMesh(`plinth_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matIron);
      rivet.position.set(sx * (L.baseW * 0.5 - 0.014 * S), L.footH + L.baseH * 0.78, sz * (L.baseD * 0.5 + 0.008 * S));
      animGroup.add(rivet);
    }

    const handleGeo = new THREE.TorusGeometry(0.026 * S, 0.006 * S, 8, 14);
    const handle = makeMesh(`plinth_handle_${sx > 0 ? 'l' : 'r'}`, handleGeo, matBrass);
    handle.rotation.y = Math.PI * 0.5;
    handle.position.set(sx * (L.baseW * 0.5 + 0.009 * S), L.footH + L.baseH * 0.5, 0);
    animGroup.add(handle);
    handleGeo.dispose();
  }
  footGeo.dispose(); cornerGeo.dispose(); rivetGeo.dispose();

  // Back-3/4 decorative brass medallion on rear plinth face (-Z)
  const backMedGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.045 * S, 0.024 * S], [0, 0.036 * S], [0.045 * S, 0.024 * S],
    [0.036 * S, -0.024 * S], [0, -0.036 * S], [-0.036 * S, -0.024 * S]
  ], 0.014 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }));
  const backMed = makeMesh('plinth_rear_medallion', backMedGeo, matBrass);
  backMed.position.set(0, L.footH + L.baseH * 0.5, -L.baseD * 0.5 - 0.005 * S);
  animGroup.add(backMed);
  backMedGeo.dispose();

  // 2. Stepped circular divination platter + brass bezel + 512px rune decal
  const platterGeo = makeLatheProfile([
    [0, 0], [L.rPlatter, 0], [L.rPlatter, L.platterH * 0.78],
    [L.rPlatter * 0.96, L.platterH], [0, L.platterH]
  ], 28);
  const platterMesh = markNamedPart(makeMesh('rune_platter_base', platterGeo, matStone));
  platterMesh.position.set(0, L.deckY - 0.004 * S, 0);
  animGroup.add(platterMesh);
  platterGeo.dispose();

  const bezelGeo = new THREE.TorusGeometry(L.rBezel * 0.96, 0.010 * S, 10, 32);
  const bezelMesh = markNamedPart(makeMesh('rune_platter_bezel', bezelGeo, matBrass));
  bezelMesh.rotation.x = Math.PI * 0.5;
  bezelMesh.position.set(0, L.deckY + L.platterH * 0.55, 0);
  animGroup.add(bezelMesh);
  bezelGeo.dispose();

  const glowRingGeo = new THREE.TorusGeometry(L.rPlatter * 0.88, 0.0035 * S, 8, 32);
  const glowRing = makeMesh('rune_platter_glow_ring', glowRingGeo, matCrystal, false);
  glowRing.rotation.x = Math.PI * 0.5;
  glowRing.position.set(0, L.platterTopY + 0.001 * S, 0);
  animGroup.add(glowRing);
  glowRingGeo.dispose();

  mountSurfaceDecal('rune_board_decal', platterMesh, matRuneDecal, [L.rPlatter * 1.72, L.rPlatter * 1.72], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 3. Prismatic sliding keepsake drawer (hinge_mechanism contract)
  const drawerPivot = markNamedPart(mountPivotAtLocal(
    'drawer_relic_pivot',
    animGroup,
    [0, L.footH + L.baseH * 0.5, L.baseD * 0.5 - L.drawerDepth * 0.5],
    {
      role: 'drawer_slide',
      kind: 'prismatic_slide',
      axes: ['z'],
      limitsMeters: { z: [0, L.drawerMaxSlide] },
      defaultOpenRatio: openAmount
    }
  ));
  const drawerOffset = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', {
    rot: [0, 0, 0],
    pos: [0, 0, openAmount * L.drawerMaxSlide]
  });

  const drawerBoxGeo = makeRecessedPanel(L.drawerW, L.drawerH, L.drawerDepth - 0.012 * S, 0.014 * S, L.drawerH * 0.68, 0.004 * S, { upAxis: '+y' });
  const drawerBox = markNamedPart(makeMesh('drawer_box_body', drawerBoxGeo, matWood));
  drawerOffset.add(drawerBox);
  drawerBoxGeo.dispose();

  const velvetGeo = makeRoundedBox(L.drawerW - 0.036 * S, 0.010 * S, L.drawerDepth - 0.044 * S, 0.003 * S, 1, 2.2);
  const velvetMesh = makeMesh('drawer_velvet_liner', velvetGeo, matVelvet);
  velvetMesh.position.set(0, -L.drawerH * 0.16, 0);
  drawerOffset.add(velvetMesh);
  velvetGeo.dispose();

  const drawerFrontGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.014 * S, L.drawerH + 0.008 * S, 0.018 * S, 0.006 * S, 2, smooth));
  const drawerFront = markNamedPart(makeMesh('drawer_front_panel', drawerFrontGeo, matWood));
  drawerFront.position.set(0, 0, L.drawerDepth * 0.5 - 0.002 * S);
  drawerOffset.add(drawerFront);
  drawerFrontGeo.dispose();

  const knobGeo = makeLatheProfile([
    [0, 0], [0.009 * S, 0], [0.006 * S, 0.012 * S],
    [0.015 * S, 0.020 * S], [0.012 * S, 0.028 * S], [0, 0.030 * S]
  ], 12);
  const drawerKnob = makeMesh('drawer_pull_knob', knobGeo, matBrass);
  drawerKnob.rotation.x = Math.PI * 0.5;
  drawerKnob.position.set(0, 0, L.drawerDepth * 0.5 + 0.005 * S);
  drawerOffset.add(drawerKnob);
  knobGeo.dispose();

  const runeTokenGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0)));
  const runeToken = makeMesh('drawer_rune_stone', runeTokenGeo, matCrystal, false);
  runeToken.scale.set(1.2, 0.55, 1.0);
  runeToken.position.set(0.042 * S, -L.drawerH * 0.02, 0.012 * S);
  drawerOffset.add(runeToken);
  runeTokenGeo.dispose();

  // 4. Sweeping arched brass suspension arm + rear scroll brace + crescent finial
  const flangeGeo = makeLatheProfile([
    [0, 0], [0.044 * S, 0], [0.040 * S, 0.014 * S],
    [0.026 * S, 0.026 * S], [0.020 * S, 0.042 * S], [0, 0.044 * S]
  ], 14);
  const archFlange = markNamedPart(makeMesh('arch_base_flange', flangeGeo, matBrass));
  archFlange.position.set(0, L.deckY - 0.008 * S, L.archBaseZ);
  animGroup.add(archFlange);
  flangeGeo.dispose();

  const archPts = [
    [0, L.deckY - 0.006 * S, L.archBaseZ],
    [0, L.deckY + (L.archPeakY - L.deckY) * 0.36, L.archBaseZ - 0.026 * S],
    [0, L.deckY + (L.archPeakY - L.deckY) * 0.78, L.archBaseZ - 0.012 * S],
    [0, L.archPeakY, L.archBaseZ * 0.44],
    [0, L.archPeakY - 0.008 * S, -0.028 * S],
    [0, L.hookY + 0.018 * S, 0]
  ];
  const archGeo = makeTaperedTube(archPts, [0.016 * S, 0.014 * S, 0.013 * S, 0.012 * S, 0.011 * S, 0.010 * S], 22, 10, {
    profile: 'd_trim', aspect: 1.15, normalHint: [0, 0, -1], capEnds: true
  });
  const archMesh = markNamedPart(makeMesh('arch_main_arm', archGeo, matBrass));
  animGroup.add(archMesh);
  archGeo.dispose();

  const backRibPts = [
    [0, L.deckY + 0.022 * S, L.archBaseZ - 0.014 * S],
    [0, L.deckY + (L.archPeakY - L.deckY) * 0.42, L.archBaseZ - 0.040 * S],
    [0, L.deckY + (L.archPeakY - L.deckY) * 0.76, L.archBaseZ - 0.024 * S]
  ];
  const backRibGeo = makeTaperedTube(backRibPts, [0.008 * S, 0.009 * S, 0.006 * S], 14, 8, { capEnds: true });
  const backRib = makeMesh('arch_back_rib', backRibGeo, matIron);
  animGroup.add(backRib);
  backRibGeo.dispose();

  const scrollPts = [
    [0, L.deckY + 0.006 * S, L.archBaseZ + 0.046 * S],
    [0, L.deckY + 0.056 * S, L.archBaseZ + 0.032 * S],
    [0, L.deckY + 0.115 * S, L.archBaseZ - 0.008 * S]
  ];
  const scrollGeo = makeTaperedTube(scrollPts, [0.007 * S, 0.006 * S, 0.007 * S], 12, 8, { capEnds: true });
  const scrollMesh = makeMesh('arch_scroll_brace', scrollGeo, matBrass);
  animGroup.add(scrollMesh);
  scrollGeo.dispose();

  const finialGeo = makeLatheProfile([
    [0, 0], [0.016 * S, 0.006 * S], [0.009 * S, 0.020 * S],
    [0.018 * S, 0.032 * S], [0.005 * S, 0.048 * S], [0, 0.054 * S]
  ], 10);
  const finial = markNamedPart(makeMesh('arch_crescent_finial', finialGeo, matBrass));
  finial.position.set(0, L.hookY + 0.018 * S, 0);
  animGroup.add(finial);
  finialGeo.dispose();

  const hangRingGeo = new THREE.TorusGeometry(0.015 * S, 0.004 * S, 8, 14);
  const hangRing = makeMesh('arch_suspension_ring', hangRingGeo, matBrass);
  hangRing.position.set(0, L.hookY + 0.005 * S, 0);
  animGroup.add(hangRing);
  hangRingGeo.dispose();

  // 5. Swinging pendulum rig (zeroed rest pose) + chain + faceted crystal core
  const pendulumPivot = markNamedPart(mountPivotAtLocal('pendulum_pivot', animGroup, [0, L.hookY, 0], {
    role: 'pendulum_swing',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-24, 24], z: [-24, 24] },
    idleMotion: { swayAmpDeg: 12, swayHz: 0.60 }
  }));
  const pendulumOffset = makeOffsetGroup(pendulumPivot, 'pendulum_swing_offset', {
    rot: [0, 0, openAmount * 0.26]
  });

  const linkCount = 7;
  const linkStep = L.chainLen / linkCount;
  const rLink = linkStep * 0.58;
  const linkGeo = new THREE.TorusGeometry(rLink, 0.0028 * S, 6, 10);
  for (let i = 0; i < linkCount; i++) {
    const link = makeMesh(`pendulum_chain_link_${i + 1}`, linkGeo, matBrass);
    link.scale.set(0.62, 1.24, 1.0);
    link.rotation.y = (i % 2) * (Math.PI * 0.5);
    link.position.set(0, -(i + 0.45) * linkStep, 0);
    pendulumOffset.add(link);
  }
  linkGeo.dispose();

  const capGeo = makeLatheProfile([
    [0, -0.022 * S], [L.rCrystal * 0.92, -0.018 * S], [L.rCrystal * 0.72, 0],
    [0.013 * S, 0.014 * S], [0.008 * S, 0.022 * S], [0, 0.024 * S]
  ], 6);
  const crownCap = markNamedPart(makeMesh('pendulum_crown_cap', bakeConvexEdgeHighlight(makeFaceted(capGeo)), matBrass));
  crownCap.position.set(0, -L.chainLen - 0.004 * S, 0);
  pendulumOffset.add(crownCap);

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', pendulumOffset, [0, -L.chainLen - L.crystalTopH, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 14, spinAxis: 'y' }
  }));

  const crystalRaw = makeLatheProfile([
    [0, -L.crystalBotH],
    [L.rCrystal * 0.56, -L.crystalBotH * 0.44],
    [L.rCrystal, 0],
    [L.rCrystal * 0.84, L.crystalTopH * 0.48],
    [0, L.crystalTopH]
  ], 6);
  const crystalMesh = markNamedPart(makeMesh('divination_crystal_outer', bakeConvexEdgeHighlight(makeFaceted(crystalRaw)), matCrystal, false));
  corePivot.add(crystalMesh);

  const innerShardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCrystal * 0.46, 0)));
  const innerShard = makeMesh('divination_crystal_inner', innerShardGeo, matInnerCore, false);
  innerShard.scale.set(0.82, 1.55, 0.82);
  innerShard.position.set(0, -0.014 * S, 0);
  corePivot.add(innerShard);
  innerShardGeo.dispose();

  const waistBandGeo = new THREE.TorusGeometry(L.rCrystal * 0.96, 0.0038 * S, 8, 6);
  const waistBand = makeMesh('pendulum_waist_collar', waistBandGeo, matBrass);
  waistBand.rotation.x = Math.PI * 0.5;
  waistBand.rotation.z = Math.PI / 6;
  corePivot.add(waistBand);
  waistBandGeo.dispose();

  const prongGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.006 * S, 0.036 * S, 0.008 * S, 0.002 * S, 1, 2.2));
  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI) / 2 + Math.PI / 4;
    const prong = makeMesh(`pendulum_prong_${i + 1}`, prongGeo, matBrass);
    prong.position.set(Math.cos(a) * L.rCrystal * 0.84, L.crystalTopH * 0.36, Math.sin(a) * L.rCrystal * 0.84);
    prong.rotation.y = -a;
    prong.rotation.z = 0.24;
    corePivot.add(prong);
  }
  prongGeo.dispose();

  // 6. Optional ritual accents (structure knob: twin corner votive candles + mini crystal clusters)
  if (L.hasRitualAccents) {
    const cupGeo = makeLatheProfile([
      [0, 0], [L.rCandle * 1.35, 0], [L.rCandle * 1.15, 0.012 * S],
      [L.rCandle * 1.42, 0.024 * S], [L.rCandle * 1.05, 0.024 * S], [0, 0.012 * S]
    ], 12);
    const waxGeo = makeLatheProfile([
      [0, 0], [L.rCandle * 0.86, 0], [L.rCandle * 0.82, 0.044 * S],
      [L.rCandle * 0.72, 0.052 * S], [0, 0.048 * S]
    ], 10);
    const flameGeo = makeLatheProfile([
      [0, 0], [0.006 * S, 0.006 * S], [0.004 * S, 0.016 * S], [0, 0.024 * S]
    ], 8);
    const miniShardGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
      [0, 0], [0.011 * S, 0], [0.010 * S, 0.034 * S], [0, 0.050 * S]
    ], 5)));

    for (const [idx, sx] of [-1, 1].entries()) {
      const cx = sx * (L.baseW * 0.5 - 0.052 * S);
      const cz = L.baseD * 0.5 - 0.052 * S;
      const cup = makeMesh(`candle_cup_${idx + 1}`, cupGeo, matBrass);
      cup.position.set(cx, L.deckY - 0.004 * S, cz);
      animGroup.add(cup);

      const wax = makeMesh(`candle_wax_${idx + 1}`, waxGeo, matWax);
      wax.position.set(cx, L.deckY + 0.008 * S, cz);
      animGroup.add(wax);

      const flame = makeMesh(`candle_flame_${idx + 1}`, flameGeo, matFlame, false);
      flame.position.set(cx, L.deckY + 0.056 * S, cz);
      animGroup.add(flame);

      const rx = sx * (L.baseW * 0.5 - 0.056 * S);
      const rz = -L.baseD * 0.5 + 0.056 * S;
      const shardA = makeMesh(`corner_crystal_main_${idx + 1}`, miniShardGeo, matCrystal, false);
      shardA.position.set(rx, L.deckY - 0.006 * S, rz);
      shardA.rotation.set(0.10, sx * 0.5, -sx * 0.14);
      animGroup.add(shardA);

      const shardB = makeMesh(`corner_crystal_sub_${idx + 1}`, miniShardGeo, matCrystal, false);
      shardB.scale.set(0.68, 0.65, 0.68);
      shardB.position.set(rx - sx * 0.014 * S, L.deckY - 0.006 * S, rz + 0.012 * S);
      shardB.rotation.set(-0.18, sx * 1.1, sx * 0.24);
      animGroup.add(shardB);
    }
    cupGeo.dispose(); waxGeo.dispose(); flameGeo.dispose(); miniShardGeo.dispose();
  }

  // 7. Standard sockets & analytical colliders
  addSocket('interior_socket', drawerOffset, [0, 0.005 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.platterTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', corePivot, [0, -L.crystalBotH, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_trail']
  });

  addAutoCollider([plinthMesh, platterMesh], {
    name: 'col_divination_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([archMesh, finial], {
    name: 'col_divination_arch',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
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