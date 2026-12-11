// Asset: taiko_war_drum | Pack: feudal_japan | OpenPoly3D V1.0 Recipe
// Hero Feudal Japan O-daiko war drum on sculpted timber yagura stand with brass byo tacks, mitsudomoe drumhead decals, bachi rack, skinned nobori banner, and chochin lantern.
// Zero-dependency modular recipe compiled via scripts/pack.mjs.

export const meta = {
  id: 'taiko_war_drum',
  name: 'Taiko War Drum',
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
  affordances: ['placeable_floor', 'night_lantern', 'customizable_colorway', 'equippable_sockets'],
  sceneTags: ['feudal_japan', 'taiko', 'war_drum', 'samurai', 'battlefield', 'shrine', 'diorama', 'vinyl_chibi'],
  region: ['east_asia'],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Front ceremonial standing point facing the +Z drumhead',
    roof_mount: 'Top crown of the taiko barrel for status effects or ceremonial ornaments',
    slot_1: 'Side timber rack holding drumsticks or battlefield tools'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'shogun_crimson',
      options: ['shogun_crimson', 'keyaki_natural', 'obsidian_clan']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    drumDiameter: {
      type: 'number',
      group: 'proportion',
      default: 1.12,
      min: 0.85,
      max: 1.40,
      step: 0.05
    },
    hasBannerAndLantern: {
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
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Shogun War Taiko',
      values: { colorway: 'shogun_crimson', accentColor: '', drumDiameter: 1.12, hasBannerAndLantern: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Field Drum',
      values: { colorway: 'keyaki_natural', accentColor: '', drumDiameter: 0.85, hasBannerAndLantern: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand O-Daiko Citadel',
      values: { colorway: 'shogun_crimson', accentColor: '', drumDiameter: 1.40, hasBannerAndLantern: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Siege Beacon',
      values: { colorway: 'obsidian_clan', accentColor: '#FF9E2C', drumDiameter: 1.15, hasBannerAndLantern: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Shrine Taiko',
      values: { colorway: 'keyaki_natural', accentColor: '#C93B4B', drumDiameter: 1.25, hasBannerAndLantern: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'samurai_war_banner',
    'torii_shrine_gate',
    'stone_ishidoro_lantern',
    'katana_weapon_rack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, lodSeg,
    inferWorldTerrainRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeSubdividedSheet, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    bindAutoSkinByAxis, registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['shogun_crimson', 'keyaki_natural', 'obsidian_clan'], 'shogun_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const drumDiameter = clamp(options.drumDiameter, 0.85, 1.40, 1.12);
  const hasBannerAndLantern = options.hasBannerAndLantern !== undefined ? Boolean(options.hasBannerAndLantern) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, drumDiameter, hasBannerAndLantern, nightMode, scale: scaleVal
  });

  const roleProfile = inferWorldTerrainRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    shogun_crimson: {
      barrel: '#8C3B28', stand: '#3B251B', lacquer: '#B82E3A', rawhide: '#F0DEC0',
      brass: '#D8A748', iron: '#353B44', stone: '#767E8A', cloth: '#C93B4B', glow: '#FF9E2C', crest: '#1F1B1A'
    },
    keyaki_natural: {
      barrel: '#9C6638', stand: '#664024', lacquer: '#A83832', rawhide: '#F4E6CC',
      brass: '#D4A24C', iron: '#3E454E', stone: '#80868F', cloth: '#2F5E8E', glow: '#FFAE38', crest: '#241E1C'
    },
    obsidian_clan: {
      barrel: '#3A2E2B', stand: '#262930', lacquer: '#9E2A3B', rawhide: '#E8D5B5',
      brass: '#E0B24C', iron: '#2A3038', stone: '#5F6672', cloth: '#8E2842', glow: '#FF9E2C', crest: '#1A1718'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.shogun_crimson;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rHead = drumDiameter * 0.5 * S;
  const rBelly = rHead * 1.16;
  const drumLen = drumDiameter * 0.90 * S;
  const halfLen = drumLen * 0.5;
  const headThick = 0.038 * S;

  const plinthH = 0.16 * S;
  const deckH = 0.06 * S;
  const deckTopY = plinthH + deckH - 0.012 * S;
  const plinthW = Math.max(2.15 * S, rBelly * 3.18);
  const plinthD = Math.max(1.70 * S, drumLen + 0.72 * S);

  const skidW = 0.13 * S;
  const skidH = 0.12 * S;
  const skidLen = drumLen + 0.36 * S;
  const skidX = rBelly * 0.72;
  const drumCenterY = deckTopY + skidH + rBelly * 1.08;
  const cradleY = drumCenterY - rBelly * 0.42;
  const cradleX = rBelly * 0.76;

  const bannerX = -plinthW * 0.40;
  const bannerZ = -plinthD * 0.34;
  const bannerPoleH = drumCenterY + rBelly + 0.82 * S - deckTopY;
  const lanternPostX = plinthW * 0.38;
  const lanternPostZ = plinthD * 0.30;
  const lanternPostH = drumCenterY + rBelly * 0.62 - deckTopY;
  const andonX = -plinthW * 0.36;
  const andonZ = plinthD * 0.33;

  const L = strictLayout({
    S, rHead, rBelly, drumLen, halfLen, headThick,
    plinthH, deckH, deckTopY, plinthW, plinthD,
    skidW, skidH, skidLen, skidX, drumCenterY, cradleY, cradleX,
    bannerX, bannerZ, bannerPoleH, lanternPostX, lanternPostZ, lanternPostH,
    andonX, andonZ
  });

  const smoothVal = roleProfile.smoothness || 2.4;

  const matStone = makeMat('mat_taiko_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: 'subtle'
  });
  const matBarrel = makeMat('mat_taiko_barrel', 'wood_natural', {
    color: pal.barrel, roughness: 0.66, metalness: 0.03, weathering: 'subtle'
  });
  const matStand = makeMat('mat_taiko_stand', 'wood_natural', {
    color: pal.stand, roughness: 0.72, metalness: 0.02
  });
  const matLacquer = makeMat('mat_taiko_lacquer', 'secondary_trim', {
    color: pal.lacquer, roughness: 0.42, metalness: 0.06
  });
  const matRawhide = makeMat('mat_taiko_rawhide', 'primary_surface', {
    color: pal.rawhide, roughness: 0.78, metalness: 0.02, microKind: 'leather'
  });
  const matBrass = makeMat('mat_taiko_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_taiko_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matCloth = makeMat('mat_taiko_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide
  });
  const matBachi = makeMat('mat_taiko_bachi_wood', 'wood_natural', {
    color: '#D8B480', roughness: 0.70, metalness: 0.02
  });
  const matLanternGlow = makeMat('mat_taiko_lantern_glow', 'emissive_core', {
    color: glowHex, roughness: 0.28, metalness: 0.04,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.20,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.shogun_crimson;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_taiko_stone) matByName.mat_taiko_stone.color.set(p.stone);
    if (matByName.mat_taiko_barrel) matByName.mat_taiko_barrel.color.set(p.barrel);
    if (matByName.mat_taiko_stand) matByName.mat_taiko_stand.color.set(p.stand);
    if (matByName.mat_taiko_lacquer) matByName.mat_taiko_lacquer.color.set(p.lacquer);
    if (matByName.mat_taiko_rawhide) matByName.mat_taiko_rawhide.color.set(p.rawhide);
    if (matByName.mat_taiko_brass) matByName.mat_taiko_brass.color.set(p.brass);
    if (matByName.mat_taiko_iron) matByName.mat_taiko_iron.color.set(p.iron);
    if (matByName.mat_taiko_cloth) matByName.mat_taiko_cloth.color.set(p.cloth);
    if (matByName.mat_taiko_lantern_glow) {
      matByName.mat_taiko_lantern_glow.color.set(gHex);
      setDayEmissive(matByName.mat_taiko_lantern_glow, gHex, 0.20);
      setNightEmissive(matByName.mat_taiko_lantern_glow, gHex, 1.55);
    }
  });

  // 1. Stepped Stone & Timber Plinth
  const plinthGeo = makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.055 * S, 2, smoothVal, 0.96);
  const plinthMesh = markNamedPart(makeMesh('taiko_stone_plinth', plinthGeo, matStone));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const deckGeo = makeRoundedBox(L.plinthW - 0.16 * S, L.deckH, L.plinthD - 0.16 * S, 0.028 * S, 2, smoothVal);
  const deckMesh = markNamedPart(makeMesh('taiko_timber_deck', deckGeo, matStand));
  deckMesh.position.set(0, L.plinthH + L.deckH * 0.5 - 0.012 * S, 0);
  animGroup.add(deckMesh);
  deckGeo.dispose();

  const cornerBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.055 * S, 0.14 * S, 0.014 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const cb = makeMesh(`plinth_corner_cap_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerBlockGeo, matIron);
      cb.position.set(sx * (L.plinthW * 0.5 - 0.16 * S), L.deckTopY + 0.018 * S, sz * (L.plinthD * 0.5 - 0.16 * S));
      animGroup.add(cb);
    }
  }
  cornerBlockGeo.dispose();

  // 2. Sculpted Timber Yagura Stand (Curved Sori Skids + Braced Cradle + Crossbeams)
  const halfSkid = L.skidLen * 0.5;
  const skidPts = [
    [-halfSkid, 0.025 * S],
    [-halfSkid + 0.08 * S, 0],
    [halfSkid - 0.08 * S, 0],
    [halfSkid, 0.025 * S],
    [halfSkid + 0.055 * S, L.skidH + 0.055 * S],
    [halfSkid - 0.03 * S, L.skidH + 0.065 * S],
    [halfSkid - 0.11 * S, L.skidH],
    [-halfSkid + 0.11 * S, L.skidH],
    [-halfSkid + 0.03 * S, L.skidH + 0.065 * S],
    [-halfSkid - 0.055 * S, L.skidH + 0.055 * S]
  ];
  const skidGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(skidPts, L.skidW, 0.014 * S, {
    axis: 'x', cornerRadius: 0.016 * S, bevelSegments: 2
  }));
  const capEndGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.065 * S, 0.105 * S, 0.105 * S, 0.014 * S, 1, 2.8));
  const cradleRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.11 * S, L.drumLen * 0.64, 0.022 * S, 2, 2.5));

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const skid = markNamedPart(makeMesh(`yagura_skid_${tag}`, skidGeo, matStand));
    skid.position.set(sx * L.skidX, L.deckTopY - 0.008 * S, 0);
    animGroup.add(skid);

    for (const sz of [-1, 1]) {
      const zTag = sz > 0 ? 'f' : 'b';
      makeStrutBetween(
        `yagura_strut_${tag}_${zTag}`,
        [sx * L.skidX, L.deckTopY + L.skidH * 0.65, sz * L.skidLen * 0.34],
        [sx * L.cradleX, L.cradleY, sz * L.drumLen * 0.24],
        [0.054 * S, 0.048 * S],
        matStand,
        { parent: animGroup, embed: 0.024 * S, radialSeg: 8 }
      );
      makeStrutBetween(
        `yagura_brace_${tag}_${zTag}`,
        [sx * L.skidX, L.deckTopY + L.skidH * 0.72, sz * L.skidLen * 0.10],
        [sx * L.cradleX, L.cradleY - 0.04 * S, sz * L.drumLen * 0.22],
        [0.036 * S, 0.034 * S],
        matLacquer,
        { parent: animGroup, embed: 0.020 * S, radialSeg: 8 }
      );
    }

    const cradleRail = markNamedPart(makeMesh(`yagura_cradle_rail_${tag}`, cradleRailGeo, matLacquer));
    cradleRail.position.set(sx * L.cradleX, L.cradleY, 0);
    cradleRail.rotation.z = sx * 0.44;
    animGroup.add(cradleRail);
  }
  skidGeo.dispose();
  cradleRailGeo.dispose();

  const crossBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.skidX * 2 + 0.24 * S, 0.095 * S, 0.095 * S, 0.016 * S, 2, 2.6));
  for (const sz of [-1, 1]) {
    const zTag = sz > 0 ? 'f' : 'b';
    const cz = sz * L.skidLen * 0.28;
    const beam = markNamedPart(makeMesh(`yagura_crossbeam_${zTag}`, crossBeamGeo, matStand));
    beam.position.set(0, L.deckTopY + L.skidH * 0.82, cz);
    animGroup.add(beam);

    for (const sx of [-1, 1]) {
      const cap = makeMesh(`yagura_beam_cap_${sx > 0 ? 'l' : 'r'}_${zTag}`, capEndGeo, matBrass);
      cap.position.set(sx * (L.skidX + 0.12 * S), L.deckTopY + L.skidH * 0.82, cz);
      animGroup.add(cap);
    }
  }
  crossBeamGeo.dispose();
  capEndGeo.dispose();

  // Front Clan Nameplate Plaque with East Asian Wadang Motif
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.16 * S, 0.045 * S, 0.012 * S, 1, 2.8));
  const frontPlaque = markNamedPart(makeMesh('yagura_front_plaque', plaqueGeo, matLacquer));
  frontPlaque.position.set(0, L.deckTopY + L.skidH * 0.82, L.skidLen * 0.28 + 0.062 * S);
  animGroup.add(frontPlaque);
  plaqueGeo.dispose();

  const matWadangDecal = makeCanvasDecal('mat_taiko_wadang_plaque', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'east_asian_wadang', {
      bgColor: pal.lacquer, primaryColor: pal.brass, accentColor: '#FFF6E5'
    });
  }, { width: 256, height: 256, roughness: 0.36, metalness: 0.22 });
  mountSurfaceDecal('yagura_front_motif', frontPlaque, matWadangDecal, [0.13 * S, 0.13 * S], {
    face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // 3. Hero Taiko Barrel Body (Watertight Convex Lathe Profile along Z)
  const barrelPairs = [[0, -L.halfLen]];
  const profileSteps = 12;
  for (let i = 0; i <= profileSteps; i++) {
    const t = i / profileSteps;
    const y = -L.halfLen + t * L.drumLen;
    const arch = Math.sin(t * Math.PI);
    const r = L.rHead * 0.985 + (L.rBelly - L.rHead * 0.985) * Math.pow(arch, 0.72);
    barrelPairs.push([r, y]);
  }
  barrelPairs.push([0, L.halfLen]);

  const barrelGeo = makeLatheProfile(barrelPairs, lodSeg(26, 16), null, 42);
  const barrelMesh = markNamedPart(makeMesh('taiko_drum_barrel', barrelGeo, matBarrel));
  barrelMesh.position.set(0, L.drumCenterY, 0);
  barrelMesh.rotation.x = Math.PI * 0.5;
  animGroup.add(barrelMesh);
  barrelGeo.dispose();

  // Decorative Lacquered Center Belly Band
  const bandPairs = [
    [L.rBelly - 0.012 * S, -0.048 * S],
    [L.rBelly + 0.012 * S, -0.042 * S],
    [L.rBelly + 0.016 * S, 0],
    [L.rBelly + 0.012 * S, 0.042 * S],
    [L.rBelly - 0.012 * S, 0.048 * S]
  ];
  const bellyBandGeo = makeLatheProfile(bandPairs, lodSeg(26, 16), null, 35);
  const bellyBand = makeMesh('taiko_belly_band', bellyBandGeo, matLacquer);
  bellyBand.position.set(0, L.drumCenterY, 0);
  bellyBand.rotation.x = Math.PI * 0.5;
  animGroup.add(bellyBand);
  bellyBandGeo.dispose();

  // 4. Stretched Rawhide Drumheads (+Z Front & -Z Back) + Mitsudomoe Crest Decals
  const headPairs = [
    [0, 0],
    [L.rHead * 1.02, 0],
    [L.rHead * 1.032, L.headThick * 0.45],
    [L.rHead * 0.995, L.headThick],
    [0, L.headThick]
  ];
  const headGeo = makeLatheProfile(headPairs, lodSeg(26, 16), null, 38);
  const headFront = markNamedPart(makeMesh('taiko_head_front', headGeo, matRawhide));
  headFront.position.set(0, L.drumCenterY, L.halfLen - 0.014 * S);
  headFront.rotation.x = Math.PI * 0.5;
  animGroup.add(headFront);

  const headBack = markNamedPart(makeMesh('taiko_head_back', headGeo, matRawhide));
  headBack.position.set(0, L.drumCenterY, -(L.halfLen - 0.014 * S));
  headBack.rotation.x = -Math.PI * 0.5;
  animGroup.add(headBack);
  headGeo.dispose();

  const matTomoeDecal = makeCanvasDecal('mat_taiko_mitsudomoe', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rOuter = w * 0.46;

    ctx2d.fillStyle = pal.rawhide;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = pal.lacquer;
    ctx2d.lineWidth = w * 0.036;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = w * 0.016;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter * 0.88, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.strokeStyle = pal.crest;
    ctx2d.lineWidth = w * 0.012;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter * 0.72, 0, Math.PI * 2);
    ctx2d.stroke();

    // Classic Mitsudomoe (3 swirling commas)
    const rOrb = rOuter * 0.25;
    const rDot = rOuter * 0.19;
    ctx2d.fillStyle = pal.crest;
    for (let k = 0; k < 3; k++) {
      const ang = (k * Math.PI * 2) / 3 - Math.PI * 0.5;
      ctx2d.save();
      ctx2d.translate(cx, cy);
      ctx2d.rotate(ang);
      ctx2d.beginPath();
      ctx2d.arc(0, -rOrb, rDot, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.beginPath();
      ctx2d.moveTo(rDot * 0.82, -rOrb);
      ctx2d.quadraticCurveTo(rOuter * 0.62, -rOrb * 0.25, rOuter * 0.34, rOuter * 0.44);
      ctx2d.quadraticCurveTo(rOuter * 0.38, rOuter * 0.04, 0, -rOrb + rDot * 0.65);
      ctx2d.closePath();
      ctx2d.fill();
      ctx2d.restore();
    }

    ctx2d.fillStyle = pal.rawhide;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter * 0.085, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 512, height: 512, clipCircle: true, roughness: 0.72, metalness: 0.04 });

  const decalDiam = L.rHead * 1.66;
  mountSurfaceDecal('taiko_tomoe_front', headFront, matTomoeDecal, [decalDiam, decalDiam], {
    face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
  });
  mountSurfaceDecal('taiko_tomoe_back', headBack, matTomoeDecal, [decalDiam, decalDiam], {
    face: '-z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // 5. Double Staggered Brass Tack Rings (Byo) on Both Drumhead Rims
  const rTack = 0.017 * S;
  const tackGeo = new THREE.SphereGeometry(rTack, 6, 5);
  const tackCount = 14;
  for (const sz of [-1, 1]) {
    const zTag = sz > 0 ? 'f' : 'b';
    for (let row = 0; row < 2; row++) {
      const zOff = sz * (L.halfLen - (0.042 + row * 0.048) * S);
      const tNorm = (zOff + L.halfLen) / L.drumLen;
      const arch = Math.sin(tNorm * Math.PI);
      const rRing = L.rHead * 0.985 + (L.rBelly - L.rHead * 0.985) * Math.pow(arch, 0.72);
      const phase = row * (Math.PI / tackCount);
      for (let i = 0; i < tackCount; i++) {
        const ang = (i / tackCount) * Math.PI * 2 + phase;
        const tack = makeMesh(`taiko_byo_${zTag}_${row}_${i}`, tackGeo, matBrass, false);
        tack.position.set(Math.cos(ang) * (rRing + rTack * 0.35), L.drumCenterY + Math.sin(ang) * (rRing + rTack * 0.35), zOff);
        animGroup.add(tack);
      }
    }
  }
  tackGeo.dispose();

  // 6. Side Carrying Rings (Kan), Scalloped Backplates (Kanza) & Silk Tassels (Fusa)
  const kanPlateGeo = bakeConvexEdgeHighlight(new THREE.CylinderGeometry(0.072 * S, 0.082 * S, 0.026 * S, 8));
  const rRingKan = 0.068 * S;
  const kanRingGeo = new THREE.TorusGeometry(rRingKan, 0.014 * S, 8, 16);
  const tasselGeo = makeLatheProfile([
    [0, 0],
    [0.016 * S, 0.006 * S],
    [0.026 * S, 0.028 * S],
    [0.015 * S, 0.048 * S],
    [0.024 * S, 0.072 * S],
    [0.038 * S, 0.155 * S],
    [0, 0.165 * S]
  ], 10);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const plate = markNamedPart(makeMesh(`taiko_kanza_plate_${tag}`, kanPlateGeo, matBrass));
    plate.position.set(sx * (L.rBelly + 0.004 * S), L.drumCenterY, 0);
    plate.rotation.z = Math.PI * 0.5;
    animGroup.add(plate);

    const ring = makeMesh(`taiko_kan_ring_${tag}`, kanRingGeo, matBrass);
    ring.position.set(sx * (L.rBelly + 0.024 * S), L.drumCenterY - rRingKan * 0.78, 0);
    ring.rotation.y = Math.PI * 0.5;
    animGroup.add(ring);

    const tassel = makeMesh(`taiko_fusa_tassel_${tag}`, tasselGeo, matCloth);
    tassel.position.set(sx * (L.rBelly + 0.026 * S), L.drumCenterY - rRingKan * 1.65, 0);
    tassel.rotation.x = Math.PI;
    animGroup.add(tassel);
  }
  kanPlateGeo.dispose();
  kanRingGeo.dispose();
  tasselGeo.dispose();

  // 7. Hero Asymmetry #1: Side Bachi Drumstick Rack (+X Side)
  const rackX = L.skidX + 0.11 * S;
  const rackY = L.deckTopY + L.skidH + 0.22 * S;
  const rackHookGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.042 * S, 0.055 * S, 0.010 * S, 1, 2.8));
  for (const sz of [-1, 1]) {
    const hook = makeMesh(`bachi_rack_arm_${sz > 0 ? 'f' : 'b'}`, rackHookGeo, matStand);
    hook.position.set(rackX, rackY, sz * 0.16 * S);
    animGroup.add(hook);
  }
  rackHookGeo.dispose();

  const bachiLen = 0.48 * S;
  const rBachiBase = 0.015 * S;
  const rBachiTip = 0.021 * S;
  const bachiGeo = makeLatheProfile([
    [0, -bachiLen * 0.5],
    [rBachiBase, -bachiLen * 0.48],
    [rBachiBase * 1.12, 0],
    [rBachiTip, bachiLen * 0.46],
    [rBachiTip * 0.55, bachiLen * 0.5],
    [0, bachiLen * 0.5]
  ], 10);
  const gripWrapGeo = new THREE.CylinderGeometry(rBachiBase * 1.18, rBachiBase * 1.14, 0.12 * S, 10);

  for (const [bi, dx, dy, tiltZ] of [[1, 0.024 * S, 0.026 * S, 0.04], [2, 0.058 * S, 0.028 * S, -0.03]]) {
    const stick = markNamedPart(makeMesh(`taiko_bachi_${bi}`, bachiGeo, matBachi));
    stick.position.set(rackX + dx, rackY + dy, (rand() - 0.5) * 0.02 * S);
    stick.rotation.set(Math.PI * 0.5 + (rand() - 0.5) * 0.04, 0, tiltZ);
    animGroup.add(stick);

    const wrap = makeMesh(`taiko_bachi_wrap_${bi}`, gripWrapGeo, matCloth);
    wrap.position.set(rackX + dx, rackY + dy, -bachiLen * 0.28);
    wrap.rotation.set(Math.PI * 0.5, 0, tiltZ);
    animGroup.add(wrap);
  }
  bachiGeo.dispose();
  gripWrapGeo.dispose();

  // 8. Grounded Mini Andon Corner Lantern (Always Present for Night Mode Across All Presets)
  const andonBase = makeMesh('taiko_andon_base', bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.045 * S, 0.20 * S, 0.010 * S, 1, 2.8)), matStand);
  andonBase.position.set(L.andonX, L.deckTopY + 0.016 * S, L.andonZ);
  animGroup.add(andonBase);

  const andonCore = markNamedPart(makeMesh('taiko_andon_core', makeRoundedBox(0.13 * S, 0.20 * S, 0.13 * S, 0.014 * S, 1, 2.6), matLanternGlow, false));
  andonCore.position.set(L.andonX, L.deckTopY + 0.135 * S, L.andonZ);
  animGroup.add(andonCore);

  const andonPostGeo = makeRoundedBox(0.022 * S, 0.24 * S, 0.022 * S, 0.005 * S, 1, 2.8);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const ap = makeMesh(`taiko_andon_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, andonPostGeo, matStand);
      ap.position.set(L.andonX + sx * 0.072 * S, L.deckTopY + 0.14 * S, L.andonZ + sz * 0.072 * S);
      animGroup.add(ap);
    }
  }
  andonPostGeo.dispose();

  const andonCap = makeMesh('taiko_andon_cap', bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.042 * S, 0.22 * S, 0.012 * S, 1, 2.6, 0.72)), matIron);
  andonCap.position.set(L.andonX, L.deckTopY + 0.27 * S, L.andonZ);
  animGroup.add(andonCap);

  // 9. Hero Asymmetry #2 (Structure Toggle): Skinned Nobori War Banner & Hanging Chochin Lantern
  if (hasBannerAndLantern) {
    const rPole = 0.024 * S;
    const poleCollar = makeMesh('nobori_pole_collar', bakeConvexEdgeHighlight(new THREE.CylinderGeometry(0.055 * S, 0.068 * S, 0.09 * S, 8)), matBrass);
    poleCollar.position.set(L.bannerX, L.deckTopY + 0.04 * S, L.bannerZ);
    animGroup.add(poleCollar);

    const poleTopY = L.deckTopY + L.bannerPoleH;
    makeStrutBetween('nobori_pole', [L.bannerX, L.deckTopY, L.bannerZ], [L.bannerX, poleTopY, L.bannerZ], [rPole * 1.15, rPole * 0.85], matStand, {
      parent: animGroup, embed: 0.02 * S, radialSeg: 10
    });

    const poleFinial = makeMesh('nobori_finial', bakeConvexEdgeHighlight(new THREE.OctahedronGeometry(0.052 * S, 0)), matBrass);
    poleFinial.position.set(L.bannerX, poleTopY + 0.042 * S, L.bannerZ);
    animGroup.add(poleFinial);

    const bannerW = 0.44 * S;
    const bannerH = 1.28 * S;
    const crossBarY = poleTopY - 0.08 * S;
    makeStrutBetween('nobori_crossbar', [L.bannerX, crossBarY, L.bannerZ], [L.bannerX, crossBarY, L.bannerZ + bannerW + 0.06 * S], rPole * 0.75, matStand, {
      parent: animGroup, embed: 0.02 * S, radialSeg: 8
    });

    const flagGeo = makeSubdividedSheet(bannerW, bannerH, 0.014 * S, {
      segX: 6, segY: 12, topWidthRatio: 1.0, bottomWidthRatio: 0.94,
      curveZ: 0.045 * S, slopeZ: 0.03 * S, wrapCurvX: 0.25, pleatAmp: 0.012 * S, pleatCount: 2, centered: false
    });
    flagGeo.rotateY(Math.PI * 0.5);
    const flagRes = bindAutoSkinByAxis('nobori_war_banner', flagGeo, matCloth, {
      boneCount: 3, bonePrefix: 'flag', axis: 'y', invert: true, pinRoot: true, parent: animGroup, shadow: true
    });
    flagRes.group.position.set(L.bannerX, crossBarY - 0.012 * S, L.bannerZ + bannerW * 0.5 + 0.02 * S);
    if (flagRes.mesh) flagRes.mesh.receiveShadow = false;
    flagGeo.dispose();

    // Hanging Chochin Paper Lantern on +X Front Corner
    const lCollar = makeMesh('chochin_post_collar', bakeConvexEdgeHighlight(new THREE.CylinderGeometry(0.052 * S, 0.064 * S, 0.08 * S, 8)), matIron);
    lCollar.position.set(L.lanternPostX, L.deckTopY + 0.036 * S, L.lanternPostZ);
    animGroup.add(lCollar);

    const postTopY = L.deckTopY + L.lanternPostH;
    makeStrutBetween('chochin_post', [L.lanternPostX, L.deckTopY, L.lanternPostZ], [L.lanternPostX, postTopY, L.lanternPostZ], [0.034 * S, 0.026 * S], matStand, {
      parent: animGroup, embed: 0.02 * S, radialSeg: 8
    });

    const armTipX = L.lanternPostX - 0.22 * S;
    const armTipZ = L.lanternPostZ + 0.14 * S;
    makeStrutBetween('chochin_hook_arm', [L.lanternPostX, postTopY - 0.04 * S, L.lanternPostZ], [armTipX, postTopY + 0.06 * S, armTipZ], 0.018 * S, matIron, {
      parent: animGroup, embed: 0.02 * S, radialSeg: 8
    });

    const rLantern = 0.125 * S;
    const lanternH = 0.30 * S;
    const lanternTopY = postTopY - 0.10 * S;
    makeStrutBetween('chochin_chain', [armTipX, postTopY + 0.06 * S, armTipZ], [armTipX, lanternTopY, armTipZ], 0.009 * S, matIron, {
      parent: animGroup, embed: 0.015 * S, radialSeg: 6
    });

    const lanternBodyGeo = makeLatheProfile([
      [0, -lanternH * 0.5],
      [rLantern * 0.55, -lanternH * 0.48],
      [rLantern * 0.92, -lanternH * 0.28],
      [rLantern, 0],
      [rLantern * 0.92, lanternH * 0.28],
      [rLantern * 0.55, lanternH * 0.48],
      [0, lanternH * 0.5]
    ], lodSeg(16, 12), null, 32);
    const lanternBody = markNamedPart(makeMesh('chochin_lantern_body', lanternBodyGeo, matLanternGlow, false));
    lanternBody.position.set(armTipX, lanternTopY - lanternH * 0.5, armTipZ);
    animGroup.add(lanternBody);
    lanternBodyGeo.dispose();

    const lanternCapGeo = bakeConvexEdgeHighlight(new THREE.CylinderGeometry(rLantern * 0.62, rLantern * 0.66, 0.036 * S, 12));
    for (const sy of [-1, 1]) {
      const cap = makeMesh(`chochin_cap_${sy > 0 ? 'top' : 'bot'}`, lanternCapGeo, matIron);
      cap.position.set(armTipX, lanternTopY - lanternH * 0.5 + sy * (lanternH * 0.49), armTipZ);
      animGroup.add(cap);
    }
    lanternCapGeo.dispose();
  }

  // 10. Sockets & Analytical Collider
  addSocket('front_entry', animGroup, [0, L.deckTopY, L.plinthD * 0.5 + 0.15 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('roof_mount', animGroup, [0, L.drumCenterY + L.rBelly + 0.02 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('slot_1', animGroup, [rackX + 0.04 * S, rackY + 0.03 * S, 0], [0, 0, 0], {
    accepts: ['tool', 'weapon_melee']
  });

  addAutoCollider(animGroup, {
    name: 'col_taiko_war_drum',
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