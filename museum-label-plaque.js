// Asset: museum_label_plaque | Pack: museum_gallery | OpenPoly3D V1.0 Recipe
// Blueprint: Museum Gallery Label Plaque Stand (ergonomic_furniture / static_diorama)
// Royal Curator Gilded pedestal stand with angled recessed plaque, reading lamp, and NFC audio tag

export const meta = {
  id: 'museum_label_plaque',
  name: 'Museum Label Plaque',
  pack: 'museum_gallery',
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
  affordances: ['placeable_floor', 'museum_signage', 'exhibit_info', 'customizable_colorway'],
  sceneTags: ['museum', 'gallery', 'plaque', 'label', 'exhibit', 'stand', 'brass', 'pedestal', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Front floor viewing anchor facing the angled exhibit plaque',
    top_stack: 'Upper center rim of the plaque frame for clip-on gallery markers or tags'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'mahogany_brass',
      options: ['mahogany_brass', 'obsidian_steel', 'ivory_marble']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    plaqueWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.48,
      min: 0.36,
      max: 0.68,
      step: 0.04
    },
    hasReadingLight: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasAudioTag: {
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
      min: 0.80,
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Curator Mahogany Stand',
      values: { colorway: 'mahogany_brass', accentColor: '', plaqueWidth: 0.48, hasReadingLight: true, hasAudioTag: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Minimalist Gallery Post',
      values: { colorway: 'obsidian_steel', accentColor: '', plaqueWidth: 0.36, hasReadingLight: false, hasAudioTag: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Marble Lectern',
      values: { colorway: 'ivory_marble', accentColor: '', plaqueWidth: 0.68, hasReadingLight: true, hasAudioTag: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'After-Hours Illuminated',
      values: { colorway: 'obsidian_steel', accentColor: '#FF9E2C', plaqueWidth: 0.52, hasReadingLight: true, hasAudioTag: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Marble Audio Plaque',
      values: { colorway: 'ivory_marble', accentColor: '#00E5FF', plaqueWidth: 0.60, hasReadingLight: false, hasAudioTag: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'museum_glass_vitrine',
    'velvet_stanchion_post',
    'gallery_marble_bench',
    'museum_audio_guide_dock'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeLatheProfile, makeBeveledExtrude, makeTaperedTube, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['mahogany_brass', 'obsidian_steel', 'ivory_marble'], 'mahogany_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const plaqueWidth = clamp(options.plaqueWidth, 0.36, 0.68, 0.48);
  const hasReadingLight = options.hasReadingLight !== undefined ? Boolean(options.hasReadingLight) : true;
  const hasAudioTag = options.hasAudioTag !== undefined ? Boolean(options.hasAudioTag) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, plaqueWidth, hasReadingLight, hasAudioTag, nightMode, scale: scaleVal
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
    mahogany_brass: {
      primary: '#6B3A26',
      column: '#363C46',
      metal: '#D4A24C',
      plinth: '#4B2A1C',
      cardBg: '#F6EEDF',
      cardInk: '#2B221B',
      rubber: '#282C33',
      glow: '#FF9E2C'
    },
    obsidian_steel: {
      primary: '#2C313A',
      column: '#23272F',
      metal: '#B8C4D0',
      plinth: '#1E2229',
      cardBg: '#EBF0F5',
      cardInk: '#1A2029',
      rubber: '#191C21',
      glow: '#00E5FF'
    },
    ivory_marble: {
      primary: '#E6DFD3',
      column: '#4A4E57',
      metal: '#CFA049',
      plinth: '#D4CBBC',
      cardBg: '#FAF6EE',
      cardInk: '#2E261E',
      rubber: '#343840',
      glow: '#FFBE55'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.mahogany_brass;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const pW = plaqueWidth * S;
  const pH = Math.max(0.28 * S, pW * 0.66);
  const pD = 0.042 * S;
  const footH = 0.018 * S;
  const baseH = 0.064 * S;
  const baseW = Math.max(0.32 * S, pW * 0.72);
  const baseD = 0.30 * S;
  const postH = 0.84 * S;
  const postBotY = footH + baseH;
  const postTopY = postBotY + postH;
  const headTiltRad = -0.62;
  const L = strictLayout({
    S,
    plaqueW: pW,
    plaqueH: pH,
    plaqueD: pD,
    innerW: pW - 0.056 * S,
    innerH: pH - 0.056 * S,
    footH,
    baseH,
    baseW,
    baseD,
    postH,
    postBotY,
    postTopY,
    rPostBot: 0.036 * S,
    rPostTop: 0.024 * S,
    rKnob: 0.018 * S,
    rAudioDisc: 0.044 * S,
    headTiltRad,
    headCenterY: postTopY + 0.048 * S,
    headCenterZ: 0.022 * S,
    smoothness: roleProfile.smoothness || 2.4
  });

  const isMarble = colorway === 'ivory_marble';
  const matPrimary = makeMat('mat_plaque_primary', isMarble ? 'stone_mineral' : 'wood_natural', {
    color: pal.primary,
    roughness: isMarble ? 0.64 : 0.72,
    metalness: 0.02,
    microKind: isMarble ? 'stone' : 'wood'
  });
  const matPlinth = makeMat('mat_plaque_plinth', isMarble ? 'stone_mineral' : 'wood_natural', {
    color: pal.plinth,
    roughness: isMarble ? 0.76 : 0.78,
    metalness: 0.02,
    microKind: isMarble ? 'stone' : 'wood'
  });
  const matColumn = makeMat('mat_plaque_column', 'secondary_trim', {
    color: pal.column,
    roughness: 0.44,
    metalness: 0.42,
    hdrMetalness: 0.78,
    microKind: 'metal'
  });
  const matMetal = makeMat('mat_plaque_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.92
  });
  const matRubber = makeMat('mat_plaque_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.88,
    metalness: 0.02,
    microKind: 'rubber'
  });
  const matCard = makeMat('mat_plaque_card', 'primary_surface', {
    color: pal.cardBg,
    roughness: 0.78,
    metalness: 0.0
  });
  const matGlass = makeMat('mat_plaque_glass', 'glass_clear', {
    color: '#DDF2FF',
    roughness: 0.09,
    metalness: 0.12,
    transparent: true,
    opacity: 0.20,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_plaque_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.06,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.60 : 0.20,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.20,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.60,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.mahogany_brass;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_plaque_primary) matByName.mat_plaque_primary.color.set(p.primary);
    if (matByName.mat_plaque_plinth) matByName.mat_plaque_plinth.color.set(p.plinth);
    if (matByName.mat_plaque_column) matByName.mat_plaque_column.color.set(p.column);
    if (matByName.mat_plaque_metal) matByName.mat_plaque_metal.color.set(p.metal);
    if (matByName.mat_plaque_rubber) matByName.mat_plaque_rubber.color.set(p.rubber);
    if (matByName.mat_plaque_card) matByName.mat_plaque_card.color.set(p.cardBg);
    if (matByName.mat_plaque_glow) {
      matByName.mat_plaque_glow.color.set(g);
      setDayEmissive(matByName.mat_plaque_glow, g, 0.20);
      setNightEmissive(matByName.mat_plaque_glow, g, 1.60);
    }
  });

  // 1. Weighted Pedestal Base & Rubber Leveling Feet
  const baseGroup = makeGroup('plaque_pedestal_group');
  animGroup.add(baseGroup);

  const footGeo = makeLatheProfile([
    [0, 0],
    [0.022 * S, 0],
    [0.024 * S, L.footH * 0.55],
    [0.020 * S, L.footH + 0.008 * S],
    [0, L.footH + 0.008 * S]
  ], 10);
  const studGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const fx = sx * (L.baseW * 0.5 - 0.044 * S);
      const fz = sz * (L.baseD * 0.5 - 0.044 * S);
      const foot = makeMesh(`plaque_foot_${tag}`, footGeo, matRubber);
      foot.position.set(fx, 0, fz);
      baseGroup.add(foot);

      const stud = makeMesh(`plaque_base_stud_${tag}`, studGeo, matMetal);
      stud.position.set(sx * (L.baseW * 0.40), L.footH + L.baseH - 0.002 * S, sz * (L.baseD * 0.38));
      baseGroup.add(stud);
    }
  }
  footGeo.dispose();
  studGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.014 * S, 2, L.smoothness, 0.92));
  const plinthMesh = markNamedPart(makeMesh('plaque_base_plinth', plinthGeo, matPlinth));
  plinthMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  baseGroup.add(plinthMesh);
  plinthGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.72, 0.022 * S, L.baseD * 0.72, 0.007 * S, 2, 2.5, 0.94));
  const collarMesh = markNamedPart(makeMesh('plaque_base_collar', collarGeo, matMetal));
  collarMesh.position.set(0, L.postBotY + 0.006 * S, 0);
  baseGroup.add(collarMesh);
  collarGeo.dispose();

  // 2. Turned Gallery Column & Rear Cable Channel
  const columnGeo = makeLatheProfile([
    [0, -0.012 * S],
    [L.rPostBot * 1.48, -0.012 * S],
    [L.rPostBot * 1.48, 0.022 * S],
    [L.rPostBot * 1.24, 0.046 * S],
    [L.rPostBot * 1.02, 0.075 * S],
    [L.rPostBot * 0.94, L.postH * 0.46],
    [L.rPostTop * 1.08, L.postH * 0.86],
    [L.rPostTop * 1.32, L.postH * 0.92],
    [L.rPostTop * 1.05, L.postH],
    [0, L.postH]
  ], 16);
  const columnMesh = markNamedPart(makeMesh('plaque_column_shaft', columnGeo, matColumn));
  columnMesh.position.set(0, L.postBotY, 0);
  baseGroup.add(columnMesh);
  columnGeo.dispose();

  const sleeveGeo = makeLatheProfile([
    [0, 0],
    [L.rPostBot * 1.12, 0],
    [L.rPostBot * 1.18, 0.018 * S],
    [L.rPostBot * 1.18, 0.056 * S],
    [L.rPostBot * 1.10, 0.074 * S],
    [0, 0.074 * S]
  ], 14);
  const sleeveMesh = markNamedPart(makeMesh('plaque_column_sleeve', sleeveGeo, matMetal));
  sleeveMesh.position.set(0, L.postBotY + L.postH * 0.44, 0);
  baseGroup.add(sleeveMesh);
  sleeveGeo.dispose();

  const cableChannelGeo = makeRoundedBox(0.016 * S, L.postH * 0.86, 0.018 * S, 0.005 * S, 1, 2.5);
  const cableChannel = markNamedPart(makeMesh('plaque_rear_cable_channel', cableChannelGeo, matRubber));
  cableChannel.position.set(0, L.postBotY + L.postH * 0.46, -L.rPostBot * 0.92);
  baseGroup.add(cableChannel);
  cableChannelGeo.dispose();

  const clipGeo = makeRoundedBox(0.028 * S, 0.014 * S, 0.024 * S, 0.004 * S, 1, 2.6);
  for (const [ci, frac] of [[1, 0.24], [2, 0.72]]) {
    const clip = makeMesh(`plaque_cable_clip_${ci}`, clipGeo, matMetal);
    clip.position.set(0, L.postBotY + L.postH * frac, -L.rPostBot * 0.94);
    baseGroup.add(clip);
  }
  clipGeo.dispose();

  // 3. Brass Tilt Yoke Cradle & Tension Knobs
  const yokeBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.030 * S, 0.068 * S, 0.008 * S, 2, 2.5));
  const yokeBase = markNamedPart(makeMesh('plaque_neck_yoke', yokeBaseGeo, matMetal));
  yokeBase.position.set(0, L.postTopY + 0.004 * S, 0.006 * S);
  baseGroup.add(yokeBase);
  yokeBaseGeo.dispose();

  const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.068 * S, 0.056 * S, 0.005 * S, 1, 2.5));
  const knobGeo = makeLatheProfile([
    [0, 0],
    [L.rKnob * 0.62, 0],
    [L.rKnob * 0.62, 0.012 * S],
    [L.rKnob, 0.016 * S],
    [L.rKnob, 0.028 * S],
    [L.rKnob * 0.76, 0.032 * S],
    [0, 0.032 * S]
  ], 12);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const cheek = makeMesh(`plaque_yoke_cheek_${tag}`, cheekGeo, matMetal);
    cheek.position.set(sgn * 0.044 * S, L.postTopY + 0.034 * S, 0.012 * S);
    baseGroup.add(cheek);

    const knob = makeMesh(`plaque_knob_${tag}`, knobGeo, matMetal);
    knob.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    knob.position.set(sgn * 0.050 * S, L.postTopY + 0.048 * S, 0.014 * S);
    baseGroup.add(knob);
  }
  cheekGeo.dispose();
  knobGeo.dispose();

  // 4. Angled Museum Plaque Reading Head
  const headGroup = makeGroup('plaque_head_group');
  headGroup.position.set(0, L.headCenterY, L.headCenterZ);
  headGroup.rotation.set(L.headTiltRad, 0, 0);
  animGroup.add(headGroup);

  const trayGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
    L.plaqueW, L.plaqueH, L.plaqueD,
    0.026 * S, 0.015 * S, 0.008 * S,
    { upAxis: '+z' }
  ));
  const trayMesh = markNamedPart(makeMesh('plaque_housing_tray', trayGeo, matPrimary));
  trayMesh.position.set(0, 0, 0);
  headGroup.add(trayMesh);
  trayGeo.dispose();

  const bezelGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
    L.plaqueW + 0.020 * S, L.plaqueH + 0.020 * S, L.plaqueD * 0.72,
    0.018 * S, 0.010 * S, 0.006 * S,
    { upAxis: '+z' }
  ));
  const bezelMesh = markNamedPart(makeMesh('plaque_brass_bezel', bezelGeo, matMetal));
  bezelMesh.position.set(0, 0, -0.004 * S);
  headGroup.add(bezelMesh);
  bezelGeo.dispose();

  const cardGeo = makeRoundedBox(L.innerW, L.innerH, 0.008 * S, 0.002 * S, 1, 2.5);
  const cardMesh = markNamedPart(makeMesh('plaque_backing_plate', cardGeo, matCard));
  cardMesh.position.set(0, 0, L.plaqueD * 0.5 - 0.015 * S + 0.004 * S);
  headGroup.add(cardMesh);
  cardGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_plaque_info_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.cardBg;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = pal.metal;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.strokeStyle = pal.cardInk;
    ctx2d.lineWidth = 1.5;
    ctx2d.strokeRect(24, 24, w - 48, h - 48);

    ctx2d.fillStyle = pal.metal;
    ctx2d.font = 'bold 20px serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('GALLERY IV  ·  EXHIBIT 042', 42, 64, w - 84);

    ctx2d.fillStyle = pal.cardInk;
    ctx2d.fillRect(42, 76, w - 84, 2);

    ctx2d.font = 'bold 34px serif';
    ctx2d.fillText('CELESTIAL ASTROLABE', 42, 126, w - 84);

    ctx2d.font = 'italic 22px serif';
    ctx2d.fillStyle = '#5A4A3A';
    ctx2d.fillText('c. 1580  |  Gilded Brass & Lapis Lazuli', 42, 162, w - 84);

    ctx2d.font = '19px sans-serif';
    ctx2d.fillStyle = pal.cardInk;
    ctx2d.fillText('Precision astronomical instrument used by', 42, 210, w - 84);
    ctx2d.fillText('royal navigators to chart meridian altitude', 42, 240, w - 84);
    ctx2d.fillText('and seasonal star positions across oceans.', 42, 270, w - 84);

    ctx2d.fillStyle = pal.metal;
    ctx2d.beginPath();
    ctx2d.arc(w - 72, h - 62, 22, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = pal.cardBg;
    ctx2d.font = 'bold 18px serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('IV', w - 72, h - 56, 36);

    ctx2d.fillStyle = pal.cardInk;
    ctx2d.textAlign = 'left';
    ctx2d.font = '15px monospace';
    ctx2d.fillText('ACC. NO. MG-1580-042B', 42, h - 54, w - 160);
  }, {
    width: 512,
    height: 384,
    roughness: 0.66,
    metalness: 0.04,
    transparent: false
  });

  mountSurfaceDecal('plaque_info_decal', cardMesh, matPlaqueDecal, [L.innerW * 0.94, L.innerH * 0.92], {
    face: '+z',
    surfaceOffset: 0.003 * S,
    parent: headGroup
  });

  const glassGeo = makeRoundedBox(L.innerW + 0.008 * S, L.innerH + 0.008 * S, 0.004 * S, 0.0015 * S, 1, 2.5);
  const glassMesh = markNamedPart(makeMesh('plaque_glass_cover', glassGeo, matGlass, false));
  glassMesh.position.set(0, 0, L.plaqueD * 0.5 - 0.002 * S);
  headGroup.add(glassMesh);
  glassGeo.dispose();

  const rosetteGeo = new THREE.SphereGeometry(0.008 * S, 8, 6);
  let rIdx = 0;
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      rIdx += 1;
      const ros = makeMesh(`plaque_rosette_${rIdx}`, rosetteGeo, matMetal);
      ros.scale.set(1, 1, 0.55);
      ros.position.set(sx * (L.plaqueW * 0.5 - 0.013 * S), sy * (L.plaqueH * 0.5 - 0.013 * S), L.plaqueD * 0.5 + 0.002 * S);
      headGroup.add(ros);
    }
  }
  rosetteGeo.dispose();

  // Rear Service Panel & Mounting Boss (BACK 3/4 Polish)
  const rearPlateGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
    L.plaqueW * 0.58, L.plaqueH * 0.54, 0.014 * S,
    0.016 * S, 0.007 * S, 0.004 * S,
    { upAxis: '+z' }
  ));
  const rearPlate = markNamedPart(makeMesh('plaque_rear_access_plate', rearPlateGeo, matColumn));
  rearPlate.rotation.y = Math.PI;
  rearPlate.position.set(0, 0, -L.plaqueD * 0.5 - 0.005 * S);
  headGroup.add(rearPlate);
  rearPlateGeo.dispose();

  const rearBossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.074 * S, 0.064 * S, 0.036 * S, 0.007 * S, 2, 2.5));
  const rearBoss = markNamedPart(makeMesh('plaque_rear_boss', rearBossGeo, matMetal));
  rearBoss.position.set(0, -0.012 * S, -L.plaqueD * 0.5 - 0.016 * S);
  headGroup.add(rearBoss);
  rearBossGeo.dispose();

  // 5. Structure Knob A: Curved Brass Picture-Light Canopy
  if (hasReadingLight) {
    const armSpanX = L.plaqueW * 0.28;
    const hoodY = L.plaqueH * 0.5 + 0.068 * S;
    const hoodZ = 0.072 * S;
    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      const armGeo = makeTaperedTube(
        [
          [sgn * armSpanX, L.plaqueH * 0.40, -L.plaqueD * 0.32],
          [sgn * armSpanX, L.plaqueH * 0.5 + 0.056 * S, -0.012 * S],
          [sgn * armSpanX, hoodY + 0.014 * S, hoodZ * 0.52],
          [sgn * armSpanX, hoodY, hoodZ]
        ],
        [0.007 * S, 0.006 * S, 0.0055 * S, 0.006 * S],
        14, 8
      );
      const armMesh = markNamedPart(makeMesh(`plaque_light_arm_${tag}`, armGeo, matMetal));
      headGroup.add(armMesh);
      armGeo.dispose();
    }

    const hoodW = L.plaqueW * 0.72;
    const rHood = 0.017 * S;
    const hoodGeo = makeLatheProfile([
      [0, -hoodW * 0.5],
      [rHood * 0.85, -hoodW * 0.5],
      [rHood, -hoodW * 0.44],
      [rHood, hoodW * 0.44],
      [rHood * 0.85, hoodW * 0.5],
      [0, hoodW * 0.5]
    ], 14);
    const hoodMesh = markNamedPart(makeMesh('plaque_light_hood', hoodGeo, matMetal));
    hoodMesh.rotation.z = Math.PI * 0.5;
    hoodMesh.position.set(0, hoodY, hoodZ);
    headGroup.add(hoodMesh);
    hoodGeo.dispose();

    const diffuserGeo = makeRoundedBox(hoodW * 0.86, 0.010 * S, 0.014 * S, 0.004 * S, 1, 2.4);
    const diffuser = markNamedPart(makeMesh('plaque_light_diffuser', diffuserGeo, matGlow, false));
    diffuser.position.set(0, hoodY - rHood * 0.72, hoodZ - 0.004 * S);
    headGroup.add(diffuser);
    diffuserGeo.dispose();
  }

  // 6. Structure Knob B: Audio-Guide NFC Medallion & Tactile Braille Strip
  if (hasAudioTag) {
    const brailleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plaqueW * 0.64, 0.016 * S, 0.010 * S, 0.003 * S, 1, 2.5));
    const brailleStrip = markNamedPart(makeMesh('plaque_braille_strip', brailleGeo, matMetal));
    brailleStrip.position.set(0, -L.plaqueH * 0.5 + 0.013 * S, L.plaqueD * 0.5 + 0.004 * S);
    headGroup.add(brailleStrip);
    brailleGeo.dispose();

    const discX = L.plaqueW * 0.5 + L.rAudioDisc + 0.020 * S;
    const discY = -L.plaqueH * 0.14;
    makeStrutBetween(
      'plaque_audio_arm',
      [L.plaqueW * 0.5 - 0.008 * S, discY, 0],
      [discX, discY, 0],
      0.009 * S,
      matMetal,
      { parent: headGroup, embed: 0.010 * S }
    );

    const discPts = [];
    for (let i = 0; i < 16; i += 1) {
      const a = (i / 16) * Math.PI * 2;
      discPts.push([Math.cos(a) * L.rAudioDisc, Math.sin(a) * L.rAudioDisc]);
    }
    const discGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(discPts, 0.016 * S, 0.004 * S, {
      axis: 'z',
      bevelSegments: 2
    }));
    const discMesh = markNamedPart(makeMesh('plaque_audio_disc', discGeo, matColumn));
    discMesh.position.set(discX, discY, 0);
    headGroup.add(discMesh);
    discGeo.dispose();

    const matAudioDecal = makeCanvasDecal('mat_plaque_audio_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = pal.column;
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = pal.metal;
      ctx2d.lineWidth = 10;
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
      ctx2d.stroke();

      ctx2d.strokeStyle = '#FFFFFF';
      ctx2d.lineWidth = 12;
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.48, w * 0.22, Math.PI, 0);
      ctx2d.stroke();
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.fillRect(w * 0.23, h * 0.46, w * 0.10, h * 0.20);
      ctx2d.fillRect(w * 0.67, h * 0.46, w * 0.10, h * 0.20);

      ctx2d.fillStyle = pal.metal;
      ctx2d.font = 'bold 28px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('042', w * 0.5, h * 0.80, w * 0.60);
    }, {
      width: 256,
      height: 256,
      roughness: 0.34,
      metalness: 0.12,
      clipCircle: true
    });

    mountSurfaceDecal('plaque_audio_icon', discMesh, matAudioDecal, [L.rAudioDisc * 1.72, L.rAudioDisc * 1.72], {
      face: '+z',
      shape: 'circle',
      surfaceOffset: 0.004 * S,
      parent: headGroup
    });

    const ledGeo = new THREE.SphereGeometry(0.007 * S, 8, 6);
    const ledMesh = makeMesh('plaque_audio_led', ledGeo, matGlow, false);
    ledMesh.position.set(discX, discY + L.rAudioDisc * 0.82, 0.008 * S);
    headGroup.add(ledMesh);
    ledGeo.dispose();
  }

  // 7. Sockets & Analytical Colliders
  addSocket('front_entry', animGroup, [0, 0, L.baseD * 0.5 + 0.18 * S], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('top_stack', headGroup, [0, L.plaqueH * 0.5 + 0.012 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(baseGroup, {
    name: 'col_plaque_pedestal',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(headGroup, {
    name: 'col_plaque_head',
    type: 'box',
    parentNode: headGroup,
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