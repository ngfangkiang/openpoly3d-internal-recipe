// Asset: horse_hitching_rail | Pack: wild_west | OpenPoly3D V1.0 Recipe
// Chunky vinyl_chibi Wild West timber hitching rail with iron rings, coiled lasso, optional water trough & storm lantern.

export const meta = {
  id: 'horse_hitching_rail',
  name: 'Horse Hitching Rail',
  pack: 'wild_west',
  archetype: 'nature_structure',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.65,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'mount_tether', 'night_lantern', 'customizable_colorway'],
  sceneTags: ['wild_west', 'frontier', 'horse', 'stable', 'saloon', 'hitching_rail', 'prop', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Front approach spot where a rider dismounts and tethers a horse',
    rail_top_mount: 'Top center of the hitching beam for hats, saddles, or small props',
    hitch_ring_1: 'Left forged iron hitching ring for horse reins',
    hitch_ring_2: 'Center forged iron hitching ring for horse reins',
    hitch_ring_3: 'Right forged iron hitching ring for horse reins'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'frontier_cedar',
      options: ['frontier_cedar', 'sunbleached_pine', 'ranch_walnut']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    railWidth: {
      type: 'number',
      group: 'proportion',
      default: 2.6,
      min: 2.0,
      max: 3.4,
      step: 0.2
    },
    hasWaterTrough: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasLanternPost: {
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
      label: 'Frontier Saloon Rail',
      values: {
        colorway: 'frontier_cedar',
        accentColor: '',
        railWidth: 2.6,
        hasWaterTrough: true,
        hasLanternPost: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Trail Post',
      values: {
        colorway: 'sunbleached_pine',
        accentColor: '',
        railWidth: 2.0,
        hasWaterTrough: false,
        hasLanternPost: false,
        nightMode: false,
        scale: 0.8
      }
    },
    grand_max: {
      label: 'Grand Ranch Hitching Bay',
      values: {
        colorway: 'ranch_walnut',
        accentColor: '',
        railWidth: 3.4,
        hasWaterTrough: true,
        hasLanternPost: true,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Lantern-Lit Night Rail',
      values: {
        colorway: 'frontier_cedar',
        accentColor: '#FF9E2C',
        railWidth: 2.8,
        hasWaterTrough: true,
        hasLanternPost: true,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Sheriff Post w/ Lantern',
      values: {
        colorway: 'ranch_walnut',
        accentColor: '#FFBE42',
        railWidth: 2.4,
        hasWaterTrough: false,
        hasLanternPost: true,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'wild_west_wooden_saloon',
    'frontier_water_tower',
    'wooden_wagon_wheel_fence',
    'western_sheriff_signpost'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferWorldTerrainRoleProfile,
    makeGroup, makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['frontier_cedar', 'sunbleached_pine', 'ranch_walnut'], 'frontier_cedar');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const railWidth = clamp(options.railWidth, 2.0, 3.4, 2.6);
  const hasWaterTrough = options.hasWaterTrough !== undefined ? Boolean(options.hasWaterTrough) : true;
  const hasLanternPost = options.hasLanternPost !== undefined ? Boolean(options.hasLanternPost) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway,
    accentColor,
    railWidth,
    hasWaterTrough,
    hasLanternPost,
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
    frontier_cedar: {
      wood: '#9C6B3F',
      woodDark: '#6E4726',
      stone: '#8B7D6B',
      rope: '#D4B47C',
      iron: '#3A414A',
      brass: '#D4A24C',
      water: '#4EA8C9',
      glow: '#FF9E2C'
    },
    sunbleached_pine: {
      wood: '#B8966C',
      woodDark: '#856544',
      stone: '#9C8E7A',
      rope: '#DFC592',
      iron: '#454C56',
      brass: '#C99B4E',
      water: '#5BB6D1',
      glow: '#FFAE38'
    },
    ranch_walnut: {
      wood: '#7A4F2C',
      woodDark: '#52321A',
      stone: '#736E6A',
      rope: '#C9A76E',
      iron: '#2F353E',
      brass: '#E0AE52',
      water: '#4396B8',
      glow: '#FF8F24'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.frontier_cedar;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const railW = railWidth * S;
  const halfSpan = railW * 0.5;
  const hasCenterPost = railWidth >= 3.0;
  const postThick = 0.16 * S;
  const railThick = 0.13 * S;
  const railH = 1.08 * S;
  const postH = 1.24 * S;
  const lanternPostH = 2.06 * S;
  const railBeamLen = railW + 0.42 * S;
  const footingW = 0.44 * S;
  const footingH = 0.085 * S;
  const troughW = Math.min(1.26 * S, railW * 0.48);
  const troughH = 0.44 * S;
  const troughD = 0.52 * S;
  const troughFootH = 0.055 * S;
  const troughX = halfSpan * 0.24;
  const troughZ = -(postThick * 0.5 + troughD * 0.5 + 0.16 * S);

  const L = strictLayout({
    S,
    railW,
    halfSpan,
    hasCenterPost: hasCenterPost ? 1 : 0,
    postThick,
    railThick,
    railH,
    postH,
    lanternPostH,
    railBeamLen,
    footingW,
    footingH,
    troughW,
    troughH,
    troughD,
    troughFootH,
    troughX,
    troughZ
  });

  const matWood = makeMat('mat_rail_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.76,
    metalness: 0.02,
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matWoodDark = makeMat('mat_rail_wood_dark', 'wood_natural', {
    color: pal.woodDark,
    roughness: 0.78,
    metalness: 0.02,
    weathering: 'subtle'
  });
  const matStone = makeMat('mat_rail_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.90,
    metalness: 0.02
  });
  const matRope = makeMat('mat_rail_rope', 'cloth_accent', {
    color: pal.rope,
    roughness: 0.86,
    metalness: 0.01,
    microKind: 'woven_basket'
  });
  const matIron = makeMat('mat_rail_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.30,
    metalness: 0.56,
    hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_rail_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matWater = makeMat('mat_trough_water', 'primary_surface', {
    color: pal.water,
    roughness: 0.10,
    metalness: 0.12
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#DDF2FA',
    roughness: 0.10,
    metalness: 0.10,
    transparent: true,
    opacity: 0.36,
    depthWrite: false
  });
  const matLanternGlow = makeMat('mat_lantern_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.04,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.55 : 0.20,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.20,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.frontier_cedar;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_rail_wood) matByName.mat_rail_wood.color.set(p.wood);
    if (matByName.mat_rail_wood_dark) matByName.mat_rail_wood_dark.color.set(p.woodDark);
    if (matByName.mat_rail_stone) matByName.mat_rail_stone.color.set(p.stone);
    if (matByName.mat_rail_rope) matByName.mat_rail_rope.color.set(p.rope);
    if (matByName.mat_rail_iron) matByName.mat_rail_iron.color.set(p.iron);
    if (matByName.mat_rail_brass) matByName.mat_rail_brass.color.set(p.brass);
    if (matByName.mat_trough_water) matByName.mat_trough_water.color.set(p.water);
    if (matByName.mat_lantern_glow) {
      matByName.mat_lantern_glow.color.set(gHex);
      setDayEmissive(matByName.mat_lantern_glow, gHex, 0.20);
      setNightEmissive(matByName.mat_lantern_glow, gHex, 1.55);
    }
  });

  const railGroup = makeGroup('hitching_rail_assembly');
  animGroup.add(railGroup);

  const postPositions = hasCenterPost
    ? [
        { tag: 'l', x: -L.halfSpan, h: hasLanternPost ? L.lanternPostH : L.postH },
        { tag: 'c', x: 0, h: L.postH },
        { tag: 'r', x: L.halfSpan, h: L.postH }
      ]
    : [
        { tag: 'l', x: -L.halfSpan, h: hasLanternPost ? L.lanternPostH : L.postH },
        { tag: 'r', x: L.halfSpan, h: L.postH }
      ];

  const footingGeo = makeRoundedBox(L.footingW, L.footingH, L.footingW, 0.032 * S, 2, 2.35, 0.88);
  const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postThick + 0.042 * S, 0.052 * S, L.postThick + 0.042 * S, 0.016 * S, 2, 2.45, 0.86));
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postThick + 0.026 * S, L.railThick + 0.032 * S, L.postThick + 0.026 * S, 0.012 * S, 2, 2.55));
  const rivetGeo = new THREE.SphereGeometry(0.016 * S, 8, 6);
  const pebbleGeo = makeSmoothBlob(0.068 * S, { wSeg: 8, hSeg: 6, amp: 0.14, freq: 2.6, scaleX: 1.25, scaleY: 0.62, scaleZ: 1.05, seed: 11 });

  for (const [idx, pSpec] of postPositions.entries()) {
    const footing = makeMesh(`post_footing_${pSpec.tag}`, footingGeo, matStone);
    footing.position.set(pSpec.x, L.footingH * 0.5, 0);
    railGroup.add(footing);

    for (const [pi, px, pz, sc] of [
      [1, -0.17 * S, 0.14 * S, 0.95],
      [2, 0.16 * S, -0.13 * S, 0.82]
    ]) {
      const pebble = makeMesh(`footing_stone_${pSpec.tag}_${pi}`, pebbleGeo, matStone);
      pebble.position.set(pSpec.x + px, 0.042 * S * sc, pz);
      pebble.rotation.y = (idx * 1.1 + pi * 1.9);
      pebble.scale.set(sc, sc, sc);
      railGroup.add(pebble);
    }

    const postBaseY = 0.02 * S;
    const postActualH = pSpec.h - postBaseY;
    const postGeo = makeRoundedBox(L.postThick, postActualH, L.postThick, 0.026 * S, 2, 2.38, 0.95);
    const postMesh = markNamedPart(makeMesh(`hitching_post_${pSpec.tag}`, postGeo, matWood));
    postMesh.position.set(pSpec.x, postBaseY + postActualH * 0.5, 0);
    postMesh.rotation.z = (rand() - 0.5) * 0.028;
    railGroup.add(postMesh);
    postGeo.dispose();

    const cap = makeMesh(`post_cap_${pSpec.tag}`, capGeo, matWoodDark);
    cap.position.set(pSpec.x, pSpec.h + 0.014 * S, 0);
    railGroup.add(cap);

    const topStud = makeMesh(`post_cap_stud_${pSpec.tag}`, rivetGeo, matIron);
    topStud.position.set(pSpec.x, pSpec.h + 0.044 * S, 0);
    railGroup.add(topStud);

    const collar = makeMesh(`post_rail_collar_${pSpec.tag}`, collarGeo, matIron);
    collar.position.set(pSpec.x, L.railH, 0);
    railGroup.add(collar);

    for (const sz of [-1, 1]) {
      for (const dy of [-0.042 * S, 0.042 * S]) {
        const riv = makeMesh(`collar_rivet_${pSpec.tag}_${sz > 0 ? 'f' : 'b'}_${dy > 0 ? 't' : 'b'}`, rivetGeo, matBrass);
        riv.position.set(pSpec.x, L.railH + dy, sz * (L.postThick * 0.5 + 0.018 * S));
        railGroup.add(riv);
      }
    }
  }
  footingGeo.dispose();
  capGeo.dispose();
  collarGeo.dispose();
  pebbleGeo.dispose();

  const mainRailGeo = makeRoundedBox(L.railBeamLen, L.railThick, L.railThick, 0.028 * S, 2, 2.32);
  const mainRail = markNamedPart(makeMesh('hitching_rail_beam', mainRailGeo, matWood));
  mainRail.position.set(0, L.railH, 0);
  railGroup.add(mainRail);
  mainRailGeo.dispose();

  const endBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.railThick + 0.020 * S, L.railThick + 0.020 * S, 0.010 * S, 2, 2.55));
  for (const sgn of [-1, 1]) {
    const endBand = makeMesh(`rail_end_band_${sgn > 0 ? 'r' : 'l'}`, endBandGeo, matIron);
    endBand.position.set(sgn * (L.railBeamLen * 0.5 - 0.048 * S), L.railH, 0);
    railGroup.add(endBand);

    makeStrutBetween(
      `rail_knee_brace_${sgn > 0 ? 'r' : 'l'}`,
      [sgn * L.halfSpan, L.railH - 0.36 * S, 0],
      [sgn * (L.halfSpan - 0.36 * S), L.railH, 0],
      0.046 * S,
      matWoodDark,
      { parent: railGroup, embed: 0.032 * S, radialSeg: 8 }
    );
  }
  endBandGeo.dispose();

  const ringXs = hasCenterPost
    ? [-L.halfSpan * 0.52, L.halfSpan * 0.52]
    : [-L.halfSpan * 0.56, 0, L.halfSpan * 0.56];
  const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.084 * S, 0.084 * S, 0.018 * S, 0.006 * S, 1, 2.6));
  const eyeGeo = new THREE.TorusGeometry(0.020 * S, 0.007 * S, 8, 12);
  const hitchRingGeo = new THREE.TorusGeometry(0.054 * S, 0.012 * S, 10, 18);

  for (const [ri, rx] of ringXs.entries()) {
    const idx = ri + 1;
    const fPlate = makeMesh(`ring_plate_f_${idx}`, plateGeo, matIron);
    fPlate.position.set(rx, L.railH, L.railThick * 0.5 + 0.007 * S);
    railGroup.add(fPlate);

    const bPlate = makeMesh(`ring_plate_b_${idx}`, plateGeo, matIron);
    bPlate.position.set(rx, L.railH, -(L.railThick * 0.5 + 0.007 * S));
    railGroup.add(bPlate);

    const bBolt = makeMesh(`ring_back_bolt_${idx}`, rivetGeo, matBrass);
    bBolt.position.set(rx, L.railH, -(L.railThick * 0.5 + 0.019 * S));
    railGroup.add(bBolt);

    const eye = makeMesh(`ring_eyebolt_${idx}`, eyeGeo, matIron);
    eye.rotation.y = Math.PI * 0.5;
    eye.position.set(rx, L.railH, L.railThick * 0.5 + 0.024 * S);
    railGroup.add(eye);

    const ring = markNamedPart(makeMesh(`hitch_ring_${idx}`, hitchRingGeo, matIron));
    ring.position.set(rx, L.railH - 0.052 * S, L.railThick * 0.5 + 0.044 * S);
    ring.rotation.x = 0.18;
    railGroup.add(ring);

    addSocket(`hitch_ring_${idx}`, animGroup, [rx, L.railH - 0.085 * S, L.railThick * 0.5 + 0.055 * S], [0, 0, 0], {
      accepts: ['reins_anchor', 'prop_small']
    });
  }
  plateGeo.dispose();
  eyeGeo.dispose();
  hitchRingGeo.dispose();

  const ropeX = -L.halfSpan * 0.24;
  const rWrap = L.railThick * 0.5 + 0.018 * S;
  for (let w = 0; w < 3; w++) {
    const wx = ropeX + (w - 1) * 0.032 * S;
    const loopPts = [];
    for (let k = 0; k < 12; k++) {
      const ang = (k / 12) * Math.PI * 2;
      loopPts.push([wx + Math.sin(ang) * 0.005 * S, L.railH + Math.cos(ang) * rWrap, Math.sin(ang) * rWrap]);
    }
    const loopGeo = makeTaperedTube(loopPts, 0.015 * S, 18, 8, { closed: true });
    const loopMesh = makeMesh(`lasso_wrap_${w + 1}`, loopGeo, matRope);
    railGroup.add(loopMesh);
    loopGeo.dispose();
  }

  const dropPts = [
    [ropeX - 0.03 * S, L.railH - rWrap * 0.72, rWrap * 0.72],
    [ropeX - 0.08 * S, L.railH - 0.22 * S, rWrap + 0.025 * S],
    [ropeX - 0.11 * S, L.railH - 0.44 * S, rWrap + 0.015 * S],
    [ropeX - 0.02 * S, L.railH - 0.56 * S, rWrap + 0.008 * S],
    [ropeX + 0.09 * S, L.railH - 0.43 * S, rWrap + 0.016 * S],
    [ropeX + 0.06 * S, L.railH - 0.20 * S, rWrap + 0.024 * S],
    [ropeX + 0.03 * S, L.railH - rWrap * 0.72, rWrap * 0.72]
  ];
  const dropGeo = makeTaperedTube(dropPts, 0.015 * S, 24, 8, { closed: false });
  const dropMesh = markNamedPart(makeMesh('lasso_hanging_coil', dropGeo, matRope));
  railGroup.add(dropMesh);
  dropGeo.dispose();

  const hsPts = [];
  for (let k = 0; k <= 10; k++) {
    const ang = -Math.PI * 0.72 + (k / 10) * Math.PI * 1.44;
    hsPts.push([Math.sin(ang) * 0.056 * S, -Math.cos(ang) * 0.064 * S, 0]);
  }
  const hsGeo = makeTaperedTube(hsPts, 0.012 * S, 16, 6, { closed: false });
  const horseshoe = markNamedPart(makeMesh('lucky_horseshoe', hsGeo, matIron));
  horseshoe.position.set(L.halfSpan, L.railH - 0.34 * S, L.postThick * 0.5 + 0.012 * S);
  horseshoe.rotation.z = 0.08;
  railGroup.add(horseshoe);
  hsGeo.dispose();

  const plaqueX = hasCenterPost ? 0 : L.halfSpan * 0.32;
  const plaqueW = 0.44 * S;
  const plaqueH = 0.15 * S;
  const plaqueGeo = makeRoundedBox(plaqueW, plaqueH, 0.026 * S, 0.008 * S, 2, 2.5);
  const plaqueMesh = markNamedPart(makeMesh('frontier_brand_plaque', plaqueGeo, matWoodDark));
  plaqueMesh.position.set(plaqueX, L.railH + 0.004 * S, L.railThick * 0.5 + 0.014 * S);
  railGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  for (const sx of [-1, 1]) {
    const pStud = makeMesh(`plaque_stud_${sx > 0 ? 'r' : 'l'}`, rivetGeo, matBrass);
    pStud.position.set(plaqueX + sx * (plaqueW * 0.42), L.railH + 0.004 * S, L.railThick * 0.5 + 0.028 * S);
    railGroup.add(pStud);
  }

  const matPlaqueDecal = makeCanvasDecal('mat_ranch_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#4A2C16';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.fillStyle = '#F6E2B8';
    ctx2d.font = 'bold 58px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('HITCHING POST', w * 0.5, h * 0.52, w - 72);
  }, { width: 512, height: 192, roughness: 0.44, metalness: 0.12 });
  mountSurfaceDecal('ranch_plaque_text', plaqueMesh, matPlaqueDecal, [plaqueW * 0.88, plaqueH * 0.82], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: railGroup
  });

  if (hasLanternPost) {
    const lanternX = -L.halfSpan;
    const armY = L.lanternPostH - 0.14 * S;
    const armZ = 0.36 * S;

    const topCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postThick + 0.026 * S, 0.075 * S, L.postThick + 0.026 * S, 0.010 * S, 2, 2.55));
    const topCollar = makeMesh('lantern_post_collar', topCollarGeo, matIron);
    topCollar.position.set(lanternX, armY, 0);
    railGroup.add(topCollar);
    topCollarGeo.dispose();

    makeStrutBetween(
      'lantern_arm_bar',
      [lanternX, armY, 0],
      [lanternX, armY, armZ],
      0.022 * S,
      matIron,
      { parent: railGroup, embed: 0.025 * S, radialSeg: 8 }
    );

    const scrollPts = [
      [lanternX, armY - 0.28 * S, L.postThick * 0.44],
      [lanternX, armY - 0.16 * S, 0.14 * S],
      [lanternX, armY - 0.07 * S, 0.24 * S],
      [lanternX, armY, 0.29 * S]
    ];
    const scrollGeo = makeTaperedTube(scrollPts, 0.015 * S, 14, 6, { closed: false });
    const scrollMesh = makeMesh('lantern_arm_scroll', scrollGeo, matIron);
    railGroup.add(scrollMesh);
    scrollGeo.dispose();

    const lanZ = armZ - 0.04 * S;
    const lanTopY = armY - 0.12 * S;
    makeStrutBetween(
      'lantern_hang_chain',
      [lanternX, armY, lanZ],
      [lanternX, lanTopY, lanZ],
      0.011 * S,
      matIron,
      { parent: railGroup, embed: 0.016 * S, radialSeg: 6 }
    );

    const lanternGrp = makeGroup('storm_lantern_group');
    lanternGrp.position.set(lanternX, lanTopY, lanZ);
    railGroup.add(lanternGrp);

    const capProfile = [
      [0, 0.0],
      [0.028 * S, -0.012 * S],
      [0.055 * S, -0.048 * S],
      [0.105 * S, -0.068 * S],
      [0.112 * S, -0.088 * S],
      [0.075 * S, -0.094 * S],
      [0, -0.094 * S]
    ];
    const lCapGeo = makeLatheProfile(capProfile, 14);
    const lCap = markNamedPart(makeMesh('storm_lantern_cap', lCapGeo, matIron));
    lanternGrp.add(lCap);
    lCapGeo.dispose();

    const baseProfile = [
      [0, -0.255 * S],
      [0.078 * S, -0.255 * S],
      [0.106 * S, -0.278 * S],
      [0.114 * S, -0.312 * S],
      [0.092 * S, -0.335 * S],
      [0, -0.335 * S]
    ];
    const lBaseGeo = makeLatheProfile(baseProfile, 14);
    const lBase = makeMesh('storm_lantern_base', lBaseGeo, matBrass);
    lanternGrp.add(lBase);
    lBaseGeo.dispose();

    const globeProfile = [
      [0, -0.090 * S],
      [0.062 * S, -0.094 * S],
      [0.084 * S, -0.145 * S],
      [0.086 * S, -0.195 * S],
      [0.066 * S, -0.254 * S],
      [0, -0.258 * S]
    ];
    const globeGeo = makeLatheProfile(globeProfile, 14);
    const globeMesh = makeMesh('storm_lantern_globe', globeGeo, matGlass, false);
    lanternGrp.add(globeMesh);
    globeGeo.dispose();

    const flameGeo = makeSmoothBlob(0.036 * S, { wSeg: 10, hSeg: 8, amp: 0.08, freq: 2.2, scaleX: 0.78, scaleY: 1.48, scaleZ: 0.78, seed: 5 });
    const flameMesh = markNamedPart(makeMesh('storm_lantern_core', flameGeo, matLanternGlow, false));
    flameMesh.position.set(0, -0.175 * S, 0);
    lanternGrp.add(flameMesh);
    flameGeo.dispose();

    for (let ci = 0; ci < 4; ci++) {
      const ang = (ci / 4) * Math.PI * 2 + Math.PI * 0.25;
      const cx = Math.cos(ang) * 0.094 * S;
      const cz = Math.sin(ang) * 0.094 * S;
      makeStrutBetween(
        `lantern_cage_bar_${ci + 1}`,
        [cx, -0.084 * S, cz],
        [cx, -0.268 * S, cz],
        0.008 * S,
        matIron,
        { parent: lanternGrp, embed: 0.012 * S, radialSeg: 6 }
      );
    }
  }

  let troughGroup = null;
  if (hasWaterTrough) {
    troughGroup = makeGroup('water_trough_group');
    troughGroup.position.set(L.troughX, 0, L.troughZ);
    animGroup.add(troughGroup);

    const sleeperGeo = makeRoundedBox(0.11 * S, L.troughFootH, L.troughD * 0.92, 0.016 * S, 2, 2.4);
    for (const sx of [-1, 1]) {
      const sleeper = makeMesh(`trough_sleeper_${sx > 0 ? 'r' : 'l'}`, sleeperGeo, matWoodDark);
      sleeper.position.set(sx * (L.troughW * 0.34), L.troughFootH * 0.5, 0);
      troughGroup.add(sleeper);
    }
    sleeperGeo.dispose();

    const tubGeo = makeRecessedPanel(L.troughW, L.troughH, L.troughD, 0.056 * S, L.troughH * 0.74, 0.018 * S, { upAxis: '+y' });
    const tubMesh = markNamedPart(makeMesh('water_trough_tub', tubGeo, matWood));
    tubMesh.position.set(0, L.troughFootH + L.troughH * 0.5 - 0.008 * S, 0);
    troughGroup.add(tubMesh);
    tubGeo.dispose();

    const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.troughW + 0.024 * S, 0.036 * S, L.troughD + 0.024 * S, 0.008 * S, 1, 2.6));
    for (const [bi, by] of [[1, 0.28], [2, 0.78]]) {
      const band = makeMesh(`trough_iron_band_${bi}`, bandGeo, matIron);
      band.position.set(0, L.troughFootH + L.troughH * by, 0);
      troughGroup.add(band);
    }
    bandGeo.dispose();

    const waterGeo = makeRoundedBox(L.troughW - 0.12 * S, 0.036 * S, L.troughD - 0.12 * S, 0.008 * S, 1, 2.4);
    const waterMesh = markNamedPart(makeMesh('water_trough_surface', waterGeo, matWater, false));
    waterMesh.position.set(0, L.troughFootH + L.troughH * 0.80, 0);
    troughGroup.add(waterMesh);
    waterGeo.dispose();

    addAutoCollider(troughGroup, {
      name: 'col_water_trough',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
    });
  }

  rivetGeo.dispose();

  addSocket('front_entry', animGroup, [0, 0, L.postThick * 0.5 + 0.55 * S], [0, 0, 0], {
    accepts: ['character_rider', 'prop_small']
  });
  addSocket('rail_top_mount', animGroup, [0, L.railH + L.railThick * 0.5, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(railGroup, {
    name: 'col_hitching_rail_main',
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