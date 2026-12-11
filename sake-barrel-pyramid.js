// Asset: sake_barrel_pyramid | Pack: feudal_japan | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'sake_barrel_pyramid',
  name: 'Ceremonial Sake Barrel Pyramid',
  pack: 'feudal_japan',
  archetype: 'nature_structure',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.85,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'night_lantern', 'equippable_sockets', 'customizable_colorway'],
  sceneTags: ['japan', 'shrine', 'sake', 'barrel', 'festival', 'feudal_japan', 'vinyl_chibi'],
  region: ['jp'],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Front ceremonial approach point in front of the barrel display',
    roof_mount: 'Top apex of the shrine canopy ridge or peak barrel for ornaments or status VFX',
    top_stack: 'Offering tray surface for placing small cups, talismans, or pickups'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'meiji_shrine',
      options: ['meiji_shrine', 'kyoto_vermilion', 'edo_indigo']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    tierCount: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 2,
      max: 4,
      step: 1
    },
    hasShrineCanopy: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    barrelSize: {
      type: 'number',
      group: 'proportion',
      default: 0.26,
      min: 0.22,
      max: 0.30,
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
      min: 0.80,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Meiji Shrine Display',
      values: { colorway: 'meiji_shrine', accentColor: '', tierCount: 3, hasShrineCanopy: true, barrelSize: 0.26, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Izakaya Courtyard Stack',
      values: { colorway: 'edo_indigo', accentColor: '', tierCount: 2, hasShrineCanopy: false, barrelSize: 0.22, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Festival Kazaridaru',
      values: { colorway: 'kyoto_vermilion', accentColor: '', tierCount: 4, hasShrineCanopy: true, barrelSize: 0.30, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Lantern-Lit Shrine Night',
      values: { colorway: 'kyoto_vermilion', accentColor: '#FF9E2C', tierCount: 3, hasShrineCanopy: true, barrelSize: 0.28, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Open-Air Four-Tier Pyramid',
      values: { colorway: 'edo_indigo', accentColor: '#FF6B4A', tierCount: 4, hasShrineCanopy: false, barrelSize: 0.24, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'feudal_torii_gate',
    'japanese_stone_lantern',
    'wooden_ema_prayer_board',
    'izakaya_noren_stall'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, rand, strictLayout,
    inferWorldTerrainRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeBeveledExtrude, makeFlaredRoof, evalFlaredRoofY, makeSmoothBlob,
    makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal,
    mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['meiji_shrine', 'kyoto_vermilion', 'edo_indigo'], 'meiji_shrine');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const tierCount = clampInt(options.tierCount, 2, 4, 3);
  const hasShrineCanopy = options.hasShrineCanopy !== undefined ? Boolean(options.hasShrineCanopy) : true;
  const barrelSize = clamp(options.barrelSize, 0.22, 0.30, 0.26);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, tierCount, hasShrineCanopy, barrelSize, nightMode, scale: S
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
    meiji_shrine: {
      straw: '#DFC592',
      timber: '#B5834C',
      darkWood: '#5E3D22',
      lacquer: '#C43832',
      roof: '#3C4A58',
      stone: '#7A828C',
      rope: '#C9AD74',
      glow: '#FF9E2C'
    },
    kyoto_vermilion: {
      straw: '#E6CFA0',
      timber: '#9E6838',
      darkWood: '#4E2F1B',
      lacquer: '#D93829',
      roof: '#2E3A46',
      stone: '#737982',
      rope: '#D4B87E',
      glow: '#FFB347'
    },
    edo_indigo: {
      straw: '#D8BE8C',
      timber: '#8C6239',
      darkWood: '#3D2B1F',
      lacquer: '#284B78',
      roof: '#34414E',
      stone: '#7E8690',
      rope: '#C2A66D',
      glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.meiji_shrine;
  const glowHex = resolveHex(accentColor, pal.glow);

  const rBarrel = barrelSize * S;
  const rCap = rBarrel * 0.87;
  const barrelD = rBarrel * 2.15;
  const dx = rBarrel * 2 + 0.024 * S;
  const stepDist = rBarrel * 2 + 0.008 * S;
  const dy = Math.sqrt(Math.max(0.01, stepDist * stepDist - (dx * 0.5) * (dx * 0.5)));
  const row0Span = (tierCount - 1) * dx + rBarrel * 2;
  const plinthH = 0.16 * S;
  const deckH = 0.09 * S;
  const deckTopY = plinthH + deckH - 0.012 * S;
  const deckW = row0Span + 1.18 * S;
  const deckD = Math.max(1.24 * S, barrelD + 0.68 * S);
  const plinthW = deckW + 0.34 * S;
  const plinthD = deckD + 0.30 * S;
  const barrelZ = -0.05 * S;
  const yRow0 = deckTopY + rBarrel - 0.008 * S;
  const apexBarrelTopY = yRow0 + (tierCount - 1) * dy + rBarrel;
  const postX = row0Span * 0.5 + 0.24 * S;
  const postW = 0.13 * S;
  const eaveBaseY = apexBarrelTopY + 0.34 * S;
  const roofW = (postX * 2) + 0.86 * S;
  const roofD = deckD + 0.58 * S;
  const pitchH = 0.68 * S;
  const roofThick = 0.10 * S;
  const roofSag = Math.max(0.08, roleProfile.roofSag || 0.12) * S;

  const L = strictLayout({
    S, tierCount, hasShrineCanopy,
    rBarrel, rCap, barrelD, dx, dy, row0Span,
    plinthH, deckH, deckTopY, deckW, deckD, plinthW, plinthD,
    barrelZ, yRow0, apexBarrelTopY,
    postX, postW, eaveBaseY, roofW, roofD, pitchH, roofThick, roofSag
  });

  const matStone = makeMat('mat_sake_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02 });
  const matStraw = makeMat('mat_sake_straw', 'primary_surface', { color: pal.straw, roughness: 0.82, metalness: 0.02, microKind: 'woven_basket' });
  const matTimber = makeMat('mat_sake_timber', 'wood_natural', { color: pal.timber, roughness: 0.72, metalness: 0.02 });
  const matDarkWood = makeMat('mat_sake_dark_wood', 'wood_natural', { color: pal.darkWood, roughness: 0.76, metalness: 0.02 });
  const matRope = makeMat('mat_sake_rope', 'cloth_accent', { color: pal.rope, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
  const matLacquer = makeMat('mat_sake_lacquer', 'secondary_trim', { color: pal.lacquer, roughness: 0.22, metalness: 0.08 });
  const matRoof = makeMat('mat_sake_roof', 'secondary_trim', { color: pal.roof, roughness: 0.58, metalness: 0.06, microKind: 'roof_tiles' });
  const matBrass = makeMat('mat_sake_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
  const matCeramic = makeMat('mat_sake_ceramic', 'primary_surface', { color: '#F2ECE1', roughness: 0.16, metalness: 0.06 });
  const matPaper = makeMat('mat_sake_paper', 'cloth_accent', { color: '#FFF8EC', roughness: 0.78, metalness: 0.0 });
  const matPine = makeMat('mat_sake_pine', 'primary_surface', { color: '#2F6F42', roughness: 0.80, metalness: 0.02 });
  const matGlow = makeMat('mat_sake_lantern_glow', 'emissive_core', {
    color: glowHex, roughness: 0.20, metalness: 0.04,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.meiji_shrine;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_sake_straw) matByName.mat_sake_straw.color.set(p.straw);
    if (matByName.mat_sake_timber) matByName.mat_sake_timber.color.set(p.timber);
    if (matByName.mat_sake_dark_wood) matByName.mat_sake_dark_wood.color.set(p.darkWood);
    if (matByName.mat_sake_lacquer) matByName.mat_sake_lacquer.color.set(p.lacquer);
    if (matByName.mat_sake_roof) matByName.mat_sake_roof.color.set(p.roof);
    if (matByName.mat_sake_stone) matByName.mat_sake_stone.color.set(p.stone);
    if (matByName.mat_sake_rope) matByName.mat_sake_rope.color.set(p.rope);
    if (matByName.mat_sake_lantern_glow) {
      matByName.mat_sake_lantern_glow.color.set(gHex);
      setDayEmissive(matByName.mat_sake_lantern_glow, gHex, 0.20);
      setNightEmissive(matByName.mat_sake_lantern_glow, gHex, 1.45);
    }
  });

  // 1. Stepped Stone Plinth & Timber Platform
  const plinthMesh = markNamedPart(makeMesh(
    'shrine_stone_plinth',
    makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.045 * S, 2, 2.45),
    matStone
  ));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);

  const cornerStoneGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, L.plinthH + 0.025 * S, 0.20 * S, 0.025 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const cs = makeMesh(`plinth_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerStoneGeo, matStone);
      cs.position.set(sx * (L.plinthW * 0.5 - 0.11 * S), (L.plinthH + 0.025 * S) * 0.5, sz * (L.plinthD * 0.5 - 0.11 * S));
      animGroup.add(cs);
    }
  }
  cornerStoneGeo.dispose();

  const deckMesh = markNamedPart(makeMesh(
    'shrine_timber_deck',
    makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.024 * S, 2, 2.5),
    matTimber
  ));
  deckMesh.position.set(0, L.plinthH + L.deckH * 0.5 - 0.012 * S, 0);
  animGroup.add(deckMesh);

  const deckTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.deckW - 0.08 * S, 0.028 * S, 0.036 * S, 0.008 * S, 1, 2.6));
  for (const sz of [-1, 1]) {
    const dt = makeMesh(`deck_edge_trim_${sz > 0 ? 'f' : 'b'}`, deckTrimGeo, matDarkWood);
    dt.position.set(0, L.deckTopY - 0.018 * S, sz * (L.deckD * 0.5 - 0.012 * S));
    animGroup.add(dt);
  }
  deckTrimGeo.dispose();

  // 2. Brewery Crest Circular Decals (3 Distinct Designs)
  const crestConfigs = [
    { name: 'mat_barrel_crest_1', bg: '#F7EFE0', ring: '#C43832', ink: '#1F2329', accent: '#D4A24C', glyph: '酒', sub: 'KAZARI' },
    { name: 'mat_barrel_crest_2', bg: '#213B5E', ring: '#E5B84B', ink: '#FFF6E5', accent: '#D93829', glyph: '福', sub: 'MEIJI' },
    { name: 'mat_barrel_crest_3', bg: '#F4E8D1', ring: '#2F6F42', ink: '#8C231E', accent: '#213B5E', glyph: '寿', sub: 'EDO' }
  ];
  const barrelDecalMats = crestConfigs.map((cfg, cIdx) => makeCanvasDecal(cfg.name, (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rOuter = w * 0.48;
    ctx2d.fillStyle = cfg.bg;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = cfg.ring;
    ctx2d.lineWidth = w * 0.065;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter * 0.86, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.strokeStyle = cfg.accent;
    ctx2d.lineWidth = w * 0.022;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter * 0.72, 0, Math.PI * 2);
    ctx2d.stroke();

    if (cIdx === 0) {
      ctx2d.fillStyle = '#D93829';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy - h * 0.14, w * 0.12, 0, Math.PI * 2);
      ctx2d.fill();
    } else if (cIdx === 1) {
      ctx2d.fillStyle = cfg.accent;
      ctx2d.beginPath();
      ctx2d.moveTo(cx, cy - h * 0.28);
      ctx2d.lineTo(cx + w * 0.16, cy - h * 0.08);
      ctx2d.lineTo(cx - w * 0.16, cy - h * 0.08);
      ctx2d.closePath();
      ctx2d.fill();
    } else {
      ctx2d.fillStyle = cfg.ring;
      ctx2d.fillRect(cx - w * 0.18, cy - h * 0.25, w * 0.36, h * 0.07);
    }

    ctx2d.fillStyle = cfg.ink;
    ctx2d.font = `bold ${Math.round(w * 0.36)}px serif`;
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(cfg.glyph, cx, cy + h * 0.06, w * 0.58);

    ctx2d.fillStyle = cfg.ring;
    ctx2d.font = `bold ${Math.round(w * 0.10)}px sans-serif`;
    ctx2d.fillText(cfg.sub, cx, cy + h * 0.31, w * 0.52);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.44, metalness: 0.06 }));

  // 3. Stacked Komodaru Sake Barrel Pyramid
  const halfD = L.barrelD * 0.5;
  const barrelProfile = [
    [0, -halfD],
    [L.rCap * 0.96, -halfD],
    [L.rBarrel * 0.92, -halfD * 0.96],
    [L.rBarrel * 0.985, -halfD * 0.60],
    [L.rBarrel, 0],
    [L.rBarrel * 0.985, halfD * 0.60],
    [L.rBarrel * 0.92, halfD * 0.96],
    [L.rCap * 0.96, halfD],
    [0, halfD]
  ];
  const barrelGeo = makeLatheProfile(barrelProfile, 18, null, 38);
  barrelGeo.rotateX(Math.PI * 0.5);

  const rRopeTube = 0.015 * S;
  const hoopGeo = new THREE.TorusGeometry(L.rBarrel * 0.985, rRopeTube, 6, 18);
  const bungGeo = new THREE.CylinderGeometry(L.rCap * 0.24, L.rCap * 0.24, 0.022 * S, 10);
  bungGeo.rotateX(Math.PI * 0.5);
  const chockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.065 * S, 0.065 * S, L.barrelD * 0.72, 0.012 * S, 1, 2.5));
  const labelDiam = L.rCap * 2 * 0.86;

  let barrelIdx = 0;
  for (let tier = 0; tier < L.tierCount; tier++) {
    const countInRow = L.tierCount - tier;
    const rowY = L.yRow0 + tier * L.dy;
    for (let col = 0; col < countInRow; col++) {
      barrelIdx++;
      const bx = (col - (countInRow - 1) * 0.5) * L.dx;
      const microRoll = (rand() - 0.5) * 0.05;

      const bMesh = makeMesh(`sake_barrel_${barrelIdx}`, barrelGeo, matStraw);
      if (tier === L.tierCount - 1 && col === 0) markNamedPart(bMesh);
      bMesh.position.set(bx, rowY, L.barrelZ);
      bMesh.rotation.z = microRoll;
      animGroup.add(bMesh);

      for (const [hIdx, hz] of [[1, -halfD * 0.56], [2, halfD * 0.56]]) {
        const hoop = makeMesh(`barrel_${barrelIdx}_hoop_${hIdx}`, hoopGeo, matRope);
        hoop.position.set(bx, rowY, L.barrelZ + hz);
        animGroup.add(hoop);
      }

      const bung = makeMesh(`barrel_${barrelIdx}_back_bung`, bungGeo, matDarkWood);
      bung.position.set(bx, rowY, L.barrelZ - halfD - 0.004 * S);
      animGroup.add(bung);

      const decalMat = barrelDecalMats[(barrelIdx - 1) % barrelDecalMats.length];
      mountSurfaceDecal(`barrel_${barrelIdx}_crest`, bMesh, decalMat, [labelDiam, labelDiam], {
        face: '+z',
        shape: 'circle',
        surfaceOffset: 0.0045 * S,
        parent: animGroup
      });

      if (tier === 0) {
        for (const sgn of [-1, 1]) {
          const chock = makeMesh(`barrel_${barrelIdx}_chock_${sgn > 0 ? 'l' : 'r'}`, chockGeo, matDarkWood);
          chock.position.set(bx + sgn * (L.rBarrel * 0.56), L.deckTopY + 0.026 * S, L.barrelZ);
          animGroup.add(chock);
        }
      }
    }
  }
  barrelGeo.dispose(); hoopGeo.dispose(); bungGeo.dispose(); chockGeo.dispose();

  // 4. Rear Timber Display Rack (Back-3/4 Detail)
  const rackZ = L.barrelZ - halfD - 0.048 * S;
  const rackH = (L.apexBarrelTopY - L.deckTopY) * 0.92;
  const rackPostSpan = Math.max(0.32 * S, L.row0Span * 0.34);
  const rackPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, rackH, 0.068 * S, 0.012 * S, 1, 2.5));
  for (const sgn of [-1, 1]) {
    const rp = makeMesh(`rack_back_post_${sgn > 0 ? 'l' : 'r'}`, rackPostGeo, matDarkWood);
    rp.position.set(sgn * rackPostSpan, L.deckTopY + rackH * 0.5 - 0.01 * S, rackZ);
    animGroup.add(rp);
  }
  rackPostGeo.dispose();

  for (let tier = 0; tier < L.tierCount; tier++) {
    const barW = Math.max(rackPostSpan * 2 + 0.14 * S, (L.tierCount - tier) * L.dx * 0.82);
    const barGeo = bakeConvexEdgeHighlight(makeRoundedBox(barW, 0.056 * S, 0.048 * S, 0.010 * S, 1, 2.5));
    const bar = makeMesh(`rack_back_bar_${tier + 1}`, barGeo, matDarkWood);
    bar.position.set(0, L.yRow0 + tier * L.dy, rackZ + 0.028 * S);
    animGroup.add(bar);
    barGeo.dispose();
  }

  // 5. Optional Traditional Shrine Eave Canopy, Shimenawa & Wadang Medallion
  let roofTopY = L.apexBarrelTopY + 0.02 * S;
  if (L.hasShrineCanopy) {
    const postH = L.eaveBaseY - L.deckTopY + 0.06 * S;
    const pillarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, postH, L.postW, 0.020 * S, 2, 2.5));
    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.045 * S, 0.08 * S, L.postW + 0.045 * S, 0.014 * S, 1, 2.6));
    for (const sgn of [-1, 1]) {
      const sideTag = sgn > 0 ? 'l' : 'r';
      const pillar = markNamedPart(makeMesh(`canopy_post_${sideTag}`, pillarGeo, matTimber));
      pillar.position.set(sgn * L.postX, L.deckTopY + postH * 0.5 - 0.012 * S, L.barrelZ);
      animGroup.add(pillar);

      const baseCollar = makeMesh(`canopy_post_base_${sideTag}`, collarGeo, matBrass);
      baseCollar.position.set(sgn * L.postX, L.deckTopY + 0.036 * S, L.barrelZ);
      animGroup.add(baseCollar);

      const capBracket = makeMesh(`canopy_post_cap_${sideTag}`, collarGeo, matLacquer);
      capBracket.position.set(sgn * L.postX, L.eaveBaseY - 0.05 * S, L.barrelZ);
      animGroup.add(capBracket);

      makeStrutBetween(
        `canopy_brace_${sideTag}`,
        [sgn * L.postX, L.eaveBaseY - 0.32 * S, L.barrelZ],
        [sgn * (L.postX - 0.26 * S), L.eaveBaseY - 0.06 * S, L.barrelZ],
        0.026 * S,
        matDarkWood,
        { parent: animGroup, embed: 0.02 * S }
      );
    }
    pillarGeo.dispose(); collarGeo.dispose();

    const lintelW = L.postX * 2 + 0.36 * S;
    const lintelMesh = markNamedPart(makeMesh(
      'canopy_front_lintel',
      bakeConvexEdgeHighlight(makeRoundedBox(lintelW, 0.12 * S, 0.16 * S, 0.020 * S, 2, 2.5)),
      matLacquer
    ));
    lintelMesh.position.set(0, L.eaveBaseY - 0.05 * S, L.barrelZ);
    animGroup.add(lintelMesh);

    const roofMesh = markNamedPart(makeMesh(
      'canopy_flared_roof',
      makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }),
      matRoof
    ));
    roofMesh.position.set(0, L.eaveBaseY, L.barrelZ);
    animGroup.add(roofMesh);

    const ridgeBeam = makeMesh(
      'canopy_ridge_beam',
      bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.10 * S, 0.11 * S, 0.13 * S, 0.022 * S, 2, 2.5)),
      matDarkWood
    );
    ridgeBeam.position.set(0, L.eaveBaseY + L.pitchH + 0.03 * S, L.barrelZ);
    animGroup.add(ridgeBeam);

    const onigawaraGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.09 * S, 0.18 * S, 0.16 * S, 0.02 * S, 1, 2.6));
    for (const sgn of [-1, 1]) {
      const oni = makeMesh(`canopy_onigawara_${sgn > 0 ? 'l' : 'r'}`, onigawaraGeo, matBrass);
      oni.position.set(sgn * (L.roofW * 0.5 + 0.03 * S), L.eaveBaseY + L.pitchH + 0.08 * S, L.barrelZ);
      animGroup.add(oni);
    }
    onigawaraGeo.dispose();

    const gHalfD = L.roofD * 0.36;
    const gablePts = [[-gHalfD, -0.02 * S]];
    for (let k = 0; k <= 8; k++) {
      const gz = -gHalfD + (k / 8) * gHalfD * 2;
      const gy = evalFlaredRoofY(L.postX, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
      gablePts.push([gz, gy]);
    }
    gablePts.push([gHalfD, -0.02 * S]);
    const gableGeo = makeBeveledExtrude(gablePts, 0.08 * S, 0.015 * S, { axis: 'x', cornerRadius: 0.015 * S });
    for (const sgn of [-1, 1]) {
      const g = makeMesh(`canopy_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matTimber);
      g.position.set(sgn * L.postX, L.eaveBaseY, L.barrelZ);
      animGroup.add(g);
    }
    gableGeo.dispose();

    const wadangMat = makeCanvasDecal('mat_shrine_wadang', (ctx2d, w, h) => {
      drawCivilizationMotif(ctx2d, w, h, 'east_asian_wadang', {
        bgColor: pal.lacquer,
        primaryColor: '#E6B84C',
        accentColor: '#FFF6E5'
      });
    }, { width: 512, height: 512, clipCircle: true, roughness: 0.34, metalness: 0.22 });
    mountSurfaceDecal('canopy_wadang_emblem', lintelMesh, wadangMat, [0.105 * S, 0.105 * S], {
      face: '+z',
      shape: 'circle',
      surfaceOffset: 0.005 * S,
      parent: animGroup
    });

    const shimeY = L.eaveBaseY - 0.14 * S;
    const shimeZ = L.barrelZ + 0.10 * S;
    const shimeSpan = L.postX - 0.04 * S;
    const shimePts = [
      [-shimeSpan, shimeY + 0.05 * S, shimeZ],
      [-shimeSpan * 0.5, shimeY - 0.04 * S, shimeZ + 0.02 * S],
      [0, shimeY - 0.08 * S, shimeZ + 0.03 * S],
      [shimeSpan * 0.5, shimeY - 0.04 * S, shimeZ + 0.02 * S],
      [shimeSpan, shimeY + 0.05 * S, shimeZ]
    ];
    const shimeGeo = makeTaperedTube(shimePts, [0.022 * S, 0.042 * S, 0.054 * S, 0.042 * S, 0.022 * S], 18, 10);
    const shimeMesh = markNamedPart(makeMesh('shrine_shimenawa_rope', shimeGeo, matRope));
    animGroup.add(shimeMesh);
    shimeGeo.dispose();

    const shidePts = [
      [-0.018 * S, 0],
      [0.018 * S, 0],
      [0.028 * S, -0.055 * S],
      [0.005 * S, -0.062 * S],
      [0.026 * S, -0.115 * S],
      [-0.008 * S, -0.125 * S],
      [-0.026 * S, -0.072 * S],
      [-0.004 * S, -0.065 * S]
    ];
    const shideGeo = makeBeveledExtrude(shidePts, 0.008 * S, 0.002 * S, { axis: 'z' });
    for (const [si, sx, sy] of [
      [1, -shimeSpan * 0.42, shimeY - 0.03 * S],
      [2, 0, shimeY - 0.07 * S],
      [3, shimeSpan * 0.42, shimeY - 0.03 * S]
    ]) {
      const shide = makeMesh(`shrine_shide_${si}`, shideGeo, matPaper);
      shide.position.set(sx, sy, shimeZ + 0.032 * S);
      animGroup.add(shide);
    }
    shideGeo.dispose();

    roofTopY = L.eaveBaseY + L.pitchH + 0.14 * S;
  }

  // 6. Hero Asymmetric Accent A (+X Front Corner): Hanging Paper Chochin Lantern Stand
  const lanternPostX = L.deckW * 0.5 - 0.18 * S;
  const lanternPostZ = L.deckD * 0.5 - 0.18 * S;
  const lanternPostH = 0.96 * S;
  const lanternPost = markNamedPart(makeMesh(
    'chochin_lantern_post',
    bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, lanternPostH, 0.068 * S, 0.014 * S, 1, 2.5)),
    matDarkWood
  ));
  lanternPost.position.set(lanternPostX, L.deckTopY + lanternPostH * 0.5 - 0.01 * S, lanternPostZ);
  animGroup.add(lanternPost);

  const armEndX = lanternPostX - 0.19 * S;
  const armY = L.deckTopY + lanternPostH - 0.08 * S;
  makeStrutBetween('chochin_lantern_arm', [lanternPostX, armY, lanternPostZ], [armEndX - 0.03 * S, armY, lanternPostZ], 0.022 * S, matDarkWood, { parent: animGroup, embed: 0.02 * S });
  makeStrutBetween('chochin_lantern_brace', [lanternPostX, armY - 0.16 * S, lanternPostZ], [armEndX + 0.06 * S, armY, lanternPostZ], 0.016 * S, matDarkWood, { parent: animGroup, embed: 0.02 * S });

  const rLantern = 0.105 * S;
  const lanternH = 0.24 * S;
  const lanternCenterY = armY - 0.19 * S;
  makeStrutBetween('chochin_hanger_cord', [armEndX, armY, lanternPostZ], [armEndX, lanternCenterY + lanternH * 0.5, lanternPostZ], 0.008 * S, matBrass, { parent: animGroup, embed: 0.012 * S });

  const lanternProfile = [
    [0, -lanternH * 0.5],
    [rLantern * 0.56, -lanternH * 0.5],
    [rLantern * 0.92, -lanternH * 0.30],
    [rLantern, 0],
    [rLantern * 0.92, lanternH * 0.30],
    [rLantern * 0.56, lanternH * 0.5],
    [0, lanternH * 0.5]
  ];
  const lanternBody = markNamedPart(makeMesh('chochin_lantern_body', makeLatheProfile(lanternProfile, 16, null, 45), matGlow, false));
  lanternBody.position.set(armEndX, lanternCenterY, lanternPostZ);
  animGroup.add(lanternBody);

  const capGeo = new THREE.CylinderGeometry(rLantern * 0.58, rLantern * 0.58, 0.026 * S, 14);
  for (const [ci, cy] of [['top', lanternCenterY + lanternH * 0.5], ['bot', lanternCenterY - lanternH * 0.5]]) {
    const cap = makeMesh(`chochin_cap_${ci}`, capGeo, matDarkWood);
    cap.position.set(armEndX, cy, lanternPostZ);
    animGroup.add(cap);
  }
  capGeo.dispose();

  // 7. Hero Asymmetric Accent B (-X Front Corner): Sanbo Offering Tray, Tokkuri Flask, Masu Cup & Pine Sprig
  const trayX = -(L.deckW * 0.5 - 0.26 * S);
  const trayZ = L.deckD * 0.5 - 0.20 * S;
  const trayPedH = 0.11 * S;
  const trayPed = makeMesh('sanbo_tray_pedestal', makeRoundedBox(0.14 * S, trayPedH, 0.14 * S, 0.016 * S, 1, 2.5, 0.86), matLacquer);
  trayPed.position.set(trayX, L.deckTopY + trayPedH * 0.5 - 0.006 * S, trayZ);
  animGroup.add(trayPed);

  const trayTopY = L.deckTopY + trayPedH + 0.022 * S;
  const trayBoard = markNamedPart(makeMesh('sanbo_tray_top', bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.032 * S, 0.24 * S, 0.010 * S, 1, 2.6)), matLacquer));
  trayBoard.position.set(trayX, trayTopY - 0.016 * S, trayZ);
  animGroup.add(trayBoard);

  const rFlask = 0.044 * S;
  const flaskH = 0.16 * S;
  const flaskProfile = [
    [0, 0],
    [rFlask * 0.72, 0],
    [rFlask, flaskH * 0.36],
    [rFlask * 0.85, flaskH * 0.62],
    [rFlask * 0.34, flaskH * 0.78],
    [rFlask * 0.44, flaskH],
    [0, flaskH]
  ];
  const flaskMesh = markNamedPart(makeMesh('sake_tokkuri_flask', makeLatheProfile(flaskProfile, 14, null, 45), matCeramic));
  flaskMesh.position.set(trayX - 0.045 * S, trayTopY - 0.004 * S, trayZ - 0.015 * S);
  animGroup.add(flaskMesh);

  const masuCup = makeMesh('sake_masu_cup', bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.052 * S, 0.068 * S, 0.008 * S, 1, 2.6)), matTimber);
  masuCup.position.set(trayX + 0.055 * S, trayTopY + 0.022 * S, trayZ + 0.025 * S);
  masuCup.rotation.y = 0.24;
  animGroup.add(masuCup);

  const pineGeo = makeSmoothBlob(0.11 * S, { wSeg: 10, hSeg: 8, amp: 0.14, freq: 3.2, scaleX: 1.25, scaleY: 0.72, scaleZ: 1.15, seed: 11 });
  for (const [pi, px, py, pz, ps] of [
    [1, trayX - 0.13 * S, L.deckTopY + 0.06 * S, trayZ - 0.15 * S, 1.0],
    [2, trayX - 0.07 * S, L.deckTopY + 0.11 * S, trayZ - 0.18 * S, 0.78]
  ]) {
    const pine = makeMesh(`shrine_pine_tuft_${pi}`, pineGeo, matPine);
    pine.position.set(px, py, pz);
    pine.scale.setScalar(ps);
    animGroup.add(pine);
  }
  pineGeo.dispose();

  // 8. Sockets & Analytical Colliders
  addSocket('front_entry', animGroup, [0, L.plinthH, L.plinthD * 0.5 + 0.15 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('roof_mount', animGroup, [0, roofTopY, L.barrelZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [trayX, trayTopY, trayZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_sake_pyramid_main',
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