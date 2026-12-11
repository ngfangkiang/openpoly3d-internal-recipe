// Asset: halloween_pumpkin_arch | Pack: holiday | OpenPoly3D V1.0 Recipe
// Vinyl-chibi wrought-iron & stone Halloween archway with hinged twin gates, jack-o'-lanterns & hanging lanterns.
// Rig: hinge_mechanism (door_l_pivot, door_r_pivot) | Align: bottom-only | Front: +Z

export const meta = {
  id: 'halloween_pumpkin_arch',
  name: 'Halloween Pumpkin Gate Arch',
  pack: 'holiday',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 2.2,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_gate', 'night_lanterns', 'holiday_decor', 'customizable_colorway'],
  sceneTags: ['halloween', 'arch', 'gate', 'pumpkin', 'holiday', 'spooky', 'lantern', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center ground threshold under the archway for welcome mats or spooky VFX',
    top_stack: 'Crown apex of the archway for custom toppers or floating status signifiers',
    slot_1: 'Left stone pillar finial cap for lamps, skulls, or holiday props',
    slot_2: 'Right stone pillar finial cap for lamps, skulls, or holiday props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'midnight_harvest',
      options: ['midnight_harvest', 'witching_violet', 'haunted_moss']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    archWidth: {
      type: 'number',
      group: 'proportion',
      default: 2.8,
      min: 2.3,
      max: 3.4,
      step: 0.1
    },
    hasSpookyDecor: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.2,
      min: 0.0,
      max: 1.0,
      step: 0.1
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
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Midnight Harvest Arch',
      values: { colorway: 'midnight_harvest', accentColor: '', archWidth: 2.8, hasSpookyDecor: true, openAmount: 0.2, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Stone Gate',
      values: { colorway: 'haunted_moss', accentColor: '', archWidth: 2.3, hasSpookyDecor: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Witching Estate',
      values: { colorway: 'witching_violet', accentColor: '', archWidth: 3.4, hasSpookyDecor: true, openAmount: 0.7, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Lantern Lit Midnight',
      values: { colorway: 'witching_violet', accentColor: '#FF8C1A', archWidth: 2.9, hasSpookyDecor: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Bare Iron Arch',
      values: { colorway: 'midnight_harvest', accentColor: '#39FF88', archWidth: 3.1, hasSpookyDecor: false, openAmount: 0.5, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'carved_jack_o_lantern_cluster',
    'spooky_iron_graveyard_fence',
    'halloween_candy_cauldron',
    'haunted_hanging_lantern_post'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeFaceted,
    makeStrutBetween, bakeConvexEdgeHighlight, wrapRibbonOnSurface,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['midnight_harvest', 'witching_violet', 'haunted_moss'], 'midnight_harvest');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const archWidth = clamp(options.archWidth, 2.3, 3.4, 2.8);
  const hasSpookyDecor = options.hasSpookyDecor !== undefined ? Boolean(options.hasSpookyDecor) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.2);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, archWidth, hasSpookyDecor, openAmount, nightMode, scale: scaleVal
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
    midnight_harvest: { stone: '#6E7382', stoneDark: '#4D5260', iron: '#2C313C', brass: '#D8A24A', pumpkin: '#EC7322', stem: '#4B6E36', wood: '#5E3E27', glow: '#FF9E2C' },
    witching_violet:  { stone: '#635B76', stoneDark: '#443D56', iron: '#282534', brass: '#CFA052', pumpkin: '#E36B2C', stem: '#3D5B47', wood: '#4D3342', glow: '#B85CFF' },
    haunted_moss:     { stone: '#6A756B', stoneDark: '#49544C', iron: '#2C3533', brass: '#C79B4B', pumpkin: '#E07828', stem: '#3E6B3A', wood: '#52432D', glow: '#44F28A' }
  };
  const pal = PALETTES[colorway] || PALETTES.midnight_harvest;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const archW = archWidth * S;
  const pillarX = archW * 0.5;
  const plinthW = 0.78 * S;
  const plinthH = 0.24 * S;
  const plinthD = 0.78 * S;
  const collarW = 0.68 * S;
  const collarH = 0.14 * S;
  const collarD = 0.68 * S;
  const pillarW = 0.56 * S;
  const pillarH = 2.08 * S;
  const pillarD = 0.56 * S;
  const capW = 0.72 * S;
  const capH = 0.18 * S;
  const capD = 0.72 * S;
  const shaftBaseY = plinthH + collarH - 0.02 * S;
  const capBaseY = shaftBaseY + pillarH - 0.02 * S;
  const capTopY = capBaseY + capH;
  const archSpringY = capBaseY - 0.08 * S;
  const archRise = 1.02 * S;
  const archCrownY = archSpringY + archRise;
  const gateBotY = plinthH + 0.04 * S;
  const gateH = 1.56 * S;
  const gateClearSpan = archW - pillarW;
  const gateLeafW = gateClearSpan * 0.5 - 0.025 * S;
  const rPumpkin = 0.23 * S;
  const rLantern = 0.11 * S;
  const rRing = 0.12 * S;

  const L = strictLayout({
    S, archW, pillarX,
    plinthW, plinthH, plinthD,
    collarW, collarH, collarD,
    pillarW, pillarH, pillarD,
    capW, capH, capD,
    shaftBaseY, capBaseY, capTopY,
    archSpringY, archRise, archCrownY,
    gateBotY, gateH, gateClearSpan, gateLeafW,
    rPumpkin, rLantern, rRing
  });

  const smooth = clamp(roleProfile.smoothness, 2.25, 2.6, 2.42);
  const matStone = makeMat('mat_arch_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone' });
  const matStoneDark = makeMat('mat_arch_stone_dark', 'secondary_trim', { color: pal.stoneDark, roughness: 0.84, metalness: 0.03, microKind: 'stone' });
  const matIron = makeMat('mat_arch_iron', 'metal_hardware', { color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88 });
  const matBrass = makeMat('mat_arch_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92 });
  const matPumpkin = makeMat('mat_arch_pumpkin', 'primary_surface', { color: pal.pumpkin, roughness: 0.44, metalness: 0.04 });
  const matStem = makeMat('mat_arch_stem', 'wood_natural', { color: pal.stem, roughness: 0.72, metalness: 0.02, microKind: 'bark' });
  const matWood = makeMat('mat_arch_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.02, microKind: 'wood' });
  const matGlow = makeMat('mat_arch_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.midnight_harvest;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_arch_stone) matByName.mat_arch_stone.color.set(p.stone);
    if (matByName.mat_arch_stone_dark) matByName.mat_arch_stone_dark.color.set(p.stoneDark);
    if (matByName.mat_arch_iron) matByName.mat_arch_iron.color.set(p.iron);
    if (matByName.mat_arch_brass) matByName.mat_arch_brass.color.set(p.brass);
    if (matByName.mat_arch_pumpkin) matByName.mat_arch_pumpkin.color.set(p.pumpkin);
    if (matByName.mat_arch_stem) matByName.mat_arch_stem.color.set(p.stem);
    if (matByName.mat_arch_wood) matByName.mat_arch_wood.color.set(p.wood);
    if (matByName.mat_arch_glow) {
      matByName.mat_arch_glow.color.set(gHex);
      setDayEmissive(matByName.mat_arch_glow, gHex, 0.25);
      setNightEmissive(matByName.mat_arch_glow, gHex, 1.55);
    }
  });

  // ---- 1. Twin Stepped Gothic Stone Pillars (Left +X, Right -X) ----
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.045 * S, 2, smooth, 0.94));
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.collarW, L.collarH, L.collarD, 0.032 * S, 2, smooth, 0.95));
  const shaftGeo = makeRoundedBox(L.pillarW, L.pillarH, L.pillarD, 0.045 * S, 2, smooth, 0.92);
  const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.capW, L.capH, L.capD, 0.038 * S, 2, smooth, 1.05));
  const capTopGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.capW * 0.78, 0.07 * S, L.capD * 0.78, 0.022 * S, 1, smooth, 0.92));
  const quoinGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.19 * S, 0.14 * S, 0.02 * S, 1, 2.5));
  const strapBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pillarW + 0.04 * S, 0.065 * S, L.pillarD + 0.04 * S, 0.015 * S, 1, 2.6));
  const rivetGeo = new THREE.SphereGeometry(0.016 * S, 8, 6);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const px = sgn * L.pillarX;

    const plinth = markNamedPart(makeMesh(`pillar_plinth_${tag}`, plinthGeo, matStoneDark));
    plinth.position.set(px, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const collar = makeMesh(`pillar_collar_${tag}`, collarGeo, matStone);
    collar.position.set(px, L.plinthH + L.collarH * 0.5 - 0.01 * S, 0);
    animGroup.add(collar);

    const shaft = markNamedPart(makeMesh(`pillar_shaft_${tag}`, shaftGeo, matStone));
    shaft.position.set(px, L.shaftBaseY + L.pillarH * 0.5, 0);
    animGroup.add(shaft);

    const cap = markNamedPart(makeMesh(`pillar_cap_${tag}`, capGeo, matStoneDark));
    cap.position.set(px, L.capBaseY + L.capH * 0.5, 0);
    animGroup.add(cap);

    const capTop = makeMesh(`pillar_cap_top_${tag}`, capTopGeo, matStone);
    capTop.position.set(px, L.capTopY + 0.025 * S, 0);
    animGroup.add(capTop);

    // Alternating stone quoins on all 4 corners (detailing front_34 & back_34)
    for (let qi = 0; qi < 4; qi++) {
      const qy = L.shaftBaseY + (0.28 + qi * 0.48) * S;
      const taperAtY = 1 - 0.08 * ((qy - L.shaftBaseY) / L.pillarH);
      const qOff = L.pillarW * 0.5 * taperAtY - 0.025 * S;
      for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
          if ((qi + (sx > 0 ? 1 : 0) + (sz > 0 ? 1 : 0)) % 2 !== 0) continue;
          const q = makeMesh(`pillar_quoin_${tag}_${qi}_${sx > 0 ? 'p' : 'n'}_${sz > 0 ? 'f' : 'b'}`, quoinGeo, matStoneDark);
          q.position.set(px + sx * qOff, qy, sz * qOff);
          q.rotation.y = (rand() - 0.5) * 0.04;
          animGroup.add(q);
        }
      }
    }

    // Iron reinforcement band + brass rivets near top of pillar
    const bandY = L.shaftBaseY + L.pillarH * 0.80;
    const band = makeMesh(`pillar_iron_band_${tag}`, strapBandGeo, matIron);
    band.position.set(px, bandY, 0);
    animGroup.add(band);

    for (const sz of [-1, 1]) {
      for (const rx of [-0.14 * S, 0.14 * S]) {
        const riv = makeMesh(`pillar_rivet_${tag}_${sz > 0 ? 'f' : 'b'}_${rx > 0 ? 'a' : 'b'}`, rivetGeo, matBrass);
        riv.position.set(px + rx, bandY, sz * (L.pillarD * 0.5 + 0.022 * S));
        animGroup.add(riv);
      }
    }
  }
  plinthGeo.dispose(); collarGeo.dispose(); shaftGeo.dispose(); capGeo.dispose(); capTopGeo.dispose(); quoinGeo.dispose(); strapBandGeo.dispose(); rivetGeo.dispose();

  // ---- 2. Wrought-Iron Gothic Archway & Scrollwork ----
  const archSpanHalf = L.pillarX - L.pillarW * 0.34;
  const upperArchPts = [];
  const lowerArchPts = [];
  const archSteps = 16;
  for (let i = 0; i <= archSteps; i++) {
    const t = i / archSteps;
    const ang = Math.PI * (1 - t);
    const x = Math.cos(ang) * archSpanHalf;
    const sinA = Math.sin(ang);
    const gothicLift = Math.pow(sinA, 0.82);
    const yUp = L.archSpringY + gothicLift * L.archRise;
    const yLow = L.archSpringY - 0.24 * S + gothicLift * (L.archRise - 0.04 * S);
    upperArchPts.push([x, yUp, 0]);
    lowerArchPts.push([x, yLow, 0]);
  }

  const upperArchGeo = makeTaperedTube(upperArchPts, 0.052 * S, 24, 8, {
    profile: 'rect', aspect: 1.3, normalHint: [0, 0, 1], capEnds: true
  });
  const upperArch = markNamedPart(makeMesh('arch_upper_beam', upperArchGeo, matIron));
  animGroup.add(upperArch);
  upperArchGeo.dispose();

  const lowerArchGeo = makeTaperedTube(lowerArchPts, 0.036 * S, 22, 8, {
    profile: 'rect', aspect: 1.2, normalHint: [0, 0, 1], capEnds: true
  });
  const lowerArch = markNamedPart(makeMesh('arch_lower_beam', lowerArchGeo, matIron));
  animGroup.add(lowerArch);
  lowerArchGeo.dispose();

  // Radial struts & iron rings bridging upper and lower arch chords
  const archRingGeo = new THREE.TorusGeometry(0.088 * S, 0.017 * S, 8, 16);
  for (let i = 2; i <= archSteps - 2; i += 2) {
    const pUp = upperArchPts[i];
    const pLow = lowerArchPts[i];
    makeStrutBetween(`arch_web_strut_${i}`, pLow, pUp, 0.018 * S, matIron, { parent: animGroup, embed: 0.025 * S });
    if (i < archSteps - 2) {
      const pMidX = (upperArchPts[i + 1][0] + lowerArchPts[i + 1][0]) * 0.5;
      const pMidY = (upperArchPts[i + 1][1] + lowerArchPts[i + 1][1]) * 0.5;
      const ring = makeMesh(`arch_scroll_ring_${i}`, archRingGeo, matIron);
      ring.position.set(pMidX, pMidY, 0);
      animGroup.add(ring);
    }
  }
  archRingGeo.dispose();

  // Central Halloween Crest Plaque mounted at arch apex (front + back readable)
  const plaqueW = 1.18 * S;
  const plaqueH = 0.42 * S;
  const plaqueD = 0.08 * S;
  const plaquePts = [
    [-plaqueW * 0.5, -plaqueH * 0.36],
    [-plaqueW * 0.42, -plaqueH * 0.5],
    [plaqueW * 0.42, -plaqueH * 0.5],
    [plaqueW * 0.5, -plaqueH * 0.36],
    [plaqueW * 0.5, plaqueH * 0.36],
    [plaqueW * 0.36, plaqueH * 0.5],
    [-plaqueW * 0.36, plaqueH * 0.5],
    [-plaqueW * 0.5, plaqueH * 0.36]
  ];
  const plaqueGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(plaquePts, plaqueD, 0.018 * S, { axis: 'z', cornerRadius: 0.02 * S, bevelSegments: 2 }));
  const plaqueY = L.archCrownY - 0.14 * S;
  const plaqueMesh = markNamedPart(makeMesh('arch_crest_plaque', plaqueGeo, matWood));
  plaqueMesh.position.set(0, plaqueY, 0);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `plaque_mount_strut_${sx > 0 ? 'l' : 'r'}`,
      [sx * plaqueW * 0.36, plaqueY + plaqueH * 0.42, 0],
      [sx * plaqueW * 0.36, L.archCrownY - 0.01 * S, 0],
      0.022 * S, matIron, { parent: animGroup, embed: 0.025 * S }
    );
  }

  const matBannerDecal = makeCanvasDecal('mat_halloween_banner_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B1B2E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D8A24A';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.strokeStyle = '#FF9E2C';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(24, 24, w - 48, h - 48);
    // Crescent moon accent
    ctx2d.fillStyle = '#FFBE42';
    ctx2d.beginPath();
    ctx2d.arc(72, h * 0.5, 28, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#2B1B2E';
    ctx2d.beginPath();
    ctx2d.arc(84, h * 0.46, 24, 0, Math.PI * 2);
    ctx2d.fill();
    // Crisp banner text with explicit maxWidth
    ctx2d.fillStyle = '#FFF2D6';
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('HALLOWEEN', w * 0.54, h * 0.52, w - 150);
  }, {
    width: 512, height: 192, roughness: 0.42, metalness: 0.14,
    dayEmissive: '#FF9E2C', dayEmissiveIntensity: 0.08,
    nightEmissive: '#FF9E2C', nightEmissiveIntensity: 0.48
  });
  mountSurfaceDecal('arch_banner_front', plaqueMesh, matBannerDecal, [plaqueW * 0.84, plaqueH * 0.74], {
    face: '+z', surfaceOffset: 0.005 * S, parent: animGroup
  });
  mountSurfaceDecal('arch_banner_back', plaqueMesh, matBannerDecal, [plaqueW * 0.84, plaqueH * 0.74], {
    face: '-z', surfaceOffset: 0.005 * S, parent: animGroup
  });

  // ---- 3. Articulated Twin Wrought-Iron Gates (Zeroed Rest Pose Hinges) ----
  const hingeInnerX = L.pillarX - L.pillarW * 0.5 - 0.015 * S;
  const maxSwingRad = 1.48;
  const spearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0.14 * S], [0.042 * S, 0.04 * S], [0.022 * S, 0], [-0.022 * S, 0], [-0.042 * S, 0.04 * S]],
    0.024 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 }
  ));
  const knuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 0.075 * S, 0.075 * S, 0.014 * S, 1, 2.5));
  const gateRingGeo = new THREE.TorusGeometry(L.rRing, 0.016 * S, 8, 16);
  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.045 * S, 0.12 * S, 0.055 * S, 0.01 * S, 1, 2.6));

  let doorLOffset = null;
  let doorROffset = null;

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const dirIn = -sgn;
    const pivotName = `door_${tag}_pivot`;
    const limitsY = sgn > 0 ? [-95, 10] : [-10, 95];
    const openRotY = sgn > 0 ? -openAmount * maxSwingRad : openAmount * maxSwingRad;

    const gatePivot = markNamedPart(mountPivotAtLocal(pivotName, animGroup, [sgn * hingeInnerX, L.gateBotY, 0], {
      role: 'gate_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: limitsY },
      defaultOpenRatio: openAmount
    }));
    const gateOffset = makeOffsetGroup(gatePivot, `door_${tag}_open_offset`, { rot: [0, openRotY, 0] });
    if (sgn > 0) doorLOffset = gateOffset;
    else doorROffset = gateOffset;

    // Static hinge knuckles anchored into the stone pillar
    for (const hy of [L.gateBotY + 0.24 * S, L.gateBotY + L.gateH * 0.72]) {
      const knuckle = makeMesh(`gate_hinge_knuckle_${tag}_${hy > L.gateBotY + 0.5 * S ? 'top' : 'bot'}`, knuckleGeo, matIron);
      knuckle.position.set(sgn * (hingeInnerX + 0.025 * S), hy, 0);
      animGroup.add(knuckle);
    }

    // Outer hinge stile, inner meeting stile, bottom & mid rails
    const innerEdgeX = dirIn * L.gateLeafW;
    const outerH = L.gateH * 0.84;
    const innerH = L.gateH;
    makeStrutBetween(`gate_${tag}_hinge_stile`, [0, 0, 0], [0, outerH, 0], 0.028 * S, matIron, { parent: gateOffset, embed: 0.015 * S });
    makeStrutBetween(`gate_${tag}_meet_stile`, [innerEdgeX, 0, 0], [innerEdgeX, innerH, 0], 0.028 * S, matIron, { parent: gateOffset, embed: 0.015 * S });
    makeStrutBetween(`gate_${tag}_bot_rail`, [0, 0.12 * S, 0], [innerEdgeX, 0.12 * S, 0], 0.026 * S, matIron, { parent: gateOffset, embed: 0.02 * S });
    makeStrutBetween(`gate_${tag}_mid_rail`, [0, L.gateH * 0.48, 0], [innerEdgeX, L.gateH * 0.48, 0], 0.022 * S, matIron, { parent: gateOffset, embed: 0.02 * S });

    // Sweeping top rail rising toward center arch
    const topRailPts = [];
    for (let k = 0; k <= 6; k++) {
      const u = k / 6;
      const rx = dirIn * u * L.gateLeafW;
      const ry = outerH + Math.pow(u, 1.35) * (innerH - outerH);
      topRailPts.push([rx, ry, 0]);
    }
    const topRailGeo = makeTaperedTube(topRailPts, 0.026 * S, 12, 8, { profile: 'rect', aspect: 1.15, normalHint: [0, 0, 1], capEnds: true });
    const topRail = makeMesh(`gate_${tag}_top_rail`, topRailGeo, matIron);
    gateOffset.add(topRail);
    topRailGeo.dispose();

    // Vertical wrought-iron pickets + spearhead finials
    const picketCount = 4;
    for (let pi = 1; pi <= picketCount; pi++) {
      const u = pi / (picketCount + 1);
      const pxLocal = dirIn * u * L.gateLeafW;
      const topY = outerH + Math.pow(u, 1.35) * (innerH - outerH);
      makeStrutBetween(`gate_${tag}_picket_${pi}`, [pxLocal, 0.12 * S, 0], [pxLocal, topY, 0], 0.016 * S, matIron, { parent: gateOffset, embed: 0.015 * S });
      const spear = makeMesh(`gate_${tag}_spear_${pi}`, spearGeo, matIron);
      spear.position.set(pxLocal, topY + 0.01 * S, 0);
      gateOffset.add(spear);
    }

    // Center decorative ring & brass gate handle
    const ringMesh = makeMesh(`gate_${tag}_ring`, gateRingGeo, matBrass);
    ringMesh.position.set(dirIn * L.gateLeafW * 0.5, L.gateH * 0.30, 0);
    gateOffset.add(ringMesh);

    const latch = makeMesh(`gate_${tag}_latch`, latchGeo, matBrass);
    latch.position.set(innerEdgeX - dirIn * 0.05 * S, L.gateH * 0.54, 0);
    gateOffset.add(latch);
  }
  spearGeo.dispose(); knuckleGeo.dispose(); gateRingGeo.dispose(); latchGeo.dispose();

  // ---- 4. Spooky Halloween Decor (Structure Knob: hasSpookyDecor) ----
  if (hasSpookyDecor) {
    // 4A. Watertight Vinyl Jack-o'-Lanterns perched on both stone pillar caps
    const pumpPairs = [
      [0, 0],
      [L.rPumpkin * 0.65, 0.01 * S],
      [L.rPumpkin * 1.02, L.rPumpkin * 0.42],
      [L.rPumpkin * 1.06, L.rPumpkin * 0.86],
      [L.rPumpkin * 0.88, L.rPumpkin * 1.32],
      [L.rPumpkin * 0.42, L.rPumpkin * 1.56],
      [0, L.rPumpkin * 1.52]
    ];
    const pumpBodyGeo = makeLatheProfile(pumpPairs, 16);
    const pumpRibGeo = makeSmoothBlob(L.rPumpkin * 0.52, { wSeg: 10, hSeg: 8, amp: 0.04, scaleX: 0.62, scaleY: 1.48, scaleZ: 0.72, seed: 11 });
    const eyeTriGeo = makeBeveledExtrude([[0, 0.042 * S], [0.038 * S, -0.028 * S], [-0.038 * S, -0.028 * S]], 0.036 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.004 * S });
    const grinGeo = makeBeveledExtrude([
      [-0.11 * S, 0.015 * S], [-0.06 * S, -0.032 * S], [-0.02 * S, -0.012 * S],
      [0.02 * S, -0.036 * S], [0.06 * S, -0.012 * S], [0.11 * S, 0.015 * S],
      [0.08 * S, -0.048 * S], [0, -0.062 * S], [-0.08 * S, -0.048 * S]
    ], 0.036 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.003 * S });

    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      const pGrp = makeGroup(`jack_o_lantern_${tag}`);
      pGrp.position.set(sgn * L.pillarX, L.capTopY + 0.05 * S, 0);
      pGrp.rotation.y = -sgn * 0.14;
      animGroup.add(pGrp);

      const pBody = markNamedPart(makeMesh(`pumpkin_body_${tag}`, pumpBodyGeo, matPumpkin));
      pGrp.add(pBody);

      for (let ri = 0; ri < 6; ri++) {
        const ang = (ri / 6) * Math.PI * 2;
        const rib = makeMesh(`pumpkin_rib_${tag}_${ri}`, pumpRibGeo, matPumpkin);
        rib.position.set(Math.sin(ang) * L.rPumpkin * 0.52, L.rPumpkin * 0.78, Math.cos(ang) * L.rPumpkin * 0.52);
        rib.rotation.y = ang;
        pGrp.add(rib);
      }

      const stemPts = [
        [0, L.rPumpkin * 1.44, 0],
        [sgn * 0.025 * S, L.rPumpkin * 1.72, -0.015 * S],
        [sgn * 0.075 * S, L.rPumpkin * 1.88, -0.03 * S]
      ];
      const stemGeo = makeTaperedTube(stemPts, [0.044 * S, 0.028 * S, 0.016 * S], 8, 7, { capEnds: true });
      const stem = makeMesh(`pumpkin_stem_${tag}`, stemGeo, matStem);
      pGrp.add(stem);
      stemGeo.dispose();

      // Glowing carved face embedded cleanly on front surface
      for (const ex of [-0.078 * S, 0.078 * S]) {
        const eye = makeMesh(`pumpkin_eye_${tag}_${ex > 0 ? 'l' : 'r'}`, eyeTriGeo, matGlow, false);
        eye.position.set(ex, L.rPumpkin * 0.96, L.rPumpkin * 0.94);
        eye.rotation.y = ex > 0 ? 0.24 : -0.24;
        pGrp.add(eye);
      }
      const grin = makeMesh(`pumpkin_grin_${tag}`, grinGeo, matGlow, false);
      grin.position.set(0, L.rPumpkin * 0.60, L.rPumpkin * 0.97);
      pGrp.add(grin);
    }
    pumpBodyGeo.dispose(); pumpRibGeo.dispose(); eyeTriGeo.dispose(); grinGeo.dispose();

    // 4B. Sculpted Wrought-Iron Bat Finial crowning the arch apex
    const batPts = [
      [0, 0.14 * S], [0.05 * S, 0.20 * S], [0.09 * S, 0.11 * S],
      [0.24 * S, 0.22 * S], [0.46 * S, 0.15 * S], [0.36 * S, 0.01 * S],
      [0.26 * S, -0.05 * S], [0.16 * S, -0.01 * S], [0.09 * S, -0.10 * S],
      [0, -0.07 * S],
      [-0.09 * S, -0.10 * S], [-0.16 * S, -0.01 * S], [-0.26 * S, -0.05 * S],
      [-0.36 * S, 0.01 * S], [-0.46 * S, 0.15 * S], [-0.24 * S, 0.22 * S],
      [-0.09 * S, 0.11 * S], [-0.05 * S, 0.20 * S]
    ];
    const batGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(batPts, 0.045 * S, 0.012 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2 }));
    const batY = L.archCrownY + 0.24 * S;
    makeStrutBetween('arch_bat_stem', [0, L.archCrownY - 0.02 * S, 0], [0, batY - 0.04 * S, 0], 0.024 * S, matIron, { parent: animGroup, embed: 0.02 * S });
    const batMesh = markNamedPart(makeMesh('arch_bat_finial', batGeo, matIron));
    batMesh.position.set(0, batY, 0);
    animGroup.add(batMesh);
    batGeo.dispose();

    const batEyeGeo = new THREE.SphereGeometry(0.016 * S, 8, 6);
    for (const bx of [-0.032 * S, 0.032 * S]) {
      const bEye = makeMesh(`bat_eye_${bx > 0 ? 'l' : 'r'}`, batEyeGeo, matGlow, false);
      bEye.position.set(bx, batY + 0.07 * S, 0.026 * S);
      animGroup.add(bEye);
    }
    batEyeGeo.dispose();

    // 4C. Twin Hanging Iron Lanterns under the arch haunches
    const lanternCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [L.rLantern * 1.15, 0], [L.rLantern * 0.72, 0.075 * S], [0.022 * S, 0.115 * S], [0, 0.125 * S]
    ], 6));
    const lanternBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rLantern * 1.75, 0.042 * S, L.rLantern * 1.75, 0.012 * S, 1, 2.5));
    const lanternCoreGeo = makeRoundedBox(L.rLantern * 1.18, 0.20 * S, L.rLantern * 1.18, 0.024 * S, 2, 2.4);

    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      const lx = sgn * (L.pillarX - L.pillarW * 0.5 - 0.24 * S);
      const bracketY = L.archSpringY - 0.26 * S;
      const hookY = bracketY - 0.16 * S;
      const lanternTopY = hookY - 0.16 * S;

      const armPts = [
        [sgn * (L.pillarX - L.pillarW * 0.45), bracketY - 0.08 * S, 0],
        [sgn * (L.pillarX - L.pillarW * 0.5 - 0.12 * S), bracketY + 0.03 * S, 0],
        [lx, bracketY - 0.02 * S, 0]
      ];
      const armGeo = makeTaperedTube(armPts, 0.018 * S, 10, 6, { capEnds: true });
      const arm = makeMesh(`lantern_bracket_${tag}`, armGeo, matIron);
      animGroup.add(arm);
      armGeo.dispose();

      makeStrutBetween(`lantern_chain_${tag}`, [lx, bracketY - 0.02 * S, 0], [lx, lanternTopY + 0.09 * S, 0], 0.011 * S, matIron, { parent: animGroup, embed: 0.015 * S });

      const lCap = makeMesh(`lantern_cap_${tag}`, lanternCapGeo, matIron);
      lCap.position.set(lx, lanternTopY, 0);
      animGroup.add(lCap);

      const lCore = markNamedPart(makeMesh(`lantern_glow_${tag}`, lanternCoreGeo, matGlow, false));
      lCore.position.set(lx, lanternTopY - 0.105 * S, 0);
      animGroup.add(lCore);

      const lBase = makeMesh(`lantern_base_${tag}`, lanternBaseGeo, matIron);
      lBase.position.set(lx, lanternTopY - 0.215 * S, 0);
      animGroup.add(lBase);

      for (const cx of [-1, 1]) {
        for (const cz of [-1, 1]) {
          makeStrutBetween(
            `lantern_rib_${tag}_${cx > 0 ? 'p' : 'n'}_${cz > 0 ? 'f' : 'b'}`,
            [lx + cx * L.rLantern * 0.78, lanternTopY - 0.21 * S, cz * L.rLantern * 0.78],
            [lx + cx * L.rLantern * 0.84, lanternTopY + 0.01 * S, cz * L.rLantern * 0.84],
            0.009 * S, matIron, { parent: animGroup, embed: 0.01 * S }
          );
        }
      }
    }
    lanternCapGeo.dispose(); lanternBaseGeo.dispose(); lanternCoreGeo.dispose();

    // 4D. Hero Asymmetric Details: Spiraling Spooky Vine on Left Pillar + Ground Mini-Pumpkin Cluster on Right Base
    const vineGeo = wrapRibbonOnSurface(
      (y) => {
        const frac = clamp((y - L.shaftBaseY) / L.pillarH, 0, 1, 0.5);
        return (L.pillarW * 0.5 * (1 - 0.08 * frac)) * 1.18;
      },
      L.shaftBaseY + 0.08 * S,
      L.capBaseY - 0.08 * S,
      { turns: 1.65, samples: 28, thickness: 0.026 * S, width: 0.042 * S, embed: 0.012 * S, startDeg: 25, profile: 'round' }
    );
    const vineMesh = markNamedPart(makeMesh('pillar_l_spooky_vine', vineGeo, matStem));
    vineMesh.position.set(L.pillarX, 0, 0);
    animGroup.add(vineMesh);
    vineGeo.dispose();

    // Grounded mini-pumpkin pair beside right plinth (sum-of-radii spacing, flush at y = 0)
    const rMiniA = 0.16 * S;
    const rMiniB = 0.115 * S;
    const miniGeoA = makeLatheProfile([
      [0, 0], [rMiniA * 0.7, 0.01 * S], [rMiniA * 1.05, rMiniA * 0.58], [rMiniA * 0.85, rMiniA * 1.12], [0, rMiniA * 1.25]
    ], 14);
    const miniGeoB = makeLatheProfile([
      [0, 0], [rMiniB * 0.72, 0.01 * S], [rMiniB * 1.04, rMiniB * 0.62], [rMiniB * 0.82, rMiniB * 1.15], [0, rMiniB * 1.28]
    ], 12);

    const miniAx = -L.pillarX - L.plinthW * 0.5 - rMiniA - 0.03 * S;
    const miniAz = L.plinthD * 0.24;
    const miniA = markNamedPart(makeMesh('ground_mini_pumpkin_a', miniGeoA, matPumpkin));
    miniA.position.set(miniAx, 0, miniAz);
    animGroup.add(miniA);

    const miniBx = miniAx + rMiniA * 0.72;
    const miniBz = miniAz + rMiniA + rMiniB + 0.02 * S;
    const miniB = makeMesh('ground_mini_pumpkin_b', miniGeoB, matPumpkin);
    miniB.position.set(miniBx, 0, miniBz);
    animGroup.add(miniB);

    const miniStemGeo = makeTaperedTube([[0, 0, 0], [0.015 * S, 0.06 * S, -0.01 * S]], [0.022 * S, 0.01 * S], 6, 6, { capEnds: true });
    const miniStemA = makeMesh('ground_pumpkin_stem_a', miniStemGeo, matStem);
    miniStemA.position.set(miniAx, rMiniA * 1.18, miniAz);
    const miniStemB = makeMesh('ground_pumpkin_stem_b', miniStemGeo, matStem);
    miniStemB.position.set(miniBx, rMiniB * 1.20, miniBz);
    animGroup.add(miniStemA, miniStemB);
    miniGeoA.dispose(); miniGeoB.dispose(); miniStemGeo.dispose();
  }

  // ---- 5. Standard Hardware Sockets & Analytical Walk-Through Colliders ----
  addSocket('interior_socket', animGroup, [0, 0, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.archCrownY + (hasSpookyDecor ? 0.44 * S : 0.08 * S), 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.pillarX, L.capTopY + (hasSpookyDecor ? L.rPumpkin * 1.85 : 0.06 * S), 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_2', animGroup, [-L.pillarX, L.capTopY + (hasSpookyDecor ? L.rPumpkin * 1.85 : 0.06 * S), 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });

  // 5 Walk-through-safe analytical colliders (2 pillars + 1 upper arch + 2 dynamic gate leaves)
  addCollider({
    name: 'col_pillar_l', type: 'box', parentNode: animGroup,
    center: [L.pillarX, L.capTopY * 0.5, 0],
    halfExtents: [L.plinthW * 0.5, L.capTopY * 0.5, L.plinthD * 0.5],
    layer: 'architecture'
  });
  addCollider({
    name: 'col_pillar_r', type: 'box', parentNode: animGroup,
    center: [-L.pillarX, L.capTopY * 0.5, 0],
    halfExtents: [L.plinthW * 0.5, L.capTopY * 0.5, L.plinthD * 0.5],
    layer: 'architecture'
  });
  addCollider({
    name: 'col_arch_header', type: 'box', parentNode: animGroup,
    center: [0, L.archSpringY + L.archRise * 0.62, 0],
    halfExtents: [L.archW * 0.52, L.archRise * 0.48, 0.24 * S],
    layer: 'architecture'
  });
  if (doorLOffset) {
    addCollider({
      name: 'col_gate_l', type: 'box', parentNode: doorLOffset,
      center: [-L.gateLeafW * 0.5, L.gateH * 0.5, 0],
      halfExtents: [L.gateLeafW * 0.5, L.gateH * 0.5, 0.06 * S],
      layer: 'prop'
    });
  }
  if (doorROffset) {
    addCollider({
      name: 'col_gate_r', type: 'box', parentNode: doorROffset,
      center: [L.gateLeafW * 0.5, L.gateH * 0.5, 0],
      halfExtents: [L.gateLeafW * 0.5, L.gateH * 0.5, 0.06 * S],
      layer: 'prop'
    });
  }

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