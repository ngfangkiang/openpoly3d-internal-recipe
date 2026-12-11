// Asset: desert_pot | Pack: arid_desert | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi desert terracotta amphora with glaze bands, twin loop handles,
// woven neck rope, conical stopper lid, sunburst motif decals, and companion spice jar.

export const meta = {
  id: 'desert_pot',
  name: 'Desert Terracotta Pot',
  pack: 'arid_desert',
  archetype: 'nature_structure',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.48,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'biome_scatter', 'customizable_colorway', 'night_accent'],
  sceneTags: ['desert', 'arid', 'pot', 'amphora', 'terracotta', 'ceramic', 'oasis', 'scatter', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of pot lid or rim for stacking small desert props or VFX wisps',
    tile_center: 'Ground center anchor for terrain placement or dust VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'sunbaked_terracotta',
      options: ['sunbaked_terracotta', 'oasis_turquoise', 'obsidian_dune']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bellyFullness: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.80,
      max: 1.25,
      step: 0.05
    },
    hasLidAndRope: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasCompanionJar: {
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
      label: 'Sunbaked Oasis Pot',
      values: { colorway: 'sunbaked_terracotta', accentColor: '', bellyFullness: 1.0, hasLidAndRope: true, hasCompanionJar: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Open Clay Vessel',
      values: { colorway: 'sunbaked_terracotta', accentColor: '', bellyFullness: 0.85, hasLidAndRope: false, hasCompanionJar: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Oasis Amphora',
      values: { colorway: 'oasis_turquoise', accentColor: '', bellyFullness: 1.20, hasLidAndRope: true, hasCompanionJar: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Moonlit Relic Urn',
      values: { colorway: 'obsidian_dune', accentColor: '#FF9E2C', bellyFullness: 1.05, hasLidAndRope: true, hasCompanionJar: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Slender Nomad Jar',
      values: { colorway: 'oasis_turquoise', accentColor: '#00E5FF', bellyFullness: 0.82, hasLidAndRope: true, hasCompanionJar: false, nightMode: false, scale: 1.10 }
    }
  },
  relatedAssets: [
    'desert_sandstone_arch',
    'oasis_date_palm',
    'arabian_market_stall',
    'desert_oil_lamp'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
    makeMat, makeMesh, makeLatheProfile, makeRoundedBox, makeTaperedTube,
    makeSubdividedSheet, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    wrapRibbonOnSurface, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['sunbaked_terracotta', 'oasis_turquoise', 'obsidian_dune'], 'sunbaked_terracotta');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bellyFullness = clamp(options.bellyFullness, 0.80, 1.25, 1.0);
  const hasLidAndRope = options.hasLidAndRope !== undefined ? Boolean(options.hasLidAndRope) : true;
  const hasCompanionJar = options.hasCompanionJar !== undefined ? Boolean(options.hasCompanionJar) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, bellyFullness, hasLidAndRope, hasCompanionJar, nightMode, scale: S
  });

  const roleProfile = inferWorldTerrainRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: 'nature_structure', sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    sunbaked_terracotta: {
      clay: '#C86D44', clayDark: '#8E4325', glaze: '#2B8C8A', cloth: '#C93B4B',
      rope: '#C5A26E', sand: '#E2C285', brass: '#D4A24C', gem: '#FF9E2C'
    },
    oasis_turquoise: {
      clay: '#D59C6A', clayDark: '#9A633C', glaze: '#1E7E8C', cloth: '#2F6FD6',
      rope: '#D2B484', sand: '#E6CA92', brass: '#E2B454', gem: '#00E5FF'
    },
    obsidian_dune: {
      clay: '#584B46', clayDark: '#3A312E', glaze: '#A84A2C', cloth: '#7A2E3A',
      rope: '#A98A5C', sand: '#C7A974', brass: '#D9A441', gem: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.sunbaked_terracotta;
  const gemHex = resolveHex(accentColor, pal.gem);

  const potH = 0.74 * S;
  const rFoot = 0.145 * S;
  const rBelly = 0.255 * bellyFullness * S;
  const rNeck = 0.118 * S;
  const rRim = 0.156 * S;
  const footH = 0.045 * S;
  const bellyY = potH * 0.48;
  const neckY = potH * 0.80;
  const lidH = 0.165 * S;
  const rMiniBelly = 0.118 * S;
  const miniH = 0.30 * S;

  const L = strictLayout({
    S, potH, rFoot, rBelly, rNeck, rRim, footH, bellyY, neckY, lidH, rMiniBelly, miniH,
    bellyFullness, hasLidAndRope, hasCompanionJar
  });

  const matClay = makeMat('mat_pot_clay', 'primary_surface', {
    color: pal.clay, roughness: 0.86, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
  });
  const matClayDark = makeMat('mat_pot_clay_dark', 'stone_mineral', {
    color: pal.clayDark, roughness: 0.90, metalness: 0.02, microKind: 'stone'
  });
  const matGlaze = makeMat('mat_pot_glaze', 'secondary_trim', {
    color: pal.glaze, roughness: 0.36, metalness: 0.06, surfaceFinish: 'satin'
  });
  const matCloth = makeMat('mat_pot_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.82, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matRope = makeMat('mat_pot_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.88, metalness: 0.0, microKind: 'woven_basket'
  });
  const matSand = makeMat('mat_pot_sand', 'stone_mineral', {
    color: pal.sand, roughness: 0.90, metalness: 0.0, aoBottom: 0.62
  });
  const matCork = makeMat('mat_pot_cork', 'wood_natural', {
    color: '#A67B4B', roughness: 0.84, metalness: 0.0, microKind: 'cork'
  });
  const matBrass = makeMat('mat_pot_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGem = makeMat('mat_pot_gem', 'emissive_core', {
    color: gemHex, roughness: 0.12, metalness: 0.15,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.40 : 0.18,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.18,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.sunbaked_terracotta;
    const g = rHex(applied.accentColor, p.gem);
    if (matByName.mat_pot_clay) matByName.mat_pot_clay.color.set(p.clay);
    if (matByName.mat_pot_clay_dark) matByName.mat_pot_clay_dark.color.set(p.clayDark);
    if (matByName.mat_pot_glaze) matByName.mat_pot_glaze.color.set(p.glaze);
    if (matByName.mat_pot_cloth) matByName.mat_pot_cloth.color.set(p.cloth);
    if (matByName.mat_pot_rope) matByName.mat_pot_rope.color.set(p.rope);
    if (matByName.mat_pot_sand) matByName.mat_pot_sand.color.set(p.sand);
    if (matByName.mat_pot_brass) matByName.mat_pot_brass.color.set(p.brass);
    if (matByName.mat_pot_gem) {
      matByName.mat_pot_gem.color.set(g);
      setDayEmissive(matByName.mat_pot_gem, g, 0.18);
      setNightEmissive(matByName.mat_pot_gem, g, 1.40);
    }
  });

  const evalPotRadius = (y) => {
    const u = clamp(y / L.potH, 0, 1, 0);
    if (u <= 0.08) return L.rFoot * (0.94 + 0.08 * (u / 0.08));
    if (u <= 0.48) {
      const t = (u - 0.08) / 0.40;
      return L.rFoot * 1.02 + (L.rBelly - L.rFoot * 1.02) * Math.sin(t * Math.PI * 0.5);
    }
    if (u <= 0.80) {
      const t = (u - 0.48) / 0.32;
      const ease = 0.5 - 0.5 * Math.cos(t * Math.PI);
      return L.rBelly + (L.rNeck - L.rBelly) * ease;
    }
    const t = (u - 0.80) / 0.20;
    return L.rNeck + (L.rRim - L.rNeck) * Math.pow(t, 1.35);
  };

  const bodyPts = [[0, 0], [L.rFoot * 0.92, 0]];
  const profileSteps = 18;
  for (let i = 1; i <= profileSteps; i++) {
    const y = (i / profileSteps) * L.potH;
    bodyPts.push([evalPotRadius(y), y]);
  }
  bodyPts.push(
    [L.rRim + 0.016 * S, L.potH * 0.985],
    [L.rRim + 0.014 * S, L.potH * 1.012],
    [L.rRim * 0.86, L.potH * 1.018],
    [L.rNeck * 0.78, L.potH * 0.96],
    [L.rNeck * 0.72, L.potH * 0.76],
    [0, L.potH * 0.74]
  );
  const potBodyGeo = makeLatheProfile(bodyPts, 28, null, 34);
  const potBody = markNamedPart(makeMesh('pot_body', potBodyGeo, matClay));
  animGroup.add(potBody);
  potBodyGeo.dispose();

  const footRingPts = [
    [0, 0],
    [L.rFoot * 1.12, 0],
    [L.rFoot * 1.16, L.footH * 0.45],
    [L.rFoot * 1.08, L.footH],
    [L.rFoot * 0.86, L.footH],
    [0, L.footH * 0.85]
  ];
  const footRingGeo = makeLatheProfile(footRingPts, 24, null, 30);
  const footRing = markNamedPart(makeMesh('pot_foot_ring', footRingGeo, matClayDark));
  animGroup.add(footRing);
  footRingGeo.dispose();

  const buildGlazeBand = (name, yBot, yTop, radialPad) => {
    const pts = [];
    const steps = 6;
    const rInnerBot = evalPotRadius(yBot) - 0.004 * S;
    const rInnerTop = evalPotRadius(yTop) - 0.004 * S;
    pts.push([rInnerBot, yBot]);
    for (let i = 0; i <= steps; i++) {
      const f = i / steps;
      const y = yBot + (yTop - yBot) * f;
      const bulge = Math.sin(f * Math.PI) * 0.004 * S;
      pts.push([evalPotRadius(y) + radialPad + bulge, y]);
    }
    pts.push([rInnerTop, yTop], [rInnerBot, yBot]);
    const geo = makeLatheProfile(pts, 28, null, 28);
    const mesh = makeMesh(name, geo, matGlaze);
    animGroup.add(mesh);
    geo.dispose();
    return mesh;
  };

  markNamedPart(buildGlazeBand('pot_glaze_band_upper', L.potH * 0.62, L.potH * 0.71, 0.008 * S));
  buildGlazeBand('pot_glaze_band_lower', L.potH * 0.27, L.potH * 0.34, 0.008 * S);

  const rimCollarGeo = new THREE.TorusGeometry(L.rNeck + 0.012 * S, 0.015 * S, 10, 24);
  const rimCollar = makeMesh('pot_rim_collar', rimCollarGeo, matClayDark);
  rimCollar.rotation.x = Math.PI * 0.5;
  rimCollar.position.set(0, L.potH * 0.88, 0);
  animGroup.add(rimCollar);
  rimCollarGeo.dispose();

  const yHandleTop = L.potH * 0.84;
  const yHandleBot = L.potH * 0.53;
  const rAtTop = evalPotRadius(yHandleTop);
  const rAtBot = evalPotRadius(yHandleBot);
  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.048 * S, 0.056 * S, 0.012 * S, 2, 2.4));

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const handlePts = [
      [sgn * (rAtTop - 0.018 * S), yHandleTop, 0],
      [sgn * (rAtTop + 0.058 * S), yHandleTop + 0.024 * S, 0],
      [sgn * (L.rBelly + 0.058 * S), (yHandleTop + yHandleBot) * 0.52, 0],
      [sgn * (rAtBot + 0.036 * S), yHandleBot + 0.025 * S, 0],
      [sgn * (rAtBot - 0.022 * S), yHandleBot, 0]
    ];
    const handleGeo = makeTaperedTube(
      handlePts,
      [0.022 * S, 0.024 * S, 0.020 * S, 0.024 * S, 0.022 * S],
      16,
      10,
      { profile: 'strap', aspect: 0.62, normalHint: [0, 0, 1] }
    );
    const handleMesh = markNamedPart(makeMesh(`pot_handle_${tag}`, handleGeo, matClay));
    animGroup.add(handleMesh);
    handleGeo.dispose();

    const lugTop = makeMesh(`pot_lug_${tag}_top`, lugGeo, matClayDark);
    lugTop.position.set(sgn * (rAtTop + 0.004 * S), yHandleTop, 0);
    const lugBot = makeMesh(`pot_lug_${tag}_bot`, lugGeo, matClayDark);
    lugBot.position.set(sgn * (rAtBot + 0.004 * S), yHandleBot, 0);
    animGroup.add(lugTop, lugBot);
  }
  lugGeo.dispose();

  const ySeal = L.potH * 0.665;
  const rSeal = evalPotRadius(ySeal);
  const sealFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.068 * S, 0.024 * S, 0.014 * S, 2, 2.4));
  const sealFrame = markNamedPart(makeMesh('pot_brass_seal_frame', sealFrameGeo, matBrass));
  sealFrame.position.set(0, ySeal, rSeal + 0.006 * S);
  sealFrame.rotation.set(-0.34, 0, Math.PI * 0.25);
  animGroup.add(sealFrame);
  sealFrameGeo.dispose();

  const amberGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)));
  const amberGem = markNamedPart(makeMesh('pot_amber_gem', amberGemGeo, matGem, false));
  amberGem.position.set(0, ySeal + 0.003 * S, rSeal + 0.020 * S);
  amberGem.rotation.set(-0.34, 0.4, 0);
  animGroup.add(amberGem);
  amberGemGeo.dispose();

  const matMotifDecal = makeCanvasDecal('mat_pot_sunburst_motif', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'desert_sunburst', {
      bgColor: pal.glaze, primaryColor: pal.brass, accentColor: pal.clay, transparentBg: false
    });
  }, { width: 512, height: 512, clipCircle: true, roughness: 0.42, metalness: 0.14 });

  const motifDia = Math.min(L.rBelly * 0.88, 0.21 * S);
  mountSurfaceDecal('pot_motif_front', potBody, matMotifDecal, [motifDia, motifDia], {
    face: '+z', shape: 'circle', offsetUV: [0, -0.02 * S], surfaceOffset: 0.005 * S, conformToSurface: 'auto', parent: animGroup
  });
  mountSurfaceDecal('pot_motif_back', potBody, matMotifDecal, [motifDia, motifDia], {
    face: '-z', shape: 'circle', offsetUV: [0, -0.02 * S], surfaceOffset: 0.005 * S, conformToSurface: 'auto', parent: animGroup
  });

  const sandDriftGeo = makeSmoothBlob(L.rFoot * 1.48, {
    wSeg: 14, hSeg: 8, amp: 0.10, freq: 2.6, scaleX: 1.18, scaleY: 0.18, scaleZ: 1.08, seed: 11
  });
  const sandDrift = markNamedPart(makeMesh('pot_sand_drift', sandDriftGeo, matSand));
  sandDrift.position.set(0.015 * S, 0.028 * S, 0.010 * S);
  animGroup.add(sandDrift);
  sandDriftGeo.dispose();

  const pebbleSpecs = [
    [1, -L.rFoot * 1.28, L.rFoot * 0.62, 0.036 * S, 1.3, 0.65, 1.0],
    [2, L.rFoot * 1.18, -L.rFoot * 0.72, 0.042 * S, 1.2, 0.58, 1.15],
    [3, -L.rFoot * 0.55, -L.rFoot * 1.22, 0.030 * S, 1.1, 0.62, 0.95]
  ];
  for (const [idx, px, pz, pr, sx, sy, sz] of pebbleSpecs) {
    const pGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(pr, {
      wSeg: 6, hSeg: 5, amp: 0.14, freq: 2.2, scaleX: sx, scaleY: sy, scaleZ: sz, seed: 20 + idx
    })));
    const pebble = makeMesh(`pot_pebble_${idx}`, pGeo, matSand);
    pebble.position.set(px, pr * sy * 0.72, pz);
    pebble.rotation.set((rand() - 0.5) * 0.10, rand() * Math.PI * 2, (rand() - 0.5) * 0.10);
    animGroup.add(pebble);
    pGeo.dispose();
  }

  let topSocketY = L.potH * 1.018;

  if (L.hasLidAndRope) {
    const lidBaseY = L.potH * 0.96;
    const lidPts = [
      [0, 0],
      [L.rNeck * 0.76, 0],
      [L.rNeck * 0.80, 0.032 * S],
      [L.rRim * 0.96, 0.046 * S],
      [L.rRim * 0.88, 0.088 * S],
      [L.rRim * 0.42, L.lidH * 0.74],
      [0.022 * S, L.lidH * 0.82],
      [0.046 * S, L.lidH * 0.94],
      [0.036 * S, L.lidH * 1.06],
      [0, L.lidH * 1.10]
    ];
    const lidGeo = makeLatheProfile(lidPts, 24, null, 32);
    const lidMesh = markNamedPart(makeMesh('pot_stopper_lid', lidGeo, matClayDark));
    lidMesh.position.set(0, lidBaseY, 0);
    animGroup.add(lidMesh);
    lidGeo.dispose();

    const lidTrimGeo = new THREE.TorusGeometry(L.rRim * 0.84, 0.011 * S, 8, 22);
    const lidTrim = makeMesh('pot_lid_brass_ring', lidTrimGeo, matBrass);
    lidTrim.rotation.x = Math.PI * 0.5;
    lidTrim.position.set(0, lidBaseY + 0.068 * S, 0);
    animGroup.add(lidTrim);
    lidTrimGeo.dispose();

    const ropeGeo = wrapRibbonOnSurface(evalPotRadius, L.potH * 0.74, L.potH * 0.85, {
      turns: 2.5, samples: 48, thickness: 0.016 * S, width: 0.020 * S, embed: 0.004 * S, profile: 'round'
    });
    const ropeMesh = markNamedPart(makeMesh('pot_neck_rope', ropeGeo, matRope));
    animGroup.add(ropeMesh);
    ropeGeo.dispose();

    const rCharmAnchor = evalPotRadius(L.potH * 0.77);
    const charmAngle = 0.62;
    const cx = Math.sin(charmAngle) * (rCharmAnchor + 0.016 * S);
    const cz = Math.cos(charmAngle) * (rCharmAnchor + 0.016 * S);

    const tasselPts = [
      [cx, L.potH * 0.78, cz],
      [cx * 1.10, L.potH * 0.69, cz * 1.10],
      [cx * 1.24, L.potH * 0.58, cz * 1.24]
    ];
    const tasselGeo = makeTaperedTube(tasselPts, [0.010 * S, 0.012 * S, 0.018 * S], 10, 8, { profile: 'round' });
    const tasselMesh = makeMesh('pot_rope_tassel', tasselGeo, matRope);
    animGroup.add(tasselMesh);
    tasselGeo.dispose();

    const charmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.056 * S, 0.012 * S, 0.006 * S, 1, 2.5));
    const charmMesh = markNamedPart(makeMesh('pot_brass_talisman', charmGeo, matBrass));
    charmMesh.position.set(cx * 1.26, L.potH * 0.55, cz * 1.26);
    charmMesh.rotation.set(0.18, charmAngle, -0.08);
    animGroup.add(charmMesh);
    charmGeo.dispose();

    const scarfAngle = -0.78;
    const rScarf = evalPotRadius(L.potH * 0.80);
    const scarfGeo = makeSubdividedSheet(0.13 * S, 0.24 * S, 0.012 * S, {
      segX: 6, segY: 8, topWidthRatio: 0.72, bottomWidthRatio: 1.18, curveZ: 0.038 * S, wrapCurvX: 1.4, pleatAmp: 0.008 * S, pleatCount: 3, centered: false
    });
    const scarfMesh = markNamedPart(makeMesh('pot_cloth_scarf', scarfGeo, matCloth));
    scarfMesh.position.set(Math.sin(scarfAngle) * (rScarf + 0.010 * S), L.potH * 0.80, Math.cos(scarfAngle) * (rScarf + 0.010 * S));
    scarfMesh.rotation.set(0.24, scarfAngle, 0.08);
    animGroup.add(scarfMesh);
    scarfGeo.dispose();

    topSocketY = lidBaseY + L.lidH * 1.10;
  }

  if (L.hasCompanionJar) {
    const pairDist = L.rBelly + L.rMiniBelly + 0.026 * S;
    const pairAng = 0.72;
    const miniX = Math.sin(pairAng) * pairDist;
    const miniZ = Math.cos(pairAng) * pairDist;

    const miniPts = [
      [0, 0],
      [L.rMiniBelly * 0.62, 0],
      [L.rMiniBelly * 0.72, L.miniH * 0.14],
      [L.rMiniBelly, L.miniH * 0.44],
      [L.rMiniBelly * 0.88, L.miniH * 0.68],
      [L.rMiniBelly * 0.52, L.miniH * 0.84],
      [L.rMiniBelly * 0.64, L.miniH * 0.96],
      [L.rMiniBelly * 0.52, L.miniH],
      [L.rMiniBelly * 0.40, L.miniH * 0.88],
      [0, L.miniH * 0.86]
    ];
    const miniGeo = makeLatheProfile(miniPts, 20, null, 32);
    const miniJar = markNamedPart(makeMesh('companion_spice_jar', miniGeo, matClay));
    miniJar.position.set(miniX, 0, miniZ);
    miniJar.rotation.y = pairAng;
    animGroup.add(miniJar);
    miniGeo.dispose();

    const miniBandGeo = new THREE.TorusGeometry(L.rMiniBelly * 0.96, 0.010 * S, 8, 20);
    const miniBand = makeMesh('companion_jar_band', miniBandGeo, matGlaze);
    miniBand.rotation.x = Math.PI * 0.5;
    miniBand.position.set(miniX, L.miniH * 0.48, miniZ);
    animGroup.add(miniBand);
    miniBandGeo.dispose();

    const corkPts = [
      [0, 0],
      [L.rMiniBelly * 0.42, 0],
      [L.rMiniBelly * 0.50, 0.056 * S],
      [L.rMiniBelly * 0.44, 0.066 * S],
      [0, 0.068 * S]
    ];
    const corkGeo = makeLatheProfile(corkPts, 16, null, 28);
    const corkMesh = markNamedPart(makeMesh('companion_jar_cork', corkGeo, matCork));
    corkMesh.position.set(miniX, L.miniH * 0.88, miniZ);
    animGroup.add(corkMesh);
    corkGeo.dispose();
  }

  addSocket('top_stack', animGroup, [0, topSocketY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('tile_center', animGroup, [0, 0, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_desert_pot_main',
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