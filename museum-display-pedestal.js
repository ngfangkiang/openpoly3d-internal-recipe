// Asset: museum_display_pedestal | Pack: museum_gallery | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture (#10) | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'museum_display_pedestal',
  name: 'Museum Display Pedestal',
  pack: 'museum_gallery',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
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
  affordances: ['placeable_floor', 'storage_display_case', 'openable_container', 'surface_placement', 'customizable_colorway'],
  sceneTags: ['museum', 'gallery', 'pedestal', 'vitrine', 'display_case', 'exhibit', 'furniture', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the plush velvet riser inside the vitrine for displaying relics or sculptures',
    tabletop_center: 'Upper plinth deck center for placing exhibits when the vitrine hood is omitted',
    top_stack: 'Top crown center of the closed vitrine hood for signage or small accent props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'royal_mahogany',
      options: ['royal_mahogany', 'carrara_marble', 'obsidian_gallery']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    pedestalWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.76,
      min: 0.58,
      max: 1.00,
      step: 0.06
    },
    hasVitrineHood: {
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
      min: 0.80,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Royal Mahogany Vitrine',
      values: { colorway: 'royal_mahogany', accentColor: '', pedestalWidth: 0.76, hasVitrineHood: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Marble Plinth',
      values: { colorway: 'carrara_marble', accentColor: '', pedestalWidth: 0.58, hasVitrineHood: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Obsidian Showcase',
      values: { colorway: 'obsidian_gallery', accentColor: '', pedestalWidth: 1.00, hasVitrineHood: true, openAmount: 0.6, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'After-Hours Gallery Glow',
      values: { colorway: 'royal_mahogany', accentColor: '#FF9E2C', pedestalWidth: 0.82, hasVitrineHood: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Marble Sculpture Stand',
      values: { colorway: 'carrara_marble', accentColor: '#00E5FF', pedestalWidth: 0.88, hasVitrineHood: false, openAmount: 0.5, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'gallery_velvet_stanchion',
    'museum_bench_tufted',
    'framed_classical_painting',
    'gallery_track_spotlight'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['royal_mahogany', 'carrara_marble', 'obsidian_gallery'], 'royal_mahogany');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const pedestalWidth = clamp(options.pedestalWidth, 0.58, 1.00, 0.76);
  const hasVitrineHood = options.hasVitrineHood !== undefined ? Boolean(options.hasVitrineHood) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, pedestalWidth, hasVitrineHood, openAmount, nightMode, scale: scaleVal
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
    royal_mahogany: {
      body: '#6B3A26',
      panel: '#542B1B',
      velvet: '#8F1D2C',
      brass: '#D8A94B',
      darkMetal: '#383C44',
      glass: '#BCE6F8',
      glow: '#FF9E2C'
    },
    carrara_marble: {
      body: '#E8E4DC',
      panel: '#D5CFC4',
      velvet: '#254C78',
      brass: '#C9A14A',
      darkMetal: '#484F5A',
      glass: '#C9ECF8',
      glow: '#FFF2B8'
    },
    obsidian_gallery: {
      body: '#2C313A',
      panel: '#22262E',
      velvet: '#1E5A4C',
      brass: '#C6CED8',
      darkMetal: '#1A1D23',
      glass: '#A9DCF2',
      glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.royal_mahogany;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const pedW = pedestalWidth * S;
  const pedD = pedestalWidth * 0.90 * S;
  const footH = 0.032 * S;
  const baseTier1H = 0.072 * S;
  const baseTier2H = 0.052 * S;
  const shaftH = 0.78 * S;
  const corniceTier1H = 0.048 * S;
  const corniceTier2H = 0.056 * S;
  const shaftBotY = footH + baseTier1H + baseTier2H;
  const shaftMidY = shaftBotY + shaftH * 0.5;
  const plinthTopY = shaftBotY + shaftH + corniceTier1H + corniceTier2H;
  const coreW = pedW - 0.044 * S;
  const coreD = pedD - 0.044 * S;
  const riserW = pedW * 0.62;
  const riserD = pedD * 0.60;
  const riserH = 0.072 * S;
  const riserTopY = plinthTopY + riserH + 0.016 * S;
  const vitrineW = pedW - 0.016 * S;
  const vitrineD = pedD - 0.016 * S;
  const vitrineH = 0.62 * S;
  const vitrineHingeY = plinthTopY + 0.010 * S;
  const vitrineHingeZ = -vitrineD * 0.5;

  const L = strictLayout({
    S, pedW, pedD, footH, baseTier1H, baseTier2H, shaftH,
    corniceTier1H, corniceTier2H, shaftBotY, shaftMidY, plinthTopY,
    coreW, coreD, riserW, riserD, riserH, riserTopY,
    vitrineW, vitrineD, vitrineH, vitrineHingeY, vitrineHingeZ,
    hasVitrineHood: hasVitrineHood ? 1 : 0
  });

  const smoothBody = roleProfile.smoothness || 2.38;
  const matBody = makeMat('mat_pedestal_body', 'wood_natural', {
    color: pal.body,
    roughness: colorway === 'carrara_marble' ? 0.64 : 0.74,
    metalness: 0.03,
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matPanel = makeMat('mat_pedestal_panel', 'secondary_trim', {
    color: pal.panel,
    roughness: 0.80,
    metalness: 0.02
  });
  const matVelvet = makeMat('mat_pedestal_velvet', 'cloth_accent', {
    color: pal.velvet,
    roughness: 0.88,
    metalness: 0.0,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matBrass = makeMat('mat_pedestal_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matDarkMetal = makeMat('mat_pedestal_dark_metal', 'metal_hardware', {
    color: pal.darkMetal,
    roughness: 0.36,
    metalness: 0.52,
    hdrMetalness: 0.84
  });
  const matGlass = makeMat('mat_pedestal_glass', 'glass_clear', {
    color: pal.glass,
    roughness: 0.10,
    metalness: 0.14,
    transparent: true,
    opacity: 0.28,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_pedestal_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.12,
    metalness: 0.08,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.50 : 0.22,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.50,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.royal_mahogany;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_pedestal_body) matByName.mat_pedestal_body.color.set(p.body);
    if (matByName.mat_pedestal_panel) matByName.mat_pedestal_panel.color.set(p.panel);
    if (matByName.mat_pedestal_velvet) matByName.mat_pedestal_velvet.color.set(p.velvet);
    if (matByName.mat_pedestal_brass) matByName.mat_pedestal_brass.color.set(p.brass);
    if (matByName.mat_pedestal_dark_metal) matByName.mat_pedestal_dark_metal.color.set(p.darkMetal);
    if (matByName.mat_pedestal_glass) matByName.mat_pedestal_glass.color.set(p.glass);
    if (matByName.mat_pedestal_glow) {
      matByName.mat_pedestal_glow.color.set(g);
      setDayEmissive(matByName.mat_pedestal_glow, g, 0.22);
      setNightEmissive(matByName.mat_pedestal_glow, g, 1.50);
    }
  });

  // 1. Stepped Plinth Base & Turned Brass Leveling Feet
  const footGeo = makeLatheProfile([
    [0, 0],
    [0.030 * S, 0],
    [0.036 * S, 0.012 * S],
    [0.026 * S, L.footH + 0.010 * S],
    [0, L.footH + 0.010 * S]
  ], 10);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`pedestal_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matBrass);
      foot.position.set(sx * (L.pedW * 0.5 - 0.04 * S), 0, sz * (L.pedD * 0.5 - 0.04 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const baseTier1 = markNamedPart(makeMesh(
    'pedestal_base_lower',
    makeRoundedBox(L.pedW + 0.088 * S, L.baseTier1H, L.pedD + 0.088 * S, 0.016 * S, 2, smoothBody),
    matBody
  ));
  baseTier1.position.set(0, L.footH + L.baseTier1H * 0.5, 0);

  const baseTier2 = makeMesh(
    'pedestal_base_upper',
    makeRoundedBox(L.pedW + 0.044 * S, L.baseTier2H + 0.008 * S, L.pedD + 0.044 * S, 0.014 * S, 2, smoothBody),
    matBody
  );
  baseTier2.position.set(0, L.footH + L.baseTier1H + L.baseTier2H * 0.5 - 0.004 * S, 0);
  animGroup.add(baseTier1, baseTier2);

  // 2. Core Shaft, Corner Pilasters & 3-Sided Wainscoting
  const shaftCore = markNamedPart(makeMesh(
    'pedestal_shaft_core',
    makeRoundedBox(L.coreW, L.shaftH + 0.016 * S, L.coreD, 0.012 * S, 2, 2.4),
    matBody
  ));
  shaftCore.position.set(0, L.shaftMidY, 0);
  animGroup.add(shaftCore);

  const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.shaftH + 0.004 * S, 0.056 * S, 0.010 * S, 2, 2.5));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const pil = makeMesh(`pedestal_pilaster_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pilasterGeo, matBody);
      pil.position.set(sx * (L.coreW * 0.5 - 0.006 * S), L.shaftMidY, sz * (L.coreD * 0.5 - 0.006 * S));
      animGroup.add(pil);
    }
  }
  pilasterGeo.dispose();

  const wainscotH = L.shaftH - 0.095 * S;
  const frontPanelGeo = makeRecessedPanel(L.coreW - 0.088 * S, wainscotH, 0.040 * S, 0.046 * S, 0.018 * S, 0.008 * S, { face: '+z' });
  const frontPanel = markNamedPart(makeMesh('pedestal_wainscot_front', frontPanelGeo, matPanel));
  frontPanel.position.set(0, L.shaftMidY, L.coreD * 0.5 + 0.014 * S);
  animGroup.add(frontPanel);
  frontPanelGeo.dispose();

  const sidePanelW = L.coreD - 0.088 * S;
  const sidePanelGeoL = makeRecessedPanel(0.040 * S, wainscotH, sidePanelW, 0.046 * S, 0.018 * S, 0.008 * S, { face: '+x' });
  const sidePanelL = makeMesh('pedestal_wainscot_l', sidePanelGeoL, matPanel);
  sidePanelL.position.set(L.coreW * 0.5 + 0.014 * S, L.shaftMidY, 0);
  const sidePanelGeoR = makeRecessedPanel(0.040 * S, wainscotH, sidePanelW, 0.046 * S, 0.018 * S, 0.008 * S, { face: '-x' });
  const sidePanelR = makeMesh('pedestal_wainscot_r', sidePanelGeoR, matPanel);
  sidePanelR.position.set(-(L.coreW * 0.5 + 0.014 * S), L.shaftMidY, 0);
  animGroup.add(sidePanelL, sidePanelR);
  sidePanelGeoL.dispose();
  sidePanelGeoR.dispose();

  // 3. Front Brass Museum Plaque (Strictly Proud of Wainscoting + 512px Decal)
  const plaqueW = Math.min(L.pedW * 0.48, 0.36 * S);
  const plaqueH = 0.14 * S;
  const plaqueFrameGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [
      [-plaqueW * 0.5, -plaqueH * 0.5],
      [plaqueW * 0.5, -plaqueH * 0.5],
      [plaqueW * 0.5, plaqueH * 0.5],
      [-plaqueW * 0.5, plaqueH * 0.5]
    ],
    0.018 * S,
    0.005 * S,
    { axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2 }
  ));
  const plaqueFrame = markNamedPart(makeMesh('pedestal_brass_plaque', plaqueFrameGeo, matBrass));
  mountOnBounds(plaqueFrame, frontPanel, '+z', 0.002 * S, [0, 0.14 * S, 0], animGroup);
  plaqueFrameGeo.dispose();

  const pinGeo = new THREE.SphereGeometry(0.007 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const pin = makeMesh(`plaque_pin_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, pinGeo, matDarkMetal);
      pin.position.set(
        plaqueFrame.position.x + sx * (plaqueW * 0.5 - 0.020 * S),
        plaqueFrame.position.y + sy * (plaqueH * 0.5 - 0.020 * S),
        plaqueFrame.position.z + 0.010 * S
      );
      animGroup.add(pin);
    }
  }
  pinGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_pedestal_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B2114';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E5BE66';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.strokeStyle = '#B88D38';
    ctx2d.lineWidth = 2;
    ctx2d.strokeRect(24, 24, w - 48, h - 48);
    ctx2d.fillStyle = '#F7E1A0';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.font = 'bold 42px Georgia, serif';
    ctx2d.fillText('ROYAL ARCHIVE', w * 0.5, h * 0.38, w - 76);
    ctx2d.fillStyle = '#DFC37E';
    ctx2d.font = '26px sans-serif';
    ctx2d.fillText('GALLERY EXHIBIT · NO. 042', w * 0.5, h * 0.68, w - 76);
  }, { width: 512, height: 256, roughness: 0.28, metalness: 0.42 });

  mountSurfaceDecal('pedestal_plaque_text', plaqueFrame, matPlaqueDecal, [plaqueW * 0.84, plaqueH * 0.76], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 4. Rear Curator Service Alcove (-Z) & Outward-Swinging Twin Service Doors
  const alcoveW = L.coreW - 0.096 * S;
  const alcoveH = wainscotH;
  const alcoveD = 0.074 * S;
  const alcoveRecess = 0.050 * S;
  const alcoveGeo = makeRecessedPanel(alcoveW, alcoveH, alcoveD, 0.036 * S, alcoveRecess, 0.008 * S, { face: '-z' });
  const rearAlcove = markNamedPart(makeMesh('pedestal_rear_alcove', alcoveGeo, matPanel));
  rearAlcove.position.set(0, L.shaftMidY, -(L.coreD * 0.5 + 0.026 * S));
  animGroup.add(rearAlcove);
  alcoveGeo.dispose();

  const innerBayW = alcoveW - 0.072 * S;
  const innerBayH = alcoveH - 0.072 * S;
  const alcoveBackZ = rearAlcove.position.z - alcoveD * 0.5 + alcoveRecess;
  const climateUnit = makeMesh('pedestal_climate_module', makeRoundedBox(innerBayW * 0.74, innerBayH * 0.34, 0.026 * S, 0.006 * S, 1, 2.5), matDarkMetal);
  climateUnit.position.set(0, L.shaftMidY + innerBayH * 0.16, alcoveBackZ - 0.013 * S);
  const climateLed = makeMesh('pedestal_climate_led', new THREE.SphereGeometry(0.010 * S, 8, 6), matGlow, false);
  climateLed.position.set(innerBayW * 0.22, L.shaftMidY + innerBayH * 0.22, alcoveBackZ - 0.026 * S);
  animGroup.add(climateUnit, climateLed);

  const louverGeo = makeRoundedBox(innerBayW * 0.72, 0.014 * S, 0.014 * S, 0.003 * S, 1, 2.5);
  for (let i = 0; i < 3; i++) {
    const lv = makeMesh(`pedestal_rear_louver_${i + 1}`, louverGeo, matDarkMetal);
    lv.position.set(0, L.shaftMidY - innerBayH * 0.14 - i * 0.038 * S, alcoveBackZ - 0.008 * S);
    animGroup.add(lv);
  }
  louverGeo.dispose();

  const rearFaceZ = rearAlcove.position.z - alcoveD * 0.5;
  const doorW = innerBayW * 0.49;
  const doorH = innerBayH - 0.008 * S;
  const doorThick = 0.020 * S;
  const rearDoorOpenRad = openAmount * 1.15;

  const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [innerBayW * 0.5, L.shaftMidY, rearFaceZ], {
    role: 'rear_service_door_l',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-110, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorLOff = makeOffsetGroup(doorLPivot, 'door_l_open_offset', { rot: [0, -rearDoorOpenRad, 0] });
  const doorLMesh = makeMesh('pedestal_rear_door_l', bakeConvexEdgeHighlight(makeRoundedBox(doorW, doorH, doorThick, 0.005 * S, 1, 2.5)), matBody);
  doorLMesh.position.set(-doorW * 0.5, 0, -doorThick * 0.5);
  const doorLPull = makeMesh('pedestal_rear_pull_l', makeRoundedBox(0.016 * S, 0.068 * S, 0.018 * S, 0.004 * S, 1, 2.5), matBrass);
  doorLPull.position.set(-doorW + 0.026 * S, 0, -doorThick - 0.008 * S);
  doorLOff.add(doorLMesh, doorLPull);

  const doorRPivot = markNamedPart(mountPivotAtLocal('door_r_pivot', animGroup, [-innerBayW * 0.5, L.shaftMidY, rearFaceZ], {
    role: 'rear_service_door_r',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [0, 110] },
    defaultOpenRatio: openAmount
  }));
  const doorROff = makeOffsetGroup(doorRPivot, 'door_r_open_offset', { rot: [0, rearDoorOpenRad, 0] });
  const doorRMesh = makeMesh('pedestal_rear_door_r', bakeConvexEdgeHighlight(makeRoundedBox(doorW, doorH, doorThick, 0.005 * S, 1, 2.5)), matBody);
  doorRMesh.position.set(doorW * 0.5, 0, -doorThick * 0.5);
  const doorRPull = makeMesh('pedestal_rear_pull_r', makeRoundedBox(0.016 * S, 0.068 * S, 0.018 * S, 0.004 * S, 1, 2.5), matBrass);
  doorRPull.position.set(doorW - 0.026 * S, 0, -doorThick - 0.008 * S);
  doorROff.add(doorRMesh, doorRPull);

  // 5. Stepped Upper Cornice, Velvet Display Riser & Corner Sensor Pods
  const cornice1 = makeMesh(
    'pedestal_cornice_lower',
    makeRoundedBox(L.pedW + 0.044 * S, L.corniceTier1H + 0.008 * S, L.pedD + 0.044 * S, 0.012 * S, 2, smoothBody),
    matBody
  );
  cornice1.position.set(0, L.shaftBotY + L.shaftH + L.corniceTier1H * 0.5, 0);

  const cornice2 = markNamedPart(makeMesh(
    'pedestal_cornice_top',
    makeRoundedBox(L.pedW + 0.092 * S, L.corniceTier2H, L.pedD + 0.092 * S, 0.014 * S, 2, smoothBody),
    matBody
  ));
  cornice2.position.set(0, L.plinthTopY - L.corniceTier2H * 0.5, 0);

  const deckBrassRim = makeMesh(
    'pedestal_deck_brass_trim',
    bakeConvexEdgeHighlight(makeRoundedBox(L.pedW + 0.024 * S, 0.014 * S, L.pedD + 0.024 * S, 0.005 * S, 1, 2.6)),
    matBrass
  );
  deckBrassRim.position.set(0, L.plinthTopY + 0.004 * S, 0);
  animGroup.add(cornice1, cornice2, deckBrassRim);

  const riserSkirt = makeMesh(
    'pedestal_riser_skirt',
    bakeConvexEdgeHighlight(makeRoundedBox(L.riserW + 0.028 * S, 0.024 * S, L.riserD + 0.028 * S, 0.006 * S, 2, 2.5)),
    matBrass
  );
  riserSkirt.position.set(0, L.plinthTopY + 0.012 * S, 0);

  const velvetRiser = markNamedPart(makeMesh(
    'pedestal_velvet_riser',
    makeRoundedBox(L.riserW, L.riserH, L.riserD, 0.018 * S, 2, 2.25),
    matVelvet
  ));
  velvetRiser.position.set(0, L.plinthTopY + L.riserH * 0.5 + 0.010 * S, 0);

  const velvetPad = makeMesh(
    'pedestal_velvet_cushion',
    makeRoundedBox(L.riserW * 0.78, 0.020 * S, L.riserD * 0.78, 0.009 * S, 2, 2.15),
    matVelvet
  );
  velvetPad.position.set(0, L.plinthTopY + L.riserH + 0.012 * S, 0);
  animGroup.add(riserSkirt, velvetRiser, velvetPad);

  const podGeo = makeLatheProfile([[0, 0], [0.016 * S, 0], [0.014 * S, 0.020 * S], [0.008 * S, 0.026 * S], [0, 0.026 * S]], 8);
  const podLedGeo = new THREE.SphereGeometry(0.006 * S, 8, 6);
  for (const sx of [-1, 1]) {
    const px = sx * (L.pedW * 0.5 + 0.022 * S);
    const pz = L.pedD * 0.5 + 0.022 * S;
    const pod = makeMesh(`pedestal_sensor_pod_${sx > 0 ? 'l' : 'r'}`, podGeo, matDarkMetal);
    pod.position.set(px, L.plinthTopY - 0.004 * S, pz);
    const podLed = makeMesh(`pedestal_sensor_led_${sx > 0 ? 'l' : 'r'}`, podLedGeo, matGlow, false);
    podLed.position.set(px, L.plinthTopY + 0.021 * S, pz);
    animGroup.add(pod, podLed);
  }
  podGeo.dispose();
  podLedGeo.dispose();

  // 6. Optional Articulated Glass Vitrine Hood (lid_pivot at Upper-Rear Rim)
  let topStackParent = animGroup;
  let topStackPos = [0, L.riserTopY, 0];

  if (hasVitrineHood) {
    const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.vitrineHingeY, L.vitrineHingeZ], {
      role: 'vitrine_hood_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-82, 0] },
      defaultOpenRatio: openAmount
    }));
    const lidOffset = makeOffsetGroup(lidPivot, 'vitrine_open_offset', { rot: [-openAmount * 1.15, 0, 0] });

    const hingeGeo = new THREE.CylinderGeometry(0.012 * S, 0.012 * S, 0.064 * S, 8);
    hingeGeo.rotateZ(Math.PI * 0.5);
    for (const sx of [-1, 1]) {
      const knuckle = makeMesh(`vitrine_hinge_knuckle_${sx > 0 ? 'l' : 'r'}`, hingeGeo, matBrass);
      knuckle.position.set(sx * L.vitrineW * 0.30, L.vitrineHingeY, L.vitrineHingeZ - 0.006 * S);
      animGroup.add(knuckle);
    }
    hingeGeo.dispose();

    const frameBarT = 0.024 * S;
    const vCenterZ = L.vitrineD * 0.5;
    const lowRailFB = bakeConvexEdgeHighlight(makeRoundedBox(L.vitrineW, frameBarT, frameBarT, 0.005 * S, 1, 2.6));
    const lowRailLR = bakeConvexEdgeHighlight(makeRoundedBox(frameBarT, frameBarT, L.vitrineD - frameBarT * 1.6, 0.005 * S, 1, 2.6));
    const lowFront = makeMesh('vitrine_frame_low_f', lowRailFB, matBrass);
    lowFront.position.set(0, frameBarT * 0.5, L.vitrineD - frameBarT * 0.5);
    const lowBack = makeMesh('vitrine_frame_low_b', lowRailFB, matBrass);
    lowBack.position.set(0, frameBarT * 0.5, frameBarT * 0.5);
    const lowLeft = makeMesh('vitrine_frame_low_l', lowRailLR, matBrass);
    lowLeft.position.set(L.vitrineW * 0.5 - frameBarT * 0.5, frameBarT * 0.5, vCenterZ);
    const lowRight = makeMesh('vitrine_frame_low_r', lowRailLR, matBrass);
    lowRight.position.set(-(L.vitrineW * 0.5 - frameBarT * 0.5), frameBarT * 0.5, vCenterZ);
    lidOffset.add(lowFront, lowBack, lowLeft, lowRight);
    lowRailFB.dispose();
    lowRailLR.dispose();

    const mullionGeo = bakeConvexEdgeHighlight(makeRoundedBox(frameBarT, L.vitrineH - frameBarT, frameBarT, 0.005 * S, 1, 2.6));
    for (const sx of [-1, 1]) {
      for (const sz of [0, 1]) {
        const mul = makeMesh(`vitrine_mullion_${sx > 0 ? 'l' : 'r'}_${sz === 1 ? 'f' : 'b'}`, mullionGeo, matBrass);
        mul.position.set(
          sx * (L.vitrineW * 0.5 - frameBarT * 0.5),
          L.vitrineH * 0.5,
          sz === 1 ? L.vitrineD - frameBarT * 0.5 : frameBarT * 0.5
        );
        lidOffset.add(mul);
      }
    }
    mullionGeo.dispose();

    const glassH = L.vitrineH - frameBarT * 1.4;
    const glassT = 0.008 * S;
    const glassFBGeo = makeRoundedBox(L.vitrineW - frameBarT * 2.1, glassH, glassT, 0.002 * S, 1, 2.8);
    const glassLRGeo = makeRoundedBox(glassT, glassH, L.vitrineD - frameBarT * 2.1, 0.002 * S, 1, 2.8);
    const glassFront = markNamedPart(makeMesh('vitrine_glass_front', glassFBGeo, matGlass, false));
    glassFront.position.set(0, L.vitrineH * 0.5, L.vitrineD - frameBarT * 0.5);
    const glassBack = makeMesh('vitrine_glass_back', glassFBGeo, matGlass, false);
    glassBack.position.set(0, L.vitrineH * 0.5, frameBarT * 0.5);
    const glassLeft = makeMesh('vitrine_glass_l', glassLRGeo, matGlass, false);
    glassLeft.position.set(L.vitrineW * 0.5 - frameBarT * 0.5, L.vitrineH * 0.5, vCenterZ);
    const glassRight = makeMesh('vitrine_glass_r', glassLRGeo, matGlass, false);
    glassRight.position.set(-(L.vitrineW * 0.5 - frameBarT * 0.5), L.vitrineH * 0.5, vCenterZ);
    lidOffset.add(glassFront, glassBack, glassLeft, glassRight);
    glassFBGeo.dispose();
    glassLRGeo.dispose();

    const crownH = 0.044 * S;
    const crownCap = markNamedPart(makeMesh(
      'vitrine_crown_cap',
      bakeConvexEdgeHighlight(makeRoundedBox(L.vitrineW + 0.032 * S, crownH, L.vitrineD + 0.032 * S, 0.010 * S, 2, 2.5)),
      matBrass
    ));
    crownCap.position.set(0, L.vitrineH + crownH * 0.5 - 0.006 * S, vCenterZ);

    const topGlass = makeMesh(
      'vitrine_glass_top',
      makeRoundedBox(L.vitrineW - 0.08 * S, 0.010 * S, L.vitrineD - 0.08 * S, 0.003 * S, 1, 2.8),
      matGlass,
      false
    );
    topGlass.position.set(0, L.vitrineH + crownH - 0.008 * S, vCenterZ);
    lidOffset.add(crownCap, topGlass);

    const spotHousingGeo = makeLatheProfile([[0, 0], [0.018 * S, 0], [0.022 * S, 0.026 * S], [0, 0.026 * S]], 8);
    const spotLensGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const spX = sx * (L.vitrineW * 0.5 - 0.072 * S);
        const spZ = vCenterZ + sz * (L.vitrineD * 0.5 - 0.072 * S);
        const housing = makeMesh(`vitrine_spot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, spotHousingGeo, matDarkMetal);
        housing.position.set(spX, L.vitrineH - 0.028 * S, spZ);
        const lens = makeMesh(`vitrine_lens_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, spotLensGeo, matGlow, false);
        lens.position.set(spX, L.vitrineH - 0.028 * S, spZ);
        lidOffset.add(housing, lens);
      }
    }
    spotHousingGeo.dispose();
    spotLensGeo.dispose();

    const claspHandle = makeMesh('vitrine_front_handle', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.018 * S, 0.024 * S, 0.005 * S, 1, 2.6)), matBrass);
    claspHandle.position.set(0, frameBarT * 0.5, L.vitrineD + 0.010 * S);
    const lockEscutcheon = makeMesh('vitrine_front_lock', makeRoundedBox(0.032 * S, 0.034 * S, 0.012 * S, 0.004 * S, 1, 2.6), matDarkMetal);
    lockEscutcheon.position.set(L.vitrineW * 0.24, frameBarT * 0.5, L.vitrineD + 0.004 * S);
    lidOffset.add(claspHandle, lockEscutcheon);

    addAutoCollider(lidOffset, {
      name: 'col_vitrine_hood',
      type: 'box',
      parentNode: lidOffset,
      layer: 'prop'
    });

    topStackParent = lidOffset;
    topStackPos = [0, L.vitrineH + crownH - 0.004 * S, vCenterZ];
  }

  addSocket('interior_socket', animGroup, [0, L.riserTopY, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('tabletop_center', animGroup, [0, L.plinthTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', topStackParent, topStackPos, [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([baseTier1, shaftCore, cornice2], {
    name: 'col_pedestal_base',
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