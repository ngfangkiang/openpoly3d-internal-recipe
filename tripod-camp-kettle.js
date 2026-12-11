// Asset: tripod_camp_kettle | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'tripod_camp_kettle',
  name: 'Tripod Camp Kettle',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.68,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'crafting_station', 'light_source', 'customizable_colorway'],
  sceneTags: ['camping', 'outdoor', 'kettle', 'tripod', 'campfire', 'cooking', 'cozy', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside kettle vessel cavity for simmering broth or steam VFX',
    top_stack: 'Top center of the hinged kettle lid finial',
    slot_1: 'Center of the campfire hearth for flame, ember, or smoke VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'copper_camp',
      options: ['copper_camp', 'cast_iron_ranger', 'enamel_forest']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    tripodHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.22,
      min: 0.95,
      max: 1.50,
      step: 0.05
    },
    hasCampfirePit: {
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
      label: 'Copper Camp Kettle',
      values: { colorway: 'copper_camp', accentColor: '', tripodHeight: 1.22, hasCampfirePit: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Trail Tripod',
      values: { colorway: 'cast_iron_ranger', accentColor: '', tripodHeight: 0.95, hasCampfirePit: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Tall Basecamp Hearth',
      values: { colorway: 'enamel_forest', accentColor: '', tripodHeight: 1.50, hasCampfirePit: true, openAmount: 0.7, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Embers Brew',
      values: { colorway: 'copper_camp', accentColor: '#FF7A1A', tripodHeight: 1.25, hasCampfirePit: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Forest Enamel Stand',
      values: { colorway: 'enamel_forest', accentColor: '#FFB347', tripodHeight: 1.35, hasCampfirePit: false, openAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'camping_canvas_tent',
    'camp_folding_stool',
    'brass_camp_lantern',
    'stacked_firewood_rack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['copper_camp', 'cast_iron_ranger', 'enamel_forest'], 'copper_camp');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const tripodHeight = clamp(options.tripodHeight, 0.95, 1.50, 1.22);
  const hasCampfirePit = options.hasCampfirePit !== undefined ? Boolean(options.hasCampfirePit) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, tripodHeight, hasCampfirePit, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'interactive_prop',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    copper_camp:      { kettle: '#C96E42', trim: '#D8A64E', iron: '#3A404A', wood: '#8E5B34', leather: '#6C4226', stone: '#737B86', ember: '#FF8C24', broth: '#7A3E18' },
    cast_iron_ranger: { kettle: '#3E4550', trim: '#A6B2BF', iron: '#2C313A', wood: '#72492A', leather: '#52341E', stone: '#686F78', ember: '#FF6B1A', broth: '#6B3616' },
    enamel_forest:    { kettle: '#2E7052', trim: '#E0AE52', iron: '#353C46', wood: '#9C6B3F', leather: '#754A2A', stone: '#7A818A', ember: '#FF9E2C', broth: '#8A481E' }
  };
  const pal = PALETTES[colorway] || PALETTES.copper_camp;
  const emberHex = resolveHex(accentColor, pal.ember);

  const S = scaleVal;
  const apexY = tripodHeight * S;
  const rFootSpread = 0.50 * S;
  const rLeg = 0.024 * S;
  const ringCenterY = apexY - 0.058 * S;
  const kettleH = 0.25 * S;
  const rKettle = 0.168 * S;
  const rLid = 0.096 * S;
  const lidDomeH = 0.048 * S;
  const bailH = 0.205 * S;
  const kettleBotY = Math.min((hasCampfirePit ? 0.34 : 0.26) * S, ringCenterY - kettleH - bailH - 0.14 * S);
  const kettleRimY = kettleBotY + kettleH;
  const bailTopY = kettleRimY + bailH;
  const kettleBotYLocal = kettleBotY - ringCenterY;
  const kettleRimYLocal = kettleRimY - ringCenterY;
  const bailTopYLocal = bailTopY - ringCenterY;
  const lidHingeYLocal = kettleRimYLocal + 0.006 * S;
  const rPit = 0.35 * S;

  const L = strictLayout({
    S, apexY, rFootSpread, rLeg, ringCenterY,
    kettleH, rKettle, rLid, lidDomeH, bailH,
    kettleBotY, kettleRimY, bailTopY,
    kettleBotYLocal, kettleRimYLocal, bailTopYLocal, lidHingeYLocal,
    rPit, hasCampfirePit
  });

  const kettleMetal = colorway === 'enamel_forest' ? 0.18 : 0.54;
  const kettleHdrMetal = colorway === 'enamel_forest' ? 0.28 : 0.88;
  const kettleRough = colorway === 'cast_iron_ranger' ? 0.38 : 0.28;

  const matKettle = makeMat('mat_kettle_body', 'primary_surface', {
    color: pal.kettle, roughness: kettleRough, metalness: kettleMetal, hdrMetalness: kettleHdrMetal,
    weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_kettle_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_tripod_iron', 'secondary_trim', {
    color: pal.iron, roughness: 0.42, metalness: 0.50, hdrMetalness: 0.82
  });
  const matWood = makeMat('mat_camp_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, microTexture: true, microKind: 'wood'
  });
  const matLeather = makeMat('mat_camp_leather', 'cloth_accent', {
    color: pal.leather, roughness: 0.76, metalness: 0.03, microTexture: true, microKind: 'leather'
  });
  const matStone = makeMat('mat_hearth_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'stone'
  });
  const matCharLog = makeMat('mat_charred_log', 'wood_natural', {
    color: '#433126', roughness: 0.86, metalness: 0.02, microTexture: true, microKind: 'bark'
  });
  const matAsh = makeMat('mat_hearth_ash', 'stone_mineral', {
    color: '#3D3E44', roughness: 0.92, metalness: 0.0
  });
  const matBroth = makeMat('mat_kettle_broth', 'glass_clear', {
    color: pal.broth, roughness: 0.12, metalness: 0.08,
    emissive: emberHex, emissiveIntensity: nightMode ? 0.22 : 0.0,
    dayEmissive: emberHex, dayEmissiveIntensity: 0.0,
    nightEmissive: emberHex, nightEmissiveIntensity: 0.22
  });
  const matEmber = makeMat('mat_campfire_ember', 'emissive_core', {
    color: emberHex, roughness: 0.34, metalness: 0.04,
    emissive: emberHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
    dayEmissive: emberHex, dayEmissiveIntensity: 0.28,
    nightEmissive: emberHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.copper_camp;
    const eHex = rHex(applied.accentColor, p.ember);
    const isEnamel = applied.colorway === 'enamel_forest';
    const isIron = applied.colorway === 'cast_iron_ranger';
    if (matByName.mat_kettle_body) {
      matByName.mat_kettle_body.color.set(p.kettle);
      setBasePbr(matByName.mat_kettle_body, {
        roughness: isIron ? 0.38 : 0.28,
        metalness: isEnamel ? 0.18 : 0.54,
        hdrMetalness: isEnamel ? 0.28 : 0.88
      });
    }
    if (matByName.mat_kettle_trim) matByName.mat_kettle_trim.color.set(p.trim);
    if (matByName.mat_tripod_iron) matByName.mat_tripod_iron.color.set(p.iron);
    if (matByName.mat_camp_wood) matByName.mat_camp_wood.color.set(p.wood);
    if (matByName.mat_camp_leather) matByName.mat_camp_leather.color.set(p.leather);
    if (matByName.mat_hearth_stone) matByName.mat_hearth_stone.color.set(p.stone);
    if (matByName.mat_kettle_broth) {
      matByName.mat_kettle_broth.color.set(p.broth);
      setDayEmissive(matByName.mat_kettle_broth, eHex, 0.0);
      setNightEmissive(matByName.mat_kettle_broth, eHex, 0.22);
    }
    if (matByName.mat_campfire_ember) {
      matByName.mat_campfire_ember.color.set(eHex);
      setDayEmissive(matByName.mat_campfire_ember, eHex, 0.28);
      setNightEmissive(matByName.mat_campfire_ember, eHex, 1.55);
    }
  });

  // --- 1. Tripod Stand (3 Splayed Legs + Forged Feet + Apex Lashing Hub) ---
  const legAngles = [Math.PI, Math.PI / 3, -Math.PI / 3];
  const footGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.048 * S, 0], [0.052 * S, 0.012 * S], [0.036 * S, 0.034 * S], [0.028 * S, 0.052 * S], [0, 0.052 * S]
  ], 12));
  const capGeo = makeLatheProfile([
    [0, 0], [0.026 * S, 0], [0.028 * S, 0.018 * S], [0.016 * S, 0.034 * S], [0, 0.038 * S]
  ], 10);

  let ladleAnchor = null;

  for (const [idx, ang] of legAngles.entries()) {
    const fx = Math.sin(ang) * L.rFootSpread;
    const fz = Math.cos(ang) * L.rFootSpread;
    const ax = Math.sin(ang) * 0.028 * S;
    const az = Math.cos(ang) * 0.028 * S;

    const foot = makeMesh(`tripod_foot_${idx + 1}`, footGeo, matIron);
    foot.position.set(fx, 0, fz);
    animGroup.add(foot);

    const dx = ax - fx;
    const dy = L.apexY - 0.025 * S;
    const dz = az - fz;
    const len = Math.hypot(dx, dy, dz);
    const over = 0.115 * S;
    const topPt = [ax + (dx / len) * over, L.apexY + (dy / len) * over, az + (dz / len) * over];

    const legMesh = markNamedPart(makeStrutBetween(
      `tripod_leg_${idx + 1}`,
      [fx, 0.022 * S, fz],
      topPt,
      [L.rLeg * 1.06, L.rLeg * 0.88],
      matWood,
      { embedA: 0.015 * S, embedB: 0.008 * S, radialSeg: 10, parent: animGroup }
    ));

    const cap = makeMesh(`tripod_leg_cap_${idx + 1}`, capGeo, matTrim);
    cap.position.set(topPt[0], topPt[1] - 0.006 * S, topPt[2]);
    animGroup.add(cap);

    // Mid-height iron reinforcement sleeve on each leg
    const tCollar = 0.58;
    const cx = fx + dx * tCollar;
    const cy = 0.025 * S + dy * tCollar;
    const cz = fz + dz * tCollar;
    const collar = makeStrutBetween(
      `tripod_collar_${idx + 1}`,
      [fx + dx * (tCollar - 0.035), 0.025 * S + dy * (tCollar - 0.035), fz + dz * (tCollar - 0.035)],
      [fx + dx * (tCollar + 0.035), 0.025 * S + dy * (tCollar + 0.035), fz + dz * (tCollar + 0.035)],
      L.rLeg * 1.24,
      matIron,
      { embed: 0.004 * S, radialSeg: 10, parent: animGroup }
    );
    void legMesh;
    void collar;

    if (idx === 1) {
      ladleAnchor = [cx, cy, cz];
    }
  }
  footGeo.dispose();
  capGeo.dispose();

  // Apex forged collar + leather lashing bands + suspension ring
  const apexHubGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.042 * S], [0.056 * S, -0.042 * S], [0.068 * S, -0.020 * S],
    [0.066 * S, 0.022 * S], [0.054 * S, 0.044 * S], [0, 0.044 * S]
  ], 14));
  const apexHub = markNamedPart(makeMesh('tripod_apex_hub', apexHubGeo, matIron));
  apexHub.position.set(0, L.apexY, 0);
  animGroup.add(apexHub);
  apexHubGeo.dispose();

  const lashGeo = new THREE.TorusGeometry(0.068 * S, 0.013 * S, 8, 16);
  for (const [li, ly, rx, rz] of [[1, 0.016 * S, Math.PI * 0.5 + 0.14, 0.12], [2, -0.016 * S, Math.PI * 0.5 - 0.14, -0.10]]) {
    const lash = makeMesh(`tripod_lashing_${li}`, lashGeo, matLeather);
    lash.position.set(0, L.apexY + ly, 0);
    lash.rotation.set(rx, 0, rz);
    animGroup.add(lash);
  }
  lashGeo.dispose();

  const apexRingGeo = new THREE.TorusGeometry(0.034 * S, 0.0085 * S, 8, 16);
  const apexRing = markNamedPart(makeMesh('tripod_apex_ring', apexRingGeo, matTrim));
  apexRing.position.set(0, L.ringCenterY, 0);
  animGroup.add(apexRing);
  apexRingGeo.dispose();

  // --- 2. Asymmetric Hanging Camp Ladle (on Front-Left Tripod Leg) ---
  if (ladleAnchor) {
    const [lx, ly, lz] = ladleAnchor;
    const hookPt = [lx + 0.032 * S, ly - 0.008 * S, lz + 0.020 * S];
    makeStrutBetween('ladle_peg', [lx, ly, lz], hookPt, 0.008 * S, matTrim, { embed: 0.010 * S, radialSeg: 8, parent: animGroup });

    const ladleLoopGeo = new THREE.TorusGeometry(0.014 * S, 0.004 * S, 6, 12);
    const ladleLoop = makeMesh('ladle_hang_loop', ladleLoopGeo, matTrim);
    ladleLoop.position.set(hookPt[0], hookPt[1] - 0.012 * S, hookPt[2]);
    ladleLoop.rotation.y = Math.PI * 0.35;
    animGroup.add(ladleLoop);
    ladleLoopGeo.dispose();

    const ladleBottomY = hookPt[1] - 0.25 * S;
    makeStrutBetween(
      'camp_ladle_handle',
      [hookPt[0], hookPt[1] - 0.022 * S, hookPt[2]],
      [hookPt[0], ladleBottomY + 0.018 * S, hookPt[2]],
      [0.006 * S, 0.008 * S],
      matWood,
      { embed: 0.008 * S, radialSeg: 8, parent: animGroup }
    );

    const bowlGeo = makeLatheProfile([
      [0, -0.028 * S], [0.026 * S, -0.024 * S], [0.044 * S, -0.006 * S],
      [0.046 * S, 0.010 * S], [0.038 * S, 0.010 * S], [0.022 * S, -0.016 * S], [0, -0.020 * S]
    ], 14);
    const ladleBowl = markNamedPart(makeMesh('camp_ladle_bowl', bowlGeo, matTrim));
    ladleBowl.position.set(hookPt[0] + 0.016 * S, ladleBottomY, hookPt[2] + 0.010 * S);
    ladleBowl.rotation.z = 0.24;
    animGroup.add(ladleBowl);
    bowlGeo.dispose();
  }

  // --- 3. Optional Campfire Pit (River Stones + Ash Bed + Charred Logs + Glowing Embers) ---
  if (L.hasCampfirePit) {
    const ashGeo = makeLatheProfile([
      [0, 0], [L.rPit * 0.96, 0], [L.rPit * 0.92, 0.024 * S],
      [L.rPit * 0.55, 0.042 * S], [0, 0.048 * S]
    ], 16);
    const ashBed = markNamedPart(makeMesh('hearth_ash_bed', ashGeo, matAsh));
    ashBed.position.set(0, 0, 0);
    animGroup.add(ashBed);
    ashGeo.dispose();

    const stoneCount = 8;
    for (let i = 0; i < stoneCount; i++) {
      const a = (i / stoneCount) * Math.PI * 2 + 0.22;
      const sx = Math.sin(a) * L.rPit;
      const sz = Math.cos(a) * L.rPit;
      const rStone = (0.068 + (rand() - 0.5) * 0.016) * S;
      const sGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(rStone, {
        wSeg: 8, hSeg: 6, amp: 0.16, freq: 2.4, scaleX: 1.25, scaleY: 0.78, scaleZ: 1.05, seed: 10 + i * 7
      })));
      const stone = makeMesh(`hearth_stone_${i + 1}`, sGeo, matStone);
      stone.position.set(sx, rStone * 0.54, sz);
      stone.rotation.set((rand() - 0.5) * 0.14, a + (rand() - 0.5) * 0.4, (rand() - 0.5) * 0.14);
      animGroup.add(stone);
      sGeo.dispose();
    }

    const logSpecs = [
      [[-0.22 * S, 0.032 * S, -0.14 * S], [0.16 * S, 0.115 * S, 0.11 * S]],
      [[0.23 * S, 0.032 * S, -0.12 * S], [-0.15 * S, 0.120 * S, 0.12 * S]],
      [[0.02 * S, 0.032 * S, 0.24 * S], [-0.03 * S, 0.110 * S, -0.16 * S]]
    ];
    for (const [li, [pA, pB]] of logSpecs.entries()) {
      makeStrutBetween(`hearth_log_${li + 1}`, pA, pB, [0.036 * S, 0.028 * S], matCharLog, {
        embed: 0.006 * S, radialSeg: 9, parent: animGroup
      });
    }

    const emberGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.044 * S, {
      wSeg: 7, hSeg: 5, amp: 0.22, freq: 3.1, scaleX: 1.2, scaleY: 0.72, scaleZ: 1.1, seed: 33
    })));
    const emberCoords = [
      [0, 0.056 * S, 0, 1.35],
      [-0.075 * S, 0.048 * S, 0.055 * S, 0.88],
      [0.082 * S, 0.050 * S, 0.042 * S, 0.92],
      [-0.055 * S, 0.052 * S, -0.072 * S, 0.85],
      [0.062 * S, 0.046 * S, -0.065 * S, 0.80]
    ];
    for (const [ei, [ex, ey, ez, sc]] of emberCoords.entries()) {
      const ember = makeMesh(`hearth_ember_${ei + 1}`, emberGeo, matEmber, false);
      ember.position.set(ex, ey, ez);
      ember.scale.set(sc, sc * 0.85, sc);
      ember.rotation.set(0.2 * ei, 0.9 * ei, 0.15 * ei);
      animGroup.add(ember);
    }
    emberGeo.dispose();
  }

  // --- 4. Suspended Kettle Assembly (Zeroed Pendulum Pivot) ---
  const kettleSwingPivot = markNamedPart(mountPivotAtLocal('kettle_swing_pivot', animGroup, [0, L.ringCenterY, 0], {
    role: 'pendulum_swing',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-16, 16], z: [-16, 16] },
    idleMotion: { swayAmpDeg: 2.0, swayHz: 0.45 }
  }));

  // Suspension chain links + S-hook bridging apex ring down to bail top
  const chainStartY = -0.022 * S;
  const chainEndY = L.bailTopYLocal + 0.048 * S;
  const chainSpan = Math.max(0.05 * S, chainStartY - chainEndY);
  const linkPitch = 0.036 * S;
  const linkCount = Math.max(2, Math.round(chainSpan / linkPitch));
  const actualPitch = chainSpan / linkCount;
  const linkGeo = new THREE.TorusGeometry(0.018 * S, 0.0055 * S, 7, 14);
  linkGeo.scale(0.76, 1.32, 1.0);

  for (let i = 0; i < linkCount; i++) {
    const ly = chainStartY - (i + 0.5) * actualPitch;
    const link = makeMesh(`suspension_chain_${i + 1}`, linkGeo, matIron);
    link.position.set(0, ly, 0);
    link.rotation.y = (i % 2) * (Math.PI * 0.5);
    kettleSwingPivot.add(link);
  }
  linkGeo.dispose();

  // S-Hook gripping the kettle bail handle
  const sHookGeo = makeTaperedTube([
    [0, chainEndY + 0.012 * S, 0],
    [0.016 * S, chainEndY - 0.006 * S, 0],
    [0, chainEndY - 0.024 * S, 0],
    [-0.016 * S, L.bailTopYLocal + 0.004 * S, 0],
    [0, L.bailTopYLocal - 0.012 * S, 0],
    [0.014 * S, L.bailTopYLocal - 0.004 * S, 0]
  ], 0.0065 * S, 16, 8, { capEnds: true });
  const sHook = markNamedPart(makeMesh('kettle_s_hook', sHookGeo, matTrim));
  kettleSwingPivot.add(sHook);
  sHookGeo.dispose();

  // Hollow double-walled camp kettle body (so openAmount reveals true cavity + broth)
  const kBot = L.kettleBotYLocal;
  const kRim = L.kettleRimYLocal;
  const kettleGeo = makeLatheProfile([
    [0, kBot],
    [L.rKettle * 0.68, kBot],
    [L.rKettle * 0.84, kBot + 0.020 * S],
    [L.rKettle * 1.00, kBot + 0.095 * S],
    [L.rKettle * 0.96, kBot + 0.165 * S],
    [L.rKettle * 0.74, kBot + 0.215 * S],
    [L.rLid * 1.08, kRim - 0.016 * S],
    [L.rLid * 1.14, kRim],
    [L.rLid * 0.96, kRim + 0.006 * S],
    [L.rLid * 0.88, kRim - 0.010 * S],
    [L.rKettle * 0.78, kBot + 0.120 * S],
    [0, kBot + 0.115 * S]
  ], 24);
  const kettleBody = markNamedPart(makeMesh('kettle_body', kettleGeo, matKettle));
  kettleSwingPivot.add(kettleBody);
  kettleGeo.dispose();

  // Decorative embossed brass waist band around kettle belly
  const bellyBandGeo = new THREE.TorusGeometry(L.rKettle * 0.995, 0.009 * S, 8, 24);
  const bellyBand = makeMesh('kettle_belly_band', bellyBandGeo, matTrim);
  bellyBand.rotation.x = Math.PI * 0.5;
  bellyBand.position.set(0, kBot + 0.125 * S, 0);
  kettleSwingPivot.add(bellyBand);
  bellyBandGeo.dispose();

  // Simmering broth/tea surface inside hollow kettle cavity
  const brothGeo = makeLatheProfile([
    [0, kBot + 0.155 * S],
    [L.rKettle * 0.74, kBot + 0.155 * S],
    [L.rKettle * 0.74, kBot + 0.168 * S],
    [0, kBot + 0.168 * S]
  ], 18);
  const brothMesh = makeMesh('kettle_broth_surface', brothGeo, matBroth, false);
  kettleSwingPivot.add(brothMesh);
  brothGeo.dispose();

  // Sculpted front pouring spout (+Z) with flared base collar
  const spoutPts = [
    [0, kBot + 0.088 * S, L.rKettle * 0.78],
    [0, kBot + 0.118 * S, L.rKettle * 1.24],
    [0, kBot + 0.186 * S, L.rKettle * 1.48],
    [0, kBot + 0.232 * S, L.rKettle * 1.66]
  ];
  const spoutGeo = makeTaperedTube(spoutPts, [0.036 * S, 0.028 * S, 0.022 * S, 0.017 * S], 16, 12, { capEnds: true });
  const spoutMesh = markNamedPart(makeMesh('kettle_spout', spoutGeo, matKettle));
  kettleSwingPivot.add(spoutMesh);
  spoutGeo.dispose();

  const spoutRimGeo = new THREE.TorusGeometry(0.017 * S, 0.005 * S, 8, 14);
  const spoutRim = makeMesh('kettle_spout_rim', spoutRimGeo, matTrim);
  spoutRim.position.set(0, kBot + 0.230 * S, L.rKettle * 1.65);
  spoutRim.rotation.x = 0.52;
  kettleSwingPivot.add(spoutRim);
  spoutRimGeo.dispose();

  // Rear pouring handle (-Z) with wooden heat-guard grip
  const rearHandlePts = [
    [0, kBot + 0.185 * S, -L.rKettle * 0.76],
    [0, kBot + 0.190 * S, -L.rKettle * 1.34],
    [0, kBot + 0.115 * S, -L.rKettle * 1.42],
    [0, kBot + 0.055 * S, -L.rKettle * 1.24],
    [0, kBot + 0.058 * S, -L.rKettle * 0.80]
  ];
  const rearHandleGeo = makeTaperedTube(rearHandlePts, 0.010 * S, 18, 8, { capEnds: true });
  const rearHandle = markNamedPart(makeMesh('kettle_rear_handle', rearHandleGeo, matIron));
  kettleSwingPivot.add(rearHandle);
  rearHandleGeo.dispose();

  const rearGripGeo = makeLatheProfile([
    [0, -0.042 * S], [0.016 * S, -0.042 * S], [0.021 * S, 0], [0.016 * S, 0.042 * S], [0, 0.042 * S]
  ], 12);
  const rearGrip = makeMesh('kettle_rear_grip', rearGripGeo, matWood);
  rearGrip.position.set(0, kBot + 0.122 * S, -L.rKettle * 1.40);
  rearGrip.rotation.x = 0.16;
  kettleSwingPivot.add(rearGrip);
  rearGripGeo.dispose();

  // Side bail lugs (+/-X) + Arched overhead bail handle + Wooden top grip
  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.044 * S, 0.036 * S, 0.008 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
  for (const sx of [-1, 1]) {
    const lug = makeMesh(`kettle_bail_lug_${sx > 0 ? 'l' : 'r'}`, lugGeo, matTrim);
    lug.position.set(sx * (L.rKettle * 0.84), kRim - 0.032 * S, 0);
    kettleSwingPivot.add(lug);

    for (const sz of [-0.011 * S, 0.011 * S]) {
      const riv = makeMesh(`kettle_lug_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matIron);
      riv.position.set(sx * (L.rKettle * 0.84 + 0.012 * S), kRim - 0.032 * S, sz);
      kettleSwingPivot.add(riv);
    }
  }
  lugGeo.dispose();
  rivetGeo.dispose();

  const bailPts = [];
  const bailSegs = 12;
  for (let i = 0; i <= bailSegs; i++) {
    const t = i / bailSegs;
    const theta = Math.PI * (1 - t);
    const bx = Math.cos(theta) * (L.rKettle * 0.86);
    const by = (kRim - 0.025 * S) + Math.sin(theta) * (L.bailH + 0.025 * S);
    bailPts.push([bx, by, 0]);
  }
  const bailGeo = makeTaperedTube(bailPts, 0.0085 * S, 20, 8, { capEnds: true });
  const bailMesh = markNamedPart(makeMesh('kettle_bail_handle', bailGeo, matIron));
  kettleSwingPivot.add(bailMesh);
  bailGeo.dispose();

  const bailGripGeo = makeLatheProfile([
    [0, -0.046 * S], [0.015 * S, -0.046 * S], [0.020 * S, 0], [0.015 * S, 0.046 * S], [0, 0.046 * S]
  ], 12);
  const bailGrip = makeMesh('kettle_bail_grip', bailGripGeo, matWood);
  bailGrip.rotation.z = Math.PI * 0.5;
  bailGrip.position.set(0, L.bailTopYLocal, 0);
  kettleSwingPivot.add(bailGrip);
  bailGripGeo.dispose();

  // Vintage camp emblem decal on unobstructed +X flank of kettle belly
  const matCrestDecal = makeCanvasDecal('mat_kettle_crest_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#2B241E';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.46, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#E0AE52';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.41, 0, Math.PI * 2);
    ctx2d.stroke();
    // Stylized pine silhouette
    ctx2d.fillStyle = '#4CA66B';
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - 52);
    ctx2d.lineTo(cx + 38, cy + 8);
    ctx2d.lineTo(cx - 38, cy + 8);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('CAMP', cx, cy + 50, w * 0.68);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.34, metalness: 0.20 });

  mountSurfaceDecal('kettle_side_crest', kettleBody, matCrestDecal, [0.105 * S, 0.105 * S], {
    face: '+x',
    shape: 'circle',
    offsetUV: [0, -0.025 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: kettleSwingPivot
  });

  // --- 5. Hinged Kettle Lid (Zeroed lid_pivot at Upper-Rear Rim) ---
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', kettleSwingPivot, [0, L.lidHingeYLocal, -L.rLid], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-85, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.35, 0, 0] });

  const hingeKnuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.018 * S, 0.022 * S, 0.005 * S, 1, 2.8));
  const hingeKnuckle = makeMesh('kettle_lid_hinge', hingeKnuckleGeo, matTrim);
  hingeKnuckle.position.set(0, 0, 0.004 * S);
  lidOffset.add(hingeKnuckle);
  hingeKnuckleGeo.dispose();

  const lidGeo = makeLatheProfile([
    [0, 0],
    [L.rLid * 1.06, 0],
    [L.rLid * 1.08, 0.010 * S],
    [L.rLid * 0.94, 0.018 * S],
    [L.rLid * 0.68, L.lidDomeH * 0.78],
    [L.rLid * 0.24, L.lidDomeH],
    [0, L.lidDomeH]
  ], 22);
  const lidMesh = markNamedPart(makeMesh('kettle_lid', lidGeo, matKettle));
  lidMesh.position.set(0, 0, L.rLid);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const finialGeo = makeLatheProfile([
    [0, 0], [0.016 * S, 0], [0.012 * S, 0.012 * S],
    [0.024 * S, 0.024 * S], [0.020 * S, 0.038 * S], [0, 0.042 * S]
  ], 14);
  const lidFinial = markNamedPart(makeMesh('kettle_lid_finial', finialGeo, matWood));
  lidFinial.position.set(0, L.lidDomeH - 0.004 * S, L.rLid);
  lidOffset.add(lidFinial);
  finialGeo.dispose();

  // --- 6. Standard Sockets & Analytical Collider ---
  addSocket('interior_socket', kettleSwingPivot, [0, kBot + 0.165 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidDomeH + 0.038 * S, L.rLid], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, 0.14 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_tripod_camp_kettle',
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