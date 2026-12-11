// Asset: wire_egg_whisk | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Stylized vinyl_chibi culinary balloon wire egg whisk with ergonomic lathe handle,
// tapered riveted ferrule, staggered spring-steel wire loops, optional aeration core & batter drips.

export const meta = {
  id: 'wire_egg_whisk',
  name: 'Wire Egg Whisk',
  pack: 'food_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.14,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'handheld_tool', 'culinary_utensil', 'customizable_colorway'],
  sceneTags: ['kitchen', 'utensil', 'whisk', 'baking', 'food', 'culinary', 'prop', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center of mass for pickup collection and display stands',
    grip: 'Ergonomic handle grip center for character hand attachment'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_steel',
      options: ['classic_steel', 'artisan_copper', 'pastel_bakery']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    wireCount: {
      type: 'number',
      group: 'structure',
      default: 6,
      min: 4,
      max: 8,
      step: 1
    },
    balloonWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.75,
      max: 1.30,
      step: 0.05
    },
    hasBatterDrips: {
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
      label: 'Classic Balloon Whisk',
      values: { colorway: 'classic_steel', accentColor: '', wireCount: 6, balloonWidth: 1.0, hasBatterDrips: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Slim French Whisk',
      values: { colorway: 'classic_steel', accentColor: '', wireCount: 4, balloonWidth: 0.75, hasBatterDrips: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Chef Balloon Whisk',
      values: { colorway: 'artisan_copper', accentColor: '', wireCount: 8, balloonWidth: 1.30, hasBatterDrips: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Midnight Patisserie Whisk',
      values: { colorway: 'pastel_bakery', accentColor: '#FF9E2C', wireCount: 6, balloonWidth: 1.05, hasBatterDrips: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Clean Copper Whip',
      values: { colorway: 'artisan_copper', accentColor: '#00E5FF', wireCount: 7, balloonWidth: 0.90, hasBatterDrips: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wooden_mixing_bowl',
    'ceramic_egg_cup',
    'silicone_baking_spatula',
    'brass_measuring_spoons'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, rand, strictLayout, inferPropVfxRoleProfile,
    makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_steel', 'artisan_copper', 'pastel_bakery'], 'classic_steel');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const wireCount = clampInt(options.wireCount, 4, 8, 6);
  const balloonWidth = clamp(options.balloonWidth, 0.75, 1.30, 1.0);
  const hasBatterDrips = options.hasBatterDrips !== undefined ? Boolean(options.hasBatterDrips) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, wireCount, balloonWidth, hasBatterDrips, nightMode, scale: scaleVal
  });

  const roleProfile = inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags
  });

  const PALETTES = {
    classic_steel: {
      handle: '#9C6B3F',
      grip: '#3E4652',
      ferrule: '#B8C4D0',
      wire: '#D4DEE8',
      accent: '#D4A24C',
      batter: '#F7C948',
      gem: '#FF9E2C'
    },
    artisan_copper: {
      handle: '#6E4726',
      grip: '#4A3426',
      ferrule: '#C97B53',
      wire: '#CED8E2',
      accent: '#E6B84C',
      batter: '#FFD25A',
      gem: '#FF6B4A'
    },
    pastel_bakery: {
      handle: '#68B89A',
      grip: '#FFF6E5',
      ferrule: '#D8E2EC',
      wire: '#DCE6F0',
      accent: '#D4A24C',
      batter: '#FFF1B8',
      gem: '#C93B4B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_steel;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const pommelH = 0.026 * S;
  const handleBotY = pommelH - 0.004 * S;
  const handleH = 0.156 * S;
  const handleTopY = handleBotY + handleH;
  const rHandleMax = 0.024 * S;
  const rHandleNeck = 0.017 * S;
  const ferruleBotY = handleTopY - 0.006 * S;
  const ferruleH = 0.056 * S;
  const ferruleTopY = ferruleBotY + ferruleH;
  const rFerruleBot = 0.020 * S;
  const rFerruleTop = 0.0235 * S;
  const wireH = 0.195 * S;
  const rBalloonBase = 0.058 * balloonWidth * S;
  const rWire = 0.0025 * S;
  const totalH = ferruleTopY + wireH;

  const L = strictLayout({
    S, pommelH, handleBotY, handleH, handleTopY, rHandleMax, rHandleNeck,
    ferruleBotY, ferruleH, ferruleTopY, rFerruleBot, rFerruleTop,
    wireH, rBalloonBase, rWire, totalH
  });

  const matHandle = makeMat('mat_whisk_handle', 'wood_natural', {
    color: pal.handle,
    roughness: 0.74,
    metalness: 0.02,
    microKind: 'wood',
    weathering: roleProfile.weatheringPreset
  });
  const matGrip = makeMat('mat_whisk_grip', 'secondary_trim', {
    color: pal.grip,
    roughness: 0.84,
    metalness: 0.0,
    microKind: 'rubber'
  });
  const matFerrule = makeMat('mat_whisk_ferrule', 'metal_hardware', {
    color: pal.ferrule,
    roughness: 0.28,
    metalness: 0.54,
    hdrMetalness: 0.88
  });
  const matWire = makeMat('mat_whisk_wire', 'metal_hardware', {
    color: pal.wire,
    roughness: 0.20,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matAccent = makeMat('mat_whisk_accent', 'metal_hardware', {
    color: pal.accent,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matBatter = makeMat('mat_whisk_batter', 'organic_skin', {
    color: pal.batter,
    roughness: 0.14,
    metalness: 0.04,
    aoMode: 'warm'
  });
  const matBadgeGem = makeMat('mat_whisk_badge_gem', 'emissive_core', {
    color: gemHex,
    roughness: 0.12,
    metalness: 0.14,
    emissive: gemHex,
    emissiveIntensity: nightMode ? 1.30 : 0.14,
    dayEmissive: gemHex,
    dayEmissiveIntensity: 0.14,
    nightEmissive: gemHex,
    nightEmissiveIntensity: 1.30,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_steel;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_whisk_handle) matByName.mat_whisk_handle.color.set(p.handle);
    if (matByName.mat_whisk_grip) matByName.mat_whisk_grip.color.set(p.grip);
    if (matByName.mat_whisk_ferrule) matByName.mat_whisk_ferrule.color.set(p.ferrule);
    if (matByName.mat_whisk_wire) matByName.mat_whisk_wire.color.set(p.wire);
    if (matByName.mat_whisk_accent) matByName.mat_whisk_accent.color.set(p.accent);
    if (matByName.mat_whisk_batter) matByName.mat_whisk_batter.color.set(p.batter);
    if (matByName.mat_whisk_badge_gem) {
      matByName.mat_whisk_badge_gem.color.set(gHex);
      setDayEmissive(matByName.mat_whisk_badge_gem, gHex, 0.14);
      setNightEmissive(matByName.mat_whisk_badge_gem, gHex, 1.30);
    }
  });

  const pommelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rHandleMax * 0.78, 0],
    [L.rHandleMax * 0.90, L.pommelH * 0.25],
    [L.rHandleMax * 0.96, L.pommelH * 0.72],
    [L.rHandleMax * 0.88, L.pommelH],
    [0, L.pommelH]
  ], 18));
  animGroup.add(markNamedPart(makeMesh('whisk_pommel_cap', pommelGeo, matFerrule)));
  pommelGeo.dispose();

  const pommelRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rHandleMax * 0.82, L.pommelH - 0.003 * S],
    [L.rHandleMax * 1.04, L.pommelH - 0.001 * S],
    [L.rHandleMax * 1.04, L.pommelH + 0.008 * S],
    [L.rHandleMax * 0.82, L.pommelH + 0.010 * S],
    [L.rHandleMax * 0.82, L.pommelH - 0.003 * S]
  ], 18));
  animGroup.add(makeMesh('whisk_pommel_ring', pommelRingGeo, matAccent));
  pommelRingGeo.dispose();

  const handleGeo = makeLatheProfile([
    [0, L.handleBotY],
    [L.rHandleMax * 0.88, L.handleBotY],
    [L.rHandleMax * 0.98, L.handleBotY + L.handleH * 0.18],
    [L.rHandleMax * 1.04, L.handleBotY + L.handleH * 0.45],
    [L.rHandleMax * 0.95, L.handleBotY + L.handleH * 0.74],
    [L.rHandleNeck, L.handleTopY],
    [0, L.handleTopY]
  ], 20);
  const handleMesh = markNamedPart(makeMesh('whisk_handle_body', handleGeo, matHandle));
  animGroup.add(handleMesh);
  handleGeo.dispose();

  for (let i = 0; i < 3; i++) {
    const gy = L.handleBotY + L.handleH * (0.22 + i * 0.11);
    const rBand = L.rHandleMax * (1.03 + (i === 1 ? 0.03 : 0.01));
    const bandGeo = makeLatheProfile([
      [rBand - 0.004 * S, gy - 0.0045 * S],
      [rBand + 0.0022 * S, gy - 0.0025 * S],
      [rBand + 0.0022 * S, gy + 0.0025 * S],
      [rBand - 0.004 * S, gy + 0.0045 * S],
      [rBand - 0.004 * S, gy - 0.0045 * S]
    ], 18);
    animGroup.add(makeMesh(`whisk_grip_ring_${i + 1}`, bandGeo, matGrip));
    bandGeo.dispose();
  }

  const ferruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.ferruleBotY],
    [L.rFerruleBot * 0.92, L.ferruleBotY],
    [L.rFerruleBot, L.ferruleBotY + L.ferruleH * 0.15],
    [L.rFerruleTop * 0.96, L.ferruleBotY + L.ferruleH * 0.65],
    [L.rFerruleTop, L.ferruleTopY - 0.005 * S],
    [L.rFerruleTop * 0.88, L.ferruleTopY],
    [L.rFerruleTop * 0.72, L.ferruleTopY],
    [L.rFerruleTop * 0.70, L.ferruleTopY - 0.008 * S],
    [0, L.ferruleTopY - 0.008 * S]
  ], 20));
  animGroup.add(markNamedPart(makeMesh('whisk_ferrule_collar', ferruleGeo, matFerrule)));
  ferruleGeo.dispose();

  const wirePlugGeo = makeLatheProfile([
    [0, L.ferruleTopY - 0.012 * S],
    [L.rFerruleTop * 0.74, L.ferruleTopY - 0.012 * S],
    [L.rFerruleTop * 0.72, L.ferruleTopY - 0.003 * S],
    [0, L.ferruleTopY - 0.002 * S]
  ], 16);
  animGroup.add(makeMesh('whisk_wire_plug', wirePlugGeo, matGrip));
  wirePlugGeo.dispose();

  const trimBotGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rFerruleBot * 0.92, L.ferruleBotY + 0.002 * S],
    [L.rFerruleBot * 1.12, L.ferruleBotY + 0.004 * S],
    [L.rFerruleBot * 1.12, L.ferruleBotY + 0.012 * S],
    [L.rFerruleBot * 0.92, L.ferruleBotY + 0.014 * S],
    [L.rFerruleBot * 0.92, L.ferruleBotY + 0.002 * S]
  ], 18));
  animGroup.add(makeMesh('whisk_ferrule_trim_bot', trimBotGeo, matAccent));
  trimBotGeo.dispose();

  const trimTopGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rFerruleTop * 0.92, L.ferruleTopY - 0.012 * S],
    [L.rFerruleTop * 1.10, L.ferruleTopY - 0.010 * S],
    [L.rFerruleTop * 1.10, L.ferruleTopY - 0.002 * S],
    [L.rFerruleTop * 0.90, L.ferruleTopY],
    [L.rFerruleTop * 0.92, L.ferruleTopY - 0.012 * S]
  ], 18));
  animGroup.add(makeMesh('whisk_ferrule_trim_top', trimTopGeo, matAccent));
  trimTopGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.0046 * S, 8, 6);
  const rivetY = L.ferruleBotY + L.ferruleH * 0.48;
  const rivetR = (L.rFerruleBot + L.rFerruleTop) * 0.49;
  for (let i = 0; i < 4; i++) {
    const a = (i * 0.5 + 0.25) * Math.PI;
    const rivet = makeMesh(`whisk_ferrule_rivet_${i + 1}`, rivetGeo, matAccent);
    rivet.position.set(Math.cos(a) * rivetR, rivetY, Math.sin(a) * rivetR);
    animGroup.add(rivet);
  }
  rivetGeo.dispose();

  const badgeBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.018 * S, 0.009 * S, 0.003 * S, 1, 2.6));
  const badgeBezel = makeMesh('whisk_badge_bezel', badgeBezelGeo, matAccent);
  badgeBezel.position.set(0, rivetY, rivetR + 0.002 * S);
  animGroup.add(badgeBezel);
  badgeBezelGeo.dispose();

  const badgeGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.0055 * S, 0)));
  const badgeGem = makeMesh('whisk_badge_gem', badgeGemGeo, matBadgeGem, false);
  badgeGem.position.set(0, rivetY, rivetR + 0.0075 * S);
  animGroup.add(badgeGem);
  badgeGemGeo.dispose();

  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.014 * S, 0.016 * S, 0.004 * S, 1, 2.5));
  const hangLug = makeMesh('whisk_hang_lug', lugGeo, matAccent);
  hangLug.position.set(0, L.pommelH * 0.54, -(L.rHandleMax * 0.88));
  animGroup.add(hangLug);
  lugGeo.dispose();

  const bailPts = [];
  const bailSteps = 12;
  for (let k = 0; k <= bailSteps; k++) {
    const u = k / bailSteps;
    const phi = -Math.PI * 0.48 + u * Math.PI * 0.96;
    const bx = Math.sin(phi) * 0.014 * S;
    const by = L.pommelH * 0.54 + Math.cos(phi) * 0.005 * S;
    const bz = -(L.rHandleMax * 0.94 + Math.cos(phi) * 0.022 * S);
    bailPts.push([bx, by, bz]);
  }
  const bailGeo = makeTaperedTube(bailPts, 0.0028 * S, 14, 8, { profile: 'round' });
  animGroup.add(markNamedPart(makeMesh('whisk_hang_bail', bailGeo, matAccent)));
  bailGeo.dispose();

  const matMakerDecal = makeCanvasDecal('mat_whisk_maker_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.roundRect(12, 12, w - 24, h - 24, 20);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CHEF NO.1', w * 0.5, h * 0.5, w - 48);
  }, { width: 256, height: 128, roughness: 0.35, metalness: 0.20, transparent: true });
  mountSurfaceDecal('whisk_maker_decal', handleMesh, matMakerDecal, [0.026 * S, 0.014 * S], {
    face: '+z',
    offsetUV: [0, 0.032 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const evalWirePoint = (t, ang, loopScale, crownDrop) => {
    const s = Math.sin(t * Math.PI);
    const c = Math.cos(t * Math.PI);
    const bulge = Math.pow(s, 0.72) * (0.72 + 0.34 * Math.sin(t * Math.PI));
    const rRoot = L.rFerruleTop * 0.56;
    const rMax = L.rBalloonBase * loopScale;
    const radial = (rRoot * (1 - Math.pow(s, 0.55)) + rMax * bulge) * c;
    const yBase = L.ferruleTopY - 0.012 * S;
    const yPeak = L.ferruleTopY + L.wireH - crownDrop;
    const y = yBase + (yPeak - yBase) * Math.pow(s, 0.85);
    return [Math.cos(ang) * radial, y, Math.sin(ang) * radial];
  };

  for (let i = 0; i < wireCount; i++) {
    const ang = (i / wireCount) * Math.PI;
    const tier = i % 2;
    const loopScale = 1.0 - tier * 0.10 - Math.floor(i / 2) * 0.025;
    const crownDrop = i * (L.rWire * 2.25);
    const pts = [];
    const segs = 24;
    for (let k = 0; k <= segs; k++) {
      pts.push(evalWirePoint(k / segs, ang, loopScale, crownDrop));
    }
    const wireGeo = makeTaperedTube(pts, L.rWire, 26, 8, { profile: 'round' });
    animGroup.add(markNamedPart(makeMesh(`whisk_wire_loop_${i + 1}`, wireGeo, matWire)));
    wireGeo.dispose();
  }

  if (hasBatterDrips) {
    const stemPts = [
      [0, L.ferruleTopY - 0.010 * S, 0],
      [0, L.ferruleTopY + L.wireH * 0.32, 0],
      [0, L.ferruleTopY + L.wireH * 0.56, 0]
    ];
    const stemGeo = makeTaperedTube(stemPts, [0.0028 * S, 0.0024 * S, 0.0020 * S], 10, 6, { profile: 'round' });
    animGroup.add(makeMesh('whisk_aeration_stem', stemGeo, matAccent));
    stemGeo.dispose();

    const coreBallGeo = makeSmoothBlob(0.016 * S, {
      wSeg: 12, hSeg: 10, amp: 0.04, freq: 2.5, scaleX: 1.0, scaleY: 1.08, scaleZ: 1.0, seed: 11
    });
    const coreBall = markNamedPart(makeMesh('whisk_aeration_ball', coreBallGeo, matAccent));
    coreBall.position.set(0, L.ferruleTopY + L.wireH * 0.56, 0);
    animGroup.add(coreBall);
    coreBallGeo.dispose();

    const dropSpecs = [
      [0, 0.34, 0.0095],
      [1, 0.62, 0.0082],
      [2, 0.42, 0.0090],
      [Math.min(3, wireCount - 1), 0.70, 0.0078],
      [0, 0.78, 0.0085]
    ];
    for (let di = 0; di < dropSpecs.length; di++) {
      const [wIdx, tPos, rDrop] = dropSpecs[di];
      const ang = (wIdx / wireCount) * Math.PI;
      const tier = wIdx % 2;
      const loopScale = 1.0 - tier * 0.10 - Math.floor(wIdx / 2) * 0.025;
      const crownDrop = wIdx * (L.rWire * 2.25);
      const pos = evalWirePoint(tPos, ang, loopScale, crownDrop);
      const dropGeo = makeSmoothBlob(rDrop * S, {
        wSeg: 10, hSeg: 8, amp: 0.12, freq: 3.0, scaleX: 0.92, scaleY: 1.38, scaleZ: 0.92, seed: 20 + di * 7
      });
      const dropMesh = makeMesh(`whisk_batter_drop_${di + 1}`, dropGeo, matBatter);
      dropMesh.position.set(pos[0], pos[1] - rDrop * 0.25 * S, pos[2]);
      dropMesh.rotation.set((rand() - 0.5) * 0.14, rand() * Math.PI, (rand() - 0.5) * 0.14);
      animGroup.add(dropMesh);
      dropGeo.dispose();
    }
  }

  addSocket('pickup_center', animGroup, [0, L.totalH * 0.45, 0], [0, 0, 0], { provides: 'pickup' });
  addSocket('grip', animGroup, [0, L.handleBotY + L.handleH * 0.5, 0], [0, 0, 0], { provides: 'tool' });
  addAutoCollider(animGroup, {
    name: 'col_whisk_main',
    type: 'capsule',
    axis: 'y',
    parentNode: animGroup,
    layer: 'pickup'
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