// Asset: post_apocalyptic_barricade | Pack: post_apocalyptic | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: static_diorama | Pivot: bottom-center
// Chunky vinyl_chibi wasteland roadblock with Jersey barriers, corrugated armor, beacon mast, spikes & sandbags

export const meta = {
  id: 'post_apocalyptic_barricade',
  name: 'Post-Apocalyptic Scrap Barricade',
  pack: 'post_apocalyptic',
  archetype: 'nature_structure',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.9,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'tactical_cover', 'night_beacon', 'customizable_colorway'],
  sceneTags: ['post_apocalyptic', 'barricade', 'fortification', 'wasteland', 'cover', 'scrap', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Front approach ground anchor for ground hazards or status markers',
    snap_left: 'Left lateral snap point for chaining adjacent barricade segments',
    snap_right: 'Right lateral snap point for chaining adjacent barricade segments',
    top_stack: 'Top crest mount for small props, lanterns, or sentry modules',
    interior_socket: 'Rear sheltered cover deck for ammo pickups or supply crates'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'rust_wasteland',
      options: ['rust_wasteland', 'hazard_quarantine', 'raider_charcoal']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    barricadeWidth: {
      type: 'number',
      group: 'proportion',
      default: 2.8,
      min: 2.2,
      max: 3.4,
      step: 0.2
    },
    hasWatchBeaconAndSpikes: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSandbagsAndBarrel: {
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
      min: 0.8,
      max: 1.2,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Wasteland Roadblock',
      values: {
        colorway: 'rust_wasteland',
        accentColor: '',
        barricadeWidth: 2.8,
        hasWatchBeaconAndSpikes: true,
        hasSandbagsAndBarrel: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Light Scrap Chokepoint',
      values: {
        colorway: 'raider_charcoal',
        accentColor: '',
        barricadeWidth: 2.2,
        hasWatchBeaconAndSpikes: false,
        hasSandbagsAndBarrel: false,
        nightMode: false,
        scale: 0.85
      }
    },
    grand_max: {
      label: 'Fortified Quarantine Wall',
      values: {
        colorway: 'hazard_quarantine',
        accentColor: '',
        barricadeWidth: 3.4,
        hasWatchBeaconAndSpikes: true,
        hasSandbagsAndBarrel: true,
        nightMode: false,
        scale: 1.15
      }
    },
    night_or_state: {
      label: 'Night Watch Checkpoint',
      values: {
        colorway: 'hazard_quarantine',
        accentColor: '#FF9E2C',
        barricadeWidth: 2.8,
        hasWatchBeaconAndSpikes: true,
        hasSandbagsAndBarrel: false,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Sandbagged Supply Line',
      values: {
        colorway: 'rust_wasteland',
        accentColor: '#FF3B6B',
        barricadeWidth: 3.0,
        hasWatchBeaconAndSpikes: false,
        hasSandbagsAndBarrel: true,
        nightMode: false,
        scale: 1.0
      }
    }
  },
  relatedAssets: [
    'wasteland_watchtower',
    'rusted_fuel_barrel_cluster',
    'scrap_metal_gate',
    'abandoned_road_sign'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferWorldTerrainRoleProfile,
    makeBonePivot, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeSubdividedSheet,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    bindAutoSkinByAxis, registerStyleUpdater, registerMaterialEffect,
    markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['rust_wasteland', 'hazard_quarantine', 'raider_charcoal'], 'rust_wasteland');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const barricadeWidth = clamp(options.barricadeWidth, 2.2, 3.4, 2.8);
  const hasWatchBeaconAndSpikes = options.hasWatchBeaconAndSpikes !== undefined ? Boolean(options.hasWatchBeaconAndSpikes) : true;
  const hasSandbagsAndBarrel = options.hasSandbagsAndBarrel !== undefined ? Boolean(options.hasSandbagsAndBarrel) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.2, 1.0);

  setAppliedOptions({
    colorway,
    accentColor,
    barricadeWidth,
    hasWatchBeaconAndSpikes,
    hasSandbagsAndBarrel,
    nightMode,
    scale: scaleVal
  });

  const roleProfile = inferWorldTerrainRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    rust_wasteland: {
      asphalt: '#30353D',
      concrete: '#828890',
      scrap: '#7C4B36',
      rustTrim: '#5B3A29',
      wood: '#7A5434',
      steel: '#6E7884',
      sandbag: '#B8A27A',
      barrel: '#B54534',
      flag: '#C93B4B',
      beacon: '#FF9E2C'
    },
    hazard_quarantine: {
      asphalt: '#2C3138',
      concrete: '#8B9096',
      scrap: '#C89B2E',
      rustTrim: '#3C424B',
      wood: '#6E4C2E',
      steel: '#7E8894',
      sandbag: '#A99B78',
      barrel: '#D49A2A',
      flag: '#E0A82E',
      beacon: '#FF9E2C'
    },
    raider_charcoal: {
      asphalt: '#282C33',
      concrete: '#6A7078',
      scrap: '#464C56',
      rustTrim: '#7B3C2B',
      wood: '#5E3D26',
      steel: '#8B95A2',
      sandbag: '#8D816C',
      barrel: '#5A6D4E',
      flag: '#A6333F',
      beacon: '#FF3B6B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.rust_wasteland;
  const beaconHex = resolveHex(accentColor, pal.beacon);
  const smooth = clamp(roleProfile.smoothness, 2.25, 2.6, 2.42);
  const weatherMode = roleProfile.weatheringPreset === 'none' ? 'none' : 'subtle';

  const S = scaleVal;
  const wallW = barricadeWidth * S;
  const plinthW = wallW + 0.68 * S;
  const plinthH = 0.14 * S;
  const plinthD = 1.72 * S;
  const wallH = 1.48 * S;
  const barrierH = 0.68 * S;
  const barrierD = 0.44 * S;
  const postH = 1.56 * S;
  const mastH = 2.48 * S;
  const rMast = 0.042 * S;
  const rBarrel = 0.21 * S;
  const barrelH = 0.62 * S;
  const rSpike = 0.044 * S;
  const rBolt = 0.022 * S;
  const rBeacon = 0.092 * S;
  const L = strictLayout({
    S,
    wallW,
    plinthW,
    plinthH,
    plinthD,
    wallH,
    barrierH,
    barrierD,
    postH,
    mastH,
    rMast,
    rBarrel,
    barrelH,
    rSpike,
    rBolt,
    rBeacon,
    hasWatchBeaconAndSpikes,
    hasSandbagsAndBarrel
  });

  const matAsphalt = makeMat('mat_barricade_asphalt', 'stone_mineral', {
    color: pal.asphalt, roughness: 0.90, metalness: 0.02, weathering: weatherMode
  });
  const matConcrete = makeMat('mat_barricade_concrete', 'stone_mineral', {
    color: pal.concrete, roughness: 0.86, metalness: 0.02, weathering: weatherMode
  });
  const matScrap = makeMat('mat_barricade_scrap', 'primary_surface', {
    color: pal.scrap, roughness: 0.46, metalness: 0.44, hdrMetalness: 0.78,
    microKind: 'panel_lines', weathering: weatherMode
  });
  const matRustTrim = makeMat('mat_barricade_rust', 'secondary_trim', {
    color: pal.rustTrim, roughness: 0.58, metalness: 0.34, hdrMetalness: 0.66,
    weathering: weatherMode
  });
  const matWood = makeMat('mat_barricade_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02, weathering: weatherMode
  });
  const matSteel = makeMat('mat_barricade_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
  });
  const matSandbag = makeMat('mat_barricade_sandbag', 'cloth_accent', {
    color: pal.sandbag, roughness: 0.88, metalness: 0.01, microKind: 'cloth_fold'
  });
  const matBarrel = makeMat('mat_barricade_barrel', 'primary_surface', {
    color: pal.barrel, roughness: 0.42, metalness: 0.34, hdrMetalness: 0.64,
    weathering: weatherMode
  });
  const matFlag = makeMat('mat_barricade_flag', 'cloth_accent', {
    color: pal.flag, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matBeaconGlass = makeMat('mat_barricade_beacon_glass', 'glass_clear', {
    color: '#D8ECFA', roughness: 0.12, metalness: 0.12,
    transparent: true, opacity: 0.44, depthWrite: false, side: THREE.FrontSide
  });
  const matBeaconCore = makeMat('mat_barricade_beacon_core', 'emissive_core', {
    color: beaconHex, roughness: 0.16, metalness: 0.08,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.24,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerMaterialEffect(matBeaconCore, { pulseHz: 1.15, pulseAmpRange: [0.65, 1.55] });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.rust_wasteland;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_barricade_asphalt) matByName.mat_barricade_asphalt.color.set(p.asphalt);
    if (matByName.mat_barricade_concrete) matByName.mat_barricade_concrete.color.set(p.concrete);
    if (matByName.mat_barricade_scrap) matByName.mat_barricade_scrap.color.set(p.scrap);
    if (matByName.mat_barricade_rust) matByName.mat_barricade_rust.color.set(p.rustTrim);
    if (matByName.mat_barricade_wood) matByName.mat_barricade_wood.color.set(p.wood);
    if (matByName.mat_barricade_steel) matByName.mat_barricade_steel.color.set(p.steel);
    if (matByName.mat_barricade_sandbag) matByName.mat_barricade_sandbag.color.set(p.sandbag);
    if (matByName.mat_barricade_barrel) matByName.mat_barricade_barrel.color.set(p.barrel);
    if (matByName.mat_barricade_flag) matByName.mat_barricade_flag.color.set(p.flag);
    if (matByName.mat_barricade_beacon_core) {
      matByName.mat_barricade_beacon_core.color.set(bHex);
      setDayEmissive(matByName.mat_barricade_beacon_core, bHex, 0.24);
      setNightEmissive(matByName.mat_barricade_beacon_core, bHex, 1.55);
    }
  });

  // 1. Primary Road Plinth & Curbs
  const plinthGeo = makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.045 * S, 2, smooth);
  const plinthMesh = markNamedPart(makeMesh('barricade_plinth', plinthGeo, matAsphalt));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const curbGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW - 0.16 * S, 0.055 * S, 0.12 * S, 0.016 * S, 1, 2.5));
  for (const [tag, cz] of [['f', L.plinthD * 0.5 - 0.085 * S], ['b', -(L.plinthD * 0.5 - 0.085 * S)]]) {
    const curb = makeMesh(`barricade_plinth_curb_${tag}`, curbGeo, matConcrete);
    curb.position.set(0, L.plinthH + 0.016 * S, cz);
    animGroup.add(curb);
  }
  curbGeo.dispose();

  const deckY = L.plinthH - 0.014 * S;

  // 2. Twin Concrete Jersey Barriers (Sculpted Trapezoidal Profile)
  const jerseyProfile = [
    [-L.barrierD * 0.5, 0],
    [L.barrierD * 0.5, 0],
    [L.barrierD * 0.44, L.barrierH * 0.24],
    [L.barrierD * 0.22, L.barrierH * 0.48],
    [L.barrierD * 0.17, L.barrierH],
    [-L.barrierD * 0.17, L.barrierH],
    [-L.barrierD * 0.22, L.barrierH * 0.48],
    [-L.barrierD * 0.44, L.barrierH * 0.24]
  ];
  const barrierSegW = L.wallW * 0.46;
  const jerseyGeo = bakeConvexEdgeHighlight(
    makeBeveledExtrude(jerseyProfile, barrierSegW, 0.022 * S, {
      axis: 'x',
      cornerRadius: 0.022 * S,
      bevelSegments: 2
    })
  );
  const barrierL = markNamedPart(makeMesh('jersey_barrier_l', jerseyGeo, matConcrete));
  barrierL.position.set(L.wallW * 0.25, deckY, 0.05 * S);
  barrierL.rotation.y = 0.045;
  animGroup.add(barrierL);

  const barrierR = markNamedPart(makeMesh('jersey_barrier_r', jerseyGeo, matConcrete));
  barrierR.position.set(-L.wallW * 0.25, deckY, -0.02 * S);
  barrierR.rotation.y = -0.038;
  animGroup.add(barrierR);
  jerseyGeo.dispose();

  // 3. Structural Uprights, Crossbars & Rear Bracing
  const wallGroup = new THREE.Group();
  wallGroup.name = 'barricade_wall_assembly';
  animGroup.add(wallGroup);

  const postPositions = [-0.43, -0.15, 0.15, 0.43];
  const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, L.postH, 0.115 * S, 0.018 * S, 1, 2.5, 0.94));
  for (let i = 0; i < postPositions.length; i++) {
    const px = postPositions[i] * L.wallW;
    const pz = -0.14 * S + (i % 2 === 0 ? 0.012 * S : -0.012 * S);
    const post = makeMesh(`barricade_post_${i + 1}`, postGeo, i % 2 === 0 ? matWood : matRustTrim);
    post.position.set(px, deckY + L.postH * 0.5, pz);
    post.rotation.z = (rand() - 0.5) * 0.045;
    wallGroup.add(post);

    if (i === 0 || i === 1 || i === 3) {
      makeStrutBetween(
        `rear_brace_${i + 1}`,
        [px, deckY + L.postH * 0.72, pz],
        [px, deckY + 0.03 * S, -L.plinthD * 0.39],
        0.042 * S,
        matWood,
        { parent: wallGroup, embed: 0.03 * S }
      );
    }
  }
  postGeo.dispose();

  const rearCrossbar = makeMesh(
    'rear_crossbar',
    bakeConvexEdgeHighlight(makeRoundedBox(L.wallW * 0.94, 0.105 * S, 0.082 * S, 0.014 * S, 1, 2.5)),
    matWood
  );
  rearCrossbar.position.set(0, deckY + L.wallH * 0.66, -0.22 * S);
  wallGroup.add(rearCrossbar);

  const frontCrossbar = makeMesh(
    'front_crossbar',
    bakeConvexEdgeHighlight(makeRoundedBox(L.wallW * 0.92, 0.095 * S, 0.085 * S, 0.014 * S, 1, 2.5)),
    matRustTrim
  );
  frontCrossbar.position.set(0, deckY + L.barrierH + 0.12 * S, 0.02 * S);
  wallGroup.add(frontCrossbar);

  // 4. Overlapping Corrugated Scrap Armor Plates & Hex Bolts
  const plateConfigs = [
    { name: 'scrap_plate_1', x: L.wallW * 0.30, y: deckY + 0.98 * S, z: -0.045 * S, w: L.wallW * 0.38, h: 0.86 * S, rz: 0.035, mat: matScrap },
    { name: 'scrap_plate_2', x: 0.0, y: deckY + 1.04 * S, z: -0.008 * S, w: L.wallW * 0.42, h: 0.94 * S, rz: -0.024, mat: matRustTrim },
    { name: 'scrap_plate_3', x: -L.wallW * 0.30, y: deckY + 0.94 * S, z: -0.052 * S, w: L.wallW * 0.37, h: 0.82 * S, rz: -0.042, mat: matScrap }
  ];
  const boltGeo = new THREE.CylinderGeometry(L.rBolt,0.032 * S, 6);
  boltGeo.rotateX(Math.PI * 0.5);

  for (let pIdx = 0; pIdx < plateConfigs.length; pIdx++) {
    const cfg = plateConfigs[pIdx];
    const pGeo = bakeConvexEdgeHighlight(makeRoundedBox(cfg.w, cfg.h, 0.048 * S, 0.012 * S, 2, smooth));
    const plate = markNamedPart(makeMesh(cfg.name, pGeo, cfg.mat));
    plate.position.set(cfg.x, cfg.y, cfg.z);
    plate.rotation.z = cfg.rz;
    wallGroup.add(plate);
    pGeo.dispose();

    const ribGeo = makeRoundedBox(0.036 * S, cfg.h * 0.88, 0.022 * S, 0.007 * S, 1, 2.5);
    for (const [rIdx, rx] of [[1, -cfg.w * 0.26], [2, cfg.w * 0.26]]) {
      const rib = makeMesh(`scrap_rib_${pIdx * 2 + rIdx}`, ribGeo, matSteel);
      rib.position.set(cfg.x + rx, cfg.y, cfg.z + 0.028 * S);
      rib.rotation.z = cfg.rz;
      wallGroup.add(rib);

      const bolt = makeMesh(`scrap_bolt_${pIdx * 2 + rIdx}`, boltGeo, matSteel);
      bolt.position.set(cfg.x + rx, cfg.y + cfg.h * 0.32, cfg.z + 0.038 * S);
      wallGroup.add(bolt);
    }
    ribGeo.dispose();
  }
  boltGeo.dispose();

  // 5. Salvaged Road Hazard Sign & Barrier Stencil Decals
  const signPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.64 * S, 0.44 * S, 0.036 * S, 0.012 * S, 2, 2.5));
  const signPlate = markNamedPart(makeMesh('hazard_sign_plate', signPlateGeo, matSteel));
  signPlate.position.set(L.wallW * 0.28, deckY + 1.06 * S, 0.022 * S);
  signPlate.rotation.z = 0.085;
  wallGroup.add(signPlate);
  signPlateGeo.dispose();

  const matHazardDecal = makeCanvasDecal('mat_barricade_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#E5B22B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#23272E';
    for (let sx = -h; sx < w + h; sx += 56) {
      ctx2d.beginPath();
      ctx2d.moveTo(sx, 0);
      ctx2d.lineTo(sx + 26, 0);
      ctx2d.lineTo(sx - 24, 68);
      ctx2d.lineTo(sx - 50, 68);
      ctx2d.closePath();
      ctx2d.fill();

      ctx2d.beginPath();
      ctx2d.moveTo(sx, h - 68);
      ctx2d.lineTo(sx + 26, h - 68);
      ctx2d.lineTo(sx - 24, h);
      ctx2d.lineTo(sx - 50, h);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.strokeStyle = '#23272E';
    ctx2d.lineWidth = 14;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#1E2228';
    ctx2d.font = '900 84px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('KEEP OUT', w * 0.5, h * 0.45, w - 64);
    ctx2d.font = '700 42px sans-serif';
    ctx2d.fillText('SECTOR 07', w * 0.5, h * 0.68, w - 80);
  }, { width: 512, height: 340, roughness: 0.48, metalness: 0.14 });

  mountSurfaceDecal('hazard_sign_decal', signPlate, matHazardDecal, [0.58 * S, 0.38 * S], {
    face: '+z',
    surfaceOffset: 0.005 * S,
    parent: wallGroup
  });

  const matStencilDecal = makeCanvasDecal('mat_barricade_stencil_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#D99F26';
    ctx2d.fillRect(16, 18, w - 32, 26);
    ctx2d.fillRect(16, h - 44, w - 32, 26);
    ctx2d.fillStyle = '#E8E3D5';
    ctx2d.font = '900 72px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('STOP', w * 0.5, h * 0.52, w - 48);
  }, { width: 256, height: 160, roughness: 0.78, metalness: 0.04 });

  mountSurfaceDecal('barrier_stencil_decal', barrierR, matStencilDecal, [0.46 * S, 0.26 * S], {
    face: '+z',
    offsetUV: [0, -0.02 * S],
    surfaceOffset: 0.006 * S,
    parent: animGroup
  });

  // 6. Optional Watch Beacon Mast, Skinned Pennant, Anti-Vehicle Spikes & Barbed Coil
  if (L.hasWatchBeaconAndSpikes) {
    const mastX = L.wallW * 0.43;
    const mastZ = -0.14 * S;
    const mastTopY = deckY + L.mastH;

    makeStrutBetween(
      'beacon_mast',
      [mastX, deckY + 0.02 * S, mastZ],
      [mastX, mastTopY, mastZ],
      L.rMast,
      matSteel,
      { parent: animGroup, embed: 0.025 * S }
    );
    makeStrutBetween(
      'beacon_brace',
      [L.wallW * 0.16, deckY + L.postH * 0.85, -0.15 * S],
      [mastX, mastTopY - 0.52 * S, mastZ],
      0.024 * S,
      matSteel,
      { parent: animGroup, embed: 0.025 * S }
    );

    const collarGeo = makeLatheProfile(
      [[0, 0], [0.095 * S, 0], [0.105 * S, 0.04 * S], [0.088 * S, 0.08 * S], [0, 0.08 * S]],
      12
    );
    const beaconCollar = makeMesh('beacon_base_collar', collarGeo, matRustTrim);
    beaconCollar.position.set(mastX, mastTopY - 0.02 * S, mastZ);
    animGroup.add(beaconCollar);
    collarGeo.dispose();

    const coreGeo = new THREE.SphereGeometry(L.rBeacon * 0.68, 12, 10);
    const beaconCore = markNamedPart(makeMesh('beacon_core', coreGeo, matBeaconCore, false));
    beaconCore.position.set(mastX, mastTopY + 0.13 * S, mastZ);
    animGroup.add(beaconCore);
    coreGeo.dispose();

    const glassGeo = makeLatheProfile(
      [
        [0, 0],
        [L.rBeacon, 0],
        [L.rBeacon * 1.02, 0.10 * S],
        [L.rBeacon * 0.86, 0.17 * S],
        [L.rBeacon * 0.42, 0.21 * S],
        [0, 0.22 * S]
      ],
      14
    );
    const beaconGlass = makeMesh('beacon_glass', glassGeo, matBeaconGlass, false);
    beaconGlass.position.set(mastX, mastTopY + 0.05 * S, mastZ);
    animGroup.add(beaconGlass);
    glassGeo.dispose();

    const capGeo = makeLatheProfile(
      [[0, 0], [L.rBeacon * 1.18, 0], [L.rBeacon * 1.12, 0.03 * S], [0.03 * S, 0.065 * S], [0, 0.065 * S]],
      12
    );
    const beaconCap = makeMesh('beacon_cap', capGeo, matRustTrim);
    beaconCap.position.set(mastX, mastTopY + 0.26 * S, mastZ);
    animGroup.add(beaconCap);
    capGeo.dispose();

    const cageRingGeo = new THREE.TorusGeometry(L.rBeacon * 1.12, 0.011 * S, 6, 14);
    cageRingGeo.rotateX(Math.PI * 0.5);
    for (const [ri, ry] of [[1, 0.11 * S], [2, 0.20 * S]]) {
      const ring = makeMesh(`beacon_cage_ring_${ri}`, cageRingGeo, matSteel);
      ring.position.set(mastX, mastTopY + ry, mastZ);
      animGroup.add(ring);
    }
    cageRingGeo.dispose();

    // Skinned Warning Pennant Flag on Beacon Mast
    const flagW = 0.56 * S;
    const flagH = 0.28 * S;
    const flagPivot = markNamedPart(makeBonePivot('flag_pivot', animGroup, [mastX + L.rMast * 0.7, mastTopY - 0.26 * S, mastZ], {
      role: 'cloth_chain',
      kind: 'skinned_bone',
      order: 'XYZ',
      axes: ['y', 'z'],
      limitsDeg: { y: [-35, 35], z: [-18, 18] }
    }));
    const flagGeo = makeSubdividedSheet(flagW, flagH, 0.014 * S, {
      segX: 8, segY: 3, topWidthRatio: 1.0, bottomWidthRatio: 0.82, pleatAmp: 0.018 * S, pleatCount: 2, centered: true
    });
    flagGeo.translate(flagW * 0.5, 0, 0);
    const flagRig = bindAutoSkinByAxis('barricade_flag', flagGeo, matFlag, {
      boneCount: 3, bonePrefix: 'flag', axis: 'x', pinRoot: true, parent: flagPivot, shadow: true
    });
    flagRig.mesh.receiveShadow = false;
    flagGeo.dispose();

    // Front Anti-Vehicle Spikes (Watertight Lathe Stakes)
    const spikeGeo = makeLatheProfile(
      [[0, 0], [L.rSpike, 0], [L.rSpike * 0.88, 0.72 * S], [L.rSpike * 0.25, 0.96 * S], [0, 1.06 * S]],
      8
    );
    const spikeXs = [-0.36, -0.14, 0.12, 0.34];
    for (let si = 0; si < spikeXs.length; si++) {
      const stake = makeMesh(`spike_stake_${si + 1}`, spikeGeo, si % 2 === 0 ? matWood : matSteel);
      stake.position.set(spikeXs[si] * L.wallW, deckY + 0.20 * S, 0.18 * S);
      stake.rotation.set(0.66 + (si % 2) * 0.05, 0, (si - 1.5) * 0.05);
      animGroup.add(stake);
    }
    spikeGeo.dispose();

    // Top Helical Scrap Wire Coil + Brackets
    const coilPts = [];
    const coilTurns = 7;
    const coilSamples = 56;
    const coilSpanW = L.wallW * 0.86;
    const rCoil = 0.125 * S;
    const coilY = deckY + L.wallH + 0.12 * S;
    for (let ci = 0; ci <= coilSamples; ci++) {
      const u = ci / coilSamples;
      const ang = u * coilTurns * Math.PI * 2;
      coilPts.push([
        -coilSpanW * 0.5 + u * coilSpanW,
        coilY + Math.sin(ang) * rCoil,
        -0.02 * S + Math.cos(ang) * rCoil
      ]);
    }
    const coilGeo = makeTaperedTube(coilPts, 0.015 * S, 56, 6);
    const coilMesh = markNamedPart(makeMesh('barbed_coil', coilGeo, matSteel));
    animGroup.add(coilMesh);
    coilGeo.dispose();

    for (const [bi, bx] of [[1, -L.wallW * 0.34], [2, 0], [3, L.wallW * 0.34]]) {
      makeStrutBetween(
        `coil_bracket_${bi}`,
        [bx, deckY + L.wallH - 0.10 * S, -0.02 * S],
        [bx, coilY + rCoil * 0.85, -0.02 * S],
        0.018 * S,
        matRustTrim,
        { parent: animGroup, embed: 0.02 * S }
      );
    }
  }

  // 7. Optional Front Sandbag Breastwork + Rear Salvaged Barrel & Ammo Crate
  if (L.hasSandbagsAndBarrel) {
    const bagGeo = makeSmoothBlob(0.165 * S, {
      wSeg: 10, hSeg: 8, amp: 0.07, freq: 2.6, scaleX: 1.55, scaleY: 0.62, scaleZ: 0.92, seed: 11
    });
    const bagY1 = deckY + 0.095 * S;
    const bagY2 = deckY + 0.255 * S;
    const bagBaseX = -L.wallW * 0.24;
    const bagBaseZ = L.plinthD * 0.32;
    const bagLayout = [
      [1, bagBaseX - 0.24 * S, bagY1, bagBaseZ, 0.08],
      [2, bagBaseX + 0.02 * S, bagY1, bagBaseZ + 0.02 * S, -0.05],
      [3, bagBaseX + 0.28 * S, bagY1, bagBaseZ - 0.01 * S, 0.06],
      [4, bagBaseX - 0.11 * S, bagY2, bagBaseZ - 0.01 * S, -0.04],
      [5, bagBaseX + 0.15 * S, bagY2, bagBaseZ + 0.01 * S, 0.07]
    ];
    for (const [bi, bx, by, bz, ry] of bagLayout) {
      const bag = makeMesh(`sandbag_${bi}`, bagGeo, matSandbag);
      bag.position.set(bx, by, bz);
      bag.rotation.y = ry;
      animGroup.add(bag);
    }
    bagGeo.dispose();

    // Rear-Right Salvaged Fuel Barrel (Clamped strictly inside plinth)
    const barrelX = -L.wallW * 0.28;
    const barrelZ = -(L.plinthD * 0.5 - L.rBarrel - 0.14 * S);
    const barrelGeo = makeLatheProfile(
      [
        [0, 0],
        [L.rBarrel * 0.96, 0],
        [L.rBarrel, 0.04 * S],
        [L.rBarrel, L.barrelH - 0.04 * S],
        [L.rBarrel * 0.96, L.barrelH],
        [0, L.barrelH]
      ],
      14
    );
    const barrelMesh = markNamedPart(makeMesh('fuel_barrel', barrelGeo, matBarrel));
    barrelMesh.position.set(barrelX, deckY, barrelZ);
    animGroup.add(barrelMesh);
    barrelGeo.dispose();

    const hoopGeo = new THREE.TorusGeometry(L.rBarrel + 0.008 * S, 0.014 * S, 6, 16);
    hoopGeo.rotateX(Math.PI * 0.5);
    for (const [hi, hy] of [[1, L.barrelH * 0.30], [2, L.barrelH * 0.70]]) {
      const hoop = makeMesh(`barrel_hoop_${hi}`, hoopGeo, matRustTrim);
      hoop.position.set(barrelX, deckY + hy, barrelZ);
      animGroup.add(hoop);
    }
    hoopGeo.dispose();

    const bungGeo = new THREE.CylinderGeometry(0.026 * S, 0.026 * S, 0.028 * S, 8);
    const bung = makeMesh('barrel_bung', bungGeo, matSteel);
    bung.position.set(barrelX + 0.08 * S, deckY + L.barrelH + 0.008 * S, barrelZ - 0.04 * S);
    animGroup.add(bung);
    bungGeo.dispose();

    // Rear-Center Recessed Ammo Crate (Sum-of-radii clear of barrel)
    const crateW = 0.52 * S;
    const crateH = 0.30 * S;
    const crateD = 0.34 * S;
    const crateX = barrelX + L.rBarrel + crateW * 0.5 + 0.12 * S;
    const crateZ = -(L.plinthD * 0.5 - crateD * 0.5 - 0.16 * S);
    const crateBodyGeo = makeRecessedPanel(crateW, crateH, crateD, 0.038 * S, crateH * 0.65, 0.012 * S, { upAxis: '+y' });
    const crateBody = markNamedPart(makeMesh('ammo_crate_body', crateBodyGeo, matWood));
    crateBody.position.set(crateX, deckY + crateH * 0.5, crateZ);
    crateBody.rotation.y = 0.14;
    animGroup.add(crateBody);
    crateBodyGeo.dispose();

    const crateLidGeo = bakeConvexEdgeHighlight(makeRoundedBox(crateW + 0.024 * S, 0.045 * S, crateD + 0.024 * S, 0.012 * S, 1, 2.5));
    const crateLid = makeMesh('ammo_crate_lid', crateLidGeo, matRustTrim);
    crateLid.position.set(crateX, deckY + crateH + 0.016 * S, crateZ);
    crateLid.rotation.y = 0.14;
    animGroup.add(crateLid);
    crateLidGeo.dispose();

    const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, 0.068 * S, 0.022 * S, 0.006 * S, 1, 2.6));
    const clasp = makeMesh('ammo_crate_clasp', claspGeo, matSteel);
    clasp.position.set(crateX - Math.sin(0.14) * (crateD * 0.5 + 0.014 * S), deckY + crateH - 0.01 * S, crateZ - Math.cos(0.14) * (crateD * 0.5 + 0.014 * S));
    clasp.rotation.y = 0.14;
    animGroup.add(clasp);
    claspGeo.dispose();
  }

  // 8. Standard Sockets & Analytical Colliders
  addSocket('front_entry', animGroup, [0, L.plinthH, L.plinthD * 0.5 + 0.15 * S], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('snap_left', animGroup, [L.plinthW * 0.5, 0, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['prop_small']
  });
  addSocket('snap_right', animGroup, [-L.plinthW * 0.5, 0, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['prop_small']
  });
  addSocket('top_stack', animGroup, [0, deckY + L.wallH + 0.04 * S, -0.02 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('interior_socket', animGroup, [L.wallW * 0.16, L.plinthH, -L.plinthD * 0.30], [0, Math.PI, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(plinthMesh, {
    name: 'col_barricade_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'terrain'
  });
  addAutoCollider([wallGroup, barrierL, barrierR], {
    name: 'col_barricade_wall',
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
    alignMode: 'bottom-only',
    rigMetrics: {}
  });
}