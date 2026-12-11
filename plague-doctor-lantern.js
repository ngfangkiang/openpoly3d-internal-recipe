// Asset: plague_doctor_lantern | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Gothic plague doctor apothecary lantern with hinged glass door, beak-mask crest, swinging bail, and alchemical core.
export const meta = {
  id: 'plague_doctor_lantern',
  name: 'Plague Doctor Lantern',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.32,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'light_source', 'customizable_colorway'],
  sceneTags: ['lantern', 'plague_doctor', 'gothic', 'apothecary', 'lamp', 'prop', 'alchemical'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside the lantern chamber above the herbal censer dish for flames, candles, or glowing relics',
    top_stack: 'Top chimney finial anchor for suspension hooks, chains, or perched ravens'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'verdigris_bronze',
      options: ['verdigris_bronze', 'soot_iron', 'gilded_apothecary']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    lanternHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.64,
      min: 0.52,
      max: 0.78,
      step: 0.02
    },
    hasApothecaryKit: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.0,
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Verdigris Apothecary Lantern',
      values: { colorway: 'verdigris_bronze', accentColor: '', lanternHeight: 0.64, hasApothecaryKit: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Soot Watchman Lantern',
      values: { colorway: 'soot_iron', accentColor: '', lanternHeight: 0.52, hasApothecaryKit: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Gilded Master Lantern',
      values: { colorway: 'gilded_apothecary', accentColor: '', lanternHeight: 0.78, hasApothecaryKit: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Miasma Alchemical Glow',
      values: { colorway: 'soot_iron', accentColor: '#39FF88', lanternHeight: 0.66, hasApothecaryKit: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tall Stripped Brass Beacon',
      values: { colorway: 'gilded_apothecary', accentColor: '#FF9E2C', lanternHeight: 0.72, hasApothecaryKit: false, openAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'apothecary_herb_satchel',
    'plague_doctor_staff',
    'gothic_wall_sconce',
    'alchemical_vial_rack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeBeveledExtrude, makeTaperedTube,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['verdigris_bronze', 'soot_iron', 'gilded_apothecary'], 'verdigris_bronze');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const lanternHeight = clamp(options.lanternHeight, 0.52, 0.78, 0.64);
  const hasApothecaryKit = options.hasApothecaryKit !== undefined ? Boolean(options.hasApothecaryKit) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, lanternHeight, hasApothecaryKit, openAmount, nightMode, scale: scaleVal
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
    verdigris_bronze:  { frame: '#3C4A47', trim: '#C6994B', leather: '#5A3A24', glass: '#B5E8D5', glow: '#48F59B', wax: '#D64545' },
    soot_iron:         { frame: '#2E333B', trim: '#8E98A6', leather: '#463122', glass: '#9FD3E8', glow: '#39FF88', wax: '#B8333D' },
    gilded_apothecary: { frame: '#4A3930', trim: '#E0B24C', leather: '#6B3E26', glass: '#F5E4B8', glow: '#FF9E2C', wax: '#C93B4B' }
  };
  const pal = PALETTES[colorway] || PALETTES.verdigris_bronze;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const totalH = lanternHeight * S;
  const footH = 0.032 * S;
  const plinthH = 0.072 * S;
  const baseW = 0.255 * S;
  const collarH = 0.034 * S;
  const chamberW = 0.195 * S;
  const chamberHalfW = chamberW * 0.5;
  const chamberBotY = footH + plinthH + collarH * 0.65;
  const chamberH = Math.max(0.20 * S, totalH * 0.43);
  const chamberMidY = chamberBotY + chamberH * 0.5;
  const chamberTopY = chamberBotY + chamberH;
  const corniceH = 0.038 * S;
  const canopyBotY = chamberTopY + corniceH * 0.55;
  const canopyH = Math.max(0.115 * S, totalH * 0.20);
  const canopyTopY = canopyBotY + canopyH;
  const chimneyH = Math.max(0.088 * S, totalH * 0.145);
  const chimneyTopY = canopyTopY + chimneyH;
  const rChimney = 0.044 * S;
  const rPost = 0.014 * S;
  const doorW = chamberW - rPost * 1.4;
  const doorH = chamberH - 0.012 * S;
  const bailSpan = 0.115 * S;
  const bailH = 0.118 * S;
  const sm = clamp(roleProfile.smoothness, 2.2, 2.7, 2.45);

  const L = strictLayout({
    S, totalH, footH, plinthH, baseW, collarH,
    chamberW, chamberHalfW, chamberBotY, chamberH, chamberMidY, chamberTopY,
    corniceH, canopyBotY, canopyH, canopyTopY, chimneyH, chimneyTopY,
    rChimney, rPost, doorW, doorH, bailSpan, bailH, sm
  });

  const matFrame = makeMat('mat_lantern_frame', 'metal_hardware', {
    color: pal.frame, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86,
    microTexture: true, microKind: 'metal', weathering: 'subtle'
  });
  const matTrim = makeMat('mat_lantern_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matLeather = makeMat('mat_lantern_leather', 'cloth_accent', {
    color: pal.leather, roughness: 0.76, metalness: 0.03,
    microTexture: true, microKind: 'leather'
  });
  const matCork = makeMat('mat_lantern_cork', 'wood_natural', {
    color: '#A98258', roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'cork'
  });
  const matWax = makeMat('mat_lantern_wax', 'primary_surface', {
    color: pal.wax, roughness: 0.48, metalness: 0.04
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.12, metalness: 0.14,
    transparent: true, opacity: 0.32, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_lantern_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.verdigris_bronze;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_lantern_frame) matByName.mat_lantern_frame.color.set(p.frame);
    if (matByName.mat_lantern_trim) matByName.mat_lantern_trim.color.set(p.trim);
    if (matByName.mat_lantern_leather) matByName.mat_lantern_leather.color.set(p.leather);
    if (matByName.mat_lantern_wax) matByName.mat_lantern_wax.color.set(p.wax);
    if (matByName.mat_lantern_glass) matByName.mat_lantern_glass.color.set(p.glass);
    if (matByName.mat_lantern_glow) {
      matByName.mat_lantern_glow.color.set(gHex);
      setDayEmissive(matByName.mat_lantern_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_lantern_glow, gHex, 1.45);
    }
  });

  // 1. Stepped Gothic Plinth Base & 4 Clawed Feet
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.plinthH, L.baseW, 0.016 * S, 2, L.sm, 0.88));
  const plinthMesh = markNamedPart(makeMesh('lantern_base_plinth', plinthGeo, matFrame));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.chamberW + 0.026 * S, L.collarH, L.chamberW + 0.026 * S, 0.010 * S, 2, L.sm, 0.94));
  const collarMesh = markNamedPart(makeMesh('lantern_base_collar', collarGeo, matTrim));
  collarMesh.position.set(0, L.footH + L.plinthH + L.collarH * 0.35, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.footH + 0.010 * S, 0.056 * S, 0.012 * S, 2, 2.35, 0.78));
  const rivetGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
  const footOffset = L.baseW * 0.5 - 0.028 * S;
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const fTag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`lantern_foot_${fTag}`, footGeo, matTrim);
      foot.position.set(sx * footOffset, (L.footH + 0.010 * S) * 0.5, sz * footOffset);
      animGroup.add(foot);

      const rivet = makeMesh(`lantern_base_rivet_${fTag}`, rivetGeo, matTrim);
      rivet.position.set(sx * (L.chamberHalfW + 0.010 * S), L.footH + L.plinthH * 0.65, sz * (L.chamberHalfW + 0.010 * S));
      animGroup.add(rivet);
    }
  }
  footGeo.dispose();

  // Front Apothecary Nameplate Decal on Plinth
  const matPlaqueDecal = makeCanvasDecal('mat_lantern_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2A221B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2D07B';
    ctx2d.font = 'bold 26px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('MEDICUS XIV', w * 0.5, h * 0.52, w - 32);
  }, { width: 256, height: 80, roughness: 0.36, metalness: 0.25 });
  mountSurfaceDecal('lantern_front_plaque', plinthMesh, matPlaqueDecal, [0.135 * S, 0.042 * S], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // 2. Chamber Corner Posts, Fixed Gothic Arch Tracery & Glass Panes (Left, Right, Back)
  const capRingGeo = new THREE.CylinderGeometry(L.rPost * 1.38, L.rPost * 1.48, 0.018 * S, 8);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const pTag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const px = sx * L.chamberHalfW;
      const pz = sz * L.chamberHalfW;
      makeStrutBetween(
        `lantern_post_${pTag}`,
        [px, L.chamberBotY, pz],
        [px, L.chamberTopY, pz],
        [L.rPost, L.rPost * 0.96],
        matFrame,
        { embed: 0.014 * S, radialSeg: 10, parent: animGroup }
      );
      const botCap = makeMesh(`lantern_post_cap_b_${pTag}`, capRingGeo, matTrim);
      botCap.position.set(px, L.chamberBotY + 0.010 * S, pz);
      animGroup.add(botCap);
      const topCap = makeMesh(`lantern_post_cap_t_${pTag}`, capRingGeo, matTrim);
      topCap.position.set(px, L.chamberTopY - 0.010 * S, pz);
      animGroup.add(topCap);
    }
  }
  capRingGeo.dispose();

  const paneW = L.chamberW - L.rPost * 1.9;
  const paneH = L.chamberH - 0.014 * S;
  const paneThick = 0.006 * S;
  const glassPaneGeo = makeRoundedBox(paneW, paneH, paneThick, 0.002 * S, 1, 2.0);
  const archPts = [
    [-paneW * 0.5, 0],
    [-paneW * 0.44, 0.038 * S],
    [-paneW * 0.22, 0.068 * S],
    [0, 0.082 * S],
    [paneW * 0.22, 0.068 * S],
    [paneW * 0.44, 0.038 * S],
    [paneW * 0.5, 0]
  ];
  const archGeo = makeTaperedTube(
    archPts.map(([ax, ay]) => [ax, ay, 0]),
    0.0065 * S,
    14,
    8,
    { profile: 'round', capEnds: true }
  );

  const fixedSides = [
    { tag: 'l', pos: [L.chamberHalfW, L.chamberMidY, 0], rotY: Math.PI * 0.5, outX: 1, outZ: 0 },
    { tag: 'r', pos: [-L.chamberHalfW, L.chamberMidY, 0], rotY: -Math.PI * 0.5, outX: -1, outZ: 0 },
    { tag: 'b', pos: [0, L.chamberMidY, -L.chamberHalfW], rotY: Math.PI, outX: 0, outZ: -1 }
  ];
  for (const side of fixedSides) {
    const glass = makeMesh(`lantern_glass_${side.tag}`, glassPaneGeo, matGlass, false);
    glass.position.set(side.pos[0], side.pos[1], side.pos[2]);
    glass.rotation.y = side.rotY;
    animGroup.add(glass);

    const arch = makeMesh(`lantern_arch_${side.tag}`, archGeo, matTrim);
    arch.position.set(
      side.pos[0] + side.outX * 0.009 * S,
      L.chamberTopY - 0.088 * S,
      side.pos[2] + side.outZ * 0.009 * S
    );
    arch.rotation.y = side.rotY;
    animGroup.add(arch);

    const mOff = 0.009 * S;
    const hHalf = paneH * 0.46;
    const wHalf = paneW * 0.46;
    if (side.tag === 'b') {
      const mz = side.pos[2] - mOff;
      makeStrutBetween(`lantern_muntin_${side.tag}_1`, [-wHalf, L.chamberMidY - hHalf, mz], [wHalf, L.chamberMidY + hHalf, mz], 0.0045 * S, matFrame, { embed: 0.008 * S, radialSeg: 6, parent: animGroup });
      makeStrutBetween(`lantern_muntin_${side.tag}_2`, [wHalf, L.chamberMidY - hHalf, mz - 0.004 * S], [-wHalf, L.chamberMidY + hHalf, mz - 0.004 * S], 0.0045 * S, matFrame, { embed: 0.008 * S, radialSeg: 6, parent: animGroup });
    } else {
      const mx = side.pos[0] + side.outX * mOff;
      makeStrutBetween(`lantern_muntin_${side.tag}_1`, [mx, L.chamberMidY - hHalf, -wHalf], [mx, L.chamberMidY + hHalf, wHalf], 0.0045 * S, matFrame, { embed: 0.008 * S, radialSeg: 6, parent: animGroup });
      makeStrutBetween(`lantern_muntin_${side.tag}_2`, [mx + side.outX * 0.004 * S, L.chamberMidY - hHalf, wHalf], [mx + side.outX * 0.004 * S, L.chamberMidY + hHalf, -wHalf], 0.0045 * S, matFrame, { embed: 0.008 * S, radialSeg: 6, parent: animGroup });
    }
  }

  // 3. Hinged Front Glass Door (door_l_pivot at viewer-left [-X, +Z], opens outward -Y)
  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [-L.chamberHalfW, L.chamberMidY, L.chamberHalfW], {
    role: 'door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-115, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorOffset = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openAmount * 1.65, 0] });

  const railW = 0.015 * S;
  const railD = 0.014 * S;
  const vRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(railW, L.doorH, railD, 0.0035 * S, 1, 2.4));
  const hRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorW - railW * 1.6, railW, railD - 0.004 * S, 0.003 * S, 1, 2.4));
  const doorCenterX = L.chamberHalfW;

  const doorRailL = makeMesh('lantern_door_rail_l', vRailGeo, matFrame);
  doorRailL.position.set(doorCenterX - L.doorW * 0.5 + railW * 0.5, 0, 0);
  doorOffset.add(doorRailL);

  const doorRailR = makeMesh('lantern_door_rail_r', vRailGeo, matFrame);
  doorRailR.position.set(doorCenterX + L.doorW * 0.5 - railW * 0.5, 0, 0);
  doorOffset.add(doorRailR);

  const doorRailT = makeMesh('lantern_door_rail_t', hRailGeo, matFrame);
  doorRailT.position.set(doorCenterX, L.doorH * 0.5 - railW * 0.5, 0);
  doorOffset.add(doorRailT);

  const doorRailB = makeMesh('lantern_door_rail_b', hRailGeo, matFrame);
  doorRailB.position.set(doorCenterX, -L.doorH * 0.5 + railW * 0.5, 0);
  doorOffset.add(doorRailB);
  vRailGeo.dispose(); hRailGeo.dispose();

  const doorGlassGeo = makeRoundedBox(L.doorW - railW * 1.8, L.doorH - railW * 1.8, paneThick, 0.002 * S, 1, 2.0);
  const doorGlass = markNamedPart(makeMesh('lantern_door_glass', doorGlassGeo, matGlass, false));
  doorGlass.position.set(doorCenterX, 0, 0);
  doorOffset.add(doorGlass);
  doorGlassGeo.dispose();

  const doorArch = makeMesh('lantern_door_arch', archGeo, matTrim);
  doorArch.position.set(doorCenterX, L.doorH * 0.5 - 0.088 * S, 0.009 * S);
  doorOffset.add(doorArch);
  glassPaneGeo.dispose(); archGeo.dispose();

  const hingeKnuckleGeo = new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.024 * S, 8);
  for (const [hIdx, hy] of [[1, -L.doorH * 0.30], [2, L.doorH * 0.30]]) {
    const knuckle = makeMesh(`lantern_door_hinge_${hIdx}`, hingeKnuckleGeo, matTrim);
    knuckle.position.set(0.006 * S, hy, 0.006 * S);
    doorOffset.add(knuckle);
  }
  hingeKnuckleGeo.dispose();

  const latchPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.044 * S, 0.012 * S, 0.004 * S, 1, 2.5));
  const latchPlate = makeMesh('lantern_door_latch', latchPlateGeo, matTrim);
  latchPlate.position.set(doorCenterX + L.doorW * 0.5 - 0.006 * S, 0, 0.010 * S);
  doorOffset.add(latchPlate);
  latchPlateGeo.dispose();

  const latchRing = makeMesh('lantern_door_ring', new THREE.TorusGeometry(0.014 * S, 0.0038 * S, 8, 14), matTrim);
  latchRing.position.set(doorCenterX + L.doorW * 0.5 - 0.004 * S, -0.016 * S, 0.018 * S);
  doorOffset.add(latchRing);

  // 4. Interior Herbal Censer Dish & Glowing Alchemical Core (core_pivot)
  const censerGeo = makeLatheProfile([
    [0, 0],
    [0.056 * S, 0],
    [0.062 * S, 0.010 * S],
    [0.048 * S, 0.022 * S],
    [0.064 * S, 0.036 * S],
    [0.052 * S, 0.042 * S],
    [0.044 * S, 0.028 * S],
    [0, 0.026 * S]
  ], 14);
  const censerMesh = markNamedPart(makeMesh('lantern_censer_dish', censerGeo, matTrim));
  censerMesh.position.set(0, L.chamberBotY - 0.006 * S, 0);
  animGroup.add(censerMesh);
  censerGeo.dispose();

  const candleGeo = makeLatheProfile([
    [0, 0],
    [0.028 * S, 0],
    [0.030 * S, 0.022 * S],
    [0.026 * S, 0.056 * S],
    [0.022 * S, 0.062 * S],
    [0, 0.060 * S]
  ], 12);
  const candleMesh = makeMesh('lantern_tallow_pillar', candleGeo, matWax);
  candleMesh.position.set(0, L.chamberBotY + 0.018 * S, 0);
  animGroup.add(candleMesh);
  candleGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.chamberBotY + 0.095 * S, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.006 * S, bobHz: 1.1 }
  }));

  const flameCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0)));
  flameCrystalGeo.scale(0.85, 1.48, 0.85);
  const flameCrystal = markNamedPart(makeMesh('lantern_alchemical_core', flameCrystalGeo, matGlow, false));
  corePivot.add(flameCrystal);
  flameCrystalGeo.dispose();

  const flameWispGeo = makeSmoothBlob(0.022 * S, {
    wSeg: 10, hSeg: 8, amp: 0.14, freq: 2.6, scaleX: 0.72, scaleY: 1.55, scaleZ: 0.72, seed: 19
  });
  const flameWisp = makeMesh('lantern_flame_wisp', flameWispGeo, matGlow, false);
  flameWisp.position.set(0, 0.034 * S, 0);
  corePivot.add(flameWisp);
  flameWispGeo.dispose();

  // 5. Upper Cornice, Tiered Gothic Canopy & Chimney Stack
  const corniceGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.chamberW + 0.048 * S, L.corniceH, L.chamberW + 0.048 * S, 0.012 * S, 2, L.sm, 1.08));
  const corniceMesh = markNamedPart(makeMesh('lantern_upper_cornice', corniceGeo, matFrame));
  corniceMesh.position.set(0, L.chamberTopY + L.corniceH * 0.35, 0);
  animGroup.add(corniceMesh);
  corniceGeo.dispose();

  const canopyGeo = makeLatheProfile([
    [0, 0],
    [L.chamberHalfW * 1.48, 0],
    [L.chamberHalfW * 1.56, L.canopyH * 0.16],
    [L.chamberHalfW * 1.24, L.canopyH * 0.44],
    [L.chamberHalfW * 0.92, L.canopyH * 0.78],
    [L.rChimney * 1.38, L.canopyH],
    [0, L.canopyH]
  ], 8);
  canopyGeo.rotateY(Math.PI / 8);
  const canopyMesh = markNamedPart(makeMesh('lantern_gothic_canopy', canopyGeo, matFrame));
  canopyMesh.position.set(0, L.canopyBotY, 0);
  animGroup.add(canopyMesh);
  canopyGeo.dispose();

  const eaveTrimGeo = makeLatheProfile([
    [0, 0],
    [L.chamberHalfW * 1.54, 0],
    [L.chamberHalfW * 1.60, 0.014 * S],
    [L.chamberHalfW * 1.48, 0.022 * S],
    [0, 0.022 * S]
  ], 8);
  eaveTrimGeo.rotateY(Math.PI / 8);
  const eaveTrim = makeMesh('lantern_canopy_trim', eaveTrimGeo, matTrim);
  eaveTrim.position.set(0, L.canopyBotY + 0.004 * S, 0);
  animGroup.add(eaveTrim);
  eaveTrimGeo.dispose();

  // 4 Corner Gargoyle-Beak Eave Finials
  const beakSpikeGeo = makeLatheProfile([
    [0, 0],
    [0.015 * S, 0],
    [0.011 * S, 0.024 * S],
    [0.003 * S, 0.052 * S],
    [0, 0.056 * S]
  ], 8);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const fTag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const finial = makeMesh(`lantern_eave_finial_${fTag}`, beakSpikeGeo, matTrim);
      finial.position.set(sx * (L.chamberHalfW + 0.028 * S), L.canopyBotY + 0.016 * S, sz * (L.chamberHalfW + 0.028 * S));
      finial.rotation.set(sz * 0.42, 0, -sx * 0.42);
      animGroup.add(finial);
    }
  }
  beakSpikeGeo.dispose();

  // 6. Signature Plague Doctor Beak-Mask Crest on Front Canopy (+Z)
  const maskBaseY = L.canopyBotY + L.canopyH * 0.46;
  const maskBaseZ = L.chamberHalfW * 1.18;
  const maskFaceGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.044 * S, 0.036 * S], [0.044 * S, 0.036 * S], [0.038 * S, -0.028 * S], [0, -0.052 * S], [-0.038 * S, -0.028 * S]],
    0.022 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2 }
  ));
  const maskFace = markNamedPart(makeMesh('plague_mask_crest', maskFaceGeo, matTrim));
  maskFace.position.set(0, maskBaseY, maskBaseZ);
  maskFace.rotation.x = -0.22;
  animGroup.add(maskFace);
  maskFaceGeo.dispose();

  const beakGeo = makeTaperedTube(
    [
      [0, maskBaseY - 0.004 * S, maskBaseZ + 0.008 * S],
      [0, maskBaseY - 0.012 * S, maskBaseZ + 0.044 * S],
      [0, maskBaseY - 0.028 * S, maskBaseZ + 0.072 * S],
      [0, maskBaseY - 0.046 * S, maskBaseZ + 0.084 * S]
    ],
    [0.018 * S, 0.014 * S, 0.0085 * S, 0.003 * S],
    12,
    8,
    { profile: 'round', capEnds: true }
  );
  const beakMesh = markNamedPart(makeMesh('plague_mask_beak', beakGeo, matTrim));
  animGroup.add(beakMesh);
  beakGeo.dispose();

  const goggleRingGeo = new THREE.TorusGeometry(0.0145 * S, 0.0042 * S, 8, 14);
  const goggleLensGeo = new THREE.SphereGeometry(0.0125 * S, 10, 8);
  goggleLensGeo.scale(1.0, 1.0, 0.45);
  for (const sx of [-1, 1]) {
    const eTag = sx > 0 ? 'l' : 'r';
    const ring = makeMesh(`plague_goggle_ring_${eTag}`, goggleRingGeo, matFrame);
    ring.position.set(sx * 0.020 * S, maskBaseY + 0.011 * S, maskBaseZ + 0.015 * S);
    ring.rotation.set(-0.22, sx * 0.20, 0);
    animGroup.add(ring);

    const lens = makeMesh(`plague_goggle_lens_${eTag}`, goggleLensGeo, matGlow, false);
    lens.position.set(sx * 0.020 * S, maskBaseY + 0.011 * S, maskBaseZ + 0.014 * S);
    lens.rotation.set(-0.22, sx * 0.20, 0);
    animGroup.add(lens);
  }
  goggleRingGeo.dispose(); goggleLensGeo.dispose();

  // 7. Back-3/4 Polish: Rear Wall-Hook Bracket & Circular Apothecary Seal Medallion (-Z)
  const backBossGeo = new THREE.CylinderGeometry(0.038 * S, 0.042 * S, 0.018 * S, 14);
  backBossGeo.rotateX(Math.PI * 0.5);
  const backBoss = markNamedPart(makeMesh('lantern_back_seal_boss', backBossGeo, matTrim));
  backBoss.position.set(0, L.canopyBotY + L.canopyH * 0.42, -L.chamberHalfW * 1.15);
  animGroup.add(backBoss);
  backBossGeo.dispose();

  const matSealDecal = makeCanvasDecal('mat_apothecary_seal_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B281A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E0B24C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#F2D07B';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.24);
    ctx2d.lineTo(w * 0.5, h * 0.76);
    ctx2d.moveTo(w * 0.28, h * 0.46);
    ctx2d.lineTo(w * 0.72, h * 0.46);
    ctx2d.stroke();
  }, { size: 128, clipCircle: true, roughness: 0.34, metalness: 0.32 });
  mountSurfaceDecal('lantern_back_seal_decal', backBoss, matSealDecal, [0.064 * S, 0.064 * S], {
    face: '-z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const rearHookGeo = makeTaperedTube(
    [
      [0, L.chamberTopY + 0.004 * S, -L.chamberHalfW - 0.010 * S],
      [0, L.chamberTopY + 0.002 * S, -L.chamberHalfW - 0.044 * S],
      [0, L.chamberTopY - 0.022 * S, -L.chamberHalfW - 0.048 * S],
      [0, L.chamberTopY - 0.032 * S, -L.chamberHalfW - 0.030 * S]
    ],
    0.007 * S,
    10,
    8,
    { profile: 'round', capEnds: true }
  );
  const rearHook = makeMesh('lantern_rear_hook', rearHookGeo, matFrame);
  animGroup.add(rearHook);
  rearHookGeo.dispose();

  // 8. Perforated Chimney Stack, Top Vent Cap & Swinging Carry Bail (bail_pivot)
  const chimneyGeo = makeLatheProfile([
    [0, 0],
    [L.rChimney * 1.25, 0],
    [L.rChimney * 1.05, L.chimneyH * 0.22],
    [L.rChimney * 0.88, L.chimneyH * 0.58],
    [L.rChimney * 1.38, L.chimneyH * 0.74],
    [L.rChimney * 1.26, L.chimneyH * 0.88],
    [L.rChimney * 0.52, L.chimneyH],
    [0, L.chimneyH]
  ], 12);
  const chimneyMesh = markNamedPart(makeMesh('lantern_chimney_stack', chimneyGeo, matFrame));
  chimneyMesh.position.set(0, L.canopyTopY - 0.010 * S, 0);
  animGroup.add(chimneyMesh);
  chimneyGeo.dispose();

  for (let v = 0; v < 6; v++) {
    const ang = (v / 6) * Math.PI * 2;
    const vx = Math.cos(ang) * L.rChimney * 1.02;
    const vz = Math.sin(ang) * L.rChimney * 1.02;
    makeStrutBetween(
      `lantern_chimney_rib_${v + 1}`,
      [vx, L.canopyTopY + L.chimneyH * 0.14, vz],
      [vx * 1.08, L.canopyTopY + L.chimneyH * 0.72, vz * 1.08],
      0.005 * S,
      matTrim,
      { embed: 0.006 * S, radialSeg: 6, parent: animGroup }
    );
  }

  const topOrbGeo = new THREE.SphereGeometry(0.020 * S, 10, 8);
  const topOrb = markNamedPart(makeMesh('lantern_top_finial', topOrbGeo, matTrim));
  topOrb.position.set(0, L.chimneyTopY + 0.006 * S, 0);
  animGroup.add(topOrb);
  topOrbGeo.dispose();

  const bailPivotY = L.canopyTopY + L.chimneyH * 0.68;
  const bailLugGeo = new THREE.TorusGeometry(0.013 * S, 0.0045 * S, 8, 12);
  for (const sx of [-1, 1]) {
    const lug = makeMesh(`lantern_bail_lug_${sx > 0 ? 'l' : 'r'}`, bailLugGeo, matTrim);
    lug.position.set(sx * (L.rChimney * 1.32), bailPivotY, 0);
    lug.rotation.y = Math.PI * 0.5;
    animGroup.add(lug);
  }
  bailLugGeo.dispose();

  const bailPivot = markNamedPart(mountPivotAtLocal('bail_pivot', animGroup, [0, bailPivotY, 0], {
    role: 'carry_handle',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-65, 65] }
  }));
  const bailOffset = makeOffsetGroup(bailPivot, 'bail_rest_offset', { rot: [0.06, 0, 0] });

  const bailPts = [];
  const bailSteps = 12;
  for (let i = 0; i <= bailSteps; i++) {
    const t = i / bailSteps;
    const ang = Math.PI * (1 - t);
    const bx = Math.cos(ang) * L.bailSpan;
    const by = Math.sin(ang) * L.bailH;
    bailPts.push([bx, by, 0]);
  }
  const bailArchGeo = makeTaperedTube(bailPts, 0.0068 * S, 18, 8, { profile: 'round', capEnds: true });
  const bailArch = markNamedPart(makeMesh('lantern_carry_bail', bailArchGeo, matFrame));
  bailOffset.add(bailArch);
  bailArchGeo.dispose();

  const gripGeo = makeLatheProfile([
    [0, -0.036 * S],
    [0.012 * S, -0.036 * S],
    [0.0155 * S, -0.016 * S],
    [0.0165 * S, 0],
    [0.0155 * S, 0.016 * S],
    [0.012 * S, 0.036 * S],
    [0, 0.036 * S]
  ], 10);
  gripGeo.rotateZ(Math.PI * 0.5);
  const bailGrip = markNamedPart(makeMesh('lantern_bail_grip', gripGeo, matLeather));
  bailGrip.position.set(0, L.bailH, 0);
  bailOffset.add(bailGrip);
  gripGeo.dispose();

  // 9. Structure Knob: Apothecary Side Kit (Asymmetric Hanging Elixir Vial + Herb Satchel + Crown Filigree)
  if (hasApothecaryKit) {
    // Right-side (-X) wrought-iron scroll hook & hanging glass elixir vial
    const hookX = -L.chamberHalfW - 0.010 * S;
    const hookY = L.chamberTopY - 0.022 * S;
    const vialHookGeo = makeTaperedTube(
      [
        [hookX + 0.012 * S, hookY, 0.016 * S],
        [hookX - 0.032 * S, hookY + 0.014 * S, 0.016 * S],
        [hookX - 0.056 * S, hookY - 0.004 * S, 0.016 * S],
        [hookX - 0.056 * S, hookY - 0.028 * S, 0.016 * S]
      ],
      0.0055 * S,
      10,
      8,
      { profile: 'round', capEnds: true }
    );
    const vialHook = makeMesh('apothecary_vial_hook', vialHookGeo, matFrame);
    animGroup.add(vialHook);
    vialHookGeo.dispose();

    const vialX = hookX - 0.056 * S;
    const vialTopY = hookY - 0.024 * S;
    const vialTiltZ = 0.06 + (rand() - 0.5) * 0.05;
    const vialGlassGeo = makeLatheProfile([
      [0, -0.082 * S],
      [0.024 * S, -0.078 * S],
      [0.029 * S, -0.054 * S],
      [0.024 * S, -0.030 * S],
      [0.011 * S, -0.016 * S],
      [0.012 * S, 0],
      [0, 0]
    ], 12);
    const vialGlass = markNamedPart(makeMesh('apothecary_elixir_vial', vialGlassGeo, matGlass, false));
    vialGlass.position.set(vialX, vialTopY, 0.016 * S);
    vialGlass.rotation.z = vialTiltZ;
    animGroup.add(vialGlass);
    vialGlassGeo.dispose();

    const elixirGeo = makeLatheProfile([
      [0, -0.076 * S],
      [0.020 * S, -0.072 * S],
      [0.024 * S, -0.052 * S],
      [0.020 * S, -0.036 * S],
      [0, -0.036 * S]
    ], 10);
    const elixirMesh = makeMesh('apothecary_elixir_liquid', elixirGeo, matGlow, false);
    elixirMesh.position.set(vialX, vialTopY, 0.016 * S);
    elixirMesh.rotation.z = vialTiltZ;
    animGroup.add(elixirMesh);
    elixirGeo.dispose();

    const corkGeo = makeLatheProfile([
      [0, -0.008 * S],
      [0.009 * S, -0.008 * S],
      [0.0115 * S, 0.012 * S],
      [0, 0.012 * S]
    ], 8);
    const corkMesh = makeMesh('apothecary_vial_cork', corkGeo, matCork);
    corkMesh.position.set(vialX, vialTopY, 0.016 * S);
    corkMesh.rotation.z = vialTiltZ;
    animGroup.add(corkMesh);
    corkGeo.dispose();

    const neckBand = makeMesh('apothecary_vial_band', new THREE.TorusGeometry(0.0125 * S, 0.0035 * S, 6, 12), matTrim);
    neckBand.position.set(vialX, vialTopY - 0.008 * S, 0.016 * S);
    neckBand.rotation.set(Math.PI * 0.5, 0, vialTiltZ);
    animGroup.add(neckBand);

    // Left-side (+X) leather herb satchel with wax seal tucked against the lower plinth/post
    const pouchX = L.chamberHalfW + 0.026 * S;
    const pouchY = L.chamberBotY + 0.038 * S;
    const pouchGeo = makeRoundedBox(0.036 * S, 0.068 * S, 0.062 * S, 0.012 * S, 2, 2.25, 0.88);
    const pouchMesh = markNamedPart(makeMesh('apothecary_herb_satchel', pouchGeo, matLeather));
    pouchMesh.position.set(pouchX, pouchY, -0.012 * S);
    pouchMesh.rotation.z = -0.08;
    animGroup.add(pouchMesh);
    pouchGeo.dispose();

    makeStrutBetween(
      'apothecary_satchel_strap',
      [L.chamberHalfW - 0.004 * S, pouchY + 0.036 * S, -0.012 * S],
      [pouchX, pouchY + 0.026 * S, -0.012 * S],
      0.0055 * S,
      matLeather,
      { embed: 0.008 * S, radialSeg: 6, parent: animGroup }
    );

    const waxSealGeo = new THREE.CylinderGeometry(0.012 * S, 0.013 * S, 0.008 * S, 10);
    waxSealGeo.rotateZ(Math.PI * 0.5);
    const waxSeal = makeMesh('apothecary_wax_seal', waxSealGeo, matWax);
    waxSeal.position.set(pouchX + 0.018 * S, pouchY + 0.006 * S, -0.012 * S);
    animGroup.add(waxSeal);
    waxSealGeo.dispose();

    // Extra Gothic Crown Spire above Top Finial
    const spireGeo = makeLatheProfile([
      [0, 0],
      [0.011 * S, 0],
      [0.007 * S, 0.022 * S],
      [0.002 * S, 0.048 * S],
      [0, 0.052 * S]
    ], 8);
    const spireMesh = makeMesh('lantern_crown_spire', spireGeo, matTrim);
    spireMesh.position.set(0, L.chimneyTopY + 0.018 * S, 0);
    animGroup.add(spireMesh);
    spireGeo.dispose();
  }

  // 10. Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.chamberBotY + 0.045 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.chimneyTopY + (hasApothecaryKit ? 0.070 * S : 0.026 * S), 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_lantern_body',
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