// Asset: wall_sconce | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Pivot: wall-back

export const meta = {
  id: 'wall_sconce',
  name: 'Stylized Wall Sconce',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.34,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'light_source', 'night_emissive', 'customizable_colorway'],
  sceneTags: ['lighting', 'lamp', 'sconce', 'wall', 'lantern', 'interior', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    vfx_emitter: 'Lantern core center for warm flame, ember, or halo light VFX',
    wall_mount: 'Rear wall-plate mounting anchor at z = 0 facing +Z'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'antique_brass',
      options: ['antique_brass', 'forged_iron', 'gilded_ivory']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    armReach: {
      type: 'number',
      group: 'proportion',
      default: 0.32,
      min: 0.24,
      max: 0.44,
      step: 0.02
    },
    hasProtectiveCage: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasScrollBracket: {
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
      label: 'Antique Brass Sconce',
      values: { colorway: 'antique_brass', accentColor: '', armReach: 0.32, hasProtectiveCage: true, hasScrollBracket: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Iron Sconce',
      values: { colorway: 'forged_iron', accentColor: '', armReach: 0.24, hasProtectiveCage: false, hasScrollBracket: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Hall Sconce',
      values: { colorway: 'gilded_ivory', accentColor: '', armReach: 0.42, hasProtectiveCage: true, hasScrollBracket: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Nighttime Hearth Sconce',
      values: { colorway: 'forged_iron', accentColor: '#FF9E2C', armReach: 0.34, hasProtectiveCage: true, hasScrollBracket: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Arcane Open-Glass Sconce',
      values: { colorway: 'gilded_ivory', accentColor: '#00E5FF', armReach: 0.36, hasProtectiveCage: false, hasScrollBracket: true, nightMode: true, scale: 1.05 }
    }
  },
  relatedAssets: [
    'iron_floor_candelabra',
    'hanging_tavern_chandelier',
    'brass_desk_lamp',
    'courtyard_street_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween, makeRoundedBox, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['antique_brass', 'forged_iron', 'gilded_ivory'], 'antique_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const armReach = clamp(options.armReach, 0.24, 0.44, 0.32);
  const hasProtectiveCage = options.hasProtectiveCage !== undefined ? Boolean(options.hasProtectiveCage) : true;
  const hasScrollBracket = options.hasScrollBracket !== undefined ? Boolean(options.hasScrollBracket) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, armReach, hasProtectiveCage, hasScrollBracket, nightMode, scale: scaleVal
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
    antique_brass: { plinth: '#6E4726', body: '#4A3B31', trim: '#D4A24C', wax: '#FFF4DE', glass: '#FFE3B3', glow: '#FF9E2C' },
    forged_iron:   { plinth: '#525964', body: '#363D46', trim: '#9DA9B8', wax: '#F2ECE1', glass: '#B8E0F6', glow: '#FFB347' },
    gilded_ivory:  { plinth: '#8C6239', body: '#E8DFD1', trim: '#E6B84C', wax: '#FFF9ED', glass: '#FFF0C8', glow: '#FFAA3B' }
  };
  const pal = PALETTES[colorway] || PALETTES.antique_brass;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const plinthW = 0.20 * S;
  const plinthH = 0.40 * S;
  const plinthD = 0.028 * S;
  const plateW = 0.156 * S;
  const plateH = 0.33 * S;
  const plateD = 0.018 * S;
  const plateFrontZ = plinthD + plateD * 0.65;
  const armCollarY = 0.055 * S;
  const bossY = -0.095 * S;
  const lanternZ = armReach * S;
  const lanternCenterY = -0.010 * S;
  const glassH = 0.19 * S;
  const lanternTopY = lanternCenterY + glassH * 0.5;
  const lanternBotY = lanternCenterY - glassH * 0.5;
  const coreY = lanternBotY + 0.095 * S;
  const rGlassBelly = 0.088 * S;
  const rCage = 0.098 * S;
  const rBossCap = 0.028 * S;

  const L = strictLayout({
    S, plinthW, plinthH, plinthD, plateW, plateH, plateD, plateFrontZ,
    armCollarY, bossY, lanternZ, lanternCenterY, glassH, lanternTopY, lanternBotY,
    coreY, rGlassBelly, rCage, rBossCap, hasProtectiveCage, hasScrollBracket
  });

  const matPlinth = makeMat('mat_sconce_plinth', 'wood_natural', {
    color: pal.plinth,
    roughness: 0.78,
    metalness: 0.02,
    microTexture: true,
    microKind: colorway === 'forged_iron' ? 'stone' : 'wood',
    weathering: roleProfile.weatheringPreset
  });
  const matBody = makeMat('mat_sconce_body', 'primary_surface', {
    color: pal.body,
    roughness: 0.34,
    metalness: 0.52,
    hdrMetalness: 0.86,
    microTexture: true,
    microKind: 'metal',
    weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_sconce_trim', 'metal_hardware', {
    color: pal.trim,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matWax = makeMat('mat_sconce_wax', 'secondary_trim', {
    color: pal.wax,
    roughness: 0.66,
    metalness: 0.02
  });
  const matGlass = makeMat('mat_sconce_glass', 'glass_clear', {
    color: pal.glass,
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.34,
    depthWrite: false,
    side: THREE.FrontSide,
    transparentLayer: 'outer',
    emissive: glowHex,
    emissiveIntensity: nightMode ? 0.22 : 0.0,
    dayEmissive: '#000000',
    dayEmissiveIntensity: 0.0,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 0.22,
    nightUseAccent: true
  });
  const matCore = makeMat('mat_sconce_core', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.08,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 2.0 : 0.26,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.26,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 2.0,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.antique_brass;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_sconce_plinth) matByName.mat_sconce_plinth.color.set(p.plinth);
    if (matByName.mat_sconce_body) matByName.mat_sconce_body.color.set(p.body);
    if (matByName.mat_sconce_trim) matByName.mat_sconce_trim.color.set(p.trim);
    if (matByName.mat_sconce_wax) matByName.mat_sconce_wax.color.set(p.wax);
    if (matByName.mat_sconce_glass) {
      matByName.mat_sconce_glass.color.set(p.glass);
      setDayEmissive(matByName.mat_sconce_glass, '#000000', 0.0);
      setNightEmissive(matByName.mat_sconce_glass, gHex, 0.22);
    }
    if (matByName.mat_sconce_core) {
      matByName.mat_sconce_core.color.set(gHex);
      setDayEmissive(matByName.mat_sconce_core, gHex, 0.26);
      setNightEmissive(matByName.mat_sconce_core, gHex, 2.0);
    }
  });

  const shieldPts = [
    [0, L.plinthH * 0.50],
    [L.plinthW * 0.42, L.plinthH * 0.40],
    [L.plinthW * 0.50, L.plinthH * 0.14],
    [L.plinthW * 0.44, -L.plinthH * 0.28],
    [0, -L.plinthH * 0.50],
    [-L.plinthW * 0.44, -L.plinthH * 0.28],
    [-L.plinthW * 0.50, L.plinthH * 0.14],
    [-L.plinthW * 0.42, L.plinthH * 0.40]
  ];
  const plinthGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(shieldPts, L.plinthD, 0.008 * S, {
    axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 2
  }));
  const plinthMesh = markNamedPart(makeMesh('sconce_wall_plinth', plinthGeo, matPlinth));
  plinthMesh.position.set(0, 0, L.plinthD * 0.5);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const innerPlatePts = shieldPts.map(([x, y]) => [x * 0.78, y * 0.82]);
  const plateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(innerPlatePts, L.plateD, 0.006 * S, {
    axis: 'z', cornerRadius: 0.011 * S, bevelSegments: 2
  }));
  const plateMesh = markNamedPart(makeMesh('sconce_backplate', plateGeo, matBody));
  plateMesh.position.set(0, 0, L.plinthD + L.plateD * 0.15);
  animGroup.add(plateMesh);
  plateGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
  const rivetPositions = [
    [-L.plateW * 0.34, L.plateH * 0.33],
    [L.plateW * 0.34, L.plateH * 0.33],
    [-L.plateW * 0.32, -L.plateH * 0.27],
    [L.plateW * 0.32, -L.plateH * 0.27]
  ];
  for (const [idx, [rx, ry]] of rivetPositions.entries()) {
    const rivet = makeMesh(`sconce_rivet_${idx + 1}`, rivetGeo, matTrim);
    rivet.position.set(rx, ry, L.plateFrontZ + 0.002 * S);
    animGroup.add(rivet);
  }
  rivetGeo.dispose();

  const bossGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.036 * S, 0],
    [0.036 * S, 0.008 * S],
    [L.rBossCap, 0.018 * S],
    [0, 0.018 * S]
  ], 18));
  const bossMesh = markNamedPart(makeMesh('sconce_emblem_boss', bossGeo, matTrim));
  bossMesh.rotation.x = Math.PI * 0.5;
  bossMesh.position.set(0, L.bossY, L.plateFrontZ - 0.004 * S);
  animGroup.add(bossMesh);
  bossGeo.dispose();

  const matEmblemDecal = makeCanvasDecal('mat_sconce_emblem_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.44;
    ctx2d.fillStyle = '#3B2A1A';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 8;
    ctx2d.stroke();
    ctx2d.strokeStyle = '#FFF2CC';
    ctx2d.lineWidth = 4;
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * r * 0.28, cy + Math.sin(a) * r * 0.28);
      ctx2d.lineTo(cx + Math.cos(a) * r * 0.72, cy + Math.sin(a) * r * 0.72);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#FFAA3B';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.22, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.30, metalness: 0.35 });
  mountSurfaceDecal('sconce_emblem_decal', bossMesh, matEmblemDecal, [L.rBossCap * 1.72, L.rBossCap * 1.72], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0035 * S,
    parent: animGroup
  });

  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.038 * S, 0],
    [0.036 * S, 0.012 * S],
    [0.025 * S, 0.026 * S],
    [0.022 * S, 0.036 * S],
    [0, 0.036 * S]
  ], 16));
  const collarMesh = markNamedPart(makeMesh('sconce_arm_collar', collarGeo, matTrim));
  collarMesh.rotation.x = Math.PI * 0.5;
  collarMesh.position.set(0, L.armCollarY, L.plateFrontZ - 0.006 * S);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const armPts = [
    [0, L.armCollarY, L.plateFrontZ - 0.004 * S],
    [0, L.armCollarY + 0.052 * S, L.lanternZ * 0.38],
    [0, L.lanternTopY + 0.118 * S, L.lanternZ * 0.74],
    [0, L.lanternTopY + 0.112 * S, L.lanternZ],
    [0, L.lanternTopY + 0.072 * S, L.lanternZ]
  ];
  const armGeo = makeTaperedTube(armPts, [0.019 * S, 0.016 * S, 0.014 * S, 0.014 * S, 0.015 * S], 22, 12, {
    profile: 'round', capEnds: true
  });
  const armMesh = markNamedPart(makeMesh('sconce_main_arm', armGeo, matBody));
  animGroup.add(armMesh);
  armGeo.dispose();

  const armRing = makeMesh('sconce_arm_ring', new THREE.TorusGeometry(0.020 * S, 0.0065 * S, 8, 16), matTrim);
  armRing.position.set(0, L.armCollarY + 0.068 * S, L.lanternZ * 0.44);
  armRing.rotation.x = -0.38;
  animGroup.add(armRing);

  if (L.hasScrollBracket) {
    const scrollPts = [
      [0, L.bossY + 0.012 * S, L.plateFrontZ + 0.004 * S],
      [0, L.bossY + 0.032 * S, L.lanternZ * 0.34],
      [0, L.armCollarY - 0.015 * S, L.lanternZ * 0.42],
      [0, L.armCollarY + 0.062 * S, L.lanternZ * 0.54]
    ];
    const scrollGeo = makeTaperedTube(scrollPts, [0.013 * S, 0.012 * S, 0.011 * S, 0.011 * S], 18, 10, {
      profile: 'strap', aspect: 0.60, capEnds: true
    });
    const scrollMesh = markNamedPart(makeMesh('sconce_scroll_bracket', scrollGeo, matBody));
    animGroup.add(scrollMesh);
    scrollGeo.dispose();

    const curlPts = [
      [0, L.bossY + 0.032 * S, L.lanternZ * 0.34],
      [0, L.bossY + 0.006 * S, L.lanternZ * 0.44],
      [0, L.bossY + 0.026 * S, L.lanternZ * 0.50],
      [0, L.bossY + 0.044 * S, L.lanternZ * 0.44]
    ];
    const curlGeo = makeTaperedTube(curlPts, [0.010 * S, 0.009 * S, 0.008 * S, 0.007 * S], 14, 8, {
      profile: 'round', capEnds: true
    });
    const curlMesh = makeMesh('sconce_scroll_curl', curlGeo, matTrim);
    animGroup.add(curlMesh);
    curlGeo.dispose();

    makeStrutBetween(
      'sconce_scroll_tie',
      [0, L.armCollarY + 0.012 * S, L.plateFrontZ + 0.018 * S],
      [0, L.armCollarY - 0.008 * S, L.lanternZ * 0.42],
      [0.008 * S, 0.008 * S],
      matTrim,
      { embed: 0.010 * S, radialSeg: 8, parent: animGroup }
    );
  }

  const crownHubGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.036 * S, 0],
    [0.034 * S, 0.022 * S],
    [0.024 * S, 0.042 * S],
    [0.026 * S, 0.058 * S],
    [0, 0.062 * S]
  ], 16));
  const crownHub = markNamedPart(makeMesh('sconce_crown_hub', crownHubGeo, matTrim));
  crownHub.position.set(0, L.lanternTopY + 0.046 * S, L.lanternZ);
  animGroup.add(crownHub);
  crownHubGeo.dispose();

  const topFinialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.018 * S, 0],
    [0.022 * S, 0.014 * S],
    [0.010 * S, 0.034 * S],
    [0.014 * S, 0.044 * S],
    [0, 0.060 * S]
  ], 14));
  const topFinial = makeMesh('sconce_top_finial', topFinialGeo, matTrim);
  topFinial.position.set(0, L.lanternTopY + 0.110 * S, L.lanternZ);
  animGroup.add(topFinial);
  topFinialGeo.dispose();

  const hoodGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.010 * S],
    [0.072 * S, -0.010 * S],
    [0.118 * S, -0.004 * S],
    [0.120 * S, 0.008 * S],
    [0.092 * S, 0.032 * S],
    [0.052 * S, 0.052 * S],
    [0.034 * S, 0.064 * S],
    [0, 0.064 * S]
  ], 20));
  const hoodMesh = markNamedPart(makeMesh('sconce_lantern_hood', hoodGeo, matBody));
  hoodMesh.position.set(0, L.lanternTopY - 0.004 * S, L.lanternZ);
  animGroup.add(hoodMesh);
  hoodGeo.dispose();

  const hoodRim = makeMesh('sconce_hood_rim', new THREE.TorusGeometry(0.118 * S, 0.0085 * S, 8, 22), matTrim);
  hoodRim.rotation.x = Math.PI * 0.5;
  hoodRim.position.set(0, L.lanternTopY - 0.002 * S, L.lanternZ);
  animGroup.add(hoodRim);

  const ventGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.016 * S, 0.012 * S, 0.003 * S, 1, 2.5));
  for (let i = 0; i < 4; i++) {
    const ang = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
    const vent = makeMesh(`sconce_vent_${i + 1}`, ventGeo, matTrim);
    vent.position.set(
      Math.cos(ang) * 0.042 * S,
      L.lanternTopY + 0.054 * S,
      L.lanternZ + Math.sin(ang) * 0.042 * S
    );
    vent.rotation.y = -ang + Math.PI * 0.5;
    animGroup.add(vent);
  }
  ventGeo.dispose();

  const glassGeo = makeLatheProfile([
    [0, -L.glassH * 0.5],
    [0.056 * S, -L.glassH * 0.5],
    [0.078 * S, -L.glassH * 0.22],
    [L.rGlassBelly, 0.010 * S],
    [0.080 * S, L.glassH * 0.30],
    [0.068 * S, L.glassH * 0.5],
    [0, L.glassH * 0.5]
  ], 22);
  const glassMesh = markNamedPart(makeMesh('sconce_glass_globe', glassGeo, matGlass, false));
  glassMesh.position.set(0, L.lanternCenterY, L.lanternZ);
  animGroup.add(glassMesh);
  glassGeo.dispose();

  const lowerCupGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.042 * S],
    [0.026 * S, -0.042 * S],
    [0.052 * S, -0.026 * S],
    [0.072 * S, -0.006 * S],
    [0.076 * S, 0.010 * S],
    [0.058 * S, 0.012 * S],
    [0, 0.012 * S]
  ], 20));
  const lowerCup = markNamedPart(makeMesh('sconce_lower_cup', lowerCupGeo, matBody));
  lowerCup.position.set(0, L.lanternBotY - 0.002 * S, L.lanternZ);
  animGroup.add(lowerCup);
  lowerCupGeo.dispose();

  const botFinialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.066 * S],
    [0.011 * S, -0.042 * S],
    [0.024 * S, -0.022 * S],
    [0.018 * S, -0.006 * S],
    [0.028 * S, 0.006 * S],
    [0, 0.006 * S]
  ], 14));
  const botFinial = makeMesh('sconce_bottom_finial', botFinialGeo, matTrim);
  botFinial.position.set(0, L.lanternBotY - 0.036 * S, L.lanternZ);
  animGroup.add(botFinial);
  botFinialGeo.dispose();

  const candleGeo = makeLatheProfile([
    [0, 0],
    [0.028 * S, 0],
    [0.026 * S, 0.068 * S],
    [0.022 * S, 0.076 * S],
    [0, 0.076 * S]
  ], 14);
  const candleMesh = markNamedPart(makeMesh('sconce_candle_sleeve', candleGeo, matWax));
  candleMesh.position.set(0, L.lanternBotY + 0.004 * S, L.lanternZ);
  animGroup.add(candleMesh);
  candleGeo.dispose();

  const wickCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.032 * S, 0],
    [0.028 * S, 0.012 * S],
    [0.016 * S, 0.016 * S],
    [0, 0.016 * S]
  ], 14));
  const wickCollar = makeMesh('sconce_wick_collar', wickCollarGeo, matTrim);
  wickCollar.position.set(0, L.lanternBotY + 0.074 * S, L.lanternZ);
  animGroup.add(wickCollar);
  wickCollarGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, L.lanternZ], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { bobAmpMeters: 0.003 * S, bobHz: 1.4 }
  }));

  const flameGeo = makeLatheProfile([
    [0, -0.008 * S],
    [0.014 * S, 0.002 * S],
    [0.022 * S, 0.018 * S],
    [0.016 * S, 0.042 * S],
    [0.006 * S, 0.062 * S],
    [0, 0.072 * S]
  ], 14);
  const flameMesh = markNamedPart(makeMesh('sconce_flame_core', flameGeo, matCore, false));
  corePivot.add(flameMesh);
  flameGeo.dispose();

  const coreGem = makeMesh('sconce_core_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0))), matCore, false);
  coreGem.position.set(0, 0.022 * S, 0);
  corePivot.add(coreGem);

  if (L.hasProtectiveCage) {
    const eqRing = makeMesh('sconce_cage_equator', new THREE.TorusGeometry(L.rCage, 0.0065 * S, 8, 22), matTrim);
    eqRing.rotation.x = Math.PI * 0.5;
    eqRing.position.set(0, L.lanternCenterY + 0.008 * S, L.lanternZ);
    animGroup.add(eqRing);

    const cageRivetGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
      const ang = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
      const ca = Math.cos(ang);
      const sa = Math.sin(ang);
      const ribPts = [
        [ca * 0.074 * S, L.lanternBotY - 0.006 * S, L.lanternZ + sa * 0.074 * S],
        [ca * L.rCage, L.lanternCenterY - 0.032 * S, L.lanternZ + sa * L.rCage],
        [ca * (L.rCage + 0.004 * S), L.lanternCenterY + 0.014 * S, L.lanternZ + sa * (L.rCage + 0.004 * S)],
        [ca * 0.094 * S, L.lanternTopY - 0.004 * S, L.lanternZ + sa * 0.094 * S]
      ];
      const ribGeo = makeTaperedTube(ribPts, [0.0065 * S, 0.007 * S, 0.007 * S, 0.0065 * S], 14, 8, {
        profile: 'round', capEnds: true
      });
      const ribMesh = makeMesh(`sconce_cage_rib_${i + 1}`, ribGeo, matBody);
      animGroup.add(ribMesh);
      ribGeo.dispose();

      const cRivet = makeMesh(`sconce_cage_rivet_${i + 1}`, cageRivetGeo, matTrim);
      cRivet.position.set(ca * (L.rCage + 0.005 * S), L.lanternCenterY + 0.008 * S, L.lanternZ + sa * (L.rCage + 0.005 * S));
      animGroup.add(cRivet);
    }
    cageRivetGeo.dispose();
  }

  addSocket('vfx_emitter', corePivot, [0, 0.025 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('wall_mount', animGroup, [0, 0, 0], [0, 0, 0], {
    accepts: ['prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_sconce_body',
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