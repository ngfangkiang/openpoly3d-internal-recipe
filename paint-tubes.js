// Asset: paint_tubes | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi artist paint tubes set with crimped tails, ribbed caps, pigment labels, squeezed paint swirl, and optional wooden studio tray.

export const meta = {
  id: 'paint_tubes',
  name: 'Artist Paint Tubes Set',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.36,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'placeable_table', 'crafting_resource', 'customizable_colorway'],
  sceneTags: ['art', 'paint', 'tubes', 'studio', 'craft', 'pigment', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Center of the studio paint set for small brushes or pigment jars',
    slot_1: 'Front mixing spot for extra paint dabs or palette accessories'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'primary_studio',
      options: ['primary_studio', 'pastel_gouache', 'neon_acrylic']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    tubeCount: {
      type: 'number',
      group: 'structure',
      default: 5,
      min: 3,
      max: 5,
      step: 1
    },
    hasWoodenTray: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    tubeLength: {
      type: 'number',
      group: 'proportion',
      default: 0.34,
      min: 0.26,
      max: 0.44,
      step: 0.02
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
      label: 'Primary Studio Set',
      values: { colorway: 'primary_studio', accentColor: '', tubeCount: 5, hasWoodenTray: true, tubeLength: 0.34, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Travel Trio',
      values: { colorway: 'pastel_gouache', accentColor: '', tubeCount: 3, hasWoodenTray: false, tubeLength: 0.26, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Master Painter Case',
      values: { colorway: 'primary_studio', accentColor: '#FF3B6B', tubeCount: 5, hasWoodenTray: true, tubeLength: 0.44, nightMode: false, scale: 1.35 }
    },
    night_or_state: {
      label: 'UV Neon Acrylics',
      values: { colorway: 'neon_acrylic', accentColor: '#00E5FF', tubeCount: 4, hasWoodenTray: true, tubeLength: 0.36, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Loose Gouache Quartet',
      values: { colorway: 'pastel_gouache', accentColor: '#FF9E2C', tubeCount: 4, hasWoodenTray: false, tubeLength: 0.40, nightMode: false, scale: 1.1 }
    }
  },
  relatedAssets: [
    'wooden_paint_palette',
    'studio_brush_jar',
    'wooden_art_easel',
    'watercolor_tin_box'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeLoftSurface, makeTaperedTube, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['primary_studio', 'pastel_gouache', 'neon_acrylic'], 'primary_studio');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const tubeCount = clampInt(options.tubeCount, 3, 5, 5);
  const hasWoodenTray = options.hasWoodenTray !== undefined ? Boolean(options.hasWoodenTray) : true;
  const tubeLength = clamp(options.tubeLength, 0.26, 0.44, 0.34);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, tubeCount, hasWoodenTray, tubeLength, nightMode, scale: scaleVal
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
    primary_studio: {
      wood: '#9C6B3F',
      brass: '#D4A24C',
      tubeShell: '#F3EEE4',
      aluminum: '#C4CDD6',
      cap: '#2E343E',
      ceramic: '#F7F4EC',
      pigments: ['#D93848', '#2F6FD6', '#F2B83B', '#3B8C5A', '#7A42B8'],
      codes: ['PR108', 'PB29', 'PY35', 'PG7', 'PV19']
    },
    pastel_gouache: {
      wood: '#B6895B',
      brass: '#D9AE62',
      tubeShell: '#FFF8EE',
      aluminum: '#CFD6DE',
      cap: '#4A434D',
      ceramic: '#FFF9F0',
      pigments: ['#FF8A80', '#7EC8E3', '#F7D070', '#8AD4A4', '#C39BD3'],
      codes: ['PW6', 'PB15', 'PY43', 'PG17', 'PR122']
    },
    neon_acrylic: {
      wood: '#4B4453',
      brass: '#8EA2B8',
      tubeShell: '#E6ECF2',
      aluminum: '#B8C4D0',
      cap: '#232830',
      ceramic: '#E9EEF4',
      pigments: ['#FF3B6B', '#00E5FF', '#FF9E2C', '#3FB950', '#B366FF'],
      codes: ['UV01', 'UV02', 'UV03', 'UV04', 'UV05']
    }
  };

  const pal = PALETTES[colorway] || PALETTES.primary_studio;
  const heroHex = resolveHex(accentColor, pal.pigments[0]);

  const S = scaleVal;
  const rTube = 0.028 * S;
  const rTailHalfW = rTube * 1.32;
  const tubeSpacing = rTailHalfW * 2 + 0.018 * S;
  const tubeBodyLen = tubeLength * S;
  const nozzleLen = 0.028 * S;
  const rNozzle = rTube * 0.34;
  const capLen = 0.036 * S;
  const rCap = rTube * 0.56;
  const footH = 0.016 * S;
  const trayH = 0.044 * S;
  const trayBorder = 0.026 * S;
  const trayRecess = trayH * 0.58;
  const trayInnerW = tubeCount * tubeSpacing + 0.08 * S;
  const trayW = trayInnerW + trayBorder * 2;
  const trayD = tubeBodyLen + 0.16 * S;
  const trayFloorY = footH + trayH - trayRecess;
  const tubeCenterY = hasWoodenTray ? trayFloorY + rTube - 0.003 * S : rTube;
  const rDish = 0.036 * S;
  const heroIdx = Math.floor(tubeCount * 0.5);

  const L = strictLayout({
    S, rTube, rTailHalfW, tubeSpacing, tubeBodyLen, nozzleLen, rNozzle,
    capLen, rCap, footH, trayH, trayBorder, trayRecess, trayInnerW,
    trayW, trayD, trayFloorY, tubeCenterY, rDish, heroIdx
  });

  const matWood = makeMat('mat_tray_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.76,
    metalness: 0.02,
    weathering: roleProfile.weatheringPreset
  });
  const matBrass = makeMat('mat_tray_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matTubeShell = makeMat('mat_tube_shell', 'primary_surface', {
    color: pal.tubeShell,
    roughness: 0.40,
    metalness: 0.18,
    hdrMetalness: 0.45,
    aoMode: 'warm'
  });
  const matAluminum = makeMat('mat_tube_aluminum', 'metal_hardware', {
    color: pal.aluminum,
    roughness: 0.28,
    metalness: 0.56,
    hdrMetalness: 0.88
  });
  const matCap = makeMat('mat_tube_cap', 'secondary_trim', {
    color: pal.cap,
    roughness: 0.50,
    metalness: 0.04,
    microTexture: true,
    microKind: 'knurled_grip'
  });
  const matCeramic = makeMat('mat_ceramic_dish', 'stone_mineral', {
    color: pal.ceramic,
    roughness: 0.18,
    metalness: 0.04
  });

  const pigmentMats = [];
  for (let i = 0; i < 5; i++) {
    const isHero = i === L.heroIdx;
    const pHex = isHero ? heroHex : pal.pigments[i];
    if (isHero) {
      pigmentMats.push(makeMat(`mat_pigment_${i}`, 'emissive_core', {
        color: pHex,
        roughness: 0.12,
        metalness: 0.06,
        emissive: pHex,
        emissiveIntensity: nightMode ? 1.25 : 0.08,
        dayEmissive: pHex,
        dayEmissiveIntensity: 0.08,
        nightEmissive: pHex,
        nightEmissiveIntensity: 1.25,
        nightUseAccent: true
      }));
    } else {
      pigmentMats.push(makeMat(`mat_pigment_${i}`, 'cloth_accent', {
        color: pHex,
        roughness: 0.34,
        metalness: 0.04
      }));
    }
  }

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.primary_studio;
    const hHex = rHex(applied.accentColor, p.pigments[0]);
    if (matByName.mat_tray_wood) matByName.mat_tray_wood.color.set(p.wood);
    if (matByName.mat_tray_brass) matByName.mat_tray_brass.color.set(p.brass);
    if (matByName.mat_tube_shell) matByName.mat_tube_shell.color.set(p.tubeShell);
    if (matByName.mat_tube_aluminum) matByName.mat_tube_aluminum.color.set(p.aluminum);
    if (matByName.mat_tube_cap) matByName.mat_tube_cap.color.set(p.cap);
    if (matByName.mat_ceramic_dish) matByName.mat_ceramic_dish.color.set(p.ceramic);
    for (let i = 0; i < 5; i++) {
      const m = matByName[`mat_pigment_${i}`];
      if (!m) continue;
      if (i === L.heroIdx) {
        m.color.set(hHex);
        setDayEmissive(m, hHex, 0.08);
        setNightEmissive(m, hHex, 1.25);
      } else {
        m.color.set(p.pigments[i]);
      }
    }
  });

  if (hasWoodenTray) {
    const trayGeo = makeRecessedPanel(L.trayW, L.trayH, L.trayD, L.trayBorder, L.trayRecess, 0.008 * S, { upAxis: '+y' });
    const trayMesh = markNamedPart(makeMesh('studio_tray_base', trayGeo, matWood));
    trayMesh.position.set(0, L.footH + L.trayH * 0.5, 0);
    animGroup.add(trayMesh);
    trayGeo.dispose();

    const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, L.footH, 0.044 * S, 0.006 * S, 1, 2.6));
    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.trayH + 0.004 * S, 0.036 * S, 0.006 * S, 1, 2.8));
    const rivetGeo = new THREE.SphereGeometry(0.006 * S, 8, 6);

    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
        const foot = makeMesh(`tray_foot_${tag}`, footGeo, matCap);
        foot.position.set(sx * (L.trayW * 0.5 - 0.034 * S), L.footH * 0.5, sz * (L.trayD * 0.5 - 0.034 * S));
        animGroup.add(foot);

        const bracket = makeMesh(`tray_bracket_${tag}`, bracketGeo, matBrass);
        bracket.position.set(sx * (L.trayW * 0.5 - 0.012 * S), L.footH + L.trayH * 0.5, sz * (L.trayD * 0.5 - 0.012 * S));
        animGroup.add(bracket);

        const rivet = makeMesh(`tray_rivet_${tag}`, rivetGeo, matBrass);
        rivet.position.set(sx * (L.trayW * 0.5 - 0.012 * S), L.footH + L.trayH + 0.003 * S, sz * (L.trayD * 0.5 - 0.012 * S));
        animGroup.add(rivet);
      }
    }
    footGeo.dispose();
    bracketGeo.dispose();
    rivetGeo.dispose();

    const matPlaque = makeCanvasDecal('mat_tray_plaque_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#3B2A1A';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#D4A24C';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);
      ctx2d.fillStyle = '#F7E7C4';
      ctx2d.font = 'bold 26px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('ATELIER PIGMENTS', w * 0.5, h * 0.52, w - 32);
    }, { width: 256, height: 64, roughness: 0.30, metalness: 0.35 });
    mountSurfaceDecal('tray_front_plaque', trayMesh, matPlaque, [0.16 * S, 0.028 * S], {
      face: '+z',
      offsetUV: [0, 0],
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    const dishGeo = makeLatheProfile([
      [0, 0],
      [L.rDish * 0.78, 0],
      [L.rDish, 0.008 * S],
      [L.rDish * 1.02, 0.018 * S],
      [L.rDish * 0.88, 0.018 * S],
      [L.rDish * 0.72, 0.007 * S],
      [0, 0.006 * S]
    ], 16);
    const dishX = L.trayInnerW * 0.5 - L.rDish - 0.010 * S;
    const dishZ = L.trayD * 0.5 - L.trayBorder - L.rDish - 0.008 * S;
    const dishMesh = markNamedPart(makeMesh('tray_mixing_dish', dishGeo, matCeramic));
    dishMesh.position.set(dishX, L.trayFloorY - 0.002 * S, dishZ);
    animGroup.add(dishMesh);
    dishGeo.dispose();

    const mixDabGeo = makeSmoothBlob(L.rDish * 0.52, {
      wSeg: 10, hSeg: 8, amp: 0.10, freq: 3.2, scaleX: 1.0, scaleY: 0.32, scaleZ: 0.92, seed: 19
    });
    const mixDab = makeMesh('tray_mixing_paint', mixDabGeo, pigmentMats[L.heroIdx], false);
    mixDab.position.set(dishX, L.trayFloorY + 0.007 * S, dishZ);
    animGroup.add(mixDab);
    mixDabGeo.dispose();
  }

  const nozzleGeo = makeLatheProfile([
    [0, 0],
    [L.rNozzle * 1.15, 0],
    [L.rNozzle * 1.12, L.nozzleLen * 0.20],
    [L.rNozzle * 0.86, L.nozzleLen * 0.28],
    [L.rNozzle * 0.98, L.nozzleLen * 0.45],
    [L.rNozzle * 0.84, L.nozzleLen * 0.62],
    [L.rNozzle * 0.96, L.nozzleLen * 0.78],
    [L.rNozzle * 0.74, L.nozzleLen * 0.92],
    [L.rNozzle * 0.68, L.nozzleLen],
    [0, L.nozzleLen]
  ], 12);

  const capGeo = makeLatheProfile([
    [0, 0],
    [L.rCap * 1.06, 0],
    [L.rCap * 1.08, L.capLen * 0.18],
    [L.rCap * 0.94, L.capLen * 0.24],
    [L.rCap * 0.92, L.capLen * 0.86],
    [L.rCap * 0.76, L.capLen],
    [0, L.capLen]
  ], 8);

  const bandGeo = makeLatheProfile([
    [0, 0],
    [L.rTube * 1.045, 0],
    [L.rTube * 1.055, 0.024 * S],
    [L.rTube * 1.045, 0.028 * S],
    [0, 0.028 * S]
  ], 14);

  const crimpGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rTailHalfW * 2.04, 0.011 * S, 0.026 * S, 0.003 * S, 1, 2.8));
  const crimpRidgeGeo = makeRoundedBox(L.rTailHalfW * 1.92, 0.013 * S, 0.004 * S, 0.0015 * S, 1, 2.4);

  const startX = -((tubeCount - 1) * L.tubeSpacing) * 0.5;
  const halfBody = L.tubeBodyLen * 0.5;
  let heroTubeX = 0;
  let heroNozzleTipZ = 0;

  for (let i = 0; i < tubeCount; i++) {
    const isHero = i === L.heroIdx;
    const tx = startX + i * L.tubeSpacing;
    const zStagger = isHero ? 0.012 * S : ((i % 2 === 0 ? -0.014 : 0.008) * S);
    const yawJitter = isHero ? 0.0 : (rand() - 0.5) * 0.06;
    const squeezeFactor = isHero ? 0.62 : (i % 2 === 0 ? 0.82 : 0.94);

    const tubeGroup = new THREE.Group();
    tubeGroup.name = `paint_tube_group_${i + 1}`;
    tubeGroup.position.set(tx, L.tubeCenterY, zStagger - 0.024 * S);
    tubeGroup.rotation.y = yawJitter;
    animGroup.add(tubeGroup);

    const bodyPath = [
      [0, 0, -halfBody],
      [0, 0, -halfBody * 0.55],
      [0, 0, 0],
      [0, 0, halfBody * 0.65],
      [0, 0, halfBody]
    ];
    const bodyStations = [
      { t: 0.00, profile: 'circle', scaleX: L.rTailHalfW, scaleY: L.rTube * 0.16 },
      { t: 0.14, profile: 'circle', scaleX: L.rTailHalfW * 0.98, scaleY: L.rTube * 0.24 },
      { t: 0.36, profile: 'circle', scaleX: L.rTube * 1.12, scaleY: L.rTube * squeezeFactor },
      { t: 0.66, profile: 'circle', scaleX: L.rTube * 1.02, scaleY: L.rTube * 0.96 },
      { t: 0.86, profile: 'circle', scaleX: L.rTube, scaleY: L.rTube },
      { t: 0.95, profile: 'circle', scaleX: L.rTube * 0.56, scaleY: L.rTube * 0.56 },
      { t: 1.00, profile: 'circle', scaleX: L.rNozzle * 1.08, scaleY: L.rNozzle * 1.08 }
    ];
    const bodyGeo = makeLoftSurface(bodyPath, bodyStations, {
      tubularSeg: 14,
      radialSeg: 12,
      normalHint: [1, 0, 0],
      binormalHint: [0, 1, 0],
      smoothCapNormals: true
    });
    const bodyMesh = markNamedPart(makeMesh(`paint_tube_body_${i + 1}`, bodyGeo, matTubeShell));
    tubeGroup.add(bodyMesh);
    bodyGeo.dispose();

    const bandMesh = makeMesh(`paint_tube_band_${i + 1}`, bandGeo, pigmentMats[i]);
    bandMesh.rotation.x = Math.PI * 0.5;
    bandMesh.position.set(0, 0, halfBody * 0.50);
    tubeGroup.add(bandMesh);

    if (isHero) {
      const rollGeo = makeLatheProfile([
        [0, -L.rTailHalfW],
        [L.rTube * 0.38, -L.rTailHalfW],
        [L.rTube * 0.42, -L.rTailHalfW * 0.86],
        [L.rTube * 0.42, L.rTailHalfW * 0.86],
        [L.rTube * 0.38, L.rTailHalfW],
        [0, L.rTailHalfW]
      ], 10);
      const rollMesh = markNamedPart(makeMesh('hero_tail_roll', rollGeo, matAluminum));
      rollMesh.rotation.z = Math.PI * 0.5;
      rollMesh.position.set(0, L.rTube * 0.14, -halfBody - 0.004 * S);
      tubeGroup.add(rollMesh);
      rollGeo.dispose();
    } else {
      const crimpMesh = makeMesh(`paint_tube_crimp_${i + 1}`, crimpGeo, matAluminum);
      crimpMesh.position.set(0, 0, -halfBody - 0.008 * S);
      tubeGroup.add(crimpMesh);

      const ridge = makeMesh(`paint_tube_ridge_${i + 1}`, crimpRidgeGeo, matAluminum);
      ridge.position.set(0, 0, -halfBody - 0.013 * S);
      tubeGroup.add(ridge);
    }

    const nozzleMesh = makeMesh(`paint_tube_nozzle_${i + 1}`, nozzleGeo, matAluminum);
    nozzleMesh.rotation.x = Math.PI * 0.5;
    nozzleMesh.position.set(0, 0, halfBody - 0.004 * S);
    tubeGroup.add(nozzleMesh);

    const swatchHex = isHero ? heroHex : pal.pigments[i];
    const codeLabel = pal.codes[i] || `P0${i + 1}`;
    const matLabel = makeCanvasDecal(`mat_tube_label_${i + 1}`, (ctx2d, w, h) => {
      ctx2d.fillStyle = '#FBF8F1';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.fillStyle = swatchHex;
      ctx2d.fillRect(0, 0, w, h * 0.42);
      ctx2d.fillStyle = '#22262E';
      ctx2d.fillRect(0, h * 0.42, w, 4);
      ctx2d.fillStyle = '#22262E';
      ctx2d.font = 'bold 26px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText(codeLabel, w * 0.5, h * 0.72, w - 16);
    }, { width: 128, height: 128, roughness: 0.42, metalness: 0.02 });
    mountSurfaceDecal(`paint_tube_label_${i + 1}`, bodyMesh, matLabel, [L.rTube * 1.48, L.tubeBodyLen * 0.34], {
      face: '+y',
      offsetUV: [0, -halfBody * 0.14],
      surfaceOffset: 0.0045 * S,
      conformToSurface: 'auto',
      parent: tubeGroup
    });

    if (isHero) {
      heroTubeX = tx;
      heroNozzleTipZ = (zStagger - 0.024 * S) + halfBody - 0.004 * S + L.nozzleLen;

      const looseCap = markNamedPart(makeMesh(`paint_tube_cap_${i + 1}`, capGeo, matCap));
      const floorY = hasWoodenTray ? L.trayFloorY - 0.002 * S : 0;
      looseCap.position.set(tx - L.rCap * 2.25, floorY, heroNozzleTipZ + 0.018 * S);
      looseCap.rotation.y = 0.45;
      animGroup.add(looseCap);
    } else {
      const capMesh = makeMesh(`paint_tube_cap_${i + 1}`, capGeo, matCap);
      capMesh.rotation.x = Math.PI * 0.5;
      capMesh.position.set(0, 0, halfBody + 0.002 * S);
      tubeGroup.add(capMesh);
    }
  }

  nozzleGeo.dispose();
  capGeo.dispose();
  bandGeo.dispose();
  crimpGeo.dispose();
  crimpRidgeGeo.dispose();

  const surfaceY = hasWoodenTray ? L.trayFloorY : 0;
  const swirlPts = [
    [heroTubeX, L.tubeCenterY, heroNozzleTipZ - 0.004 * S],
    [heroTubeX + 0.004 * S, L.tubeCenterY - 0.006 * S, heroNozzleTipZ + 0.016 * S],
    [heroTubeX + 0.014 * S, surfaceY + 0.012 * S, heroNozzleTipZ + 0.036 * S],
    [heroTubeX + 0.002 * S, surfaceY + 0.010 * S, heroNozzleTipZ + 0.056 * S],
    [heroTubeX - 0.012 * S, surfaceY + 0.011 * S, heroNozzleTipZ + 0.068 * S],
    [heroTubeX - 0.004 * S, surfaceY + 0.018 * S, heroNozzleTipZ + 0.076 * S]
  ];
  const swirlRadii = [
    L.rNozzle * 0.54,
    L.rNozzle * 0.72,
    L.rNozzle * 1.18,
    L.rNozzle * 1.32,
    L.rNozzle * 1.05,
    L.rNozzle * 0.34
  ];
  const swirlGeo = makeTaperedTube(swirlPts, swirlRadii, 18, 10, { capEnds: true });
  const swirlMesh = markNamedPart(makeMesh('hero_paint_swirl', swirlGeo, pigmentMats[L.heroIdx], false));
  animGroup.add(swirlMesh);
  swirlGeo.dispose();

  const poolGeo = makeSmoothBlob(0.022 * S, {
    wSeg: 10, hSeg: 8, amp: 0.12, freq: 3.4, scaleX: 1.25, scaleY: 0.30, scaleZ: 1.10, seed: 42
  });
  const poolMesh = makeMesh('hero_paint_pool', poolGeo, pigmentMats[L.heroIdx], false);
  poolMesh.position.set(heroTubeX + 0.002 * S, surfaceY + 0.005 * S, heroNozzleTipZ + 0.054 * S);
  animGroup.add(poolMesh);
  poolGeo.dispose();

  addSocket('top_stack', animGroup, [0, L.tubeCenterY + L.rTube + 0.006 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'tool']
  });
  addSocket('slot_1', animGroup, [heroTubeX, surfaceY + 0.006 * S, heroNozzleTipZ + 0.054 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_paint_tubes_set',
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
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}