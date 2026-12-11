// Asset: museum_marble_bust | Pack: museum_gallery | OpenPoly3D V1.0 Recipe
// Classical Roman marble bust on a wainscoted gallery plinth with brass plaque, corner uplights, and optional glass vitrine.
// Archetype: ergonomic_furniture (#10) | Rig: static_diorama | Persona: royal_curator_gilded

export const meta = {
  id: 'museum_marble_bust',
  name: 'Museum Marble Bust',
  pack: 'museum_gallery',
  archetype: 'ergonomic_furniture',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.58,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'museum_exhibit', 'customizable_colorway', 'night_spotlight'],
  sceneTags: ['museum', 'gallery', 'marble', 'bust', 'sculpture', 'pedestal', 'plinth', 'classical'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Top center of the velvet pedestal riser for mounting the bust or alternate gallery relics',
    front_entry: 'Front viewer focal position facing the engraved brass museum curator plaque'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'carrara_mahogany',
      options: ['carrara_mahogany', 'alabaster_obsidian', 'patina_bronze_walnut']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    pedestalHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.05,
      min: 0.80,
      max: 1.30,
      step: 0.05
    },
    hasLaurelAndDrapery: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasGlassVitrine: {
      type: 'boolean',
      group: 'structure',
      default: false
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
      max: 1.20,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Carrara & Mahogany Gallery',
      values: {
        colorway: 'carrara_mahogany',
        accentColor: '',
        pedestalHeight: 1.05,
        hasLaurelAndDrapery: true,
        hasGlassVitrine: false,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Minimal Alabaster',
      values: {
        colorway: 'alabaster_obsidian',
        accentColor: '',
        pedestalHeight: 0.80,
        hasLaurelAndDrapery: false,
        hasGlassVitrine: false,
        nightMode: false,
        scale: 0.85
      }
    },
    grand_max: {
      label: 'Grand Imperial Vitrine',
      values: {
        colorway: 'carrara_mahogany',
        accentColor: '',
        pedestalHeight: 1.30,
        hasLaurelAndDrapery: true,
        hasGlassVitrine: true,
        nightMode: false,
        scale: 1.15
      }
    },
    night_or_state: {
      label: 'After-Hours Spotlight',
      values: {
        colorway: 'alabaster_obsidian',
        accentColor: '#FF9E2C',
        pedestalHeight: 1.10,
        hasLaurelAndDrapery: true,
        hasGlassVitrine: true,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Patina Bronze & Vitrine',
      values: {
        colorway: 'patina_bronze_walnut',
        accentColor: '#00E5FF',
        pedestalHeight: 0.95,
        hasLaurelAndDrapery: false,
        hasGlassVitrine: true,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'museum_velvet_stanchion',
    'museum_glass_display_case',
    'gallery_framed_painting',
    'museum_curator_bench'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeStrutBetween, mountOnBounds,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeLoftSurface,
    makeTaperedTube, makeBeveledExtrude, makeSmoothBlob, makeFaceted,
    bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint, makeHairCap,
    makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['carrara_mahogany', 'alabaster_obsidian', 'patina_bronze_walnut'], 'carrara_mahogany');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const pedestalHeight = clamp(options.pedestalHeight, 0.80, 1.30, 1.05);
  const hasLaurelAndDrapery = options.hasLaurelAndDrapery !== undefined ? Boolean(options.hasLaurelAndDrapery) : true;
  const hasGlassVitrine = Boolean(options.hasGlassVitrine);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.85, 1.20, 1.0);

  setAppliedOptions({
    colorway, accentColor, pedestalHeight, hasLaurelAndDrapery, hasGlassVitrine, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    carrara_mahogany: {
      bust: '#EFECE6', bustRough: 0.36, bustMetal: 0.02,
      wood: '#5E3224', velvet: '#7E1F2B', brass: '#D4A24C',
      darkMetal: '#323740', glow: '#FF9E2C', glassTint: '#DCEEF8'
    },
    alabaster_obsidian: {
      bust: '#F5F0E4', bustRough: 0.34, bustMetal: 0.02,
      wood: '#2B2F38', velvet: '#1F3A56', brass: '#C8B07A',
      darkMetal: '#20242C', glow: '#FFF2A6', glassTint: '#E4F2FA'
    },
    patina_bronze_walnut: {
      bust: '#5B7C73', bustRough: 0.32, bustMetal: 0.50,
      wood: '#6E4726', velvet: '#2E4E3F', brass: '#DFAD52',
      darkMetal: '#383430', glow: '#00E5FF', glassTint: '#D8F4EE'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.carrara_mahogany;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const pedW = 0.48 * S;
  const pedD = 0.48 * S;
  const pedH = pedestalHeight * S;
  const plinthBotH = 0.065 * S;
  const plinthMidH = 0.052 * S;
  const kickH = 0.024 * S;
  const baseTotalH = plinthBotH + plinthMidH;
  const corniceLowH = 0.040 * S;
  const corniceTopH = 0.046 * S;
  const capTotalH = corniceLowH + corniceTopH;
  const colH = Math.max(0.32 * S, pedH - baseTotalH - capTotalH);
  const velvetH = 0.022 * S;
  const bustBaseY = pedH + velvetH - 0.006 * S;
  const socleH = 0.132 * S;
  const torsoH = 0.235 * S;
  const neckH = 0.118 * S;
  const headH = 0.268 * S;
  const torsoBaseY = bustBaseY + socleH - 0.014 * S;
  const neckBaseY = torsoBaseY + torsoH - 0.022 * S;
  const headCenterY = neckBaseY + neckH + headH * 0.34;
  const plaqueW = 0.26 * S;
  const plaqueH = 0.125 * S;
  const vitrineW = pedW + 0.06 * S;
  const vitrineD = pedD + 0.06 * S;
  const vitrineH = 0.78 * S;

  const L = strictLayout({
    S, pedW, pedD, pedH, plinthBotH, plinthMidH, kickH, baseTotalH,
    corniceLowH, corniceTopH, capTotalH, colH, velvetH, bustBaseY,
    socleH, torsoH, neckH, headH, torsoBaseY, neckBaseY, headCenterY,
    plaqueW, plaqueH, vitrineW, vitrineD, vitrineH,
    hasLaurelAndDrapery, hasGlassVitrine, smoothness: roleProfile.smoothness || 2.4
  });

  const matBust = makeMat('mat_bust_marble', 'stone_mineral', {
    color: pal.bust, roughness: pal.bustRough, metalness: pal.bustMetal,
    hdrMetalness: pal.bustMetal > 0.2 ? 0.84 : 0.04,
    microKind: 'stone', normalScale: 0.24, aoMode: 'warm'
  });
  const matWood = makeMat('mat_pedestal_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.02, microKind: 'wood', aoMode: 'warm'
  });
  const matVelvet = makeMat('mat_pedestal_velvet', 'cloth_accent', {
    color: pal.velvet, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matBrass = makeMat('mat_museum_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDarkMetal = makeMat('mat_museum_dark_metal', 'secondary_trim', {
    color: pal.darkMetal, roughness: 0.38, metalness: 0.48, hdrMetalness: 0.82
  });
  const matGlass = makeMat('mat_vitrine_glass', 'glass_clear', {
    color: pal.glassTint, roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.24, side: THREE.FrontSide, depthWrite: false
  });
  const matSpotGlow = makeMat('mat_spot_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matPlaqueDecal = makeCanvasDecal('mat_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2A1D12';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#DFAD52';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = '#9E7432';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(20, 20, w - 40, h - 40);
    ctx2d.fillStyle = '#F5D68B';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.font = 'bold 54px Georgia, serif';
    ctx2d.fillText('AURELIUS', w * 0.5, h * 0.36, w - 72);
    ctx2d.fillStyle = '#D8B774';
    ctx2d.font = '600 26px Georgia, serif';
    ctx2d.fillText('CARRARA MARBLE · II CENTURY', w * 0.5, h * 0.64, w - 76);
    ctx2d.fillStyle = '#B89552';
    ctx2d.font = '500 20px sans-serif';
    ctx2d.fillText('GALLERY ARCHIVE · CAT. 014', w * 0.5, h * 0.82, w - 80);
  }, { width: 512, height: 256, roughness: 0.30, metalness: 0.35, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.carrara_mahogany;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_bust_marble) {
      matByName.mat_bust_marble.color.set(p.bust);
      setBasePbr(matByName.mat_bust_marble, {
        roughness: p.bustRough,
        metalness: p.bustMetal,
        hdrMetalness: p.bustMetal > 0.2 ? 0.84 : 0.04
      });
    }
    if (matByName.mat_pedestal_wood) matByName.mat_pedestal_wood.color.set(p.wood);
    if (matByName.mat_pedestal_velvet) matByName.mat_pedestal_velvet.color.set(p.velvet);
    if (matByName.mat_museum_brass) matByName.mat_museum_brass.color.set(p.brass);
    if (matByName.mat_museum_dark_metal) matByName.mat_museum_dark_metal.color.set(p.darkMetal);
    if (matByName.mat_vitrine_glass) matByName.mat_vitrine_glass.color.set(p.glassTint);
    if (matByName.mat_spot_glow) {
      matByName.mat_spot_glow.color.set(gHex);
      setDayEmissive(matByName.mat_spot_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_spot_glow, gHex, 1.45);
    }
  });

  // --- Tier 1: Wainscoted Museum Pedestal ---
  const pedGroup = makeGroup('pedestal_assembly');
  animGroup.add(pedGroup);

  const plinthBot = markNamedPart(makeMesh(
    'pedestal_plinth_bot',
    makeRoundedBox(L.pedW + 0.14 * S, L.plinthBotH, L.pedD + 0.14 * S, 0.014 * S, 2, L.smoothness),
    matWood
  ));
  plinthBot.position.set(0, L.plinthBotH * 0.5, 0);

  const plinthMid = makeMesh(
    'pedestal_plinth_mid',
    makeRoundedBox(L.pedW + 0.08 * S, L.plinthMidH, L.pedD + 0.08 * S, 0.012 * S, 2, L.smoothness),
    matWood
  );
  plinthMid.position.set(0, L.plinthBotH + L.plinthMidH * 0.5 - 0.004 * S, 0);

  const brassKick = makeMesh(
    'pedestal_brass_kick',
    bakeConvexEdgeHighlight(makeRoundedBox(L.pedW + 0.036 * S, L.kickH, L.pedD + 0.036 * S, 0.006 * S, 1, 2.8)),
    matBrass
  );
  brassKick.position.set(0, L.baseTotalH + L.kickH * 0.5 - 0.004 * S, 0);

  const colCenterY = L.baseTotalH + L.colH * 0.5;
  const shaftMesh = markNamedPart(makeMesh(
    'pedestal_shaft',
    makeRoundedBox(L.pedW, L.colH + 0.016 * S, L.pedD, 0.016 * S, 2, L.smoothness),
    matWood
  ));
  shaftMesh.position.set(0, colCenterY, 0);

  const corniceLow = makeMesh(
    'pedestal_cornice_low',
    makeRoundedBox(L.pedW + 0.06 * S, L.corniceLowH, L.pedD + 0.06 * S, 0.011 * S, 2, L.smoothness),
    matWood
  );
  corniceLow.position.set(0, L.pedH - L.capTotalH + L.corniceLowH * 0.5, 0);

  const corniceTop = markNamedPart(makeMesh(
    'pedestal_cornice_top',
    makeRoundedBox(L.pedW + 0.12 * S, L.corniceTopH, L.pedD + 0.12 * S, 0.013 * S, 2, L.smoothness),
    matWood
  ));
  corniceTop.position.set(0, L.pedH - L.corniceTopH * 0.5, 0);

  const velvetPad = markNamedPart(makeMesh(
    'pedestal_velvet_pad',
    makeRoundedBox(L.pedW - 0.02 * S, L.velvetH, L.pedD - 0.02 * S, 0.008 * S, 2, 2.3),
    matVelvet
  ));
  velvetPad.position.set(0, L.pedH + L.velvetH * 0.5 - 0.004 * S, 0);

  pedGroup.add(plinthBot, plinthMid, brassKick, shaftMesh, corniceLow, corniceTop, velvetPad);

  // 4-sided recessed wainscoting panels + corner pilasters + brass corner studs
  const panelW = L.pedW - 0.095 * S;
  const panelH = L.colH - 0.075 * S;
  const panelD = 0.028 * S;
  const panelGeo = makeRecessedPanel(panelW, panelH, panelD, 0.034 * S, 0.014 * S, 0.006 * S, { upAxis: '+z' });

  const panelFront = markNamedPart(makeMesh('pedestal_wainscot_front', panelGeo, matWood));
  panelFront.position.set(0, colCenterY, L.pedD * 0.5 + 0.002 * S);

  const panelBack = markNamedPart(makeMesh('pedestal_wainscot_back', panelGeo, matWood));
  panelBack.rotation.y = Math.PI;
  panelBack.position.set(0, colCenterY, -L.pedD * 0.5 - 0.002 * S);

  const panelLeft = makeMesh('pedestal_wainscot_left', panelGeo, matWood);
  panelLeft.rotation.y = Math.PI * 0.5;
  panelLeft.position.set(L.pedW * 0.5 + 0.002 * S, colCenterY, 0);

  const panelRight = makeMesh('pedestal_wainscot_right', panelGeo, matWood);
  panelRight.rotation.y = -Math.PI * 0.5;
  panelRight.position.set(-L.pedW * 0.5 - 0.002 * S, colCenterY, 0);

  pedGroup.add(panelFront, panelBack, panelLeft, panelRight);
  panelGeo.dispose();

  const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, L.colH - 0.01 * S, 0.044 * S, 0.009 * S, 1, 2.8));
  const studGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const px = sx * (L.pedW * 0.5 - 0.012 * S);
      const pz = sz * (L.pedD * 0.5 - 0.012 * S);
      const pilaster = makeMesh(`pedestal_pilaster_${tag}`, pilasterGeo, matWood);
      pilaster.position.set(px, colCenterY, pz);
      const studTop = makeMesh(`pedestal_stud_top_${tag}`, studGeo, matBrass);
      studTop.position.set(px + sx * 0.012 * S, colCenterY + L.colH * 0.42, pz + sz * 0.012 * S);
      const studBot = makeMesh(`pedestal_stud_bot_${tag}`, studGeo, matBrass);
      studBot.position.set(px + sx * 0.012 * S, colCenterY - L.colH * 0.42, pz + sz * 0.012 * S);
      pedGroup.add(pilaster, studTop, studBot);
    }
  }
  pilasterGeo.dispose();
  studGeo.dispose();

  // Front museum plaque mounted cleanly IN FRONT of wainscoting + decal
  const plaqueFrame = markNamedPart(makeMesh(
    'museum_plaque_frame',
    bakeConvexEdgeHighlight(makeRoundedBox(L.plaqueW, L.plaqueH, 0.018 * S, 0.006 * S, 2, 2.8)),
    matBrass
  ));
  mountOnBounds(plaqueFrame, panelFront, '+z', 0.002 * S, [0, panelH * 0.24, 0], pedGroup);
  mountSurfaceDecal('museum_plaque_decal', plaqueFrame, matPlaqueDecal, [L.plaqueW * 0.90, L.plaqueH * 0.86], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: pedGroup
  });

  // Rear service inspection plate & ventilation louvers (-Z polish for back_34 view)
  const rearPlate = makeMesh(
    'pedestal_rear_service_plate',
    bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.11 * S, 0.014 * S, 0.005 * S, 1, 2.8)),
    matDarkMetal
  );
  mountOnBounds(rearPlate, panelBack, '-z', 0.002 * S, [0, -panelH * 0.18, 0], pedGroup);
  const louverGeo = makeRoundedBox(0.13 * S, 0.012 * S, 0.012 * S, 0.004 * S, 1, 2.6);
  for (const [li, ly] of [[1, -0.024 * S], [2, 0.004 * S], [3, 0.032 * S]]) {
    const louver = makeMesh(`pedestal_rear_louver_${li}`, louverGeo, matBrass);
    louver.position.set(0, rearPlate.position.y + ly, rearPlate.position.z - 0.009 * S);
    pedGroup.add(louver);
  }
  louverGeo.dispose();

  // 4 Corner Gallery Uplights on pedestal top
  const spotHousingGeo = makeLatheProfile([
    [0, 0], [0.022 * S, 0], [0.024 * S, 0.018 * S], [0.018 * S, 0.044 * S], [0, 0.044 * S]
  ], 10);
  const spotLensGeo = new THREE.SphereGeometry(0.015 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const spx = sx * (L.pedW * 0.5 + 0.015 * S);
      const spz = sz * (L.pedD * 0.5 + 0.015 * S);
      const pod = makeGroup(`gallery_spot_${tag}`);
      pod.position.set(spx, L.pedH - 0.004 * S, spz);
      pod.rotation.set(-sz * 0.42, 0, sx * 0.42);
      const housing = makeMesh(`spot_housing_${tag}`, spotHousingGeo, matDarkMetal);
      const lens = makeMesh(`spot_lens_${tag}`, spotLensGeo, matSpotGlow, false);
      lens.position.set(0, 0.040 * S, 0);
      pod.add(housing, lens);
      pedGroup.add(pod);
    }
  }
  spotHousingGeo.dispose();
  spotLensGeo.dispose();

  // --- Tier 2: Classical Marble Bust Sculpture ---
  const bustGroup = makeGroup('marble_bust_assembly');
  animGroup.add(bustGroup);

  const socleGeo = makeLatheProfile([
    [0, 0],
    [0.132 * S, 0],
    [0.136 * S, 0.020 * S],
    [0.114 * S, 0.036 * S],
    [0.072 * S, 0.062 * S],
    [0.064 * S, 0.086 * S],
    [0.096 * S, 0.112 * S],
    [0.108 * S, L.socleH],
    [0, L.socleH]
  ], 24);
  const socleMesh = markNamedPart(makeMesh('bust_socle', socleGeo, matBust));
  socleMesh.position.set(0, L.bustBaseY, 0);
  bustGroup.add(socleMesh);
  socleGeo.dispose();

  const collarGeo = new THREE.TorusGeometry(0.067 * S, 0.008 * S, 8, 20);
  const socleCollar = makeMesh('bust_socle_brass_collar', collarGeo, matBrass);
  socleCollar.rotation.x = Math.PI * 0.5;
  socleCollar.position.set(0, L.bustBaseY + 0.076 * S, 0);
  bustGroup.add(socleCollar);
  collarGeo.dispose();

  // Sculpted classical chest & shoulders loft
  const torsoGeo = makeLoftSurface(
    [
      [0, 0, 0],
      [0, L.torsoH * 0.25, 0.006 * S],
      [0, L.torsoH * 0.58, 0.014 * S],
      [0, L.torsoH * 0.86, 0.006 * S],
      [0, L.torsoH, -0.002 * S]
    ],
    [
      { t: 0.0, profile: 'circle', scaleX: 0.092 * S, scaleY: 0.074 * S },
      { t: 0.25, profile: 'circle', scaleX: 0.148 * S, scaleY: 0.106 * S },
      { t: 0.58, profile: 'circle', scaleX: 0.218 * S, scaleY: 0.126 * S },
      { t: 0.86, profile: 'circle', scaleX: 0.192 * S, scaleY: 0.108 * S },
      { t: 1.0, profile: 'circle', scaleX: 0.086 * S, scaleY: 0.074 * S }
    ],
    { tubularSeg: 18, radialSeg: 24, normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothCapNormals: true }
  );
  const torsoMesh = markNamedPart(makeMesh('bust_torso', torsoGeo, matBust));
  torsoMesh.position.set(0, L.torsoBaseY, 0);
  bustGroup.add(torsoMesh);
  torsoGeo.dispose();

  // Sculpted classical neck
  const neckGeo = makeLatheProfile([
    [0, 0],
    [0.076 * S, 0],
    [0.064 * S, L.neckH * 0.42],
    [0.061 * S, L.neckH * 0.78],
    [0.066 * S, L.neckH],
    [0, L.neckH]
  ], 18);
  const neckMesh = markNamedPart(makeMesh('bust_neck', neckGeo, matBust));
  neckMesh.position.set(0, L.neckBaseY, -0.002 * S);
  bustGroup.add(neckMesh);
  neckGeo.dispose();

  // Sculpted classical head with subtle contrapposto turn
  const headGroup = makeGroup('bust_head_group');
  headGroup.position.set(0, L.headCenterY, 0.008 * S);
  headGroup.rotation.set(-0.04, 0.10, 0);
  bustGroup.add(headGroup);

  const headGeo = makeVinylHead(L.headH, 24);
  const headMesh = markNamedPart(makeMesh('bust_head', headGeo, matBust));
  headGroup.add(headMesh);
  headGeo.dispose();

  // Carved classical facial features anchored via evalVinylHeadPoint
  const pNose = evalVinylHeadPoint(L.headH, 0, -2, 0.006 * S);
  const noseGeo = makeBeveledExtrude(
    [[0, 0.026 * S], [0.022 * S, -0.018 * S], [-0.006 * S, -0.024 * S], [-0.012 * S, 0.022 * S]],
    0.024 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 1 }
  );
  const noseMesh = makeMesh('bust_nose', noseGeo, matBust);
  noseMesh.position.set(pNose[0], pNose[1], pNose[2]);
  headGroup.add(noseMesh);
  noseGeo.dispose();

  const pBrowL = evalVinylHeadPoint(L.headH, 26, 14, -0.002 * S);
  const pBrowC = evalVinylHeadPoint(L.headH, 0, 12, 0.004 * S);
  const pBrowR = evalVinylHeadPoint(L.headH, -26, 14, -0.002 * S);
  const browGeo = makeTaperedTube([pBrowL, pBrowC, pBrowR], [0.009 * S, 0.011 * S, 0.009 * S], 12, 8);
  const browMesh = makeMesh('bust_brow_ridge', browGeo, matBust);
  headGroup.add(browMesh);
  browGeo.dispose();

  const rEye = 0.016 * S;
  const eyeGeo = new THREE.SphereGeometry(rEye, 10, 8);
  const earGeo = makeSmoothBlob(0.022 * S, { wSeg: 10, hSeg: 8, amp: 0.06, scaleX: 0.48, scaleY: 1.35, scaleZ: 0.85, seed: 3 });
  for (const sgn of [-1, 1]) {
    const side = sgn > 0 ? 'l' : 'r';
    const pEye = evalVinylHeadPoint(L.headH, sgn * 22, 3, -0.003 * S);
    const eye = makeMesh(`bust_eye_${side}`, eyeGeo, matBust);
    eye.scale.set(1.12, 0.82, 0.65);
    eye.position.set(pEye[0], pEye[1], pEye[2]);
    headGroup.add(eye);

    const pEar = evalVinylHeadPoint(L.headH, sgn * 92, -4, 0.002 * S);
    const ear = makeMesh(`bust_ear_${side}`, earGeo, matBust);
    ear.position.set(pEar[0], pEar[1], pEar[2]);
    ear.rotation.y = -sgn * 0.22;
    headGroup.add(ear);
  }
  eyeGeo.dispose();
  earGeo.dispose();

  const pLipL = evalVinylHeadPoint(L.headH, 12, -24, -0.001 * S);
  const pLipC = evalVinylHeadPoint(L.headH, 0, -23, 0.004 * S);
  const pLipR = evalVinylHeadPoint(L.headH, -12, -24, -0.001 * S);
  const lipGeo = makeTaperedTube([pLipL, pLipC, pLipR], [0.006 * S, 0.010 * S, 0.006 * S], 10, 8);
  const lipMesh = makeMesh('bust_lips', lipGeo, matBust);
  headGroup.add(lipMesh);
  lipGeo.dispose();

  // Carved marble hair cap + classical Roman waves & curls (az=0 strictly el >= 48)
  const hairCapGeo = makeHairCap(L.headH, {
    crownExpand: 0.022 * S, sideExpand: 0.018 * S, backExpand: 0.024 * S,
    frontCutRatio: 0.28, backCutRatio: -0.34, partXRatio: 0.14
  });
  const hairCap = markNamedPart(makeMesh('bust_hair_cap', hairCapGeo, matBust));
  headGroup.add(hairCap);
  hairCapGeo.dispose();

  const curlCoords = [
    [-26, 48, 0.032], [0, 52, 0.034], [26, 48, 0.032],
    [-54, 34, 0.033], [54, 34, 0.033],
    [-76, 18, 0.030], [76, 18, 0.030],
    [-112, 22, 0.034], [112, 22, 0.034],
    [-146, 14, 0.036], [146, 14, 0.036], [180, 12, 0.038],
    [-130, 50, 0.035], [130, 50, 0.035], [180, 48, 0.036]
  ];
  for (const [idx, [az, el, rCurl]] of curlCoords.entries()) {
    const pCurl = evalVinylHeadPoint(L.headH, az, el, 0.014 * S);
    const curlGeo = makeSmoothBlob(rCurl * S, {
      wSeg: 10, hSeg: 8, amp: 0.14, freq: 2.6, scaleX: 1.12, scaleY: 0.92, scaleZ: 1.08, seed: 11 + idx
    });
    const curlMesh = makeMesh(`bust_hair_curl_${idx + 1}`, curlGeo, matBust);
    curlMesh.position.set(pCurl[0], pCurl[1], pCurl[2]);
    headGroup.add(curlMesh);
    curlGeo.dispose();
  }

  // Optional Structure 1: Classical Toga Drapery, Asymmetric Fibula Clasp & Golden Laurel Wreath
  if (L.hasLaurelAndDrapery) {
    const togaGeo = makeTaperedTube(
      [
        [0.165 * S, L.torsoBaseY + L.torsoH * 0.80, 0.015 * S],
        [0.105 * S, L.torsoBaseY + L.torsoH * 0.62, 0.118 * S],
        [-0.015 * S, L.torsoBaseY + L.torsoH * 0.42, 0.132 * S],
        [-0.145 * S, L.torsoBaseY + L.torsoH * 0.28, 0.072 * S],
        [-0.155 * S, L.torsoBaseY + L.torsoH * 0.34, -0.078 * S],
        [0.020 * S, L.torsoBaseY + L.torsoH * 0.56, -0.118 * S],
        [0.158 * S, L.torsoBaseY + L.torsoH * 0.78, -0.052 * S]
      ],
      [0.026 * S, 0.032 * S, 0.034 * S, 0.028 * S, 0.026 * S, 0.030 * S, 0.024 * S],
      28, 10, { profile: 'ribbon', aspect: 1.65, closed: true, normalHint: [0, 1, 0] }
    );
    const togaMesh = markNamedPart(makeMesh('bust_toga_drape', togaGeo, matBust));
    bustGroup.add(togaMesh);
    togaGeo.dispose();

    const foldGeo = makeTaperedTube(
      [
        [0.142 * S, L.torsoBaseY + L.torsoH * 0.84, 0.038 * S],
        [0.068 * S, L.torsoBaseY + L.torsoH * 0.66, 0.132 * S],
        [-0.065 * S, L.torsoBaseY + L.torsoH * 0.44, 0.128 * S]
      ],
      [0.016 * S, 0.022 * S, 0.015 * S],
      16, 8, { profile: 'ribbon', aspect: 1.45, normalHint: [0, 1, 0] }
    );
    const foldMesh = makeMesh('bust_toga_pleat', foldGeo, matBust);
    bustGroup.add(foldMesh);
    foldGeo.dispose();

    // Asymmetric gilded shoulder fibula clasp (+X left shoulder)
    const fibulaBezel = markNamedPart(makeMesh(
      'bust_fibula_clasp',
      bakeConvexEdgeHighlight(makeLatheProfile([[0, 0], [0.028 * S, 0], [0.030 * S, 0.012 * S], [0.022 * S, 0.018 * S], [0, 0.018 * S]], 14)),
      matBrass
    ));
    fibulaBezel.position.set(0.148 * S, L.torsoBaseY + L.torsoH * 0.84, 0.052 * S);
    fibulaBezel.rotation.set(0.75, 0.38, -0.45);
    const fibulaCore = makeMesh('bust_fibula_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.014 * S, 0))), matVelvet);
    fibulaCore.position.set(0, 0.016 * S, 0);
    fibulaBezel.add(fibulaCore);
    bustGroup.add(fibulaBezel);

    // Golden laurel wreath crown
    const bandPts = [];
    for (let i = 0; i <= 12; i++) {
      const az = -170 + (340 * i) / 12;
      const el = 38 - 10 * Math.cos((az * Math.PI) / 180) + 12 * Math.pow(Math.cos((az * Math.PI) / 180), 2);
      bandPts.push(evalVinylHeadPoint(L.headH, az, el, 0.026 * S));
    }
    const bandGeo = makeTaperedTube(bandPts, 0.006 * S, 24, 6);
    const laurelBand = markNamedPart(makeMesh('bust_laurel_band', bandGeo, matBrass));
    headGroup.add(laurelBand);
    bandGeo.dispose();

    const leafGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[0, 0], [0.011 * S, 0.016 * S], [0, 0.038 * S], [-0.011 * S, 0.016 * S]],
      0.005 * S, 0.0015 * S, { axis: 'z', cornerRadius: 0.002 * S, bevelSegments: 1 }
    ));
    const leafAngles = [-145, -112, -78, -46, -18, 18, 46, 78, 112, 145];
    for (const [li, az] of leafAngles.entries()) {
      const sgn = az >= 0 ? 1 : -1;
      const el = 38 - 10 * Math.cos((az * Math.PI) / 180) + 12 * Math.pow(Math.cos((az * Math.PI) / 180), 2);
      const pLeaf = evalVinylHeadPoint(L.headH, az, el, 0.030 * S);
      const leaf = makeMesh(`bust_laurel_leaf_${li + 1}`, leafGeo, matBrass);
      leaf.position.set(pLeaf[0], pLeaf[1], pLeaf[2]);
      leaf.rotation.set(-0.35, (az * Math.PI) / 180, -sgn * 0.65);
      headGroup.add(leaf);
    }
    leafGeo.dispose();
  }

  // --- Tier 3: Optional Protective Museum Glass Vitrine ---
  if (L.hasGlassVitrine) {
    const vitrineGroup = makeGroup('museum_vitrine_hood');
    animGroup.add(vitrineGroup);
    const vhBot = L.pedH - 0.006 * S;
    const vhTop = L.pedH + L.vitrineH;
    const halfVW = L.vitrineW * 0.5;
    const halfVD = L.vitrineD * 0.5;

    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
        makeStrutBetween(
          `vitrine_post_${tag}`,
          [sx * halfVW, vhBot, sz * halfVD],
          [sx * halfVW, vhTop, sz * halfVD],
          0.009 * S,
          matBrass,
          { parent: vitrineGroup, embed: 0.008 * S }
        );
      }
    }
    makeStrutBetween('vitrine_rail_front', [-halfVW, vhTop, halfVD], [halfVW, vhTop, halfVD], 0.009 * S, matBrass, { parent: vitrineGroup, embed: 0.006 * S });
    makeStrutBetween('vitrine_rail_back', [-halfVW, vhTop, -halfVD], [halfVW, vhTop, -halfVD], 0.009 * S, matBrass, { parent: vitrineGroup, embed: 0.006 * S });
    makeStrutBetween('vitrine_rail_left', [halfVW, vhTop, -halfVD], [halfVW, vhTop, halfVD], 0.009 * S, matBrass, { parent: vitrineGroup, embed: 0.006 * S });
    makeStrutBetween('vitrine_rail_right', [-halfVW, vhTop, -halfVD], [-halfVW, vhTop, halfVD], 0.009 * S, matBrass, { parent: vitrineGroup, embed: 0.006 * S });

    const paneH = L.vitrineH - 0.016 * S;
    const paneY = vhBot + L.vitrineH * 0.5;
    const paneFBGeo = makeRoundedBox(L.vitrineW - 0.022 * S, paneH, 0.006 * S, 0.002 * S, 1, 2.8);
    const paneLRGeo = makeRoundedBox(0.006 * S, paneH, L.vitrineD - 0.022 * S, 0.002 * S, 1, 2.8);
    const paneTopGeo = makeRoundedBox(L.vitrineW - 0.022 * S, 0.006 * S, L.vitrineD - 0.022 * S, 0.002 * S, 1, 2.8);

    const glassFront = markNamedPart(makeMesh('vitrine_glass_front', paneFBGeo, matGlass, false));
    glassFront.position.set(0, paneY, halfVD - 0.004 * S);
    const glassBack = makeMesh('vitrine_glass_back', paneFBGeo, matGlass, false);
    glassBack.position.set(0, paneY, -halfVD + 0.004 * S);
    const glassLeft = makeMesh('vitrine_glass_left', paneLRGeo, matGlass, false);
    glassLeft.position.set(halfVW - 0.004 * S, paneY, 0);
    const glassRight = makeMesh('vitrine_glass_right', paneLRGeo, matGlass, false);
    glassRight.position.set(-halfVW + 0.004 * S, paneY, 0);
    const glassTop = makeMesh('vitrine_glass_top', paneTopGeo, matGlass, false);
    glassTop.position.set(0, vhTop - 0.004 * S, 0);

    vitrineGroup.add(glassFront, glassBack, glassLeft, glassRight, glassTop);
    paneFBGeo.dispose();
    paneLRGeo.dispose();
    paneTopGeo.dispose();
  }

  // Sockets & Analytical Colliders
  addSocket('tabletop_center', animGroup, [0, L.pedH + L.velvetH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('front_entry', animGroup, [0, 0, L.pedD * 0.5 + 0.14 * S], [0, 0, 0], {
    accepts: ['prop_small']
  });

  addAutoCollider(pedGroup, {
    name: 'col_pedestal_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(bustGroup, {
    name: 'col_marble_bust',
    type: 'capsule',
    axis: 'y',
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
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}