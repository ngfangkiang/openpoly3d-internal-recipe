// Asset: wooden_trail_post | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop (#11) | Rig: static_diorama | Persona: cozy_artisan_wood
// Hero wooden hiking trail signpost with stone cairn base, directional arrow boards, trail plaque & hanging lantern.

export const meta = {
  id: 'wooden_trail_post',
  name: 'Wooden Trail Post',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'wayfinder_signage', 'ambient_light_source', 'customizable_colorway'],
  sceneTags: ['camping', 'outdoor', 'trail', 'signpost', 'wood', 'hiking', 'lantern', 'nature'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top peak of the post cap for perching birds or status markers',
    slot_1: 'Flat cairn stone ledge at the front-right base for resting a backpack, canteen, or camp prop'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cedar_trail',
      options: ['cedar_trail', 'pine_ranger', 'birch_alpine']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    postHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.55,
      min: 2.10,
      max: 3.10,
      step: 0.05
    },
    signCount: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 1,
      max: 4,
      step: 1
    },
    hasLantern: {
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
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Cedar Trailhead Post',
      values: { colorway: 'cedar_trail', accentColor: '', postHeight: 2.55, signCount: 3, hasLantern: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Forest Marker',
      values: { colorway: 'pine_ranger', accentColor: '', postHeight: 2.15, signCount: 1, hasLantern: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Crossroads Signpost',
      values: { colorway: 'cedar_trail', accentColor: '', postHeight: 3.05, signCount: 4, hasLantern: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Nighttime Lantern Post',
      values: { colorway: 'pine_ranger', accentColor: '#FF9E2C', postHeight: 2.65, signCount: 3, hasLantern: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Alpine Twin-Sign Waymarker',
      values: { colorway: 'birch_alpine', accentColor: '#00E5FF', postHeight: 2.40, signCount: 2, hasLantern: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'trailhead_map_kiosk',
    'campfire_stone_ring',
    'ranger_canvas_tent',
    'wooden_trail_bench'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    makeGroup, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeSmoothBlob,
    makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight, makeTaperedTube,
    makeFlaredRoof, makeGroundFoliageClump,
    makeCanvasDecal, mountSurfaceDecal, inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cedar_trail', 'pine_ranger', 'birch_alpine'], 'cedar_trail');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const postHeight = clamp(options.postHeight, 2.10, 3.10, 2.55);
  const signCount = clampInt(options.signCount, 1, 4, 3);
  const hasLantern = options.hasLantern !== undefined ? Boolean(options.hasLantern) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, postHeight, signCount, hasLantern, nightMode, scale: scaleVal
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
    cedar_trail:  { postWood: '#8D5B34', plankWood: '#B57D4A', darkWood: '#5E3B20', stone: '#7C828B', iron: '#3A4048', brass: '#D4A24C', foliage: '#4E9442', blaze: '#FF9E2C' },
    pine_ranger:  { postWood: '#6E4C2F', plankWood: '#9A7248', darkWood: '#46301D', stone: '#6E757E', iron: '#333940', brass: '#C99B44', foliage: '#2E6F40', blaze: '#F5B82E' },
    birch_alpine: { postWood: '#B8A084', plankWood: '#D5C3AA', darkWood: '#6C5947', stone: '#8B929B', iron: '#3F4650', brass: '#C7A458', foliage: '#5A9E52', blaze: '#38BDF8' }
  };
  const pal = PALETTES[colorway] || PALETTES.cedar_trail;
  const glowHex = resolveHex(accentColor, pal.blaze);

  const S = scaleVal;
  const totalH = postHeight * S;
  const postW = 0.19 * S;
  const postD = 0.19 * S;
  const plinthH = 0.24 * S;
  const cairnRadius = 0.34 * S;
  const capY = totalH - 0.10 * S;
  const capW = postW * 1.62;
  const capD = postD * 1.62;
  const capPitchH = 0.11 * S;
  const plankLen = 0.68 * S;
  const plankH = 0.145 * S;
  const plankD = 0.036 * S;
  const signZoneTopY = capY - 0.14 * S;
  const signStepY = 0.205 * S;
  const lanternArmY = capY - 0.12 * S;
  const lanternReachX = 0.42 * S;
  const plaqueY = Math.min(plinthH + 0.72 * S, signZoneTopY - signCount * signStepY - 0.16 * S);

  const L = strictLayout({
    S, totalH, postW, postD, plinthH, cairnRadius,
    capY, capW, capD, capPitchH,
    plankLen, plankH, plankD, signZoneTopY, signStepY,
    lanternArmY, lanternReachX, plaqueY,
    signCount, hasLantern: hasLantern ? 1 : 0
  });

  const matPostWood = makeMat('mat_post_wood', 'wood_natural', {
    color: pal.postWood, roughness: 0.76, metalness: 0.02,
    microTexture: true, microKind: 'bark', normalScale: 0.45,
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matPlankWood = makeMat('mat_plank_wood', 'wood_natural', {
    color: pal.plankWood, roughness: 0.72, metalness: 0.02,
    microTexture: true, microKind: 'wood', normalScale: 0.35,
    weathering: 'subtle'
  });
  const matDarkWood = makeMat('mat_dark_wood', 'secondary_trim', {
    color: pal.darkWood, roughness: 0.78, metalness: 0.02,
    microTexture: true, microKind: 'wood', normalScale: 0.35
  });
  const matStone = makeMat('mat_cairn_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'stone', normalScale: 0.50
  });
  const matIron = makeMat('mat_forged_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.32, metalness: 0.56, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_trail_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
  });
  const matFoliage = makeMat('mat_moss_tuft', 'cloth_accent', {
    color: pal.foliage, roughness: 0.84, metalness: 0.0
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#DDF2FF', roughness: 0.10, metalness: 0.08,
    transparent: true, opacity: 0.38, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_lantern_core', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cedar_trail;
    const gHex = rHex(applied.accentColor, p.blaze);
    if (matByName.mat_post_wood) matByName.mat_post_wood.color.set(p.postWood);
    if (matByName.mat_plank_wood) matByName.mat_plank_wood.color.set(p.plankWood);
    if (matByName.mat_dark_wood) matByName.mat_dark_wood.color.set(p.darkWood);
    if (matByName.mat_cairn_stone) matByName.mat_cairn_stone.color.set(p.stone);
    if (matByName.mat_forged_iron) matByName.mat_forged_iron.color.set(p.iron);
    if (matByName.mat_trail_brass) matByName.mat_trail_brass.color.set(p.brass);
    if (matByName.mat_moss_tuft) matByName.mat_moss_tuft.color.set(p.foliage);
    if (matByName.mat_lantern_core) {
      matByName.mat_lantern_core.color.set(gHex);
      setDayEmissive(matByName.mat_lantern_core, gHex, 0.22);
      setNightEmissive(matByName.mat_lantern_core, gHex, 1.55);
    }
  });

  // 1. Primary Timber Post & Ground Collar
  const postBodyH = L.capY - 0.02 * S;
  const postGeo = makeRoundedBox(L.postW, postBodyH, L.postD, 0.024 * S, {
    segments: 2, smoothness: 2.35, taper: 0.86, taperAnchor: 'bottom'
  });
  const postMesh = markNamedPart(makeMesh('trail_post_shaft', postGeo, matPostWood));
  postMesh.position.set(0, postBodyH * 0.5, 0);
  animGroup.add(postMesh);
  postGeo.dispose();

  const baseCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW * 1.32, L.plinthH, L.postD * 1.32, 0.018 * S, {
    segments: 2, smoothness: 2.4, taper: 0.88, taperAnchor: 'bottom'
  }));
  const baseCollar = markNamedPart(makeMesh('post_base_collar', baseCollarGeo, matDarkWood));
  baseCollar.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(baseCollar);
  baseCollarGeo.dispose();

  const ironFootingBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW * 1.24, 0.042 * S, L.postD * 1.24, 0.008 * S, 1, 2.8));
  const ironFootingBand = makeMesh('post_footing_band', ironFootingBandGeo, matIron);
  ironFootingBand.position.set(0, L.plinthH + 0.016 * S, 0);
  animGroup.add(ironFootingBand);
  ironFootingBandGeo.dispose();

  // 2. Pitched Timber Post Cap & Brass Finial (Top-Down Polish)
  const capRoofGeo = makeFlaredRoof(L.capW, L.capPitchH, L.capD, 0.028 * S, 0.012 * S, { ridgeAxis: 'x' });
  const capRoof = markNamedPart(makeMesh('post_cap_roof', capRoofGeo, matDarkWood));
  capRoof.position.set(0, L.capY, 0);
  animGroup.add(capRoof);
  capRoofGeo.dispose();

  const capTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW * 1.18, 0.036 * S, L.postD * 1.18, 0.008 * S, 1, 2.8));
  const capTrim = makeMesh('post_cap_trim', capTrimGeo, matIron);
  capTrim.position.set(0, L.capY - 0.016 * S, 0);
  animGroup.add(capTrim);
  capTrimGeo.dispose();

  const finialGeo = makeLatheProfile([
    [0, 0],
    [0.036 * S, 0],
    [0.032 * S, 0.018 * S],
    [0.016 * S, 0.032 * S],
    [0.030 * S, 0.056 * S],
    [0.022 * S, 0.078 * S],
    [0, 0.092 * S]
  ], 12);
  const finial = markNamedPart(makeMesh('post_cap_finial', finialGeo, matBrass));
  finial.position.set(0, L.capY + L.capPitchH - 0.008 * S, 0);
  animGroup.add(finial);
  finialGeo.dispose();

  // 3. Stone Cairn Base & Moss Tufts
  const cairnGroup = markNamedPart(makeGroup('stone_cairn_base'));
  animGroup.add(cairnGroup);

  const stoneSpecs = [
    { ang: 0.25, dist: 0.22, rStone: 0.145, sx: 1.25, sy: 0.68, sz: 1.05, seed: 11 },
    { ang: 1.38, dist: 0.23, rStone: 0.135, sx: 1.15, sy: 0.62, sz: 1.20, seed: 23 },
    { ang: 2.52, dist: 0.21, rStone: 0.150, sx: 1.20, sy: 0.72, sz: 1.08, seed: 37 },
    { ang: 3.74, dist: 0.24, rStone: 0.130, sx: 1.30, sy: 0.60, sz: 0.98, seed: 51 },
    { ang: 4.98, dist: 0.22, rStone: 0.142, sx: 1.12, sy: 0.66, sz: 1.18, seed: 67 },
    { ang: 0.85, dist: 0.30, rStone: 0.105, sx: 1.32, sy: 0.52, sz: 1.12, seed: 83 }
  ];

  for (let i = 0; i < stoneSpecs.length; i++) {
    const sp = stoneSpecs[i];
    const sRaw = makeSmoothBlob(sp.rStone * S, {
      wSeg: 8, hSeg: 6, amp: 0.11, freq: 2.6,
      scaleX: sp.sx, scaleY: sp.sy, scaleZ: sp.sz, seed: sp.seed
    });
    const sGeo = bakeConvexEdgeHighlight(makeFaceted(sRaw));
    const sMesh = makeMesh(`cairn_stone_${i + 1}`, sGeo, matStone);
    const stoneH = sp.rStone * sp.sy * S;
    sMesh.position.set(
      Math.cos(sp.ang) * sp.dist * S,
      stoneH * 0.72,
      Math.sin(sp.ang) * sp.dist * S
    );
    sMesh.rotation.set((rand() - 0.5) * 0.08, sp.ang + (rand() - 0.5) * 0.4, (rand() - 0.5) * 0.08);
    cairnGroup.add(sMesh);
    sGeo.dispose();
  }

  for (const [ti, tang, tdist] of [[1, 0.62, 0.32], [2, 2.95, 0.29], [3, 4.45, 0.31]]) {
    const tuft = makeGroundFoliageClump(`cairn_moss_${ti}`, matFoliage, {
      blades: 5, width: 0.055 * S, height: 0.11 * S, tiltDeg: 24
    });
    tuft.position.set(Math.cos(tang) * tdist * S, 0.01 * S, Math.sin(tang) * tdist * S);
    tuft.rotation.y = tang;
    cairnGroup.add(tuft);
  }

  // 4. Directional Arrow Signboards (1..4 via signCount)
  const signGroup = markNamedPart(makeGroup('directional_signs'));
  animGroup.add(signGroup);

  const SIGN_LABELS = [
    { title: 'PINE RIDGE', dist: '2.4 KM', dir: 1, yaw: 0.18 },
    { title: 'EAGLE PEAK', dist: '4.8 KM', dir: -1, yaw: -0.26 },
    { title: 'BASE CAMP', dist: '0.8 KM', dir: 1, yaw: -0.52 },
    { title: 'MIST FALLS', dist: '3.1 KM', dir: -1, yaw: 0.48 }
  ];

  const boltGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
  const ironStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, L.plankH + 0.016 * S, L.plankD + 0.022 * S, 0.006 * S, 1, 2.8));

  for (let i = 0; i < L.signCount; i++) {
    const cfg = SIGN_LABELS[i % SIGN_LABELS.length];
    const ySign = L.signZoneTopY - i * L.signStepY;
    const dir = cfg.dir;
    const len = L.plankLen * (1.0 - i * 0.045);
    const halfH = L.plankH * 0.5;
    const tipInset = 0.13 * S;
    const tailX = -dir * (L.postW * 0.42);
    const shoulderX = dir * (len - tipInset);
    const tipX = dir * len;

    const arrowPts = dir > 0
      ? [
          [tailX, -halfH],
          [shoulderX, -halfH],
          [tipX, 0],
          [shoulderX, halfH],
          [tailX, halfH]
        ]
      : [
          [tailX, halfH],
          [shoulderX, halfH],
          [tipX, 0],
          [shoulderX, -halfH],
          [tailX, -halfH]
        ];

    const holder = makeGroup(`sign_plank_${i + 1}_group`);
    holder.position.set(0, ySign, 0);
    holder.rotation.set(
      (rand() - 0.5) * 0.035,
      cfg.yaw,
      (rand() - 0.5) * 0.055
    );
    signGroup.add(holder);

    const plankGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(arrowPts, L.plankD, 0.007 * S, {
      axis: 'z', cornerRadius: 0.009 * S, bevelSegments: 2
    }));
    const plankMesh = markNamedPart(makeMesh(`trail_sign_plank_${i + 1}`, plankGeo, matPlankWood));
    const zOffset = (i % 2 === 0 ? 1 : -1) * (L.postD * 0.44 + L.plankD * 0.35);
    plankMesh.position.set(0, 0, zOffset);
    holder.add(plankMesh);
    plankGeo.dispose();

    const strap = makeMesh(`sign_strap_${i + 1}`, ironStrapGeo, matIron);
    strap.position.set(dir * 0.015 * S, 0, zOffset);
    holder.add(strap);

    for (const sy of [-0.036 * S, 0.036 * S]) {
      const boltF = makeMesh(`sign_bolt_${i + 1}_f_${sy > 0 ? 't' : 'b'}`, boltGeo, matBrass);
      boltF.position.set(dir * 0.015 * S, sy, zOffset + L.plankD * 0.5 + 0.011 * S);
      holder.add(boltF);

      const boltB = makeMesh(`sign_bolt_${i + 1}_b_${sy > 0 ? 't' : 'b'}`, boltGeo, matBrass);
      boltB.position.set(dir * 0.015 * S, sy, zOffset - L.plankD * 0.5 - 0.011 * S);
      holder.add(boltB);
    }

    if (i === L.signCount - 1) {
      const braceStart = [dir * L.postW * 0.38, -0.14 * S, zOffset * 0.5];
      const braceEnd = [dir * (len * 0.48), -halfH + 0.01 * S, zOffset];
      makeStrutBetween(`sign_knee_brace_${i + 1}`, braceStart, braceEnd, 0.014 * S, matIron, {
        embed: 0.016 * S, parent: holder
      });
    }

    const matSignDecal = makeCanvasDecal(`mat_sign_text_${i + 1}`, (ctx2d, w, h) => {
      ctx2d.clearRect(0, 0, w, h);
      ctx2d.fillStyle = '#2E1E12';
      ctx2d.font = 'bold 42px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText(cfg.title, w * 0.48, h * 0.36, w - 44);
      ctx2d.fillStyle = '#52341D';
      ctx2d.font = 'bold 28px sans-serif';
      ctx2d.fillText(cfg.dist, w * 0.48, h * 0.72, w - 60);
    }, { width: 320, height: 112, roughness: 0.70, metalness: 0.02 });

    const decalW = len * 0.62;
    const decalH = L.plankH * 0.74;
    const decalOffsetX = dir * (len * 0.38);

    mountSurfaceDecal(`sign_decal_${i + 1}_front`, plankMesh, matSignDecal, [decalW, decalH], {
      face: '+z',
      offsetUV: [decalOffsetX - (tailX + tipX) * 0.5, 0],
      surfaceOffset: 0.0045 * S,
      parent: holder
    });
    mountSurfaceDecal(`sign_decal_${i + 1}_back`, plankMesh, matSignDecal, [decalW, decalH], {
      face: '-z',
      offsetUV: [-(decalOffsetX - (tailX + tipX) * 0.5), 0],
      surfaceOffset: 0.0045 * S,
      parent: holder
    });
  }
  boltGeo.dispose();
  ironStrapGeo.dispose();

  // 5. Front Recessed Trail Map Plaque & Back Trail Medallion (Front/Back 4-View Polish)
  const plaqueW = L.postW * 1.24;
  const plaqueH = 0.34 * S;
  const plaqueD = 0.042 * S;
  const plaqueGeo = makeRecessedPanel(plaqueW, plaqueH, plaqueD, 0.024 * S, 0.016 * S, 0.008 * S, { upAxis: '+z' });
  const plaqueMesh = markNamedPart(makeMesh('trail_map_plaque', plaqueGeo, matDarkWood));
  plaqueMesh.position.set(0, L.plaqueY, L.postD * 0.46 + plaqueD * 0.38);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matMapDecal = makeCanvasDecal('mat_trail_map_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#EFE3C8';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#6E4B2A';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.strokeStyle = '#3B8C5A';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.moveTo(34, h - 42);
    ctx2d.bezierCurveTo(w * 0.35, h * 0.68, w * 0.62, h * 0.42, w - 38, 64);
    ctx2d.stroke();
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.52, h * 0.56, 11, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#2E1E12';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('TRAIL MAP', w * 0.5, 34, w - 32);
  }, { width: 256, height: 320, roughness: 0.62, metalness: 0.02, transparent: false });

  mountSurfaceDecal('trail_map_graphic', plaqueMesh, matMapDecal, [plaqueW * 0.74, plaqueH * 0.80], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.014 * S,
    surfaceOffset: 0.003 * S,
    parent: animGroup
  });

  const backBadgeR = 0.072 * S;
  const backBadgeGeo = makeLatheProfile([
    [0, -0.012 * S],
    [backBadgeR, -0.012 * S],
    [backBadgeR, 0.008 * S],
    [backBadgeR * 0.88, 0.014 * S],
    [0, 0.014 * S]
  ], 16);
  const backBadge = markNamedPart(makeMesh('trail_back_medallion', backBadgeGeo, matIron));
  backBadge.rotation.x = -Math.PI * 0.5;
  backBadge.position.set(0, L.plaqueY + 0.04 * S, -(L.postD * 0.46 + 0.010 * S));
  animGroup.add(backBadge);
  backBadgeGeo.dispose();

  const matBadgeDecal = makeCanvasDecal('mat_trail_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2E6F40';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.22);
    ctx2d.lineTo(w * 0.72, h * 0.68);
    ctx2d.lineTo(w * 0.28, h * 0.68);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('NO. 04', w * 0.5, h * 0.84, w * 0.64);
  }, { width: 192, height: 192, roughness: 0.36, metalness: 0.18, clipCircle: true });

  mountSurfaceDecal('trail_back_badge_art', backBadge, matBadgeDecal, [backBadgeR * 1.65, backBadgeR * 1.65], {
    face: '-z',
    shape: 'circle',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  // 6. Optional Hanging Wrought-Iron Trail Lantern (hasLantern)
  if (hasLantern) {
    const lanternGroup = markNamedPart(makeGroup('hanging_trail_lantern'));
    animGroup.add(lanternGroup);

    const armPts = [
      [-L.postW * 0.35, L.lanternArmY, 0],
      [-L.lanternReachX * 0.55, L.lanternArmY + 0.02 * S, 0],
      [-L.lanternReachX, L.lanternArmY, 0],
      [-L.lanternReachX - 0.04 * S, L.lanternArmY - 0.045 * S, 0]
    ];
    const armGeo = makeTaperedTube(armPts, [0.019 * S, 0.017 * S, 0.015 * S, 0.011 * S], 14, 8);
    const armMesh = makeMesh('lantern_bracket_arm', armGeo, matIron);
    lanternGroup.add(armMesh);
    armGeo.dispose();

    makeStrutBetween(
      'lantern_bracket_brace',
      [-L.postW * 0.36, L.lanternArmY - 0.24 * S, 0],
      [-L.lanternReachX * 0.74, L.lanternArmY, 0],
      0.013 * S,
      matIron,
      { embed: 0.018 * S, parent: lanternGroup }
    );

    const hookRing = makeMesh('lantern_hook_ring', new THREE.TorusGeometry(0.024 * S, 0.007 * S, 8, 12), matIron);
    hookRing.position.set(-L.lanternReachX, L.lanternArmY - 0.026 * S, 0);
    lanternGroup.add(hookRing);

    const chainTopY = L.lanternArmY - 0.046 * S;
    const lanternTopY = chainTopY - 0.095 * S;
    makeStrutBetween(
      'lantern_chain_link',
      [-L.lanternReachX, chainTopY, 0],
      [-L.lanternReachX, lanternTopY, 0],
      0.008 * S,
      matIron,
      { embed: 0.012 * S, parent: lanternGroup }
    );

    const lanX = -L.lanternReachX;
    const lanCapH = 0.085 * S;
    const lanBodyH = 0.19 * S;
    const rLantern = 0.088 * S;

    const lanHoodGeo = makeLatheProfile([
      [0, 0],
      [rLantern * 1.24, 0],
      [rLantern * 1.12, lanCapH * 0.35],
      [rLantern * 0.56, lanCapH * 0.78],
      [rLantern * 0.28, lanCapH],
      [0, lanCapH + 0.012 * S]
    ], 12);
    const lanHood = makeMesh('lantern_brass_hood', lanHoodGeo, matBrass);
    lanHood.position.set(lanX, lanternTopY - lanCapH, 0);
    lanternGroup.add(lanHood);
    lanHoodGeo.dispose();

    const lanGlassGeo = makeLatheProfile([
      [0, 0],
      [rLantern * 0.76, 0],
      [rLantern * 0.92, lanBodyH * 0.55],
      [rLantern * 0.84, lanBodyH],
      [0, lanBodyH]
    ], 12);
    const lanGlass = makeMesh('lantern_glass_housing', lanGlassGeo, matGlass, false);
    lanGlass.position.set(lanX, lanternTopY - lanCapH - lanBodyH + 0.008 * S, 0);
    lanternGroup.add(lanGlass);
    lanGlassGeo.dispose();

    const lanCoreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0)));
    const lanCore = markNamedPart(makeMesh('lantern_ember_core', lanCoreGeo, matGlow, false));
    lanCore.scale.set(0.85, 1.35, 0.85);
    lanCore.position.set(lanX, lanternTopY - lanCapH - lanBodyH * 0.52, 0);
    lanternGroup.add(lanCore);
    lanCoreGeo.dispose();

    const lanBaseY = lanternTopY - lanCapH - lanBodyH;
    const lanBaseGeo = makeLatheProfile([
      [0, -0.042 * S],
      [rLantern * 0.52, -0.036 * S],
      [rLantern * 0.96, -0.012 * S],
      [rLantern * 0.98, 0.014 * S],
      [0, 0.014 * S]
    ], 12);
    const lanBase = makeMesh('lantern_brass_base', lanBaseGeo, matBrass);
    lanBase.position.set(lanX, lanBaseY, 0);
    lanternGroup.add(lanBase);
    lanBaseGeo.dispose();

    for (let k = 0; k < 4; k++) {
      const ang = k * Math.PI * 0.5 + Math.PI * 0.25;
      const rx = Math.cos(ang) * rLantern * 0.94;
      const rz = Math.sin(ang) * rLantern * 0.94;
      makeStrutBetween(
        `lantern_cage_rib_${k + 1}`,
        [lanX + rx, lanBaseY + 0.005 * S, rz],
        [lanX + rx, lanternTopY - lanCapH + 0.005 * S, rz],
        0.007 * S,
        matIron,
        { embed: 0.012 * S, parent: lanternGroup }
      );
    }
  }

  // 7. Standard Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.capY + L.capPitchH + 0.084 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0.24 * S, 0.14 * S, 0.22 * S], [0, 0.4, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([postMesh, baseCollar, cairnGroup], {
    name: 'col_post_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([signGroup], {
    name: 'col_sign_zone',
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