// Asset: stacked_wooden_blocks | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Playful stylized wooden alphabet & geometric building blocks stacked into a balanced tower with optional handled play tray and nightlight star emblem.
export const meta = {
  id: 'stacked_wooden_blocks',
  name: 'Stacked Wooden Blocks',
  pack: 'casual_minigame_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'tabletop_prop', 'stackable_prop', 'customizable_colorway'],
  sceneTags: ['blocks', 'wooden', 'toy', 'nursery', 'minigame', 'casual', 'playroom', 'stack'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Apex above the roof prism finial for stacking a tiny figurine or pickup',
    slot_1: 'Front-left corner space for placing an extra miniature toy or collectible'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_nursery',
      options: ['classic_nursery', 'pastel_scandi', 'montessori_natural']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    stackTiers: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 2,
      max: 4,
      step: 1
    },
    hasPlayTray: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Nursery Stack',
      values: { colorway: 'classic_nursery', accentColor: '', stackTiers: 3, hasPlayTray: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Montessori Stack',
      values: { colorway: 'montessori_natural', accentColor: '', stackTiers: 2, hasPlayTray: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Playroom Castle',
      values: { colorway: 'classic_nursery', accentColor: '', stackTiers: 4, hasPlayTray: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Bedtime Nightlight Stack',
      values: { colorway: 'pastel_scandi', accentColor: '#FF9E2C', stackTiers: 3, hasPlayTray: true, nightMode: true, scale: 0.95 }
    },
    alt_silhouette: {
      label: 'Tall Scandi Spire',
      values: { colorway: 'pastel_scandi', accentColor: '#00E5FF', stackTiers: 4, hasPlayTray: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wooden_toy_train',
    'pastel_ring_stacker',
    'nursery_toy_chest',
    'wooden_domino_cascade'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_nursery', 'pastel_scandi', 'montessori_natural'], 'classic_nursery');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const stackTiers = clampInt(options.stackTiers, 2, 4, 3);
  const hasPlayTray = options.hasPlayTray !== undefined ? Boolean(options.hasPlayTray) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, stackTiers, hasPlayTray, nightMode, scale: scaleVal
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
    classic_nursery: {
      wood: '#D8A86E',
      woodDark: '#9C6B3F',
      red: '#D94B4B',
      blue: '#3B82D6',
      yellow: '#F2C14E',
      green: '#4CAF6E',
      brass: '#D4A24C',
      glow: '#FF9E2C'
    },
    pastel_scandi: {
      wood: '#E4C9A4',
      woodDark: '#B08962',
      red: '#E38A96',
      blue: '#82B3D9',
      yellow: '#F5D687',
      green: '#7DB599',
      brass: '#D9B166',
      glow: '#FFB86C'
    },
    montessori_natural: {
      wood: '#CE9F67',
      woodDark: '#7A5030',
      red: '#B56345',
      blue: '#5C7B8C',
      yellow: '#D9AE6C',
      green: '#6E8C5B',
      brass: '#C99A49',
      glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_nursery;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.55, 2.35);
  const footH = hasPlayTray ? 0.016 * S : 0;
  const trayH = hasPlayTray ? 0.052 * S : 0;
  const trayRecess = 0.022 * S;
  const trayW = 0.88 * S;
  const trayD = 0.66 * S;
  const floorY = hasPlayTray ? (footH + trayH - trayRecess) : 0;
  const bS = 0.21 * S;
  const gap = 0.022 * S;
  const y1Top = floorY + bS - 0.002 * S;
  const y2CubeTop = y1Top + bS - 0.002 * S;
  const plankW = 0.50 * S;
  const plankH = 0.044 * S;
  const plankD = 0.195 * S;
  const y2Top = y2CubeTop + plankH - 0.002 * S;
  const archW = 0.34 * S;
  const archH = 0.175 * S;
  const archD = 0.175 * S;
  const rArchInner = 0.095 * S;
  const y3Top = y2Top + archH - 0.002 * S;
  const bS4 = 0.165 * S;
  const y4Top = y3Top + bS4 - 0.002 * S;
  const topBaseY = stackTiers >= 4 ? y4Top : (stackTiers >= 3 ? y3Top : y2Top);
  const prismW = 0.24 * S;
  const prismH = 0.155 * S;
  const prismD = 0.175 * S;
  const rCyl = 0.044 * S;
  const cylLen = 0.19 * S;
  const miniS = 0.12 * S;
  const rBead = 0.042 * S;
  const apexY = topBaseY + prismH + 0.046 * S;

  const L = strictLayout({
    S, smooth, footH, trayH, trayRecess, trayW, trayD, floorY,
    bS, gap, y1Top, y2CubeTop, plankW, plankH, plankD, y2Top,
    archW, archH, archD, rArchInner, y3Top, bS4, y4Top,
    topBaseY, prismW, prismH, prismD, rCyl, cylLen, miniS, rBead, apexY
  });

  const matWood = makeMat('mat_block_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02, microTexture: true, microKind: 'wood'
  });
  const matWoodDark = makeMat('mat_block_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.72, metalness: 0.02, microTexture: true, microKind: 'wood'
  });
  const matRed = makeMat('mat_block_red', 'primary_surface', {
    color: pal.red, roughness: 0.44, metalness: 0.04, microTexture: true, microKind: 'wood', normalScale: 0.35
  });
  const matBlue = makeMat('mat_block_blue', 'secondary_trim', {
    color: pal.blue, roughness: 0.44, metalness: 0.04, microTexture: true, microKind: 'wood', normalScale: 0.35
  });
  const matYellow = makeMat('mat_block_yellow', 'cloth_accent', {
    color: pal.yellow, roughness: 0.46, metalness: 0.04, microTexture: true, microKind: 'wood', normalScale: 0.35
  });
  const matGreen = makeMat('mat_block_green', 'secondary_trim', {
    color: pal.green, roughness: 0.46, metalness: 0.04, microTexture: true, microKind: 'wood', normalScale: 0.35
  });
  const matBrass = makeMat('mat_block_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGlowStar = makeMat('mat_block_glow_star', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.15,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.15,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_nursery;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_block_wood) matByName.mat_block_wood.color.set(p.wood);
    if (matByName.mat_block_wood_dark) matByName.mat_block_wood_dark.color.set(p.woodDark);
    if (matByName.mat_block_red) matByName.mat_block_red.color.set(p.red);
    if (matByName.mat_block_blue) matByName.mat_block_blue.color.set(p.blue);
    if (matByName.mat_block_yellow) matByName.mat_block_yellow.color.set(p.yellow);
    if (matByName.mat_block_green) matByName.mat_block_green.color.set(p.green);
    if (matByName.mat_block_brass) matByName.mat_block_brass.color.set(p.brass);
    if (matByName.mat_block_glow_star) {
      matByName.mat_block_glow_star.color.set(gHex);
      setDayEmissive(matByName.mat_block_glow_star, gHex, 0.15);
      setNightEmissive(matByName.mat_block_glow_star, gHex, 1.35);
    }
  });

  function makeLetterDecal(name, glyph, bgHex, borderHex, fgHex) {
    return makeCanvasDecal(name, (ctx2d, w, h) => {
      ctx2d.fillStyle = bgHex;
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = borderHex;
      ctx2d.lineWidth = Math.round(w * 0.08);
      ctx2d.strokeRect(w * 0.08, h * 0.08, w * 0.84, h * 0.84);
      ctx2d.fillStyle = fgHex;
      ctx2d.font = `900 ${Math.round(h * 0.56)}px sans-serif`;
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText(glyph, w * 0.5, h * 0.53, w * 0.68);
    }, { width: 256, height: 256, roughness: 0.52, metalness: 0.02 });
  }

  function makeStarPoints(outerR, innerR, pointsCount) {
    const pts = [];
    for (let i = 0; i < pointsCount * 2; i++) {
      const a = Math.PI * 0.5 + (i * Math.PI) / pointsCount;
      const r = i % 2 === 0 ? outerR : innerR;
      pts.push([Math.cos(a) * r, Math.sin(a) * r]);
    }
    return pts;
  }

  if (hasPlayTray) {
    const trayGeo = makeRecessedPanel(L.trayW, L.trayH, L.trayD, 0.044 * S, L.trayRecess, 0.012 * S, { upAxis: '+y' });
    const trayMesh = markNamedPart(makeMesh('play_tray_base', trayGeo, matWood));
    trayMesh.position.set(0, L.footH + L.trayH * 0.5, 0);
    animGroup.add(trayMesh);
    trayGeo.dispose();

    const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, L.footH + 0.004 * S, 0.082 * S, 0.012 * S, 1, L.smooth));
    const dowelGeo = new THREE.CylinderGeometry(0.013 * S, 0.013 * S, 0.012 * S, 8);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
        const foot = makeMesh(`tray_foot_${tag}`, footGeo, matWoodDark);
        foot.position.set(sx * (L.trayW * 0.5 - 0.068 * S), L.footH * 0.5, sz * (L.trayD * 0.5 - 0.068 * S));
        animGroup.add(foot);

        const dowel = makeMesh(`tray_dowel_${tag}`, dowelGeo, matBrass);
        dowel.position.set(sx * (L.trayW * 0.5 - 0.022 * S), L.footH + L.trayH + 0.002 * S, sz * (L.trayD * 0.5 - 0.022 * S));
        animGroup.add(dowel);
      }

      const handlePts = [
        [sx * (L.trayW * 0.5 - 0.006 * S), L.footH + L.trayH * 0.52, -0.10 * S],
        [sx * (L.trayW * 0.5 + 0.036 * S), L.footH + L.trayH * 0.58, -0.07 * S],
        [sx * (L.trayW * 0.5 + 0.042 * S), L.footH + L.trayH * 0.62, 0],
        [sx * (L.trayW * 0.5 + 0.036 * S), L.footH + L.trayH * 0.58, 0.07 * S],
        [sx * (L.trayW * 0.5 - 0.006 * S), L.footH + L.trayH * 0.52, 0.10 * S]
      ];
      const handleGeo = makeTaperedTube(handlePts, 0.012 * S, 10, 8, { capEnds: true });
      const handleMesh = markNamedPart(makeMesh(`tray_handle_${sx > 0 ? 'l' : 'r'}`, handleGeo, matWoodDark));
      animGroup.add(handleMesh);
      handleGeo.dispose();
    }
    footGeo.dispose();
    dowelGeo.dispose();
  }

  const cubeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bS, L.bS, L.bS, L.bS * 0.10, 2, L.smooth));
  const decalW = L.bS * 0.72;

  const t1Configs = [
    { name: 'block_t1_l', x: -(L.bS + L.gap), z: -0.02 * S, rotY: 0.045, mat: matRed, fChar: 'A', bChar: '1', bg: '#FFF6E5', border: pal.red, fg: pal.red },
    { name: 'block_t1_c', x: 0, z: -0.01 * S, rotY: -0.028, mat: matYellow, fChar: 'B', bChar: '2', bg: '#FFF6E5', border: pal.woodDark, fg: pal.woodDark },
    { name: 'block_t1_r', x: L.bS + L.gap, z: -0.024 * S, rotY: 0.055, mat: matBlue, fChar: 'C', bChar: '3', bg: '#FFF6E5', border: pal.blue, fg: pal.blue }
  ];

  for (const cfg of t1Configs) {
    const mesh = markNamedPart(makeMesh(cfg.name, cubeGeo, cfg.mat));
    mesh.position.set(cfg.x, L.floorY + L.bS * 0.5 - 0.002 * S, cfg.z);
    mesh.rotation.y = cfg.rotY;
    animGroup.add(mesh);

    const matDecF = makeLetterDecal(`mat_${cfg.name}_f`, cfg.fChar, cfg.bg, cfg.border, cfg.fg);
    mountSurfaceDecal(`${cfg.name}_decal_f`, mesh, matDecF, [decalW, decalW], {
      face: '+z', surfaceOffset: 0.0045 * S, alignToNormal: true, parent: animGroup
    });
    const matDecB = makeLetterDecal(`mat_${cfg.name}_b`, cfg.bChar, cfg.bg, cfg.border, cfg.fg);
    mountSurfaceDecal(`${cfg.name}_decal_b`, mesh, matDecB, [decalW, decalW], {
      face: '-z', surfaceOffset: 0.0045 * S, alignToNormal: true, parent: animGroup
    });
  }

  const cylProfile = [
    [0, -L.cylLen * 0.5],
    [L.rCyl * 0.78, -L.cylLen * 0.5],
    [L.rCyl, -L.cylLen * 0.43],
    [L.rCyl, L.cylLen * 0.43],
    [L.rCyl * 0.78, L.cylLen * 0.5],
    [0, L.cylLen * 0.5]
  ];
  const cylGeo = makeLatheProfile(cylProfile, 16);
  const strayCyl = markNamedPart(makeMesh('block_stray_cyl', cylGeo, matWood));
  strayCyl.position.set(0.24 * S, L.floorY + L.rCyl - 0.002 * S, 0.19 * S);
  strayCyl.rotation.set(0, -0.34, Math.PI * 0.5);
  animGroup.add(strayCyl);
  cylGeo.dispose();

  const cylBandGeo = new THREE.CylinderGeometry(L.rCyl + 0.0025 * S, L.rCyl + 0.0025 * S, 0.022 * S, 16);
  for (const [bIdx, bOff] of [[1, -0.052 * S], [2, 0.052 * S]]) {
    const band = makeMesh(`block_stray_cyl_band_${bIdx}`, cylBandGeo, bIdx === 1 ? matGreen : matRed);
    band.position.set(
      0.24 * S + Math.cos(-0.34) * bOff,
      L.floorY + L.rCyl - 0.002 * S,
      0.19 * S - Math.sin(-0.34) * bOff
    );
    band.rotation.set(0, -0.34, Math.PI * 0.5);
    animGroup.add(band);
  }
  cylBandGeo.dispose();

  const miniGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.miniS, L.miniS, L.miniS, L.miniS * 0.12, 2, L.smooth));
  const strayMini = markNamedPart(makeMesh('block_stray_mini', miniGeo, matGreen));
  strayMini.position.set(-0.26 * S, L.floorY + L.miniS * 0.5 - 0.002 * S, 0.18 * S);
  strayMini.rotation.y = 0.42;
  animGroup.add(strayMini);
  miniGeo.dispose();

  const miniPegGeo = new THREE.CylinderGeometry(0.024 * S, 0.028 * S, 0.028 * S, 10);
  const miniPeg = makeMesh('block_mini_peg', miniPegGeo, matYellow);
  miniPeg.position.set(-0.26 * S, L.floorY + L.miniS + 0.008 * S, 0.18 * S);
  animGroup.add(miniPeg);
  miniPegGeo.dispose();

  const rearPlankGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.072 * S, 0.105 * S, 0.012 * S, 2, L.smooth));
  const rearPlank = markNamedPart(makeMesh('block_rear_plank', rearPlankGeo, matWoodDark));
  rearPlank.position.set(-0.04 * S, L.floorY + 0.036 * S - 0.002 * S, -0.20 * S);
  rearPlank.rotation.y = -0.07;
  animGroup.add(rearPlank);
  rearPlankGeo.dispose();

  const pinGeo = new THREE.CylinderGeometry(0.013 * S, 0.013 * S, 0.010 * S, 8);
  for (const [pIdx, px] of [[1, -0.12 * S], [2, 0.12 * S]]) {
    const pin = makeMesh(`block_rear_dowel_${pIdx}`, pinGeo, matBrass);
    pin.position.set(-0.04 * S + Math.cos(-0.07) * px, L.floorY + 0.072 * S, -0.20 * S - Math.sin(-0.07) * px);
    animGroup.add(pin);
  }

  const t2Configs = [
    { name: 'block_t2_l', x: -L.bS * 0.56, z: -0.016 * S, rotY: -0.042, mat: matBlue, fChar: 'D', bChar: '4', bg: '#FFF6E5', border: pal.blue, fg: pal.blue },
    { name: 'block_t2_r', x: L.bS * 0.56, z: -0.016 * S, rotY: 0.048, mat: matGreen, fChar: 'E', bChar: '5', bg: '#FFF6E5', border: pal.green, fg: pal.green }
  ];

  for (const cfg of t2Configs) {
    const mesh = markNamedPart(makeMesh(cfg.name, cubeGeo, cfg.mat));
    mesh.position.set(cfg.x, L.y1Top + L.bS * 0.5 - 0.002 * S, cfg.z);
    mesh.rotation.y = cfg.rotY;
    animGroup.add(mesh);

    const matDecF = makeLetterDecal(`mat_${cfg.name}_f`, cfg.fChar, cfg.bg, cfg.border, cfg.fg);
    mountSurfaceDecal(`${cfg.name}_decal_f`, mesh, matDecF, [decalW, decalW], {
      face: '+z', surfaceOffset: 0.0045 * S, alignToNormal: true, parent: animGroup
    });
    const matDecB = makeLetterDecal(`mat_${cfg.name}_b`, cfg.bChar, cfg.bg, cfg.border, cfg.fg);
    mountSurfaceDecal(`${cfg.name}_decal_b`, mesh, matDecB, [decalW, decalW], {
      face: '-z', surfaceOffset: 0.0045 * S, alignToNormal: true, parent: animGroup
    });
  }
  cubeGeo.dispose();

  const plankGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plankW, L.plankH, L.plankD, 0.010 * S, 2, L.smooth));
  const plankMesh = markNamedPart(makeMesh('block_t2_plank', plankGeo, matWood));
  plankMesh.position.set(0, L.y2CubeTop + L.plankH * 0.5 - 0.002 * S, -0.016 * S);
  plankMesh.rotation.y = 0.02;
  animGroup.add(plankMesh);
  plankGeo.dispose();

  for (const [pIdx, px] of [[1, -L.plankW * 0.38], [2, L.plankW * 0.38]]) {
    const pin = makeMesh(`block_t2_plank_pin_${pIdx}`, pinGeo, matBrass);
    pin.position.set(px, L.y2Top + 0.002 * S, -0.016 * S);
    animGroup.add(pin);
  }
  pinGeo.dispose();

  if (stackTiers >= 3) {
    const archPts = [[-L.archW * 0.5, 0], [-L.rArchInner, 0]];
    const arcSegs = 12;
    for (let i = 1; i < arcSegs; i++) {
      const a = Math.PI - (i / arcSegs) * Math.PI;
      archPts.push([Math.cos(a) * L.rArchInner, Math.sin(a) * L.rArchInner]);
    }
    archPts.push([L.rArchInner, 0], [L.archW * 0.5, 0], [L.archW * 0.5, L.archH], [-L.archW * 0.5, L.archH]);
    const archGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(archPts, L.archD, 0.010 * S, {
      axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2
    }));
    const archMesh = markNamedPart(makeMesh('block_t3_arch', archGeo, matYellow));
    archMesh.position.set(0, L.y2Top - 0.002 * S, -0.016 * S);
    archMesh.rotation.y = -0.03;
    animGroup.add(archMesh);
    archGeo.dispose();

    const beadGeo = new THREE.SphereGeometry(L.rBead, 14, 12);
    const beadMesh = markNamedPart(makeMesh('block_t3_bead', beadGeo, matRed));
    beadMesh.position.set(0, L.y2Top + L.rBead - 0.002 * S, -0.016 * S);
    animGroup.add(beadMesh);
    beadGeo.dispose();

    const beadRingGeo = new THREE.TorusGeometry(L.rBead * 0.96, 0.006 * S, 8, 16);
    const beadRing = makeMesh('block_t3_bead_ring', beadRingGeo, matBrass);
    beadRing.rotation.x = Math.PI * 0.5;
    beadRing.position.set(0, L.y2Top + L.rBead - 0.002 * S, -0.016 * S);
    animGroup.add(beadRing);
    beadRingGeo.dispose();
  }

  if (stackTiers >= 4) {
    const t4Geo = bakeConvexEdgeHighlight(makeRoundedBox(L.bS4, L.bS4, L.bS4, L.bS4 * 0.10, 2, L.smooth));
    const t4Mesh = markNamedPart(makeMesh('block_t4_cube', t4Geo, matWoodDark));
    t4Mesh.position.set(0, L.y3Top + L.bS4 * 0.5 - 0.002 * S, -0.016 * S);
    t4Mesh.rotation.y = 0.065;
    animGroup.add(t4Mesh);
    t4Geo.dispose();

    const t4DecW = L.bS4 * 0.70;
    const matT4F = makeLetterDecal('mat_block_t4_f', 'S', '#FFF6E5', pal.woodDark, pal.red);
    mountSurfaceDecal('block_t4_decal_f', t4Mesh, matT4F, [t4DecW, t4DecW], {
      face: '+z', surfaceOffset: 0.0045 * S, alignToNormal: true, parent: animGroup
    });
    const matT4B = makeLetterDecal('mat_block_t4_b', '6', '#FFF6E5', pal.woodDark, pal.blue);
    mountSurfaceDecal('block_t4_decal_b', t4Mesh, matT4B, [t4DecW, t4DecW], {
      face: '-z', surfaceOffset: 0.0045 * S, alignToNormal: true, parent: animGroup
    });
  }

  const prismPts = [[-L.prismW * 0.5, 0], [L.prismW * 0.5, 0], [0, L.prismH]];
  const prismGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(prismPts, L.prismD, 0.011 * S, {
    axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 2
  }));
  const prismMesh = markNamedPart(makeMesh('block_top_prism', prismGeo, matRed));
  prismMesh.position.set(0, L.topBaseY - 0.002 * S, -0.016 * S);
  animGroup.add(prismMesh);
  prismGeo.dispose();

  const starFramePts = makeStarPoints(0.044 * S, 0.020 * S, 5);
  const starFrameGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(starFramePts, 0.014 * S, 0.003 * S, {
    axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 1
  }));
  const starFrame = markNamedPart(makeMesh('block_top_star_frame', starFrameGeo, matBrass));
  starFrame.position.set(0, L.topBaseY + L.prismH * 0.40, -0.016 * S + L.prismD * 0.5 + 0.004 * S);
  animGroup.add(starFrame);
  starFrameGeo.dispose();

  const starCorePts = makeStarPoints(0.032 * S, 0.014 * S, 5);
  const starCoreGeo = makeBeveledExtrude(starCorePts, 0.012 * S, 0.002 * S, {
    axis: 'z', cornerRadius: 0.002 * S, bevelSegments: 1
  });
  const starCore = markNamedPart(makeMesh('block_top_star_core', starCoreGeo, matGlowStar, false));
  starCore.position.set(0, L.topBaseY + L.prismH * 0.40, -0.016 * S + L.prismD * 0.5 + 0.010 * S);
  animGroup.add(starCore);
  starCoreGeo.dispose();

  const backBadgeGeo = new THREE.CylinderGeometry(0.032 * S, 0.035 * S, 0.014 * S, 12);
  const backBadge = makeMesh('block_top_back_badge', backBadgeGeo, matBrass);
  backBadge.rotation.x = Math.PI * 0.5;
  backBadge.position.set(0, L.topBaseY + L.prismH * 0.40, -0.016 * S - L.prismD * 0.5 - 0.003 * S);
  animGroup.add(backBadge);
  backBadgeGeo.dispose();

  const finialProfile = [
    [0, 0],
    [0.018 * S, 0],
    [0.012 * S, 0.016 * S],
    [0.024 * S, 0.032 * S],
    [0.016 * S, 0.048 * S],
    [0, 0.052 * S]
  ];
  const finialGeo = makeLatheProfile(finialProfile, 12);
  const finialMesh = markNamedPart(makeMesh('block_top_finial', finialGeo, matBrass));
  finialMesh.position.set(0, L.topBaseY + L.prismH - 0.008 * S, -0.016 * S);
  animGroup.add(finialMesh);
  finialGeo.dispose();

  const pennantPts = [[0, 0], [0.068 * S, 0.014 * S], [0, 0.032 * S]];
  const pennantGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(pennantPts, 0.008 * S, 0.002 * S, {
    axis: 'z', cornerRadius: 0.002 * S, bevelSegments: 1
  }));
  const pennantMesh = makeMesh('block_top_pennant', pennantGeo, matYellow);
  pennantMesh.position.set(0.006 * S, L.topBaseY + L.prismH + 0.006 * S, -0.016 * S);
  pennantMesh.rotation.y = 0.18;
  animGroup.add(pennantMesh);
  pennantGeo.dispose();

  addSocket('top_stack', animGroup, [0, L.apexY, -0.016 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [-0.28 * S, L.floorY, 0.22 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_blocks_stack',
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