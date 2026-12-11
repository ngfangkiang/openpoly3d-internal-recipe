// Asset: stone_gargoyle_rainspout | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Wall-mounted Gothic carved stone gargoyle rainspout with corbel, dorsal gutter trough, articulated bat-wing styles, and rainwater stream.
// Rig: static_diorama | Pivot: wall-back | AlignMode: wall-back

export const meta = {
  id: 'stone_gargoyle_rainspout',
  name: 'Stone Gargoyle Rainspout',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.72,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['wall_mountable', 'water_spout', 'gothic_ornament', 'customizable_colorway'],
  sceneTags: ['dungeon', 'gothic', 'gargoyle', 'rainspout', 'stone', 'castle', 'wall', 'waterspout'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    spout_mouth: 'Open stone mouth drain nozzle for rainwater streams, icicles, or arcane breath VFX',
    top_perch: 'Upper corbel hood surface for roosting props, moss clusters, or roof edge accents',
    wall_mount: 'Rear corbel backplate anchor mounted flush against castle or cathedral masonry'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'weathered_granite',
      options: ['weathered_granite', 'mossy_limestone', 'obsidian_basalt']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    spoutLength: {
      type: 'number',
      group: 'proportion',
      default: 0.86,
      min: 0.68,
      max: 1.10,
      step: 0.06
    },
    wingStyle: {
      type: 'select',
      group: 'structure',
      default: 'folded_arch',
      options: ['folded_arch', 'spread_crest', 'none']
    },
    hasRainStream: {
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
      label: 'Cathedral Granite Gargoyle',
      values: {
        colorway: 'weathered_granite',
        accentColor: '',
        spoutLength: 0.86,
        wingStyle: 'folded_arch',
        hasRainStream: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Short Crypt Waterspout',
      values: {
        colorway: 'obsidian_basalt',
        accentColor: '',
        spoutLength: 0.68,
        wingStyle: 'none',
        hasRainStream: false,
        nightMode: false,
        scale: 0.75
      }
    },
    grand_max: {
      label: 'Grand Spread-Wing Gargoyle',
      values: {
        colorway: 'mossy_limestone',
        accentColor: '',
        spoutLength: 1.10,
        wingStyle: 'spread_crest',
        hasRainStream: true,
        nightMode: false,
        scale: 1.30
      }
    },
    night_or_state: {
      label: 'Moonlit Arcane Gargoyle',
      values: {
        colorway: 'obsidian_basalt',
        accentColor: '#00E5FF',
        spoutLength: 0.92,
        wingStyle: 'folded_arch',
        hasRainStream: true,
        nightMode: true,
        scale: 1.05
      }
    },
    alt_silhouette: {
      label: 'Dry Cloister Sentinel',
      values: {
        colorway: 'mossy_limestone',
        accentColor: '#FF9E2C',
        spoutLength: 0.80,
        wingStyle: 'spread_crest',
        hasRainStream: false,
        nightMode: false,
        scale: 0.95
      }
    }
  },
  relatedAssets: [
    'gothic_iron_wall_sconce',
    'carved_stone_corbel',
    'castle_battlement_crenel',
    'mossy_dungeon_pillar'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
    makeLatheProfile, makeLoftSurface, makeTaperedTube,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCreatureHeadLoft, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['weathered_granite', 'mossy_limestone', 'obsidian_basalt'], 'weathered_granite');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const spoutLength = clamp(options.spoutLength, 0.68, 1.10, 0.86);
  const wingStyle = pick(options.wingStyle, ['folded_arch', 'spread_crest', 'none'], 'folded_arch');
  const hasRainStream = options.hasRainStream !== undefined ? Boolean(options.hasRainStream) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, spoutLength, wingStyle, hasRainStream, nightMode, scale: scaleVal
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
    weathered_granite: {
      stone: '#7B828C',
      stoneDark: '#555C66',
      stoneTrim: '#98A0AA',
      moss: '#4D7C48',
      iron: '#363D46',
      bronze: '#B88D4C',
      water: '#6CCDF2',
      rune: '#FF9E2C'
    },
    mossy_limestone: {
      stone: '#9C9684',
      stoneDark: '#706B5D',
      stoneTrim: '#B8B19D',
      moss: '#569447',
      iron: '#3E4348',
      bronze: '#C99B52',
      water: '#63D2E8',
      rune: '#56E39F'
    },
    obsidian_basalt: {
      stone: '#484E5A',
      stoneDark: '#2F343E',
      stoneTrim: '#666F7E',
      moss: '#3E6356',
      iron: '#262B33',
      bronze: '#A67C46',
      water: '#52B8E8',
      rune: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.weathered_granite;
  const runeHex = resolveHex(accentColor, pal.rune);

  const S = scaleVal;
  const projLen = spoutLength * S;
  const plateW = 0.56 * S;
  const plateH = 0.74 * S;
  const plateD = 0.11 * S;
  const plateTopY = 0.36 * S;
  const plateBotY = -0.38 * S;
  const ledgeY = -0.10 * S;
  const ledgeD = projLen * 0.62;
  const ledgeW = 0.42 * S;
  const gutterW = 0.24 * S;
  const gutterH = 0.10 * S;
  const gutterD = projLen * 0.44;
  const bodyStartZ = plateD * 0.58;
  const bodyEndZ = projLen * 0.68;
  const neckEndZ = projLen * 0.82;
  const headCenterY = 0.08 * S;
  const headLen = 0.29 * S;
  const craniumW = 0.22 * S;
  const craniumH = 0.20 * S;
  const mouthY = headCenterY - 0.055 * S;
  const mouthZ = neckEndZ + headLen * 0.74;
  const smoothStone = clamp(roleProfile.smoothness, 2.2, 2.6, 2.4);

  const L = strictLayout({
    S, projLen, plateW, plateH, plateD, plateTopY, plateBotY,
    ledgeY, ledgeD, ledgeW, gutterW, gutterH, gutterD,
    bodyStartZ, bodyEndZ, neckEndZ, headCenterY, headLen,
    craniumW, craniumH, mouthY, mouthZ, smoothStone
  });

  const matStone = makeMat('mat_gargoyle_stone', 'primary_surface', {
    color: pal.stone, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'stone', weathering: 'subtle'
  });
  const matStoneDark = makeMat('mat_gargoyle_stone_dark', 'stone_mineral', {
    color: pal.stoneDark, roughness: 0.90, metalness: 0.03,
    microTexture: true, microKind: 'stone', weathering: 'subtle'
  });
  const matStoneTrim = makeMat('mat_gargoyle_stone_trim', 'secondary_trim', {
    color: pal.stoneTrim, roughness: 0.82, metalness: 0.02,
    microTexture: true, microKind: 'stone', weathering: 'subtle'
  });
  const matMoss = makeMat('mat_gargoyle_moss', 'organic_skin', {
    color: pal.moss, roughness: 0.86, metalness: 0.0,
    weathering: 'subtle'
  });
  const matIron = makeMat('mat_gargoyle_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.56, hdrMetalness: 0.88
  });
  const matBronze = makeMat('mat_gargoyle_bronze', 'metal_hardware', {
    color: pal.bronze, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
  });
  const matWater = makeMat('mat_gargoyle_water', 'glass_clear', {
    color: pal.water, roughness: 0.10, metalness: 0.08,
    transparent: true, opacity: 0.76, side: THREE.FrontSide, depthWrite: false,
    emissive: runeHex, emissiveIntensity: nightMode ? 0.32 : 0.0,
    dayEmissive: pal.water, dayEmissiveIntensity: 0.0,
    nightEmissive: runeHex, nightEmissiveIntensity: 0.32,
    nightUseAccent: true
  });
  const matEyeRune = makeMat('mat_gargoyle_eye_rune', 'emissive_core', {
    color: runeHex, roughness: 0.12, metalness: 0.18,
    emissive: runeHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: runeHex, dayEmissiveIntensity: 0.18,
    nightEmissive: runeHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.weathered_granite;
    const rColor = rHex(applied.accentColor, p.rune);
    if (matByName.mat_gargoyle_stone) matByName.mat_gargoyle_stone.color.set(p.stone);
    if (matByName.mat_gargoyle_stone_dark) matByName.mat_gargoyle_stone_dark.color.set(p.stoneDark);
    if (matByName.mat_gargoyle_stone_trim) matByName.mat_gargoyle_stone_trim.color.set(p.stoneTrim);
    if (matByName.mat_gargoyle_moss) matByName.mat_gargoyle_moss.color.set(p.moss);
    if (matByName.mat_gargoyle_iron) matByName.mat_gargoyle_iron.color.set(p.iron);
    if (matByName.mat_gargoyle_bronze) matByName.mat_gargoyle_bronze.color.set(p.bronze);
    if (matByName.mat_gargoyle_water) {
      matByName.mat_gargoyle_water.color.set(p.water);
      setDayEmissive(matByName.mat_gargoyle_water, p.water, 0.0);
      setNightEmissive(matByName.mat_gargoyle_water, rColor, 0.32);
    }
    if (matByName.mat_gargoyle_eye_rune) {
      matByName.mat_gargoyle_eye_rune.color.set(rColor);
      setDayEmissive(matByName.mat_gargoyle_eye_rune, rColor, 0.18);
      setNightEmissive(matByName.mat_gargoyle_eye_rune, rColor, 1.45);
    }
  });

  // 1. Gothic Wall-Mount Backplate & Corbel Console
  const shieldPts = [
    [0, L.plateTopY],
    [L.plateW * 0.34, L.plateTopY - 0.09 * S],
    [L.plateW * 0.50, 0.14 * S],
    [L.plateW * 0.46, -0.14 * S],
    [L.plateW * 0.24, L.plateBotY + 0.08 * S],
    [0, L.plateBotY],
    [-L.plateW * 0.24, L.plateBotY + 0.08 * S],
    [-L.plateW * 0.46, -0.14 * S],
    [-L.plateW * 0.50, 0.14 * S],
    [-L.plateW * 0.34, L.plateTopY - 0.09 * S]
  ];
  const backplateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    shieldPts, L.plateD, 0.016 * S, { axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 2 }
  ));
  const backplateMesh = markNamedPart(makeMesh('gargoyle_wall_backplate', backplateGeo, matStoneDark));
  backplateMesh.position.set(0, 0, L.plateD * 0.5);
  animGroup.add(backplateMesh);
  backplateGeo.dispose();

  const innerFramePts = shieldPts.map(([px, py]) => [px * 0.80, py * 0.84]);
  const frameGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    innerFramePts, 0.032 * S, 0.010 * S, { axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2 }
  ));
  const frameMesh = makeMesh('gargoyle_backplate_trim', frameGeo, matStoneTrim);
  frameMesh.position.set(0, 0, L.plateD + 0.012 * S);
  animGroup.add(frameMesh);
  frameGeo.dispose();

  // Corbel Cantilever Ledge & Curved Gothic Scroll Bracket
  const ledgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.ledgeW, 0.085 * S, L.ledgeD, 0.018 * S, { segments: 2, smoothness: L.smoothStone, taper: 1.06 }
  ));
  const ledgeMesh = markNamedPart(makeMesh('gargoyle_corbel_ledge', ledgeGeo, matStoneTrim));
  ledgeMesh.position.set(0, L.ledgeY, L.plateD * 0.5 + L.ledgeD * 0.5);
  animGroup.add(ledgeMesh);
  ledgeGeo.dispose();

  const scrollPts = [
    [0.02 * S, -0.02 * S],
    [L.ledgeD * 0.88, -0.02 * S],
    [L.ledgeD * 0.78, -0.11 * S],
    [L.ledgeD * 0.48, -0.16 * S],
    [L.ledgeD * 0.28, -0.26 * S],
    [0.02 * S, -0.31 * S]
  ];
  const scrollGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    scrollPts, L.ledgeW * 0.56, 0.016 * S, { axis: 'x', cornerRadius: 0.018 * S, bevelSegments: 2 }
  ));
  const scrollMesh = markNamedPart(makeMesh('gargoyle_corbel_scroll', scrollGeo, matStoneDark));
  scrollMesh.position.set(0, L.ledgeY - 0.025 * S, L.plateD * 0.55);
  animGroup.add(scrollMesh);
  scrollGeo.dispose();

  // Rear iron wall-anchor cleats (back_34 detail) & side bronze tie rings
  const cleatGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.042 * S, 0.024 * S, 0.006 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
  const ringGeo = new THREE.TorusGeometry(0.036 * S, 0.009 * S, 8, 14);
  for (const sx of [-1, 1]) {
    const strap = makeMesh(`corbel_iron_strap_${sx > 0 ? 'l' : 'r'}`, cleatGeo, matIron);
    strap.position.set(sx * (L.plateW * 0.36), 0.10 * S, L.plateD + 0.012 * S);
    strap.rotation.z = sx * 0.14;
    animGroup.add(strap);

    const rivet = makeMesh(`corbel_bronze_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBronze);
    rivet.position.set(sx * (L.plateW * 0.36), 0.10 * S, L.plateD + 0.025 * S);
    animGroup.add(rivet);

    const ring = makeMesh(`corbel_side_ring_${sx > 0 ? 'l' : 'r'}`, ringGeo, matIron);
    ring.rotation.y = Math.PI * 0.5;
    ring.position.set(sx * (L.ledgeW * 0.5 + 0.012 * S), L.ledgeY - 0.006 * S, L.plateD + L.ledgeD * 0.32);
    animGroup.add(ring);

    const rearAnchor = makeMesh(`backplate_anchor_lug_${sx > 0 ? 'l' : 'r'}`, cleatGeo, matIron);
    rearAnchor.position.set(sx * (L.plateW * 0.24), -0.08 * S, 0.014 * S);
    animGroup.add(rearAnchor);
  }
  cleatGeo.dispose();
  rivetGeo.dispose();
  ringGeo.dispose();

  // Gothic Trefoil Carved Medallion Decal on Lower Corbel Front
  const matCorbelCrest = makeCanvasDecal('mat_gargoyle_corbel_crest', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#383E46';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#B88D4C';
    for (let i = 0; i < 3; i++) {
      const a = -Math.PI * 0.5 + (i * Math.PI * 2) / 3;
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5 + Math.cos(a) * w * 0.15, h * 0.5 + Math.sin(a) * h * 0.15, w * 0.13, 0, Math.PI * 2);
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#555C66';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.08, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 128, height: 128, clipCircle: true, roughness: 0.72, metalness: 0.12 });

  const bossGeo = makeLatheProfile(
    [[0, -0.016 * S], [0.068 * S, -0.016 * S], [0.062 * S, 0.016 * S], [0, 0.016 * S]],
    14
  );
  const corbelBoss = makeMesh('gargoyle_corbel_boss', bossGeo, matStoneTrim);
  corbelBoss.rotation.x = Math.PI * 0.5;
  corbelBoss.position.set(0, L.ledgeY - 0.135 * S, L.plateD * 0.55 + L.ledgeD * 0.58);
  animGroup.add(corbelBoss);
  bossGeo.dispose();

  mountSurfaceDecal('gargoyle_corbel_crest', corbelBoss, matCorbelCrest, [0.105 * S, 0.105 * S], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 2. Upper Dorsal Rainwater Gutter Trough (top_down & back_34 hero detail)
  const gutterGeo = makeRecessedPanel(
    L.gutterW, L.gutterH, L.gutterD, 0.036 * S, L.gutterH * 0.68, 0.012 * S, { upAxis: '+y' }
  );
  const gutterMesh = markNamedPart(makeMesh('gargoyle_gutter_trough', gutterGeo, matStoneDark));
  gutterMesh.position.set(0, 0.21 * S, L.plateD * 0.5 + L.gutterD * 0.45);
  animGroup.add(gutterMesh);
  gutterGeo.dispose();

  const hoodCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.gutterW + 0.06 * S, 0.055 * S, 0.11 * S, 0.014 * S, { segments: 2, smoothness: L.smoothStone, taper: 0.88 }
  ));
  const hoodCap = makeMesh('gargoyle_gutter_hood', hoodCapGeo, matStoneTrim);
  hoodCap.position.set(0, L.plateTopY - 0.055 * S, L.plateD * 0.82);
  animGroup.add(hoodCap);
  hoodCapGeo.dispose();

  // 3. Sculpted Crouching Gargoyle Torso & Dorsal Spine Crest
  const torsoPath = [
    [0, 0.04 * S, L.bodyStartZ],
    [0, 0.09 * S, L.bodyStartZ + (L.bodyEndZ - L.bodyStartZ) * 0.34],
    [0, 0.11 * S, L.bodyStartZ + (L.bodyEndZ - L.bodyStartZ) * 0.72],
    [0, 0.07 * S, L.bodyEndZ]
  ];
  const torsoStations = [
    { t: 0.0, profile: 'circle', scaleX: 0.135 * S, scaleY: 0.145 * S },
    { t: 0.35, profile: 'circle', scaleX: 0.125 * S, scaleY: 0.138 * S },
    { t: 0.74, profile: 'circle', scaleX: 0.158 * S, scaleY: 0.162 * S },
    { t: 1.0, profile: 'circle', scaleX: 0.115 * S, scaleY: 0.118 * S }
  ];
  const torsoGeo = bakeConvexEdgeHighlight(makeLoftSurface(torsoPath, torsoStations, {
    tubularSeg: 14, radialSeg: 14, normalHint: [1, 0, 0], binormalHint: [0, 1, 0]
  }));
  const torsoMesh = markNamedPart(makeMesh('gargoyle_torso', torsoGeo, matStone));
  animGroup.add(torsoMesh);
  torsoGeo.dispose();

  // Stepped Dorsal Spine Ridges along the gargoyle's arched back
  const spineSpikeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(0.032 * S, 0.082 * S, 5)));
  for (let i = 0; i < 4; i++) {
    const t = i / 3;
    const sz = L.bodyStartZ + 0.10 * S + t * (L.bodyEndZ - L.bodyStartZ - 0.14 * S);
    const sy = 0.215 * S + Math.sin(t * Math.PI) * 0.038 * S;
    const spike = makeMesh(`gargoyle_spine_ridge_${i + 1}`, spineSpikeGeo, matStoneTrim);
    spike.position.set(0, sy, sz);
    spike.rotation.set(-0.32 + (rand() - 0.5) * 0.08, (rand() - 0.5) * 0.12, (rand() - 0.5) * 0.06);
    spike.scale.setScalar(0.85 + Math.sin(t * Math.PI) * 0.28);
    animGroup.add(spike);
  }
  spineSpikeGeo.dispose();

  // 4. Muscular Haunches, Forelimbs & Perched Stone Talons
  const haunchGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.105 * S, {
    wSeg: 10, hSeg: 8, amp: 0.06, freq: 2.6, scaleX: 0.78, scaleY: 1.05, scaleZ: 1.25, seed: 19
  })));
  const talonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.034 * S, 0.068 * S, 0.009 * S, 1, 2.4));

  for (const sx of [-1, 1]) {
    const side = sx > 0 ? 'l' : 'r';

    const haunch = makeMesh(`gargoyle_haunch_${side}`, haunchGeo, matStone);
    haunch.position.set(sx * 0.135 * S, 0.015 * S, L.bodyStartZ + 0.11 * S);
    haunch.rotation.set(0.18, sx * 0.16, -sx * 0.10);
    animGroup.add(haunch);

    // Forearm perched firmly onto front lip of the corbel ledge
    const armPts = [
      [sx * 0.145 * S, 0.085 * S, L.bodyEndZ - 0.07 * S],
      [sx * 0.175 * S, -0.015 * S, L.bodyEndZ - 0.01 * S],
      [sx * 0.142 * S, L.ledgeY + 0.048 * S, L.plateD * 0.5 + L.ledgeD - 0.045 * S]
    ];
    const armGeo = bakeConvexEdgeHighlight(makeTaperedTube(
      armPts, [0.056 * S, 0.046 * S, 0.042 * S], 10, 10
    ));
    const armMesh = markNamedPart(makeMesh(`gargoyle_forelimb_${side}`, armGeo, matStone));
    animGroup.add(armMesh);
    armGeo.dispose();

    // 3-toed stone claw gripping the corbel ledge front edge
    for (const [ci, cxOff] of [[-1, -0.032 * S], [0, 0], [1, 0.032 * S]]) {
      const talon = makeMesh(`gargoyle_talon_${side}_${ci + 2}`, talonGeo, matStoneTrim);
      talon.position.set(
        sx * 0.142 * S + cxOff,
        L.ledgeY + 0.036 * S,
        L.plateD * 0.5 + L.ledgeD - 0.010 * S + (ci === 0 ? 0.012 * S : 0)
      );
      talon.rotation.set(0.24, cxOff * 2.2, 0);
      animGroup.add(talon);
    }
  }
  haunchGeo.dispose();
  talonGeo.dispose();

  // 5. Gargoyle Neck, Horned Head, Open Waterspout Jaw & Glowing Rune Eyes
  const neckPts = [
    [0, 0.09 * S, L.bodyEndZ - 0.05 * S],
    [0, 0.10 * S, (L.bodyEndZ + L.neckEndZ) * 0.5],
    [0, L.headCenterY + 0.01 * S, L.neckEndZ + 0.02 * S]
  ];
  const neckGeo = bakeConvexEdgeHighlight(makeTaperedTube(
    neckPts, [0.108 * S, 0.094 * S, 0.088 * S], 10, 12
  ));
  const neckMesh = markNamedPart(makeMesh('gargoyle_neck', neckGeo, matStone));
  animGroup.add(neckMesh);
  neckGeo.dispose();

  // Forged Iron Collar Band around Neck
  const collarGeo = new THREE.TorusGeometry(0.096 * S, 0.016 * S, 8, 16);
  const collarMesh = makeMesh('gargoyle_neck_collar', collarGeo, matIron);
  collarMesh.position.set(0, 0.092 * S, (L.bodyEndZ + L.neckEndZ) * 0.52);
  collarMesh.rotation.x = 0.16;
  animGroup.add(collarMesh);
  collarGeo.dispose();

  // Chiseled Draconic Gargoyle Cranium
  const headGeo = bakeConvexEdgeHighlight(makeCreatureHeadLoft({
    headProfile: 'draconic',
    headLen: L.headLen,
    craniumW: L.craniumW,
    craniumH: L.craniumH,
    snoutW: L.craniumW * 0.70,
    snoutH: L.craniumH * 0.56,
    snoutDrop: 0.025 * S,
    browRidge: 1.45,
    cheekboneFlare: 1.25,
    tubularSeg: 14,
    radialSeg: 14
  }));
  const headMesh = markNamedPart(makeMesh('gargoyle_head', headGeo, matStone));
  headMesh.position.set(0, L.headCenterY, L.neckEndZ);
  animGroup.add(headMesh);
  headGeo.dispose();

  // Wide Open Lower Waterspout Jaw + Stone Drain Collar
  const jawPts = [
    [-0.072 * S, 0.018 * S],
    [0.072 * S, 0.018 * S],
    [0.056 * S, -0.055 * S],
    [0, -0.075 * S],
    [-0.056 * S, -0.055 * S]
  ];
  const jawGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    jawPts, L.headLen * 0.62, 0.010 * S, { axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2 }
  ));
  const jawMesh = markNamedPart(makeMesh('gargoyle_lower_jaw', jawGeo, matStoneDark));
  jawMesh.position.set(0, L.headCenterY - 0.088 * S, L.neckEndZ + L.headLen * 0.36);
  jawMesh.rotation.x = 0.36;
  animGroup.add(jawMesh);
  jawGeo.dispose();

  // Stone Drain Nozzle Ring & Recessed Dark Throat inside the Open Mouth
  const nozzleGeo = new THREE.TorusGeometry(0.054 * S, 0.016 * S, 8, 16);
  const nozzleMesh = markNamedPart(makeMesh('gargoyle_spout_nozzle', nozzleGeo, matStoneTrim));
  nozzleMesh.position.set(0, L.mouthY, L.mouthZ - 0.022 * S);
  nozzleMesh.rotation.x = 0.14;
  animGroup.add(nozzleMesh);
  nozzleGeo.dispose();

  const throatPlugGeo = makeLatheProfile(
    [[0, -0.03 * S], [0.046 * S, -0.03 * S], [0.046 * S, 0.02 * S], [0, 0.02 * S]],
    12
  );
  const throatPlug = makeMesh('gargoyle_drain_throat', throatPlugGeo, matIron);
  throatPlug.rotation.x = Math.PI * 0.5 + 0.14;
  throatPlug.position.set(0, L.mouthY + 0.004 * S, L.mouthZ - 0.048 * S);
  animGroup.add(throatPlug);
  throatPlugGeo.dispose();

  // Carved Stone Fangs, Curved Ram Horns, Pointed Ears & Glowing Rune Eyes
  const fangGeo = makeLatheProfile([[0, 0], [0.013 * S, 0], [0.008 * S, -0.032 * S], [0, -0.044 * S]], 6);
  const eyeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.021 * S, 0)));
  const earPts = [[0, 0], [0.095 * S, 0.065 * S], [0.062 * S, -0.012 * S], [0, -0.028 * S]];
  const earGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    earPts, 0.022 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));

  for (const sx of [-1, 1]) {
    const side = sx > 0 ? 'l' : 'r';

    // Upper stone fang
    const fang = makeMesh(`gargoyle_fang_${side}`, fangGeo, matStoneTrim);
    fang.position.set(sx * 0.046 * S, L.headCenterY - 0.018 * S, L.mouthZ - 0.018 * S);
    fang.rotation.x = 0.12;
    animGroup.add(fang);

    // Swept ram/demon stone horn
    const hornPts = [
      [sx * 0.068 * S, L.headCenterY + 0.078 * S, L.neckEndZ + 0.055 * S],
      [sx * 0.135 * S, L.headCenterY + 0.165 * S, L.neckEndZ - 0.025 * S],
      [sx * 0.155 * S, L.headCenterY + 0.148 * S, L.neckEndZ - 0.145 * S]
    ];
    const hornGeo = bakeConvexEdgeHighlight(makeTaperedTube(
      hornPts, [0.032 * S, 0.022 * S, 0.007 * S], 10, 8
    ));
    const hornMesh = markNamedPart(makeMesh(`gargoyle_horn_${side}`, hornGeo, matStoneTrim));
    animGroup.add(hornMesh);
    hornGeo.dispose();

    // Pointed Gothic bat ear
    const ear = makeMesh(`gargoyle_ear_${side}`, earGeo, matStoneDark);
    ear.position.set(sx * 0.098 * S, L.headCenterY + 0.035 * S, L.neckEndZ + 0.02 * S);
    ear.rotation.set(0.18, sx > 0 ? -0.55 : Math.PI + 0.55, sx * 0.15);
    animGroup.add(ear);

    // Recessed glowing rune eye under brow ridge
    const eye = markNamedPart(makeMesh(`gargoyle_eye_rune_${side}`, eyeGeo, matEyeRune, false));
    eye.position.set(sx * 0.062 * S, L.headCenterY + 0.024 * S, L.neckEndZ + L.headLen * 0.44);
    eye.scale.set(1.15, 0.72, 0.85);
    animGroup.add(eye);
  }
  fangGeo.dispose();
  eyeGeo.dispose();
  earGeo.dispose();

  // 6. Structure Knob 1: Stone Bat-Wings (folded_arch | spread_crest | none)
  if (wingStyle === 'folded_arch' || wingStyle === 'spread_crest') {
    const isSpread = wingStyle === 'spread_crest';
    for (const sx of [-1, 1]) {
      const side = sx > 0 ? 'l' : 'r';
      const shX = sx * 0.125 * S;
      const shY = 0.165 * S;
      const shZ = L.bodyEndZ - 0.09 * S;

      const apexX = sx * (isSpread ? 0.36 * S : 0.23 * S);
      const apexY = isSpread ? 0.44 * S : 0.41 * S;
      const apexZ = isSpread ? L.bodyStartZ + 0.14 * S : L.bodyStartZ + 0.06 * S;

      const tipX = sx * (isSpread ? 0.54 * S : 0.25 * S);
      const tipY = isSpread ? 0.30 * S : 0.15 * S;
      const tipZ = isSpread ? L.bodyStartZ + 0.02 * S : L.bodyStartZ - 0.01 * S;

      const wingArmPts = [
        [shX, shY, shZ],
        [apexX, apexY, apexZ],
        [tipX, tipY, tipZ]
      ];
      const wingArmGeo = bakeConvexEdgeHighlight(makeTaperedTube(
        wingArmPts, [0.044 * S, 0.032 * S, 0.016 * S], 10, 8
      ));
      const wingArm = markNamedPart(makeMesh(`gargoyle_wing_arm_${side}`, wingArmGeo, matStoneTrim));
      animGroup.add(wingArm);
      wingArmGeo.dispose();

      // Secondary wing finger rib bridging apex to lower flank
      const midRibEnd = [
        sx * (isSpread ? 0.34 * S : 0.18 * S),
        isSpread ? 0.08 * S : 0.04 * S,
        L.bodyStartZ + 0.08 * S
      ];
      makeStrutBetween(`gargoyle_wing_rib_${side}`, [apexX, apexY, apexZ], midRibEnd, [0.020 * S, 0.012 * S], matStoneTrim, {
        embed: 0.018 * S, radialSeg: 7, parent: animGroup
      });

      // Carved stone wing membrane slab with Gothic scalloped lower edge
      const memW = isSpread ? 0.34 * S : 0.22 * S;
      const memH = isSpread ? 0.30 * S : 0.28 * S;
      const memPts = [
        [0, 0],
        [memW * 0.45, memH * 0.96],
        [memW, memH * 0.42],
        [memW * 0.72, memH * 0.16],
        [memW * 0.48, -memH * 0.18],
        [memW * 0.22, -memH * 0.06]
      ];
      const memGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        memPts, 0.036 * S, 0.009 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }
      ));
      const memMesh = markNamedPart(makeMesh(`gargoyle_wing_membrane_${side}`, memGeo, matStone));
      memMesh.position.set(shX, shY - 0.02 * S, shZ - 0.02 * S);
      memMesh.rotation.set(
        isSpread ? -0.14 : -0.08,
        sx > 0 ? (isSpread ? 0.42 : 1.02) : (isSpread ? Math.PI - 0.42 : Math.PI - 1.02),
        0
      );
      animGroup.add(memMesh);
      memGeo.dispose();
    }
  } else {
    // Wingless variant: sculpted stone shoulder scroll pauldrons for strong silhouette
    const scrollShGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.13 * S, 0.18 * S, 0.024 * S, 2, L.smoothStone));
    for (const sx of [-1, 1]) {
      const sh = makeMesh(`gargoyle_shoulder_scroll_${sx > 0 ? 'l' : 'r'}`, scrollShGeo, matStoneTrim);
      sh.position.set(sx * 0.145 * S, 0.155 * S, L.bodyEndZ - 0.09 * S);
      sh.rotation.set(0.22, sx * 0.18, -sx * 0.24);
      animGroup.add(sh);
    }
    scrollShGeo.dispose();
  }

  // 7. Structure Knob 2: Rainwater Gutter Pool & Parabolic Spout Stream
  if (hasRainStream) {
    const poolGeo = makeRoundedBox(L.gutterW - 0.082 * S, 0.028 * S, L.gutterD - 0.075 * S, 0.008 * S, 1, 2.5);
    const poolMesh = makeMesh('gargoyle_gutter_water', poolGeo, matWater, false);
    poolMesh.position.set(0, 0.215 * S, L.plateD * 0.5 + L.gutterD * 0.45);
    animGroup.add(poolMesh);
    poolGeo.dispose();

    const streamPts = [
      [0, L.mouthY + 0.004 * S, L.mouthZ - 0.042 * S],
      [0, L.mouthY - 0.025 * S, L.mouthZ + 0.10 * S],
      [0, L.mouthY - 0.135 * S, L.mouthZ + 0.22 * S],
      [0, L.mouthY - 0.345 * S, L.mouthZ + 0.30 * S]
    ];
    const streamGeo = makeTaperedTube(
      streamPts, [0.036 * S, 0.032 * S, 0.025 * S, 0.015 * S], 14, 10
    );
    const streamMesh = markNamedPart(makeMesh('gargoyle_rain_stream', streamGeo, matWater, false));
    animGroup.add(streamMesh);
    streamGeo.dispose();

    const dropGeo = makeSmoothBlob(0.019 * S, { wSeg: 8, hSeg: 6, amp: 0.08, freq: 2.0, scaleX: 0.78, scaleY: 1.35, scaleZ: 0.78, seed: 31 });
    const dropPositions = [
      [0.028 * S, L.mouthY - 0.19 * S, L.mouthZ + 0.25 * S],
      [-0.026 * S, L.mouthY - 0.27 * S, L.mouthZ + 0.29 * S],
      [0.014 * S, L.mouthY - 0.39 * S, L.mouthZ + 0.32 * S]
    ];
    for (const [di, [dx, dy, dz]] of dropPositions.entries()) {
      const drop = makeMesh(`gargoyle_rain_drop_${di + 1}`, dropGeo, matWater, false);
      drop.position.set(dx, dy, dz);
      drop.rotation.x = 0.25;
      drop.userData.allowFloat = true;
      animGroup.add(drop);
    }
    dropGeo.dispose();
  }

  // 8. Asymmetric Weathered Moss Tufts (Hero Asymmetry across Front & Top-Down Views)
  const mossGeo = makeSmoothBlob(0.058 * S, { wSeg: 8, hSeg: 6, amp: 0.12, freq: 3.2, scaleX: 1.35, scaleY: 0.55, scaleZ: 1.15, seed: 47 });
  const mossSpots = [
    [-0.12 * S, 0.255 * S, L.plateD + 0.06 * S, 1.0],
    [0.16 * S, L.ledgeY + 0.042 * S, L.plateD + 0.14 * S, 0.85],
    [-0.17 * S, L.ledgeY + 0.044 * S, L.plateD + L.ledgeD * 0.58, 0.72]
  ];
  for (const [mi, [mx, my, mz, ms]] of mossSpots.entries()) {
    const moss = makeMesh(`gargoyle_moss_tuft_${mi + 1}`, mossGeo, matMoss);
    moss.position.set(mx, my, mz);
    moss.scale.setScalar(ms);
    moss.rotation.y = (rand() - 0.5) * 1.4;
    animGroup.add(moss);
  }
  mossGeo.dispose();

  // 9. Sockets & Analytical Colliders
  addSocket('spout_mouth', animGroup, [0, L.mouthY, L.mouthZ], [0, 0, 0], {
    accepts: ['vfx_breath', 'vfx_trail', 'pipe_port']
  });
  addSocket('top_perch', animGroup, [0, L.plateTopY, L.plateD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('wall_mount', animGroup, [0, 0, 0], [0, Math.PI, 0], {
    provides: 'prop_small'
  });

  addAutoCollider([backplateMesh, ledgeMesh, scrollMesh], {
    name: 'col_gargoyle_corbel',
    type: 'box',
    parentNode: animGroup,
    layer: 'architecture'
  });
  addAutoCollider([torsoMesh, neckMesh, headMesh, jawMesh], {
    name: 'col_gargoyle_body',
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
    alignMode: 'wall-back',
    rigMetrics: {}
  });
}