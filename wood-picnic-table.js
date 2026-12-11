// Asset: wood_picnic_table | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Blueprint: Stylized A-frame timber picnic table with dual benches, forged carriage bolts,
// optional brass umbrella grommet, and asymmetric woven runner + camp lantern night vignette.

export const meta = {
  id: 'wood_picnic_table',
  name: 'Wood Picnic Table',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.15,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'seating_bench', 'surface_placement', 'customizable_colorway'],
  sceneTags: ['camping', 'outdoor', 'picnic', 'table', 'wood', 'park', 'bench', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Center of the picnic tabletop for placing food baskets, maps, or camp props',
    seat_point_1: 'Front-left bench seating anchor facing inward toward the tabletop',
    seat_point_2: 'Front-right bench seating anchor facing inward toward the tabletop',
    seat_point_3: 'Rear-left bench seating anchor facing inward toward the tabletop',
    seat_point_4: 'Rear-right bench seating anchor facing inward toward the tabletop'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cedar_park',
      options: ['cedar_park', 'weathered_pine', 'redwood_cabin']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    tableLength: {
      type: 'number',
      group: 'proportion',
      default: 1.80,
      min: 1.40,
      max: 2.20,
      step: 0.10
    },
    hasCampLantern: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasUmbrellaHole: {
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
      label: 'Cedar Park Picnic Table',
      values: { colorway: 'cedar_park', accentColor: '', tableLength: 1.80, hasCampLantern: true, hasUmbrellaHole: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Trailside Table',
      values: { colorway: 'weathered_pine', accentColor: '', tableLength: 1.40, hasCampLantern: false, hasUmbrellaHole: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Redwood Feast Table',
      values: { colorway: 'redwood_cabin', accentColor: '', tableLength: 2.20, hasCampLantern: true, hasUmbrellaHole: true, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Campfire Night Lantern Table',
      values: { colorway: 'cedar_park', accentColor: '#FF9E2C', tableLength: 1.85, hasCampLantern: true, hasUmbrellaHole: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Bare Pine Park Table',
      values: { colorway: 'weathered_pine', accentColor: '#3B8C5A', tableLength: 1.70, hasCampLantern: false, hasUmbrellaHole: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'camp_fire_pit',
    'camping_canvas_tent',
    'park_trash_bin',
    'outdoor_grill_stand'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cedar_park', 'weathered_pine', 'redwood_cabin'], 'cedar_park');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const tableLength = clamp(options.tableLength, 1.40, 2.20, 1.80);
  const hasCampLantern = options.hasCampLantern !== undefined ? Boolean(options.hasCampLantern) : true;
  const hasUmbrellaHole = options.hasUmbrellaHole !== undefined ? Boolean(options.hasUmbrellaHole) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, tableLength, hasCampLantern, hasUmbrellaHole, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });
  const sm = roleProfile.smoothness || 2.35;

  const PALETTES = {
    cedar_park:     { wood: '#9C6B3F', woodAlt: '#8A5B32', frameWood: '#734A27', iron: '#3A414A', brass: '#D4A24C', cloth: '#C93B4B', enamel: '#2F6FD6', glow: '#FF9E2C' },
    weathered_pine: { wood: '#B49B7A', woodAlt: '#A18868', frameWood: '#7E6A52', iron: '#434A54', brass: '#C49A48', cloth: '#3B8C5A', enamel: '#E2C285', glow: '#FFB84D' },
    redwood_cabin:  { wood: '#87462B', woodAlt: '#753B23', frameWood: '#5A2C1A', iron: '#2F353E', brass: '#E0AE4E', cloth: '#2F6FD6', enamel: '#C93B4B', glow: '#FF8A2B' }
  };
  const pal = PALETTES[colorway] || PALETTES.cedar_park;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const L = strictLayout({
    S,
    tableL: tableLength * S,
    tableH: 0.75 * S,
    benchH: 0.45 * S,
    topD: 0.82 * S,
    plankThick: 0.046 * S,
    plankGap: 0.014 * S,
    benchD: 0.30 * S,
    benchCenterZ: 0.66 * S,
    frameX: tableLength * 0.34 * S,
    legThickX: 0.056 * S,
    legWidthZ: 0.095 * S,
    footPadH: 0.022 * S,
    cleatH: 0.072 * S,
    bearerH: 0.082 * S,
    bearerThickX: 0.052 * S,
    hasCampLantern,
    hasUmbrellaHole
  });

  const matWood = makeMat('mat_picnic_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matWoodAlt = makeMat('mat_picnic_wood_alt', 'wood_natural', {
    color: pal.woodAlt, roughness: 0.78, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matFrameWood = makeMat('mat_picnic_frame_wood', 'wood_natural', {
    color: pal.frameWood, roughness: 0.76, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matIron = makeMat('mat_picnic_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_picnic_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matCloth = makeMat('mat_picnic_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.86, metalness: 0.01, microKind: 'cloth_fold'
  });
  const matEnamel = makeMat('mat_picnic_enamel', 'secondary_trim', {
    color: pal.enamel, roughness: 0.30, metalness: 0.14
  });
  const matGlass = makeMat('mat_picnic_glass', 'glass_clear', {
    color: '#D8F1FF', roughness: 0.10, metalness: 0.10,
    transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_picnic_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cedar_park;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_picnic_wood) matByName.mat_picnic_wood.color.set(p.wood);
    if (matByName.mat_picnic_wood_alt) matByName.mat_picnic_wood_alt.color.set(p.woodAlt);
    if (matByName.mat_picnic_frame_wood) matByName.mat_picnic_frame_wood.color.set(p.frameWood);
    if (matByName.mat_picnic_iron) matByName.mat_picnic_iron.color.set(p.iron);
    if (matByName.mat_picnic_brass) matByName.mat_picnic_brass.color.set(p.brass);
    if (matByName.mat_picnic_cloth) matByName.mat_picnic_cloth.color.set(p.cloth);
    if (matByName.mat_picnic_enamel) matByName.mat_picnic_enamel.color.set(p.enamel);
    if (matByName.mat_picnic_glow) {
      matByName.mat_picnic_glow.color.set(gHex);
      setDayEmissive(matByName.mat_picnic_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_picnic_glow, gHex, 1.65);
    }
  });

  const topPlankCount = 5;
  const topPlankD = (L.topD - L.plankGap * (topPlankCount - 1)) / topPlankCount;
  const topPlankY = L.tableH - L.plankThick * 0.5;
  const topPlankGeo = makeRoundedBox(L.tableL, L.plankThick, topPlankD, 0.011 * S, 2, sm);
  const boltHeadGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
  const washerGeo = new THREE.CylinderGeometry(0.018 * S, 0.018 * S, 0.005 * S, 8);

  for (let i = 0; i < topPlankCount; i++) {
    const pz = -L.topD * 0.5 + topPlankD * 0.5 + i * (topPlankD + L.plankGap);
    const pMat = i % 2 === 0 ? matWood : matWoodAlt;
    const plank = markNamedPart(makeMesh(`tabletop_plank_${i + 1}`, topPlankGeo, pMat));
    const microTilt = (rand() - 0.5) * 0.012;
    plank.position.set(0, topPlankY, pz);
    plank.rotation.set(microTilt, 0, (rand() - 0.5) * 0.004);
    animGroup.add(plank);

    if (i === 0 || i === 2 || i === 4) {
      for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const bx = sx * L.frameX;
        const bolt = makeMesh(`top_bolt_${i + 1}_${tag}`, boltHeadGeo, matIron);
        bolt.scale.set(1, 0.55, 1);
        bolt.position.set(bx, L.tableH + 0.004 * S, pz);
        animGroup.add(bolt);
      }
    }
  }
  topPlankGeo.dispose();

  const benchPlankD = (L.benchD - L.plankGap) * 0.5;
  const benchPlankY = L.benchH - L.plankThick * 0.5;
  const benchPlankGeo = makeRoundedBox(L.tableL * 0.98, L.plankThick, benchPlankD, 0.011 * S, 2, sm);

  for (const sz of [-1, 1]) {
    const sideTag = sz > 0 ? 'front' : 'rear';
    for (let bi = 0; bi < 2; bi++) {
      const bz = sz * L.benchCenterZ + (bi === 0 ? -1 : 1) * (benchPlankD * 0.5 + L.plankGap * 0.5);
      const bMat = (bi + (sz > 0 ? 0 : 1)) % 2 === 0 ? matWood : matWoodAlt;
      const bPlank = markNamedPart(makeMesh(`bench_${sideTag}_plank_${bi + 1}`, benchPlankGeo, bMat));
      bPlank.position.set(0, benchPlankY, bz);
      bPlank.rotation.set((rand() - 0.5) * 0.010, 0, (rand() - 0.5) * 0.004);
      animGroup.add(bPlank);

      for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const bolt = makeMesh(`bench_bolt_${sideTag}_${bi + 1}_${tag}`, boltHeadGeo, matIron);
        bolt.scale.set(1, 0.55, 1);
        bolt.position.set(sx * L.frameX, L.benchH + 0.004 * S, bz);
        animGroup.add(bolt);
      }
    }
  }
  benchPlankGeo.dispose();

  const cleatY = L.tableH - L.plankThick - L.cleatH * 0.5 + 0.008 * S;
  const bearerY = L.benchH - L.plankThick - L.bearerH * 0.5 + 0.008 * S;
  const legTopY = L.tableH - L.plankThick + 0.012 * S;
  const legBotY = L.footPadH * 0.55;
  const bearerSpanZ = (L.benchCenterZ + L.benchD * 0.44) * 2;
  const cleatSpanZ = L.topD * 0.90;

  const legFrontGeo = makeBeveledExtrude([
    [0.36 * S, legBotY],
    [0.465 * S, legBotY],
    [0.295 * S, legTopY],
    [0.19 * S, legTopY]
  ], L.legThickX, 0.009 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 });

  const legRearGeo = makeBeveledExtrude([
    [-0.465 * S, legBotY],
    [-0.36 * S, legBotY],
    [-0.19 * S, legTopY],
    [-0.295 * S, legTopY]
  ], L.legThickX, 0.009 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 });

  const footPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.legThickX + 0.032 * S, L.footPadH, 0.145 * S, 0.007 * S, 1, 2.8));
  const cleatGeo = makeRoundedBox(L.bearerThickX, L.cleatH, cleatSpanZ, 0.010 * S, 2, sm);
  const bearerGeo = makeRoundedBox(L.bearerThickX, L.bearerH, bearerSpanZ, 0.011 * S, 2, sm);
  const gussetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.105 * S, 0.115 * S, 0.004 * S, 1, 2.8));

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const fx = sx * L.frameX;
    const beamX = fx - sx * (L.legThickX * 0.5 + L.bearerThickX * 0.5 - 0.008 * S);

    const legF = markNamedPart(makeMesh(`aframe_leg_${tag}_f`, legFrontGeo, matFrameWood));
    legF.position.set(fx, 0, 0);
    const legB = markNamedPart(makeMesh(`aframe_leg_${tag}_b`, legRearGeo, matFrameWood));
    legB.position.set(fx, 0, 0);
    animGroup.add(legF, legB);

    for (const sz of [-1, 1]) {
      const fTag = sz > 0 ? 'f' : 'b';
      const foot = makeMesh(`aframe_foot_${tag}_${fTag}`, footPadGeo, matIron);
      foot.position.set(fx, L.footPadH * 0.5, sz * 0.412 * S);
      animGroup.add(foot);

      const gusset = makeMesh(`aframe_gusset_${tag}_${fTag}`, gussetGeo, matIron);
      gusset.position.set(fx + sx * (L.legThickX * 0.5 + 0.004 * S), bearerY, sz * 0.315 * S);
      animGroup.add(gusset);

      const wash = makeMesh(`aframe_washer_${tag}_${fTag}`, washerGeo, matBrass);
      wash.rotation.z = Math.PI * 0.5;
      wash.position.set(fx + sx * (L.legThickX * 0.5 + 0.012 * S), bearerY, sz * 0.315 * S);
      const nut = makeMesh(`aframe_bolt_${tag}_${fTag}`, boltHeadGeo, matIron);
      nut.scale.set(0.65, 1, 1);
      nut.position.set(fx + sx * (L.legThickX * 0.5 + 0.016 * S), bearerY, sz * 0.315 * S);
      animGroup.add(wash, nut);
    }

    const cleat = markNamedPart(makeMesh(`aframe_cleat_${tag}`, cleatGeo, matFrameWood));
    cleat.position.set(beamX, cleatY, 0);
    const bearer = markNamedPart(makeMesh(`aframe_bearer_${tag}`, bearerGeo, matFrameWood));
    bearer.position.set(beamX, bearerY, 0);
    animGroup.add(cleat, bearer);

    makeStrutBetween(
      `aframe_diag_brace_${tag}`,
      [0, cleatY - 0.010 * S, 0],
      [beamX, bearerY, 0],
      0.026 * S,
      matFrameWood,
      { parent: animGroup, embed: 0.022 * S, radialSeg: 8 }
    );
  }
  legFrontGeo.dispose(); legRearGeo.dispose(); footPadGeo.dispose();
  cleatGeo.dispose(); bearerGeo.dispose(); gussetGeo.dispose();
  boltHeadGeo.dispose(); washerGeo.dispose();

  const spineLen = L.frameX * 2 + 0.06 * S;
  const spineGeo = makeRoundedBox(spineLen, 0.056 * S, 0.072 * S, 0.009 * S, 2, sm);
  const spine = markNamedPart(makeMesh('table_center_spine', spineGeo, matFrameWood));
  spine.position.set(0, cleatY - 0.006 * S, 0);
  animGroup.add(spine);
  spineGeo.dispose();

  const plaqueFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.054 * S, 0.014 * S, 0.004 * S, 1, 2.8));
  const plaqueFrame = markNamedPart(makeMesh('park_plaque_frame', plaqueFrameGeo, matBrass));
  plaqueFrame.position.set(L.frameX - 0.046 * S, bearerY, bearerSpanZ * 0.5 + 0.004 * S);
  animGroup.add(plaqueFrame);
  plaqueFrameGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_park_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2A16';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E0AE4E';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF3D1';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CAMP GROVE #04', w * 0.5, h * 0.52, w - 32);
  }, { width: 256, height: 96, roughness: 0.34, metalness: 0.28 });
  mountSurfaceDecal('park_plaque_label', plaqueFrame, matPlaqueDecal, [0.142 * S, 0.042 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  if (L.hasUmbrellaHole) {
    const grommetGeo = makeLatheProfile([
      [0.022 * S, 0],
      [0.042 * S, 0],
      [0.042 * S, 0.010 * S],
      [0.032 * S, 0.014 * S],
      [0.022 * S, 0.014 * S],
      [0.022 * S, 0]
    ], 16);
    const grommet = markNamedPart(makeMesh('umbrella_brass_grommet', grommetGeo, matBrass));
    grommet.position.set(0, L.tableH - 0.002 * S, 0);
    animGroup.add(grommet);
    grommetGeo.dispose();

    const plugGeo = makeLatheProfile([
      [0, 0],
      [0.021 * S, 0],
      [0.021 * S, 0.011 * S],
      [0, 0.013 * S]
    ], 12);
    const plug = makeMesh('umbrella_center_plug', plugGeo, matIron);
    plug.position.set(0, L.tableH - 0.001 * S, 0);
    animGroup.add(plug);
    plugGeo.dispose();

    const guideBlock = makeMesh('umbrella_lower_brace', makeRoundedBox(0.14 * S, 0.048 * S, 0.14 * S, 0.008 * S, 1, sm), matFrameWood);
    guideBlock.position.set(0, bearerY + 0.12 * S, 0);
    const guideRingGeo = makeLatheProfile([
      [0.024 * S, 0],
      [0.038 * S, 0],
      [0.038 * S, 0.028 * S],
      [0.024 * S, 0.028 * S],
      [0.024 * S, 0]
    ], 12);
    const guideRing = makeMesh('umbrella_pole_collar', guideRingGeo, matIron);
    guideRing.position.set(0, bearerY + 0.14 * S, 0);
    animGroup.add(guideBlock, guideRing);
    guideRingGeo.dispose();
  }

  if (L.hasCampLantern) {
    const runX = -L.tableL * 0.22;
    const runW = 0.34 * S;
    const runThick = 0.010 * S;
    const runnerTop = markNamedPart(makeMesh('picnic_runner_top', makeRoundedBox(runW, runThick, L.topD + 0.016 * S, 0.004 * S, 2, 2.4), matCloth));
    runnerTop.position.set(runX, L.tableH + runThick * 0.5 + 0.002 * S, 0);
    animGroup.add(runnerTop);

    const drapeGeo = makeRoundedBox(runW, 0.135 * S, 0.012 * S, 0.004 * S, 2, 2.4);
    for (const sz of [-1, 1]) {
      const drape = makeMesh(`picnic_runner_drape_${sz > 0 ? 'f' : 'b'}`, drapeGeo, matCloth);
      drape.position.set(runX, L.tableH - 0.062 * S, sz * (L.topD * 0.5 + 0.012 * S));
      drape.rotation.x = -sz * 0.08;
      animGroup.add(drape);
    }
    drapeGeo.dispose();

    const lx = runX - 0.04 * S;
    const lz = -0.10 * S;
    const ly = L.tableH + runThick + 0.001 * S;

    const fountGeo = makeLatheProfile([
      [0, 0],
      [0.068 * S, 0],
      [0.072 * S, 0.022 * S],
      [0.062 * S, 0.056 * S],
      [0.044 * S, 0.068 * S],
      [0, 0.068 * S]
    ], 14);
    const fount = markNamedPart(makeMesh('camp_lantern_fount', fountGeo, matBrass));
    fount.position.set(lx, ly, lz);
    animGroup.add(fount);
    fountGeo.dispose();

    const glassGeo = new THREE.CylinderGeometry(0.044 * S, 0.048 * S, 0.115 * S, 14, 1, false);
    const glass = makeMesh('camp_lantern_glass', glassGeo, matGlass, false);
    glass.position.set(lx, ly + 0.122 * S, lz);
    animGroup.add(glass);
    glassGeo.dispose();

    const mantleGeo = makeLatheProfile([
      [0, 0],
      [0.022 * S, 0.015 * S],
      [0.024 * S, 0.045 * S],
      [0.012 * S, 0.068 * S],
      [0, 0.074 * S]
    ], 10);
    const mantle = markNamedPart(makeMesh('camp_lantern_mantle', mantleGeo, matGlow, false));
    mantle.position.set(lx, ly + 0.082 * S, lz);
    animGroup.add(mantle);
    mantleGeo.dispose();

    const hoodGeo = makeLatheProfile([
      [0, 0],
      [0.072 * S, 0],
      [0.066 * S, 0.018 * S],
      [0.042 * S, 0.044 * S],
      [0.028 * S, 0.064 * S],
      [0, 0.070 * S]
    ], 14);
    const hood = makeMesh('camp_lantern_hood', hoodGeo, matBrass);
    hood.position.set(lx, ly + 0.176 * S, lz);
    animGroup.add(hood);
    hoodGeo.dispose();

    for (let ci = 0; ci < 4; ci++) {
      const ang = (ci * Math.PI) * 0.5 + Math.PI * 0.25;
      const rx = Math.cos(ang) * 0.056 * S;
      const rz = Math.sin(ang) * 0.056 * S;
      makeStrutBetween(
        `camp_lantern_rod_${ci + 1}`,
        [lx + rx, ly + 0.056 * S, lz + rz],
        [lx + rx, ly + 0.184 * S, lz + rz],
        0.005 * S,
        matIron,
        { parent: animGroup, embed: 0.008 * S, radialSeg: 6 }
      );
    }

    const bailGeo = new THREE.TorusGeometry(0.066 * S, 0.005 * S, 6, 14, Math.PI);
    const bail = makeMesh('camp_lantern_bail', bailGeo, matIron);
    bail.position.set(lx, ly + 0.215 * S, lz);
    bail.rotation.y = 0.45;
    animGroup.add(bail);
    bailGeo.dispose();

    const mx = runX + 0.085 * S;
    const mz = 0.16 * S;
    const mugGeo = makeLatheProfile([
      [0, 0],
      [0.040 * S, 0],
      [0.043 * S, 0.082 * S],
      [0.045 * S, 0.088 * S],
      [0.036 * S, 0.088 * S],
      [0.034 * S, 0.014 * S],
      [0, 0.014 * S]
    ], 14);
    const mug = markNamedPart(makeMesh('camp_enamel_mug', mugGeo, matEnamel));
    mug.position.set(mx, ly, mz);
    animGroup.add(mug);
    mugGeo.dispose();

    const mugHandleGeo = new THREE.TorusGeometry(0.026 * S, 0.006 * S, 6, 12, Math.PI);
    const mugHandle = makeMesh('camp_mug_handle', mugHandleGeo, matIron);
    mugHandle.position.set(mx + 0.038 * S, ly + 0.046 * S, mz);
    mugHandle.rotation.z = -Math.PI * 0.5;
    mugHandle.rotation.y = 0.35;
    animGroup.add(mugHandle);
    mugHandleGeo.dispose();
  }

  addSocket('tabletop_center', animGroup, [0, L.tableH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('seat_point_1', animGroup, [-L.tableL * 0.24, L.benchH, L.benchCenterZ], [0, Math.PI, 0], {
    accepts: ['character_rider']
  });
  addSocket('seat_point_2', animGroup, [L.tableL * 0.24, L.benchH, L.benchCenterZ], [0, Math.PI, 0], {
    accepts: ['character_rider']
  });
  addSocket('seat_point_3', animGroup, [-L.tableL * 0.24, L.benchH, -L.benchCenterZ], [0, 0, 0], {
    accepts: ['character_rider']
  });
  addSocket('seat_point_4', animGroup, [L.tableL * 0.24, L.benchH, -L.benchCenterZ], [0, 0, 0], {
    accepts: ['character_rider']
  });

  addCollider({
    name: 'col_picnic_table_core',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.tableH * 0.5, 0],
    halfExtents: [L.tableL * 0.5, L.tableH * 0.5, L.topD * 0.5],
    layer: 'prop'
  });
  addCollider({
    name: 'col_picnic_bench_front',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.benchH * 0.5, L.benchCenterZ],
    halfExtents: [L.tableL * 0.49, L.benchH * 0.5, L.benchD * 0.5],
    layer: 'prop'
  });
  addCollider({
    name: 'col_picnic_bench_rear',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.benchH * 0.5, -L.benchCenterZ],
    halfExtents: [L.tableL * 0.49, L.benchH * 0.5, L.benchD * 0.5],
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