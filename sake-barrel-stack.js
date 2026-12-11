// Asset: sake_barrel_stack | Pack: feudal_japan | OpenPoly3D V1.0 Recipe
// Traditional Japanese kazaridaru (komodaru) sake barrel stack with woven straw wrap,
// braided ropes, circular brewery kamon decals, cedar rack, optional flared canopy & chochin lantern.

export const meta = {
  id: 'sake_barrel_stack',
  name: 'Sake Barrel Stack',
  pack: 'feudal_japan',
  archetype: 'nature_structure',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.45,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'night_lantern', 'customizable_colorway', 'shrine_diorama'],
  sceneTags: ['feudal_japan', 'sake', 'barrel', 'kazaridaru', 'shrine', 'izakaya', 'festival', 'vinyl_chibi'],
  region: ['jp'],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Front approach marker at plinth edge for visitors or offering props',
    roof_mount: 'Top center of canopy ridge or stack crown for signage or ambient VFX',
    top_stack: 'Tasting stool surface on left plinth corner for small cups or scrolls'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'shrine_vermilion',
      options: ['shrine_vermilion', 'indigo_brewery', 'gold_festival']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    barrelColumns: {
      type: 'number',
      group: 'proportion',
      default: 3,
      min: 2,
      max: 4,
      step: 1
    },
    stackTiers: {
      type: 'number',
      group: 'proportion',
      default: 2,
      min: 1,
      max: 3,
      step: 1
    },
    hasCanopyAndLantern: {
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
      label: 'Shrine Kazaridaru',
      values: {
        colorway: 'shrine_vermilion', accentColor: '', barrelColumns: 3,
        stackTiers: 2, hasCanopyAndLantern: true, nightMode: false, scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Brewery Pair',
      values: {
        colorway: 'indigo_brewery', accentColor: '', barrelColumns: 2,
        stackTiers: 1, hasCanopyAndLantern: false, nightMode: false, scale: 0.80
      }
    },
    grand_max: {
      label: 'Grand Festival Wall',
      values: {
        colorway: 'gold_festival', accentColor: '', barrelColumns: 4,
        stackTiers: 3, hasCanopyAndLantern: true, nightMode: false, scale: 1.20
      }
    },
    night_or_state: {
      label: 'Lantern-Lit Shrine Stack',
      values: {
        colorway: 'shrine_vermilion', accentColor: '#FF9E2C', barrelColumns: 3,
        stackTiers: 3, hasCanopyAndLantern: true, nightMode: true, scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Wide Open-Air Rack',
      values: {
        colorway: 'indigo_brewery', accentColor: '#FF9E2C', barrelColumns: 4,
        stackTiers: 2, hasCanopyAndLantern: false, nightMode: false, scale: 1.05
      }
    }
  },
  relatedAssets: [
    'torii_shrine_gate',
    'stone_toro_lantern',
    'izakaya_noren_stall',
    'japanese_wooden_well'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
    inferWorldTerrainRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeBeveledExtrude,
    makeFlaredRoof, evalFlaredRoofY, makeTaperedTube, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['shrine_vermilion', 'indigo_brewery', 'gold_festival'], 'shrine_vermilion');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const barrelColumns = clampInt(options.barrelColumns, 2, 4, 3);
  const stackTiers = clampInt(options.stackTiers, 1, 3, 2);
  const hasCanopyAndLantern = options.hasCanopyAndLantern !== undefined ? Boolean(options.hasCanopyAndLantern) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, barrelColumns, stackTiers, hasCanopyAndLantern, nightMode, scale: S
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
    shrine_vermilion: {
      straw: '#DFC48E',
      rope: '#C8A569',
      cedar: '#8A5A36',
      darkWood: '#4E311D',
      lacquer: '#C43832',
      roof: '#3B4654',
      stone: '#7C838C',
      ceramic: '#F3EDE0',
      decalPrimary: '#C43832',
      decalSecondary: '#223A5E',
      glow: '#FF9E2C'
    },
    indigo_brewery: {
      straw: '#D8BE89',
      rope: '#BEA06A',
      cedar: '#764B2C',
      darkWood: '#3D2618',
      lacquer: '#244A7A',
      roof: '#323A46',
      stone: '#737B85',
      ceramic: '#EAE5D8',
      decalPrimary: '#1E3F6E',
      decalSecondary: '#9E322E',
      glow: '#FFB140'
    },
    gold_festival: {
      straw: '#E5CA90',
      rope: '#D1AD68',
      cedar: '#7D4E2A',
      darkWood: '#472B18',
      lacquer: '#B8332E',
      roof: '#2D4A3E',
      stone: '#82868A',
      ceramic: '#F7F0DF',
      decalPrimary: '#D49A2A',
      decalSecondary: '#B8332E',
      glow: '#FFAE38'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.shrine_vermilion;
  const glowHex = resolveHex(accentColor, pal.glow);

  const rBarrel = 0.24 * S;
  const rCap = rBarrel * 0.85;
  const barrelLen = 0.56 * S;
  const colStepX = rBarrel * 2 + 0.032 * S;
  const stackW = (barrelColumns - 1) * colStepX + rBarrel * 2;
  const shelfThick = 0.038 * S;
  const tierStepY = rBarrel * 2 + shelfThick;
  const plinthH = 0.16 * S;
  const rackBaseH = 0.13 * S;
  const firstRowCenterY = plinthH + rackBaseH + rBarrel;
  const stackTopY = plinthH + rackBaseH + stackTiers * tierStepY;
  const frameW = stackW + 0.42 * S;
  const plinthW = frameW + 0.72 * S;
  const plinthD = barrelLen + 0.90 * S;
  const postHalfX = frameW * 0.5 - 0.05 * S;
  const postHalfZ = barrelLen * 0.5 + 0.13 * S;
  const eaveY = stackTopY + 0.34 * S;
  const roofW = frameW + 0.74 * S;
  const roofD = barrelLen + 0.98 * S;
  const pitchH = 0.52 * S;
  const roofThick = 0.10 * S;
  const roofSag = roleProfile.roofSag ? Math.min(0.11, roleProfile.roofSag) * S : 0.08 * S;
  const stoolX = -(frameW * 0.5 + 0.16 * S);
  const stoolZ = barrelLen * 0.5 + 0.14 * S;
  const stoolH = 0.22 * S;
  const roofMountY = hasCanopyAndLantern ? eaveY + pitchH + 0.14 * S : stackTopY + 0.04 * S;

  const L = strictLayout({
    S,
    rBarrel,
    rCap,
    barrelLen,
    colStepX,
    stackW,
    shelfThick,
    tierStepY,
    plinthH,
    rackBaseH,
    firstRowCenterY,
    stackTopY,
    frameW,
    plinthW,
    plinthD,
    postHalfX,
    postHalfZ,
    eaveY,
    roofW,
    roofD,
    pitchH,
    roofThick,
    roofSag,
    stoolX,
    stoolZ,
    stoolH,
    roofMountY
  });

  const matStone = makeMat('mat_sake_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02 });
  const matStraw = makeMat('mat_sake_straw', 'primary_surface', {
    color: pal.straw, roughness: 0.84, metalness: 0.02, microTexture: true, microKind: 'woven_basket'
  });
  const matRope = makeMat('mat_sake_rope', 'secondary_trim', {
    color: pal.rope, roughness: 0.86, metalness: 0.02, microTexture: true, microKind: 'cloth_fold'
  });
  const matCedar = makeMat('mat_sake_cedar', 'wood_natural', { color: pal.cedar, roughness: 0.72, metalness: 0.02 });
  const matDarkWood = makeMat('mat_sake_dark_wood', 'wood_natural', { color: pal.darkWood, roughness: 0.66, metalness: 0.03 });
  const matLacquer = makeMat('mat_sake_lacquer', 'cloth_accent', { color: pal.lacquer, roughness: 0.34, metalness: 0.08 });
  const matRoof = makeMat('mat_sake_roof', 'primary_surface', {
    color: pal.roof, roughness: 0.56, metalness: 0.06, microTexture: true, microKind: 'roof_tiles'
  });
  const matIron = makeMat('mat_sake_iron', 'metal_hardware', { color: '#343A44', roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88 });
  const matBrass = makeMat('mat_sake_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92 });
  const matCeramic = makeMat('mat_sake_ceramic', 'glass_clear', { color: pal.ceramic, roughness: 0.14, metalness: 0.08 });
  const matWashi = makeMat('mat_sake_washi', 'cloth_accent', { color: '#FFF6E6', roughness: 0.78, metalness: 0.01 });
  const matLanternGlow = makeMat('mat_sake_lantern_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.18,
    metalness: 0.04,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.20,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.20,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.shrine_vermilion;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_sake_straw) matByName.mat_sake_straw.color.set(p.straw);
    if (matByName.mat_sake_rope) matByName.mat_sake_rope.color.set(p.rope);
    if (matByName.mat_sake_cedar) matByName.mat_sake_cedar.color.set(p.cedar);
    if (matByName.mat_sake_dark_wood) matByName.mat_sake_dark_wood.color.set(p.darkWood);
    if (matByName.mat_sake_lacquer) matByName.mat_sake_lacquer.color.set(p.lacquer);
    if (matByName.mat_sake_roof) matByName.mat_sake_roof.color.set(p.roof);
    if (matByName.mat_sake_stone) matByName.mat_sake_stone.color.set(p.stone);
    if (matByName.mat_sake_ceramic) matByName.mat_sake_ceramic.color.set(p.ceramic);
    if (matByName.mat_sake_lantern_glow) {
      matByName.mat_sake_lantern_glow.color.set(g);
      setDayEmissive(matByName.mat_sake_lantern_glow, g, 0.20);
      setNightEmissive(matByName.mat_sake_lantern_glow, g, 1.45);
    }
  });

  // --- 1. Stepped Stone Plinth & Cedar Timber Rack ---
  const plinthBaseGeo = makeRoundedBox(L.plinthW, L.plinthH * 0.62, L.plinthD, 0.04 * S, 2, 2.45);
  const plinthBase = markNamedPart(makeMesh('sake_stone_plinth', plinthBaseGeo, matStone));
  plinthBase.position.set(0, L.plinthH * 0.31, 0);
  animGroup.add(plinthBase);
  plinthBaseGeo.dispose();

  const plinthCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW - 0.08 * S, L.plinthH * 0.44, L.plinthD - 0.08 * S, 0.03 * S, 2, 2.4));
  const plinthCap = makeMesh('sake_plinth_cap', plinthCapGeo, matStone);
  plinthCap.position.set(0, L.plinthH * 0.62 + L.plinthH * 0.22 - 0.008 * S, 0);
  animGroup.add(plinthCap);
  plinthCapGeo.dispose();

  const sleeperGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.stackW + 0.24 * S, 0.075 * S, 0.11 * S, 0.016 * S, 2, 2.5));
  for (const sz of [-1, 1]) {
    const sleeper = makeMesh(`rack_sleeper_${sz > 0 ? 'f' : 'b'}`, sleeperGeo, matDarkWood);
    sleeper.position.set(0, L.plinthH + 0.034 * S, sz * (L.barrelLen * 0.30));
    animGroup.add(sleeper);
  }
  sleeperGeo.dispose();

  const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.10 * S, 0.068 * S, L.barrelLen * 0.88, 0.014 * S, 2, 2.5));
  for (let c = 0; c < barrelColumns; c++) {
    const cx = (c - (barrelColumns - 1) * 0.5) * L.colStepX;
    const skid = makeMesh(`rack_skid_${c + 1}`, skidGeo, matCedar);
    skid.position.set(cx, L.plinthH + 0.095 * S, 0);
    animGroup.add(skid);
  }
  skidGeo.dispose();

  const chockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.072 * S, L.barrelLen * 0.72, 0.014 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    const chock = makeMesh(`rack_end_chock_${sx > 0 ? 'l' : 'r'}`, chockGeo, matDarkWood);
    chock.position.set(sx * (L.stackW * 0.5 + 0.036 * S), L.plinthH + L.rackBaseH + 0.030 * S, 0);
    animGroup.add(chock);
  }
  chockGeo.dispose();

  // --- 2. Brewery Kamon Circular Decals (3 Varied Styles) ---
  const decalMats = [0, 1, 2].map((variant) => makeCanvasDecal(`mat_sake_kamon_${variant + 1}`, (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rOuter = w * 0.48;
    ctx2d.fillStyle = '#F6EDD9';
    ctx2d.fillRect(0, 0, w, h);

    if (variant === 0) {
      drawCivilizationMotif(ctx2d, w, h, 'east_asian_wadang', {
        bgColor: '#F6EDD9', primaryColor: pal.decalPrimary, accentColor: '#D49A2A'
      });
      ctx2d.fillStyle = '#F6EDD9';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, rOuter * 0.56, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.strokeStyle = pal.decalPrimary;
      ctx2d.lineWidth = 7;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, rOuter * 0.56, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.fillStyle = '#1E1A16';
      ctx2d.font = 'bold 58px serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('酒', cx, cy + 3, w * 0.44);
    } else if (variant === 1) {
      ctx2d.strokeStyle = pal.decalSecondary;
      ctx2d.lineWidth = 14;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, rOuter * 0.86, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.strokeStyle = '#D49A2A';
      ctx2d.lineWidth = 4;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, rOuter * 0.72, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.fillStyle = pal.decalSecondary;
      ctx2d.beginPath();
      ctx2d.moveTo(cx, cy - rOuter * 0.58);
      ctx2d.lineTo(cx + rOuter * 0.52, cy);
      ctx2d.lineTo(cx, cy + rOuter * 0.58);
      ctx2d.lineTo(cx - rOuter * 0.52, cy);
      ctx2d.closePath();
      ctx2d.fill();
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.font = 'bold 46px serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('福', cx, cy + 2, w * 0.38);
    } else {
      ctx2d.fillStyle = pal.decalPrimary;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, rOuter * 0.88, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.fillStyle = '#F6EDD9';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, rOuter * 0.70, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.strokeStyle = '#1E1A16';
      ctx2d.lineWidth = 6;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, rOuter * 0.62, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.fillStyle = pal.decalPrimary;
      ctx2d.font = 'bold 42px serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('正宗', cx, cy + 2, w * 0.52);
    }
  }, { width: 256, height: 256, roughness: 0.44, metalness: 0.04, clipCircle: true }));

  // --- 3. Stacked Komodaru Sake Barrels, Ropes & Shelf Planks ---
  const halfBLen = L.barrelLen * 0.5;
  const barrelGeo = makeLatheProfile([
    [0, -halfBLen],
    [L.rCap, -halfBLen],
    [L.rCap + 0.010 * S, -halfBLen + 0.018 * S],
    [L.rBarrel * 0.96, -halfBLen * 0.62],
    [L.rBarrel, -halfBLen * 0.20],
    [L.rBarrel, halfBLen * 0.20],
    [L.rBarrel * 0.96, halfBLen * 0.62],
    [L.rCap + 0.010 * S, halfBLen - 0.018 * S],
    [L.rCap, halfBLen],
    [0, halfBLen]
  ], lodSeg(18, 12));

  const rRope = 0.018 * S;
  const ropeRingGeo = new THREE.TorusGeometry(L.rBarrel * 0.975, rRope, 6, lodSeg(16, 10));
  const rimRingGeo = new THREE.TorusGeometry(L.rCap * 0.99, 0.014 * S, 6, lodSeg(16, 10));
  const bungGeo = new THREE.CylinderGeometry(0.032 * S, 0.028 * S, 0.024 * S, 8);
  const shelfPlankGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.stackW + 0.14 * S, L.shelfThick, L.barrelLen * 0.78, 0.010 * S, 2, 2.5));

  for (let tier = 0; tier < stackTiers; tier++) {
    const rowY = L.firstRowCenterY + tier * L.tierStepY;
    if (tier > 0) {
      const shelf = makeMesh(`rack_tier_shelf_${tier}`, shelfPlankGeo, matCedar);
      shelf.position.set(0, rowY - L.rBarrel - L.shelfThick * 0.5, 0);
      animGroup.add(shelf);
    }

    for (let col = 0; col < barrelColumns; col++) {
      const bx = (col - (barrelColumns - 1) * 0.5) * L.colStepX;
      const microRoll = (rand() - 0.5) * 0.06;
      const barrelName = `sake_barrel_t${tier + 1}_c${col + 1}`;
      const barrel = markNamedPart(makeMesh(barrelName, barrelGeo, matStraw));
      barrel.position.set(bx, rowY, 0);
      barrel.rotation.set(Math.PI * 0.5, 0, microRoll);
      animGroup.add(barrel);

      for (const rz of [-halfBLen * 0.44, halfBLen * 0.44]) {
        const rope = makeMesh(`${barrelName}_rope_${rz > 0 ? 'f' : 'b'}`, ropeRingGeo, matRope);
        rope.position.set(bx, rowY, rz);
        animGroup.add(rope);
      }

      for (const ez of [-halfBLen + 0.010 * S, halfBLen - 0.010 * S]) {
        const rim = makeMesh(`${barrelName}_rim_${ez > 0 ? 'f' : 'b'}`, rimRingGeo, matDarkWood);
        rim.position.set(bx, rowY, ez);
        animGroup.add(rim);
      }

      const bung = makeMesh(`${barrelName}_back_bung`, bungGeo, matDarkWood);
      bung.rotation.x = Math.PI * 0.5;
      bung.position.set(bx, rowY - 0.04 * S, -halfBLen - 0.004 * S);
      animGroup.add(bung);

      const decalIdx = (tier * barrelColumns + col) % decalMats.length;
      mountSurfaceDecal(`${barrelName}_kamon`, barrel, decalMats[decalIdx], [L.rCap * 1.66, L.rCap * 1.66], {
        face: '+z',
        shape: 'circle',
        surfaceOffset: 0.005 * S,
        parent: animGroup
      });
    }
  }
  barrelGeo.dispose();
  ropeRingGeo.dispose();
  rimRingGeo.dispose();
  bungGeo.dispose();
  shelfPlankGeo.dispose();

  // --- 4. Hero Asymmetric Left Plinth Tasting Stool, Tokkuri Flask & Masu Cup ---
  const stoolTopGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.042 * S, 0.24 * S, 0.012 * S, 2, 2.4));
  const stoolTop = markNamedPart(makeMesh('tasting_stool_top', stoolTopGeo, matCedar));
  stoolTop.position.set(L.stoolX, L.plinthH + L.stoolH, L.stoolZ);
  animGroup.add(stoolTop);
  stoolTopGeo.dispose();

  const stoolLegGeo = makeRoundedBox(0.038 * S, L.stoolH, 0.038 * S, 0.008 * S, 1, 2.5);
  for (const lx of [-0.075 * S, 0.075 * S]) {
    for (const lz of [-0.075 * S, 0.075 * S]) {
      const leg = makeMesh(`stool_leg_${lx > 0 ? 'l' : 'r'}_${lz > 0 ? 'f' : 'b'}`, stoolLegGeo, matDarkWood);
      leg.position.set(L.stoolX + lx, L.plinthH + L.stoolH * 0.5, L.stoolZ + lz);
      animGroup.add(leg);
    }
  }
  stoolLegGeo.dispose();

  const flaskGeo = makeLatheProfile([
    [0, 0],
    [0.036 * S, 0],
    [0.052 * S, 0.055 * S],
    [0.046 * S, 0.105 * S],
    [0.018 * S, 0.145 * S],
    [0.024 * S, 0.175 * S],
    [0.016 * S, 0.175 * S],
    [0, 0.160 * S]
  ], lodSeg(14, 10));
  const flask = markNamedPart(makeMesh('sake_tokkuri_flask', flaskGeo, matCeramic));
  flask.position.set(L.stoolX - 0.042 * S, L.plinthH + L.stoolH + 0.018 * S, L.stoolZ - 0.025 * S);
  animGroup.add(flask);
  flaskGeo.dispose();

  const masuGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.054 * S, 0.068 * S, 0.008 * S, 1, 2.6));
  const masuCup = markNamedPart(makeMesh('sake_masu_cup', masuGeo, matCedar));
  masuCup.position.set(L.stoolX + 0.050 * S, L.plinthH + L.stoolH + 0.045 * S, L.stoolZ + 0.036 * S);
  masuCup.rotation.y = 0.28;
  animGroup.add(masuCup);
  masuGeo.dispose();

  // --- 5. Optional Flared Shrine Canopy, Shimenawa Rope & Hanging Chochin Lantern ---
  if (hasCanopyAndLantern) {
    const postH = L.eaveY - L.plinthH + 0.08 * S;
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, postH, 0.095 * S, 0.016 * S, 2, 2.5));
    const shoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.118 * S, 0.09 * S, 0.118 * S, 0.014 * S, 1, 2.6));
    const capBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.15 * S, 0.06 * S, 0.15 * S, 0.014 * S, 1, 2.5));

    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const px = sx * L.postHalfX;
        const pz = sz * L.postHalfZ;
        const post = makeMesh(`canopy_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, postGeo, matLacquer);
        post.position.set(px, L.plinthH + postH * 0.5 - 0.015 * S, pz);
        animGroup.add(post);

        const shoe = makeMesh(`canopy_shoe_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, shoeGeo, matIron);
        shoe.position.set(px, L.plinthH + 0.040 * S, pz);
        animGroup.add(shoe);

        const bracket = makeMesh(`canopy_bracket_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, capBracketGeo, matDarkWood);
        bracket.position.set(px, L.eaveY - 0.02 * S, pz);
        animGroup.add(bracket);
      }
    }
    postGeo.dispose();
    shoeGeo.dispose();
    capBracketGeo.dispose();

    const beamXGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.frameW + 0.14 * S, 0.085 * S, 0.095 * S, 0.016 * S, 2, 2.5));
    for (const sz of [-1, 1]) {
      const beam = makeMesh(`canopy_eave_beam_${sz > 0 ? 'f' : 'b'}`, beamXGeo, matLacquer);
      beam.position.set(0, L.eaveY - 0.05 * S, sz * L.postHalfZ);
      animGroup.add(beam);
    }
    beamXGeo.dispose();

    const beamZGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.085 * S, L.postHalfZ * 2 + 0.14 * S, 0.016 * S, 2, 2.5));
    for (const sx of [-1, 1]) {
      const tie = makeMesh(`canopy_side_tie_${sx > 0 ? 'l' : 'r'}`, beamZGeo, matDarkWood);
      tie.position.set(sx * L.postHalfX, L.eaveY - 0.05 * S, 0);
      animGroup.add(tie);
    }
    beamZGeo.dispose();

    const roofGeo = makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' });
    const roofMesh = markNamedPart(makeMesh('canopy_flared_roof', roofGeo, matRoof));
    roofMesh.position.set(0, L.eaveY, 0);
    animGroup.add(roofMesh);
    roofGeo.dispose();

    const ridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.10 * S, 0.11 * S, 0.12 * S, 0.024 * S, 2, 2.5));
    const ridgeBeam = makeMesh('canopy_ridge_beam', ridgeGeo, matDarkWood);
    ridgeBeam.position.set(0, L.eaveY + L.pitchH + 0.03 * S, 0);
    animGroup.add(ridgeBeam);
    ridgeGeo.dispose();

    const endCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.09 * S, 0.16 * S, 0.15 * S, 0.02 * S, 2, 2.4));
    for (const sx of [-1, 1]) {
      const cap = makeMesh(`canopy_onigawara_${sx > 0 ? 'l' : 'r'}`, endCapGeo, matBrass);
      cap.position.set(sx * (L.roofW * 0.5 + 0.04 * S), L.eaveY + L.pitchH + 0.05 * S, 0);
      animGroup.add(cap);
    }
    endCapGeo.dispose();

    const gHalfD = L.postHalfZ;
    const gablePts = [[-gHalfD, -0.02 * S]];
    for (let k = 0; k <= 6; k++) {
      const gz = -gHalfD + (k / 6) * gHalfD * 2;
      const gy = evalFlaredRoofY(L.postHalfX, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
      gablePts.push([gz, gy]);
    }
    gablePts.push([gHalfD, -0.02 * S]);
    const gableGeo = makeBeveledExtrude(gablePts, 0.075 * S, 0.012 * S, { axis: 'x', cornerRadius: 0.012 * S });
    for (const sx of [-1, 1]) {
      const gable = makeMesh(`canopy_gable_${sx > 0 ? 'l' : 'r'}`, gableGeo, matCedar);
      gable.position.set(sx * (L.postHalfX - 0.01 * S), L.eaveY, 0);
      animGroup.add(gable);
    }
    gableGeo.dispose();

    // Sacred Shimenawa rope + 3 Shide paper zigzags across front eave beam
    const ropePts = [];
    const ropeRadii = [];
    for (let i = 0; i <= 8; i++) {
      const t = i / 8;
      const rx = -L.postHalfX + t * (L.postHalfX * 2);
      const sag = Math.sin(t * Math.PI) * 0.075 * S;
      ropePts.push([rx, L.eaveY - 0.095 * S - sag, L.postHalfZ + 0.055 * S]);
      ropeRadii.push((0.020 + Math.sin(t * Math.PI) * 0.018) * S);
    }
    const shimenawaGeo = makeTaperedTube(ropePts, ropeRadii, lodSeg(16, 10), 8);
    const shimenawa = markNamedPart(makeMesh('shimenawa_rope', shimenawaGeo, matRope));
    animGroup.add(shimenawa);
    shimenawaGeo.dispose();

    const shideGeo = makeBeveledExtrude([
      [-0.016 * S, 0], [0.016 * S, 0], [0.022 * S, -0.045 * S],
      [0.004 * S, -0.055 * S], [0.024 * S, -0.105 * S], [-0.008 * S, -0.115 * S],
      [-0.020 * S, -0.068 * S], [-0.004 * S, -0.055 * S]
    ], 0.006 * S, 0.0015 * S, { axis: 'z', bevelSegments: 1 });
    for (const [si, sx] of [[1, -L.postHalfX * 0.48], [2, 0], [3, L.postHalfX * 0.48]]) {
      const t = (sx + L.postHalfX) / (L.postHalfX * 2);
      const sy = L.eaveY - 0.105 * S - Math.sin(t * Math.PI) * 0.075 * S;
      const shide = makeMesh(`shimenawa_shide_${si}`, shideGeo, matWashi);
      shide.position.set(sx, sy, L.postHalfZ + 0.064 * S);
      animGroup.add(shide);
    }
    shideGeo.dispose();

    // Hero Asymmetric Hanging Chochin Lantern on Right-Front Post (+X is left, -X is viewer-right; mount on +X opposite stool)
    const lanX = L.postHalfX + 0.22 * S;
    const lanTopY = L.eaveY - 0.16 * S;
    const lanZ = L.postHalfZ;
    makeStrutBetween('lantern_bracket_arm', [L.postHalfX, lanTopY, lanZ], [lanX + 0.03 * S, lanTopY, lanZ], 0.018 * S, matIron, {
      parent: animGroup, embed: 0.02 * S
    });
    makeStrutBetween('lantern_hang_rod', [lanX, lanTopY, lanZ], [lanX, lanTopY - 0.10 * S, lanZ], 0.010 * S, matIron, {
      parent: animGroup, embed: 0.015 * S
    });

    const lanBodyGeo = makeLatheProfile([
      [0, -0.16 * S],
      [0.065 * S, -0.16 * S],
      [0.108 * S, -0.09 * S],
      [0.118 * S, 0],
      [0.108 * S, 0.09 * S],
      [0.065 * S, 0.16 * S],
      [0, 0.16 * S]
    ], lodSeg(14, 10));
    const lanCenterY = lanTopY - 0.25 * S;
    const lanternBody = markNamedPart(makeMesh('chochin_lantern_body', lanBodyGeo, matLanternGlow, false));
    lanternBody.position.set(lanX, lanCenterY, lanZ);
    animGroup.add(lanternBody);
    lanBodyGeo.dispose();

    const lanCapGeo = new THREE.CylinderGeometry(0.074 * S, 0.074 * S, 0.030 * S, 12);
    for (const cy of [0.165 * S, -0.165 * S]) {
      const cap = makeMesh(`chochin_cap_${cy > 0 ? 'top' : 'bot'}`, lanCapGeo, matDarkWood);
      cap.position.set(lanX, lanCenterY + cy, lanZ);
      animGroup.add(cap);
    }
    lanCapGeo.dispose();

    const tasselGeo = new THREE.ConeGeometry(0.022 * S, 0.09 * S, 8);
    const tassel = makeMesh('chochin_tassel', tasselGeo, matLacquer);
    tassel.position.set(lanX, lanCenterY - 0.22 * S, lanZ);
    animGroup.add(tassel);
    tasselGeo.dispose();

    addAutoCollider(roofMesh, {
      name: 'col_canopy_roof',
      type: 'box',
      parentNode: animGroup,
      layer: 'architecture'
    });
  } else {
    // Grounded Stone-and-Washi Plinth Lantern on Right-Front Corner when canopy is off
    const flX = L.frameW * 0.5 + 0.16 * S;
    const flZ = L.stoolZ;
    const flBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.12 * S, 0.18 * S, 0.02 * S, 2, 2.5));
    const flBase = markNamedPart(makeMesh('floor_lantern_base', flBaseGeo, matStone));
    flBase.position.set(flX, L.plinthH + 0.055 * S, flZ);
    animGroup.add(flBase);
    flBaseGeo.dispose();

    const flCoreGeo = makeRoundedBox(0.11 * S, 0.15 * S, 0.11 * S, 0.016 * S, 1, 2.4);
    const flCore = markNamedPart(makeMesh('floor_lantern_glow', flCoreGeo, matLanternGlow, false));
    flCore.position.set(flX, L.plinthH + 0.185 * S, flZ);
    animGroup.add(flCore);
    flCoreGeo.dispose();

    const flCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.21 * S, 0.055 * S, 0.21 * S, 0.016 * S, 2, 2.4, 0.72));
    const flCap = makeMesh('floor_lantern_cap', flCapGeo, matStone);
    flCap.position.set(flX, L.plinthH + 0.285 * S, flZ);
    animGroup.add(flCap);
    flCapGeo.dispose();
  }

  // --- 6. Standard Sockets & Primary Analytical Collider ---
  addSocket('front_entry', animGroup, [0, L.plinthH, L.plinthD * 0.5 + 0.12 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('roof_mount', animGroup, [0, L.roofMountY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [L.stoolX, L.plinthH + L.stoolH + 0.022 * S, L.stoolZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_sake_stack_main',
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