// Asset: tattered_pirate_banner | Pack: pirate_cove | OpenPoly3D V1.0 Recipe
// Blueprint: Weathered maritime diorama plinth -> iron-banded driftwood mast & rope-lashed crossbar -> hybrid-skinned tattered Jolly Roger banner + asymmetric chained harbor lantern.

export const meta = {
  id: 'tattered_pirate_banner',
  name: 'Tattered Pirate Banner',
  pack: 'pirate_cove',
  archetype: 'nature_structure',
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
  affordances: ['placeable_floor', 'landmark_signifier', 'wind_sway_cloth', 'night_beacon', 'customizable_colorway'],
  sceneTags: ['pirate', 'banner', 'flag', 'jolly_roger', 'maritime', 'cove', 'tattered', 'lantern'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Front ground approach point in front of the banner plinth',
    roof_mount: 'Masthead finial crown mount for status VFX or perched parrot prop',
    lantern_fx: 'Center of hanging harbor lantern for ember or ghostly fire VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'black_flag',
      options: ['black_flag', 'crimson_corsair', 'ghost_armada']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    mastHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.8,
      min: 2.2,
      max: 3.6,
      step: 0.1
    },
    bannerWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.75,
      max: 1.35,
      step: 0.05
    },
    hasHangingLantern: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSkullFinial: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Black Flag Standard',
      values: {
        colorway: 'black_flag',
        accentColor: '',
        mastHeight: 2.8,
        bannerWidth: 1.0,
        hasHangingLantern: true,
        hasSkullFinial: true,
        nightMode: false
      }
    },
    compact_min: {
      label: 'Weathered Beach Marker',
      values: {
        colorway: 'black_flag',
        accentColor: '',
        mastHeight: 2.2,
        bannerWidth: 0.75,
        hasHangingLantern: false,
        hasSkullFinial: false,
        nightMode: false
      }
    },
    grand_max: {
      label: 'Corsair Captain War Standard',
      values: {
        colorway: 'crimson_corsair',
        accentColor: '',
        mastHeight: 3.6,
        bannerWidth: 1.35,
        hasHangingLantern: true,
        hasSkullFinial: true,
        nightMode: false
      }
    },
    night_or_state: {
      label: 'Cursed Ghost Cove Beacon',
      values: {
        colorway: 'ghost_armada',
        accentColor: '#00E5FF',
        mastHeight: 3.0,
        bannerWidth: 1.1,
        hasHangingLantern: true,
        hasSkullFinial: true,
        nightMode: true
      }
    },
    alt_silhouette: {
      label: 'Harbor Signal Pennant',
      values: {
        colorway: 'crimson_corsair',
        accentColor: '#FF9E2C',
        mastHeight: 2.5,
        bannerWidth: 1.2,
        hasHangingLantern: true,
        hasSkullFinial: false,
        nightMode: false
      }
    }
  },
  relatedAssets: [
    'pirate_rum_barrel_cluster',
    'weathered_wooden_pier_post',
    'corsair_cannon_emplacement',
    'shipwreck_treasure_crate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferWorldTerrainRoleProfile,
    mountPivotAtLocal, makeGroup,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, makeBeveledExtrude,
    makeSmoothBlob, makeSubdividedSheet, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, bindAutoSkinByAxis,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['black_flag', 'crimson_corsair', 'ghost_armada'], 'black_flag');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const mastHeight = clamp(options.mastHeight, 2.2, 3.6, 2.8);
  const bannerWidth = clamp(options.bannerWidth, 0.75, 1.35, 1.0);
  const hasHangingLantern = options.hasHangingLantern !== undefined ? Boolean(options.hasHangingLantern) : true;
  const hasSkullFinial = options.hasSkullFinial !== undefined ? Boolean(options.hasSkullFinial) : true;
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, mastHeight, bannerWidth, hasHangingLantern, hasSkullFinial, nightMode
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
    black_flag: {
      wood: '#7A5032',
      woodDark: '#56361F',
      stone: '#737B84',
      sand: '#D9BC84',
      iron: '#39404A',
      brass: '#D4A24C',
      rope: '#C4A56E',
      skull: '#F1E6D2',
      cloth: '#262930',
      bannerTrim: '#C93B4B',
      flame: '#FF9E2C',
      glass: '#A6D8EB'
    },
    crimson_corsair: {
      wood: '#8A5634',
      woodDark: '#5E3820',
      stone: '#7A7972',
      sand: '#E0C38A',
      iron: '#3A3E45',
      brass: '#E2B24E',
      rope: '#CEB07A',
      skull: '#F6EBD8',
      cloth: '#8F2430',
      bannerTrim: '#E2B24E',
      flame: '#FF9E2C',
      glass: '#B4DFEE'
    },
    ghost_armada: {
      wood: '#4B565C',
      woodDark: '#333C42',
      stone: '#5B6770',
      sand: '#9BA8A2',
      iron: '#2E3942',
      brass: '#78A6A1',
      rope: '#8E9C96',
      skull: '#DCECE9',
      cloth: '#1D2D33',
      bannerTrim: '#3ED1C8',
      flame: '#00E5FF',
      glass: '#8EF2F8'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.black_flag;
  const flameHex = resolveHex(accentColor, pal.flame);

  const plinthH = 0.14;
  const sandH = 0.045;
  const rPlinth = 0.54;
  const rSand = 0.46;
  const mastBaseY = plinthH + sandH - 0.02;
  const mastTopY = mastBaseY + mastHeight;
  const rMastBot = 0.072;
  const rMastTop = 0.048;
  const crossbarY = mastTopY - 0.34;
  const crossbarLen = bannerWidth + 0.44;
  const rCrossbar = 0.036;
  const bannerH = clamp(mastHeight * 0.56, 1.22, 1.95, 1.56);
  const flagTopY = crossbarY - rCrossbar - 0.042;
  const flagZ = rMastTop + 0.022;
  const lanternX = crossbarLen * 0.5 - 0.06;
  const lanternHookY = crossbarY - rCrossbar - 0.02;
  const lanternDropY = 0.28;
  const lanternZ = 0.0;

  const L = strictLayout({
    plinthH, sandH, rPlinth, rSand,
    mastBaseY, mastHeight, mastTopY, rMastBot, rMastTop,
    crossbarY, crossbarLen, rCrossbar,
    bannerWidth, bannerH, flagTopY, flagZ,
    lanternX, lanternHookY, lanternDropY, lanternZ,
    hasHangingLantern: hasHangingLantern ? 1 : 0,
    hasSkullFinial: hasSkullFinial ? 1 : 0
  });

  const matStone = makeMat('mat_banner_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.90,
    metalness: 0.02,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset
  });
  const matSand = makeMat('mat_banner_sand', 'stone_mineral', {
    color: pal.sand,
    roughness: 0.88,
    metalness: 0.0,
    aoBottom: 0.65,
    aoTop: 1.0
  });
  const matWood = makeMat('mat_banner_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.76,
    metalness: 0.02,
    microKind: 'wood',
    weathering: 'subtle'
  });
  const matWoodDark = makeMat('mat_banner_wood_dark', 'wood_natural', {
    color: pal.woodDark,
    roughness: 0.78,
    metalness: 0.02,
    microKind: 'bark',
    weathering: 'subtle'
  });
  const matIron = makeMat('mat_banner_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_banner_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matRope = makeMat('mat_banner_rope', 'cloth_accent', {
    color: pal.rope,
    roughness: 0.86,
    metalness: 0.0,
    microKind: 'woven_basket'
  });
  const matSkull = makeMat('mat_banner_skull', 'organic_skin', {
    color: pal.skull,
    roughness: 0.44,
    metalness: 0.04,
    microKind: 'horn_bone'
  });
  const matGlass = makeMat('mat_banner_glass', 'glass_clear', {
    color: pal.glass,
    roughness: 0.12,
    metalness: 0.10,
    transparent: true,
    opacity: 0.44,
    depthWrite: false
  });
  const matFlame = makeMat('mat_banner_flame', 'emissive_core', {
    color: flameHex,
    roughness: 0.16,
    metalness: 0.08,
    emissive: flameHex,
    emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: flameHex,
    dayEmissiveIntensity: 0.24,
    nightEmissive: flameHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matFlagCloth = makeCanvasDecal('mat_banner_cloth', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);

    // Tattered outer banner silhouette with frayed notches & jagged swallowtail bottom
    ctx2d.save();
    ctx2d.beginPath();
    ctx2d.moveTo(14, 6);
    ctx2d.lineTo(w - 14, 6);
    ctx2d.lineTo(w - 16, h * 0.24);
    ctx2d.lineTo(w - 42, h * 0.29);
    ctx2d.lineTo(w - 18, h * 0.34);
    ctx2d.lineTo(w - 22, h * 0.62);
    ctx2d.lineTo(w - 58, h * 0.69);
    ctx2d.lineTo(w - 28, h * 0.74);
    ctx2d.lineTo(w - 34, h * 0.94);
    ctx2d.lineTo(w * 0.79, h * 0.78);
    ctx2d.lineTo(w * 0.68, h * 0.96);
    ctx2d.lineTo(w * 0.56, h * 0.72);
    ctx2d.lineTo(w * 0.47, h * 0.89);
    ctx2d.lineTo(w * 0.34, h * 0.74);
    ctx2d.lineTo(w * 0.22, h * 0.97);
    ctx2d.lineTo(w * 0.13, h * 0.81);
    ctx2d.lineTo(30, h * 0.92);
    ctx2d.lineTo(22, h * 0.58);
    ctx2d.lineTo(54, h * 0.53);
    ctx2d.lineTo(20, h * 0.47);
    ctx2d.lineTo(14, 6);
    ctx2d.closePath();
    ctx2d.clip();

    // Base weathered cloth gradient
    const bgGrad = ctx2d.createLinearGradient(0, 0, 0, h);
    bgGrad.addColorStop(0, pal.cloth);
    bgGrad.addColorStop(0.65, pal.cloth);
    bgGrad.addColorStop(1, '#14161A');
    ctx2d.fillStyle = bgGrad;
    ctx2d.fillRect(0, 0, w, h);

    // Subtle woven fabric horizontal & vertical grain
    ctx2d.strokeStyle = 'rgba(255,255,255,0.045)';
    ctx2d.lineWidth = 2;
    for (let y = 16; y < h; y += 18) {
      ctx2d.beginPath();
      ctx2d.moveTo(0, y);
      ctx2d.lineTo(w, y);
      ctx2d.stroke();
    }

    // Stitched accent trim bands near top and sides
    ctx2d.fillStyle = pal.bannerTrim;
    ctx2d.fillRect(0, 14, w, 24);
    ctx2d.fillRect(36, 38, 12, h * 0.78);
    ctx2d.fillRect(w - 48, 38, 12, h * 0.78);

    // Decorative dashed gold/cream stitch marks
    ctx2d.strokeStyle = pal.skull;
    ctx2d.lineWidth = 3;
    ctx2d.setLineDash([10, 8]);
    ctx2d.strokeRect(54, 46, w - 108, h * 0.62);
    ctx2d.setLineDash([]);

    // Sewn repair patch in lower-right quadrant
    ctx2d.save();
    ctx2d.translate(w * 0.72, h * 0.58);
    ctx2d.rotate(0.14);
    ctx2d.fillStyle = pal.woodDark;
    ctx2d.fillRect(-36, -28, 72, 56);
    ctx2d.strokeStyle = pal.rope;
    ctx2d.lineWidth = 3;
    ctx2d.setLineDash([7, 6]);
    ctx2d.strokeRect(-30, -22, 60, 44);
    ctx2d.setLineDash([]);
    ctx2d.restore();

    // Bold Stylized Jolly Roger Crossbones
    const cx = w * 0.5;
    const cy = h * 0.42;
    ctx2d.strokeStyle = pal.skull;
    ctx2d.fillStyle = pal.skull;
    for (const dir of [-1, 1]) {
      ctx2d.save();
      ctx2d.translate(cx, cy + 44);
      ctx2d.rotate(dir * 0.54);
      ctx2d.lineWidth = 22;
      ctx2d.lineCap = 'round';
      ctx2d.beginPath();
      ctx2d.moveTo(-116, 0);
      ctx2d.lineTo(116, 0);
      ctx2d.stroke();
      for (const endS of [-1, 1]) {
        ctx2d.beginPath();
        ctx2d.arc(endS * 118, -11, 14, 0, Math.PI * 2);
        ctx2d.arc(endS * 118, 11, 14, 0, Math.PI * 2);
        ctx2d.fill();
      }
      ctx2d.restore();
    }

    // Stylized Chibi Pirate Skull
    ctx2d.fillStyle = pal.skull;
    ctx2d.beginPath();
    ctx2d.ellipse(cx, cy - 18, 76, 66, 0, 0, Math.PI * 2);
    ctx2d.fill();
    // Jaw block
    ctx2d.beginPath();
    ctx2d.roundRect(cx - 46, cy + 20, 92, 46, 16);
    ctx2d.fill();

    // Eye sockets & nose cavity
    ctx2d.fillStyle = pal.cloth;
    ctx2d.beginPath();
    ctx2d.ellipse(cx - 28, cy - 10, 21, 24, -0.14, 0, Math.PI * 2);
    ctx2d.ellipse(cx + 28, cy - 10, 21, 24, 0.14, 0, Math.PI * 2);
    ctx2d.fill();

    // Pirate eye-patch strap across left eye
    ctx2d.strokeStyle = pal.bannerTrim;
    ctx2d.lineWidth = 9;
    ctx2d.beginPath();
    ctx2d.moveTo(cx - 72, cy - 42);
    ctx2d.lineTo(cx + 68, cy + 8);
    ctx2d.stroke();

    // Nose triangle
    ctx2d.fillStyle = pal.cloth;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy + 8);
    ctx2d.lineTo(cx - 12, cy + 28);
    ctx2d.lineTo(cx + 12, cy + 28);
    ctx2d.closePath();
    ctx2d.fill();

    // Teeth dividers
    ctx2d.strokeStyle = pal.cloth;
    ctx2d.lineWidth = 5;
    for (const tx of [-22, 0, 22]) {
      ctx2d.beginPath();
      ctx2d.moveTo(cx + tx, cy + 44);
      ctx2d.lineTo(cx + tx, cy + 68);
      ctx2d.stroke();
    }

    // Battle-worn tear holes (punched out to alpha 0)
    ctx2d.globalCompositeOperation = 'destination-out';
    const holes = [
      [w * 0.24, h * 0.30, 14],
      [w * 0.78, h * 0.24, 11],
      [w * 0.66, h * 0.69, 17],
      [w * 0.32, h * 0.65, 12]
    ];
    for (const [hx, hy, hr] of holes) {
      ctx2d.beginPath();
      ctx2d.arc(hx, hy, hr, 0, Math.PI * 2);
      ctx2d.fill();
    }
    ctx2d.restore();
  }, {
    width: 512,
    height: 512,
    roughness: 0.84,
    metalness: 0.02,
    alphaTest: 0.35,
    transparent: false,
    doubleSide: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.black_flag;
    const fHex = rHex(applied.accentColor, p.flame);
    if (matByName.mat_banner_stone) matByName.mat_banner_stone.color.set(p.stone);
    if (matByName.mat_banner_sand) matByName.mat_banner_sand.color.set(p.sand);
    if (matByName.mat_banner_wood) matByName.mat_banner_wood.color.set(p.wood);
    if (matByName.mat_banner_wood_dark) matByName.mat_banner_wood_dark.color.set(p.woodDark);
    if (matByName.mat_banner_iron) matByName.mat_banner_iron.color.set(p.iron);
    if (matByName.mat_banner_brass) matByName.mat_banner_brass.color.set(p.brass);
    if (matByName.mat_banner_rope) matByName.mat_banner_rope.color.set(p.rope);
    if (matByName.mat_banner_skull) matByName.mat_banner_skull.color.set(p.skull);
    if (matByName.mat_banner_glass) matByName.mat_banner_glass.color.set(p.glass);
    if (matByName.mat_banner_flame) {
      matByName.mat_banner_flame.color.set(fHex);
      setDayEmissive(matByName.mat_banner_flame, fHex, 0.24);
      setNightEmissive(matByName.mat_banner_flame, fHex, 1.45);
    }
  });

  // 1. Grounded Miniature Diorama Plinth (Cobblestone Base + Stepped Sand Cap)
  const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rPlinth, 0],
    [L.rPlinth * 0.98, L.plinthH * 0.72],
    [L.rPlinth * 0.92, L.plinthH],
    [0, L.plinthH]
  ], 10));
  const plinthBase = markNamedPart(makeMesh('banner_plinth_base', plinthGeo, matStone));
  animGroup.add(plinthBase);
  plinthGeo.dispose();

  const sandCapGeo = makeLatheProfile([
    [0, L.plinthH - 0.01],
    [L.rSand, L.plinthH - 0.01],
    [L.rSand * 0.94, L.plinthH + L.sandH * 0.65],
    [L.rSand * 0.72, L.plinthH + L.sandH],
    [0, L.plinthH + L.sandH]
  ], 12);
  const sandCap = makeMesh('banner_plinth_sand', sandCapGeo, matSand);
  animGroup.add(sandCap);
  sandCapGeo.dispose();

  // Asymmetric Plinth Storytelling: Weathered Rocks + Coiled Mooring Rope + Driftwood Chock
  const rockSpecs = [
    { name: 'plinth_rock_1', x: -0.26, z: 0.16, r: 0.11, sx: 1.25, sy: 0.72, sz: 0.95, seed: 11 },
    { name: 'plinth_rock_2', x: 0.25, z: -0.18, r: 0.095, sx: 1.15, sy: 0.68, sz: 1.1, seed: 23 },
    { name: 'plinth_rock_3', x: -0.18, z: -0.24, r: 0.075, sx: 1.0, sy: 0.65, sz: 1.2, seed: 37 }
  ];
  for (const rk of rockSpecs) {
    const rGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(rk.r, {
      wSeg: 8, hSeg: 6, amp: 0.14, freq: 2.6, scaleX: rk.sx, scaleY: rk.sy, scaleZ: rk.sz, seed: rk.seed
    })));
    const rock = makeMesh(rk.name, rGeo, matStone);
    rock.position.set(rk.x, L.plinthH + L.sandH * 0.42, rk.z);
    rock.rotation.set((rand() - 0.5) * 0.12, rand() * Math.PI * 2, (rand() - 0.5) * 0.12);
    animGroup.add(rock);
    rGeo.dispose();
  }

  // Coiled pirate mooring rope on front-right of plinth (strictly inside rSand)
  const ropePts = [];
  for (let i = 0; i <= 28; i++) {
    const t = i / 28;
    const ang = t * Math.PI * 5.2;
    const rad = 0.045 + t * 0.078;
    ropePts.push([0.23 + Math.cos(ang) * rad, L.plinthH + L.sandH + 0.012 + (1 - t) * 0.014, 0.17 + Math.sin(ang) * rad]);
  }
  const ropeCoilGeo = makeTaperedTube(ropePts, 0.017, 36, 7);
  const ropeCoil = markNamedPart(makeMesh('plinth_rope_coil', ropeCoilGeo, matRope));
  animGroup.add(ropeCoil);
  ropeCoilGeo.dispose();

  // Weathered timber chock plank wedged against the rear-left of the mast collar
  const plankGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.048, 0.11, 0.01, 1, 2.5));
  const chockPlank = makeMesh('plinth_driftwood_plank', plankGeo, matWoodDark);
  chockPlank.position.set(-0.18, L.plinthH + L.sandH + 0.012, 0.02);
  chockPlank.rotation.set(0.04, 0.36, -0.05);
  animGroup.add(chockPlank);
  plankGeo.dispose();

  // 2. Iron Mast Footing Collar & 4 Gusset Brackets
  const footingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.mastBaseY - 0.02],
    [L.rMastBot + 0.058, L.mastBaseY - 0.02],
    [L.rMastBot + 0.048, L.mastBaseY + 0.06],
    [L.rMastBot + 0.024, L.mastBaseY + 0.16],
    [L.rMastBot + 0.018, L.mastBaseY + 0.22],
    [0, L.mastBaseY + 0.22]
  ], 10));
  const mastFooting = markNamedPart(makeMesh('mast_iron_footing', footingGeo, matIron));
  animGroup.add(mastFooting);
  footingGeo.dispose();

  const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0], [0.11, 0], [0.025, 0.19], [0, 0.19]],
    0.024, 0.005, { axis: 'z', cornerRadius: 0.006, bevelSegments: 1 }
  ));
  const rivetGeo = new THREE.SphereGeometry(0.011, 8, 6);
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
    const gWrap = makeGroup(`footing_gusset_wrap_${i + 1}`);
    gWrap.position.set(0, L.mastBaseY, 0);
    gWrap.rotation.y = ang;
    const gusset = makeMesh(`mast_footing_gusset_${i + 1}`, gussetGeo, matIron);
    gusset.position.set(L.rMastBot - 0.01, 0, 0);
    gWrap.add(gusset);
    const rivet = makeMesh(`mast_footing_rivet_${i + 1}`, rivetGeo, matBrass);
    rivet.position.set(L.rMastBot + 0.052, 0.045, 0);
    gWrap.add(rivet);
    animGroup.add(gWrap);
  }
  gussetGeo.dispose();

  // 3. Main Tapered Ship-Mast Pole & Iron Reinforcing Hoops
  const mastGeo = makeLatheProfile([
    [0, L.mastBaseY - 0.02],
    [L.rMastBot, L.mastBaseY - 0.02],
    [L.rMastBot * 0.94, L.mastBaseY + L.mastHeight * 0.28],
    [L.rMastBot * 0.84, L.mastBaseY + L.mastHeight * 0.62],
    [L.rMastTop * 1.05, L.mastTopY - 0.14],
    [L.rMastTop, L.mastTopY],
    [0, L.mastTopY]
  ], 12);
  const mastMesh = markNamedPart(makeMesh('banner_mast', mastGeo, matWood));
  animGroup.add(mastMesh);
  mastGeo.dispose();

  const evalMastRadius = (yVal) => {
    const t = clamp((yVal - L.mastBaseY) / L.mastHeight, 0, 1, 0.5);
    return L.rMastBot + (L.rMastTop - L.rMastBot) * t;
  };

  for (const [hIdx, frac] of [[1, 0.26], [2, 0.58], [3, 0.84]]) {
    const hy = L.mastBaseY + L.mastHeight * frac;
    const rHoop = evalMastRadius(hy) + 0.011;
    const hoopGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.028],
      [rHoop, -0.028],
      [rHoop + 0.004, 0],
      [rHoop, 0.028],
      [0, 0.028]
    ], 12));
    const hoop = makeMesh(`mast_iron_hoop_${hIdx}`, hoopGeo, matIron);
    hoop.position.set(0, hy, 0);
    animGroup.add(hoop);
    hoopGeo.dispose();

    for (const rAng of [0, Math.PI]) {
      const rv = makeMesh(`mast_hoop_rivet_${hIdx}_${rAng > 0 ? 'b' : 'f'}`, rivetGeo, matBrass);
      rv.position.set(Math.sin(rAng) * (rHoop + 0.006), hy, Math.cos(rAng) * (rHoop + 0.006));
      animGroup.add(rv);
    }
  }

  // Rear iron reinforcement spine plate on back of mast (Back-3/4 visual polish)
  const backSpineH = L.mastHeight * 0.36;
  const backSpineY = L.mastBaseY + L.mastHeight * 0.42;
  const backSpineGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036, backSpineH, 0.022, 0.006, 1, 2.6));
  const backSpine = makeMesh('mast_rear_spine_plate', backSpineGeo, matIron);
  backSpine.position.set(0, backSpineY, -(evalMastRadius(backSpineY) + 0.004));
  animGroup.add(backSpine);
  backSpineGeo.dispose();

  // 4. Crossbar Spar, Rope Lashing & End Finials
  const crossbarGeo = makeLatheProfile([
    [0, -L.crossbarLen * 0.5],
    [L.rCrossbar * 0.86, -L.crossbarLen * 0.5],
    [L.rCrossbar, -L.crossbarLen * 0.25],
    [L.rCrossbar * 1.04, 0],
    [L.rCrossbar, L.crossbarLen * 0.25],
    [L.rCrossbar * 0.86, L.crossbarLen * 0.5],
    [0, L.crossbarLen * 0.5]
  ], 10);
  crossbarGeo.rotateZ(-Math.PI * 0.5);
  const crossbarMesh = markNamedPart(makeMesh('banner_crossbar', crossbarGeo, matWoodDark));
  crossbarMesh.position.set(0, L.crossbarY, L.flagZ * 0.52);
  animGroup.add(crossbarMesh);
  crossbarGeo.dispose();

  const endCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rCrossbar * 1.18, 0],
    [L.rCrossbar * 1.24, 0.032],
    [L.rCrossbar * 0.72, 0.075],
    [L.rCrossbar * 0.92, 0.11],
    [0, 0.145]
  ], 10));
  for (const sx of [-1, 1]) {
    const cap = makeMesh(`crossbar_finial_${sx > 0 ? 'l' : 'r'}`, endCapGeo, matBrass);
    cap.position.set(sx * (L.crossbarLen * 0.5 - 0.01), L.crossbarY, L.flagZ * 0.52);
    cap.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    animGroup.add(cap);
  }
  endCapGeo.dispose();

  // Crossed hemp rope lashings binding crossbar to mast
  for (const dir of [-1, 1]) {
    const lashPts = [];
    for (let i = 0; i <= 16; i++) {
      const a = (i / 16) * Math.PI * 2;
      const rx = 0.074;
      const ry = 0.072;
      const rz = 0.088;
      lashPts.push([
        Math.cos(a) * rx,
        L.crossbarY + dir * Math.cos(a) * ry * 0.72,
        L.flagZ * 0.25 + Math.sin(a) * rz
      ]);
    }
    const lashGeo = makeTaperedTube(lashPts, 0.015, 20, 7, { closed: true });
    const lash = makeMesh(`crossbar_rope_lashing_${dir > 0 ? 'a' : 'b'}`, lashGeo, matRope);
    animGroup.add(lash);
    lashGeo.dispose();
  }

  // 5. Masthead Finial (Sculpted Vinyl Pirate Skull + Crossed Cutlasses OR Brass Cannonball Finial)
  const collarTopGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.mastTopY - 0.03],
    [L.rMastTop + 0.022, L.mastTopY - 0.03],
    [L.rMastTop + 0.028, L.mastTopY + 0.025],
    [L.rMastTop + 0.012, L.mastTopY + 0.055],
    [0, L.mastTopY + 0.055]
  ], 10));
  const mastTopCollar = makeMesh('masthead_collar', collarTopGeo, matBrass);
  animGroup.add(mastTopCollar);
  collarTopGeo.dispose();

  if (hasSkullFinial) {
    const skullGroup = makeGroup('masthead_skull_crest');
    skullGroup.position.set(0, L.mastTopY + 0.04, 0);
    skullGroup.rotation.set(0.05, 0.08, -0.06);

    const craniumGeo = makeSmoothBlob(0.115, {
      wSeg: 14, hSeg: 10, amp: 0.04, freq: 2.0, scaleX: 1.06, scaleY: 0.96, scaleZ: 1.02, seed: 5
    });
    const cranium = markNamedPart(makeMesh('masthead_skull_cranium', craniumGeo, matSkull));
    cranium.position.set(0, 0.14, 0);
    skullGroup.add(cranium);
    craniumGeo.dispose();

    const jawGeo = makeRoundedBox(0.125, 0.075, 0.105, 0.024, 2, 2.4);
    const jaw = makeMesh('masthead_skull_jaw', jawGeo, matSkull);
    jaw.position.set(0, 0.068, 0.024);
    skullGroup.add(jaw);
    jawGeo.dispose();

    const eyeGeo = new THREE.SphereGeometry(0.026, 10, 8);
    for (const sx of [-1, 1]) {
      const eyeSocket = makeMesh(`masthead_skull_eye_${sx > 0 ? 'l' : 'r'}`, eyeGeo, nightMode ? matFlame : matIron, false);
      eyeSocket.position.set(sx * 0.042, 0.135, 0.095);
      eyeSocket.scale.set(1.0, 1.15, 0.55);
      skullGroup.add(eyeSocket);
    }
    eyeGeo.dispose();

    // Crossed stylized cutlass blades behind the skull
    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.016, -0.18], [0.018, -0.18], [0.024, 0.10], [0.004, 0.21], [-0.018, 0.12]],
      0.012, 0.004, { axis: 'z', cornerRadius: 0.005, bevelSegments: 1 }
    ));
    for (const dir of [-1, 1]) {
      const blade = makeMesh(`masthead_cutlass_${dir > 0 ? 'l' : 'r'}`, bladeGeo, matIron);
      blade.position.set(0, 0.13, -0.075);
      blade.rotation.z = dir * 0.72;
      skullGroup.add(blade);
    }
    bladeGeo.dispose();
    animGroup.add(skullGroup);
  } else {
    const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, L.mastTopY + 0.04],
      [0.032, L.mastTopY + 0.05],
      [0.068, L.mastTopY + 0.11],
      [0.064, L.mastTopY + 0.16],
      [0.022, L.mastTopY + 0.21],
      [0, L.mastTopY + 0.25]
    ], 12));
    const brassFinial = markNamedPart(makeMesh('masthead_brass_finial', finialGeo, matBrass));
    animGroup.add(brassFinial);
    finialGeo.dispose();
  }

  // 6. Iron Suspension Rings + Hybrid-Skinned Tattered Pirate Banner Cloth
  const ringCount = 5;
  const ringGeo = new THREE.TorusGeometry(0.034, 0.0085, 8, 14);
  for (let i = 0; i < ringCount; i++) {
    const u = i / (ringCount - 1);
    const rx = (u - 0.5) * (L.bannerWidth * 0.88);
    const ring = makeMesh(`banner_hang_ring_${i + 1}`, ringGeo, matIron);
    ring.position.set(rx, L.crossbarY - L.rCrossbar * 0.72, L.flagZ * 0.68);
    ring.rotation.y = Math.PI * 0.5;
    animGroup.add(ring);
  }
  ringGeo.dispose();

  const flagPivot = markNamedPart(mountPivotAtLocal('flag_pivot', animGroup, [0, L.flagTopY, L.flagZ], {
    role: 'flag_sway',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-18, 22], z: [-10, 10] },
    idleMotion: { swayAmpDeg: 5, swayHz: 0.85 }
  }));

  const clothGeo = makeSubdividedSheet(L.bannerWidth, L.bannerH, 0.012, {
    segX: 10,
    segY: 14,
    topWidthRatio: 1.0,
    bottomWidthRatio: 0.94,
    curveZ: 0.075,
    slopeZ: 0.045,
    pleatAmp: 0.022,
    pleatCount: 2.5,
    centered: false
  });
  const flagRig = bindAutoSkinByAxis('flag_cloth', clothGeo, matFlagCloth, {
    boneCount: 4,
    bonePrefix: 'flag',
    axis: 'y',
    invert: true,
    pinRoot: true,
    parent: flagPivot,
    shadow: true
  });
  if (flagRig && flagRig.mesh) {
    flagRig.mesh.receiveShadow = false;
    markNamedPart(flagRig.mesh);
  }
  clothGeo.dispose();

  // Top leather reinforcement hem header bar bridging rings to banner top edge
  const headerGeo = makeRoundedBox(L.bannerWidth * 0.96, 0.038, 0.024, 0.008, 1, 2.4);
  const headerBar = makeMesh('banner_top_hem_strap', headerGeo, matWoodDark);
  headerBar.position.set(0, -0.008, 0);
  flagPivot.add(headerBar);
  headerGeo.dispose();

  // 7. Asymmetric Hanging Harbor Lantern (Chained to Crossbar End Bracket)
  let lanternPivot = null;
  if (hasHangingLantern) {
    const hookRing = makeMesh('lantern_bracket_hook', new THREE.TorusGeometry(0.028, 0.0075, 8, 12), matIron);
    hookRing.position.set(L.lanternX, L.lanternHookY, L.flagZ * 0.52);
    animGroup.add(hookRing);

    lanternPivot = markNamedPart(mountPivotAtLocal('lantern_pivot', animGroup, [L.lanternX, L.lanternHookY, L.flagZ * 0.52], {
      role: 'hanging_lantern',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x', 'z'],
      limitsDeg: { x: [-20, 20], z: [-20, 20] },
      idleMotion: { swayAmpDeg: 4, swayHz: 0.65 }
    }));

    // Twin iron chain bridge connecting hook to lantern crown
    makeStrutBetween('lantern_chain_l', [-0.012, 0.0, 0], [-0.012, -0.115, 0], 0.007, matIron, {
      embed: 0.01, radialSeg: 6, parent: lanternPivot
    });
    makeStrutBetween('lantern_chain_r', [0.012, 0.0, 0], [0.012, -0.115, 0], 0.007, matIron, {
      embed: 0.01, radialSeg: 6, parent: lanternPivot
    });

    const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.10],
      [0.024, -0.10],
      [0.048, -0.13],
      [0.105, -0.175],
      [0.095, -0.195],
      [0, -0.195]
    ], 6));
    const lanternCap = markNamedPart(makeMesh('lantern_iron_cap', capGeo, matIron));
    lanternPivot.add(lanternCap);
    capGeo.dispose();

    const baseLanternGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.365],
      [0.088, -0.365],
      [0.074, -0.395],
      [0.032, -0.415],
      [0, -0.43]
    ], 6));
    const lanternBase = makeMesh('lantern_iron_base', baseLanternGeo, matIron);
    lanternPivot.add(lanternBase);
    baseLanternGeo.dispose();

    // 4 forged iron cage struts bridging cap and base
    for (let i = 0; i < 4; i++) {
      const a = (i * Math.PI) * 0.5 + Math.PI * 0.25;
      const rTop = 0.082;
      const rBot = 0.072;
      makeStrutBetween(
        `lantern_cage_bar_${i + 1}`,
        [Math.cos(a) * rTop, -0.19, Math.sin(a) * rTop],
        [Math.cos(a) * rBot, -0.37, Math.sin(a) * rBot],
        0.0075,
        matBrass,
        { embed: 0.01, radialSeg: 6, parent: lanternPivot }
      );
    }

    // Translucent frosted harbor glass cylinder
    const glassGeo = makeLatheProfile([
      [0, -0.192],
      [0.068, -0.192],
      [0.062, -0.368],
      [0, -0.368]
    ], 6);
    const lanternGlass = makeMesh('lantern_glass_housing', glassGeo, matGlass, false);
    lanternPivot.add(lanternGlass);
    glassGeo.dispose();

    // Opaque glowing amber/cyan flame core inside glass
    const flameGeo = makeLatheProfile([
      [0, -0.34],
      [0.026, -0.31],
      [0.034, -0.275],
      [0.018, -0.235],
      [0, -0.215]
    ], 8);
    const lanternFlame = markNamedPart(makeMesh('lantern_flame_core', flameGeo, matFlame, false));
    lanternPivot.add(lanternFlame);
    flameGeo.dispose();
  }

  rivetGeo.dispose();

  // 8. Standard Sockets & Analytical Colliders
  addSocket('front_entry', animGroup, [0, 0, L.rPlinth + 0.08], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('roof_mount', animGroup, [0, L.mastTopY + (hasSkullFinial ? 0.28 : 0.25), 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  if (lanternPivot) {
    addSocket('lantern_fx', lanternPivot, [0, -L.lanternDropY, 0], [0, 0, 0], {
      accepts: ['vfx_status']
    });
  }

  addAutoCollider(plinthBase, {
    name: 'col_banner_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([mastMesh, crossbarMesh], {
    name: 'col_banner_mast',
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