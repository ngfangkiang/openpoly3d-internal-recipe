// Asset: road_barrier | Pack: boundary_fence | OpenPoly3D V1.0 Recipe
// Modular 2.0m concrete Jersey + striped steel road barrier with optional top warning beacons.
// Grid-locked 2.000m width (flat X mating faces, zero inter-tile Z-fighting, 4-view detail).

export const meta = {
  id: 'road_barrier',
  name: 'Modular Road Barrier',
  pack: 'boundary_fence',
  archetype: 'modular_2m_kit',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 2.0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.0,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['modular_2m_snap', 'traffic_blocker', 'hazard_signifier', 'customizable_colorway'],
  sceneTags: ['road', 'barrier', 'traffic', 'construction', 'fence', 'modular', 'hazard', 'city'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    snap_left: 'Left 2.0m modular snap port at x = -1.0m for seamless barrier chaining',
    snap_right: 'Right 2.0m modular snap port at x = +1.0m for seamless barrier chaining',
    top_beacon_slot: 'Top center mount for auxiliary hazard lamps, cameras, or traffic signage'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'highway_orange',
      options: ['highway_orange', 'caution_yellow', 'police_blue']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    barrierHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.08,
      min: 0.90,
      max: 1.28,
      step: 0.04
    },
    railCount: {
      type: 'number',
      group: 'structure',
      default: 2,
      min: 1,
      max: 3,
      step: 1
    },
    hasWarningBeacons: {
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
      label: 'Highway Orange Barrier',
      values: { colorway: 'highway_orange', accentColor: '', barrierHeight: 1.08, railCount: 2, hasWarningBeacons: true, nightMode: false }
    },
    compact_min: {
      label: 'Low Single-Rail Barricade',
      values: { colorway: 'caution_yellow', accentColor: '', barrierHeight: 0.90, railCount: 1, hasWarningBeacons: false, nightMode: false }
    },
    grand_max: {
      label: 'Tall 3-Rail Workzone Barrier',
      values: { colorway: 'highway_orange', accentColor: '', barrierHeight: 1.28, railCount: 3, hasWarningBeacons: true, nightMode: false }
    },
    night_or_state: {
      label: 'Night Beacon Checkpoint',
      values: { colorway: 'highway_orange', accentColor: '#FF9E2C', barrierHeight: 1.12, railCount: 2, hasWarningBeacons: true, nightMode: true }
    },
    alt_silhouette: {
      label: 'Police Perimeter 3-Rail',
      values: { colorway: 'police_blue', accentColor: '#00E5FF', barrierHeight: 1.16, railCount: 3, hasWarningBeacons: false, nightMode: false }
    }
  },
  relatedAssets: [
    'traffic_safety_cone',
    'folding_sawhorse_barricade',
    'checkpoint_boom_gate',
    'roadwork_warning_sign'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeRecessedPanel, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['highway_orange', 'caution_yellow', 'police_blue'], 'highway_orange');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const barrierHeight = clamp(options.barrierHeight, 0.90, 1.28, 1.08);
  const railCount = clampInt(options.railCount, 1, 3, 2);
  const hasWarningBeacons = options.hasWarningBeacons !== undefined ? Boolean(options.hasWarningBeacons) : true;
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, barrierHeight, railCount, hasWarningBeacons, nightMode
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
    highway_orange: {
      concrete: '#8A9098', concreteTrim: '#6B727B', paint: '#E65A28',
      stripeA: '#F05A24', stripeB: '#F4F6F8', darkSteel: '#343B44',
      brightSteel: '#AEB8C4', rubber: '#262A30', beacon: '#FF9E2C', labelText: 'ROAD WORK'
    },
    caution_yellow: {
      concrete: '#868B92', concreteTrim: '#666C74', paint: '#E5B324',
      stripeA: '#F2BE22', stripeB: '#232830', darkSteel: '#323842',
      brightSteel: '#B4BEC8', rubber: '#24282E', beacon: '#FF9E2C', labelText: 'CAUTION'
    },
    police_blue: {
      concrete: '#7D8590', concreteTrim: '#5C6470', paint: '#2A63C8',
      stripeA: '#2B66CC', stripeB: '#F2F6FA', darkSteel: '#2E3642',
      brightSteel: '#BCC6D2', rubber: '#23272E', beacon: '#00E5FF', labelText: 'POLICE LINE'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.highway_orange;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const rubberH = 0.024;
  const kerbBaseY = 0.016;
  const kerbH = 0.145;
  const jerseyBaseY = kerbBaseY + kerbH - 0.014;
  const jerseyH = 0.340;
  const jerseyTopY = jerseyBaseY + jerseyH;
  const postTopY = barrierHeight - (hasWarningBeacons ? 0.135 : 0.016);
  const railH = railCount === 1 ? 0.165 : (railCount === 2 ? 0.135 : 0.112);

  const L = strictLayout({
    wallW: 2.0,
    barrierH: barrierHeight,
    rubberH,
    kerbBaseY,
    kerbH,
    kerbD: 0.44,
    jerseyBaseY,
    jerseyH,
    jerseyTopY,
    postX: 0.74,
    postW: 0.082,
    postTopY,
    railW: 1.94,
    railH,
    railD: 0.052,
    rBolt: 0.010,
    rBeaconGlass: 0.044,
    rBeaconCore: 0.022,
    rConduit: 0.009
  });

  const smoothVal = roleProfile.smoothness || 2.45;
  const matConcrete = makeMat('mat_barrier_concrete', 'stone_mineral', {
    color: pal.concrete, roughness: 0.89, metalness: 0.02,
    weathering: 'subtle', aoYRange: [0, L.barrierH]
  });
  const matConcreteTrim = makeMat('mat_barrier_concrete_trim', 'stone_mineral', {
    color: pal.concreteTrim, roughness: 0.85, metalness: 0.03,
    weathering: 'subtle', aoYRange: [0, L.barrierH]
  });
  const matRubber = makeMat('mat_barrier_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.78, metalness: 0.04, microKind: 'rubber'
  });
  const matPaint = makeMat('mat_barrier_paint', 'primary_surface', {
    color: pal.paint, roughness: 0.42, metalness: 0.14
  });
  const matDarkSteel = makeMat('mat_barrier_dark_steel', 'metal_hardware', {
    color: pal.darkSteel, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
  });
  const matBrightSteel = makeMat('mat_barrier_bright_steel', 'metal_hardware', {
    color: pal.brightSteel, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
  });
  const matBeaconGlass = makeMat('mat_barrier_beacon_glass', 'glass_clear', {
    color: beaconHex, roughness: 0.10, metalness: 0.10,
    transparent: true, opacity: 0.52, depthWrite: false
  });
  const matBeaconCore = makeMat('mat_barrier_beacon_core', 'emissive_core', {
    color: beaconHex, roughness: 0.12, metalness: 0.10,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.65 : 0.28,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.28,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.highway_orange;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_barrier_concrete) matByName.mat_barrier_concrete.color.set(p.concrete);
    if (matByName.mat_barrier_concrete_trim) matByName.mat_barrier_concrete_trim.color.set(p.concreteTrim);
    if (matByName.mat_barrier_paint) matByName.mat_barrier_paint.color.set(p.paint);
    if (matByName.mat_barrier_dark_steel) matByName.mat_barrier_dark_steel.color.set(p.darkSteel);
    if (matByName.mat_barrier_bright_steel) matByName.mat_barrier_bright_steel.color.set(p.brightSteel);
    if (matByName.mat_barrier_beacon_glass) matByName.mat_barrier_beacon_glass.color.set(bHex);
    if (matByName.mat_barrier_beacon_core) {
      matByName.mat_barrier_beacon_core.color.set(bHex);
      setDayEmissive(matByName.mat_barrier_beacon_core, bHex, 0.28);
      setNightEmissive(matByName.mat_barrier_beacon_core, bHex, 1.65);
    }
  });

  // 1. Rubber skid pads (flush at y = 0.000m) + 2.000m flat-mating concrete kerb
  const skidGeo = makeRoundedBox(0.24, L.rubberH, L.kerbD - 0.02, 0.008, 1, 2.4);
  for (const [idx, sx] of [-0.78, -0.26, 0.26, 0.78].entries()) {
    const skid = makeMesh(`barrier_skid_pad_${idx + 1}`, skidGeo, matRubber);
    skid.position.set(sx, L.rubberH * 0.5, 0);
    animGroup.add(skid);
  }
  skidGeo.dispose();

  const kerbGeo = makeRoundedBox(L.wallW, L.kerbH, L.kerbD, 0.014, {
    segments: 2, smoothness: smoothVal, flatAxes: ['x']
  });
  const kerbMesh = markNamedPart(makeMesh('barrier_base_kerb', kerbGeo, matConcreteTrim));
  kerbMesh.position.set(0, L.kerbBaseY + L.kerbH * 0.5, 0);
  animGroup.add(kerbMesh);
  kerbGeo.dispose();

  // Front & back recessed forklift/drainage bays on the kerb
  const recessGeo = makeRecessedPanel(0.42, 0.088, 0.045, 0.028, 0.026, 0.006, { upAxis: '+z' });
  for (const [si, sz] of [-1, 1].entries()) {
    const tag = sz > 0 ? 'f' : 'b';
    for (const [xi, rx] of [-0.46, 0.46].entries()) {
      const pocket = makeMesh(`barrier_kerb_pocket_${tag}_${xi + 1}`, recessGeo, matConcreteTrim);
      pocket.position.set(rx, L.kerbBaseY + L.kerbH * 0.50, sz * (L.kerbD * 0.5 - 0.008));
      if (sz < 0) pocket.rotation.y = Math.PI;
      animGroup.add(pocket);
    }
  }
  recessGeo.dispose();

  // 2. Sloped concrete Jersey barrier body (inset to 1.992m so x = ±1.000m stays Z-fighting free)
  const jerseyProfileYZ = [
    [-0.195, 0.0],
    [0.195, 0.0],
    [0.178, 0.062],
    [0.108, 0.235],
    [0.088, L.jerseyH],
    [-0.088, L.jerseyH],
    [-0.108, 0.235],
    [-0.178, 0.062]
  ];
  const jerseyGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(jerseyProfileYZ, 1.972, 0.010, {
    axis: 'x', cornerRadius: 0.016, bevelSegments: 2
  }));
  const jerseyMesh = markNamedPart(makeMesh('barrier_jersey_body', jerseyGeo, matConcrete));
  jerseyMesh.position.set(0, L.jerseyBaseY, 0);
  animGroup.add(jerseyMesh);
  jerseyGeo.dispose();

  const capStripGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.94, 0.028, 0.192, 0.008, 1, 2.5));
  const capStrip = markNamedPart(makeMesh('barrier_jersey_cap', capStripGeo, matConcreteTrim));
  capStrip.position.set(0, L.jerseyTopY - 0.004, 0);
  animGroup.add(capStrip);
  capStripGeo.dispose();

  // Front & back signage stencil plates on concrete Jersey faces
  const matFrontStencil = makeCanvasDecal('mat_barrier_front_stencil', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252A32';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.stripeA;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F4F6F8';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(pal.labelText, w * 0.5, h * 0.52, w - 36);
  }, { width: 256, height: 96, roughness: 0.42, metalness: 0.10 });

  const matRearStencil = makeCanvasDecal('mat_barrier_rear_stencil', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#363C45';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#AEB8C4';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E5E9F0';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('UNIT M2-04', w * 0.5, h * 0.52, w - 36);
  }, { width: 256, height: 96, roughness: 0.48, metalness: 0.10 });

  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46, 0.145, 0.022, 0.006, 1, 2.6));
  for (const sz of [1, -1]) {
    const tag = sz > 0 ? 'front' : 'rear';
    const plaque = markNamedPart(makeMesh(`barrier_stencil_plaque_${tag}`, plaqueGeo, matDarkSteel));
    plaque.position.set(0, L.jerseyBaseY + L.jerseyH * 0.52, sz * 0.132);
    plaque.rotation.x = sz * -0.35;
    animGroup.add(plaque);

    mountSurfaceDecal(`barrier_stencil_decal_${tag}`, plaque, sz > 0 ? matFrontStencil : matRearStencil, [0.40, 0.118], {
      face: sz > 0 ? '+z' : '-z',
      surfaceOffset: 0.0045,
      parent: plaque
    });
  }
  plaqueGeo.dispose();

  // 3. Steel stanchions, base flanges, bolts & center stiffener
  const postEmbed = 0.095;
  const postFullH = (L.postTopY - L.jerseyTopY) + postEmbed;
  const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, postFullH, L.postW, 0.014, 2, 2.5));
  const flangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.155, 0.026, 0.155, 0.007, 1, 2.6));
  const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.018, 6);
  const postCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.014, 0.022, L.postW + 0.014, 0.006, 1, 2.5));

  for (const sgn of [-1, 1]) {
    const side = sgn > 0 ? 'l' : 'r';
    const px = sgn * L.postX;

    const post = markNamedPart(makeMesh(`barrier_stanchion_${side}`, postGeo, matDarkSteel));
    post.position.set(px, L.jerseyTopY - postEmbed + postFullH * 0.5, 0);
    animGroup.add(post);

    const flange = makeMesh(`barrier_flange_${side}`, flangeGeo, matBrightSteel);
    flange.position.set(px, L.jerseyTopY + 0.012, 0);
    animGroup.add(flange);

    for (const bx of [-0.052, 0.052]) {
      for (const bz of [-0.052, 0.052]) {
        const bolt = makeMesh(`barrier_flange_bolt_${side}_${bx > 0 ? 'p' : 'n'}_${bz > 0 ? 'f' : 'b'}`, boltGeo, matDarkSteel);
        bolt.position.set(px + bx, L.jerseyTopY + 0.026, bz);
        animGroup.add(bolt);
      }
    }

    const postCap = makeMesh(`barrier_stanchion_cap_${side}`, postCapGeo, matBrightSteel);
    postCap.position.set(px, L.postTopY + 0.006, 0);
    animGroup.add(postCap);
  }
  postGeo.dispose(); flangeGeo.dispose(); boltGeo.dispose(); postCapGeo.dispose();

  const centerPostH = (L.postTopY - L.jerseyTopY) + 0.075;
  const centerPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056, centerPostH, 0.056, 0.010, 1, 2.5));
  const centerPost = markNamedPart(makeMesh('barrier_center_strut', centerPostGeo, matDarkSteel));
  centerPost.position.set(0, L.jerseyTopY - 0.075 + centerPostH * 0.5, 0);
  animGroup.add(centerPost);
  centerPostGeo.dispose();

  // 4. Horizontal reflective chevron barricade rails (railCount = 1..3)
  const matChevronDecal = makeCanvasDecal('mat_barrier_chevron_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.stripeB;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = pal.stripeA;
    const stripeW = 46;
    const period = 92;
    for (let x = -h; x < w + h; x += period) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, h);
      ctx2d.lineTo(x + stripeW, h);
      ctx2d.lineTo(x + stripeW + h * 0.85, 0);
      ctx2d.lineTo(x + h * 0.85, 0);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.strokeStyle = 'rgba(20, 24, 30, 0.35)';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(3, 3, w - 6, h - 6);
  }, { width: 512, height: 128, roughness: 0.36, metalness: 0.08 });

  const railMinY = L.jerseyTopY + 0.125;
  const railMaxY = L.postTopY - 0.085;
  const railBoardGeo = makeRoundedBox(L.railW, L.railH, L.railD, 0.008, 2, 2.5);
  const railLipGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railW + 0.012, 0.018, L.railD + 0.018, 0.005, 1, 2.6));
  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.108, L.railH + 0.028, 0.098, 0.008, 1, 2.6));
  const rivetGeo = new THREE.SphereGeometry(0.009, 8, 6);

  for (let ri = 0; ri < railCount; ri++) {
    const t = railCount === 1 ? 0.55 : ri / (railCount - 1);
    const ry = railMinY + (railMaxY - railMinY) * t;

    const railBoard = markNamedPart(makeMesh(`barrier_rail_${ri + 1}`, railBoardGeo, matPaint));
    railBoard.position.set(0, ry, 0);
    animGroup.add(railBoard);

    for (const [li, sy] of [-1, 1].entries()) {
      const lip = makeMesh(`barrier_rail_${ri + 1}_lip_${li + 1}`, railLipGeo, matBrightSteel);
      lip.position.set(0, ry + sy * (L.railH * 0.5 - 0.004), 0);
      animGroup.add(lip);
    }

    for (const sgn of [-1, 1]) {
      const side = sgn > 0 ? 'l' : 'r';
      const clamp = makeMesh(`barrier_rail_${ri + 1}_clamp_${side}`, clampGeo, matDarkSteel);
      clamp.position.set(sgn * L.postX, ry, 0);
      animGroup.add(clamp);

      for (const sz of [-1, 1]) {
        const rivet = makeMesh(`barrier_rail_${ri + 1}_rivet_${side}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrightSteel);
        rivet.position.set(sgn * L.postX, ry, sz * 0.050);
        animGroup.add(rivet);
      }
    }

    mountSurfaceDecal(`barrier_rail_${ri + 1}_chevron_f`, railBoard, matChevronDecal, [L.railW - 0.08, L.railH - 0.026], {
      face: '+z', surfaceOffset: 0.0045, parent: animGroup
    });
    mountSurfaceDecal(`barrier_rail_${ri + 1}_chevron_b`, railBoard, matChevronDecal, [L.railW - 0.08, L.railH - 0.026], {
      face: '-z', surfaceOffset: 0.0045, parent: animGroup
    });
  }
  railBoardGeo.dispose(); railLipGeo.dispose(); clampGeo.dispose(); rivetGeo.dispose();

  // 5. Optional twin top warning beacons + cages + rear asymmetric solar battery pack
  if (hasWarningBeacons) {
    const pedGeo = makeLatheProfile([
      [0, 0], [0.052, 0], [0.052, 0.016], [0.046, 0.026], [0.048, 0.036], [0, 0.036]
    ], 16);
    const coreGeo = makeLatheProfile([
      [0, 0.028], [L.rBeaconCore, 0.028], [L.rBeaconCore, 0.082],
      [L.rBeaconCore * 0.65, 0.098], [0, 0.104]
    ], 12);
    const domeGeo = makeLatheProfile([
      [0, 0.030], [L.rBeaconGlass, 0.030], [L.rBeaconGlass, 0.092],
      [L.rBeaconGlass * 0.88, 0.114], [L.rBeaconGlass * 0.55, 0.128], [0, 0.132]
    ], 16);
    const guardRingGeo = new THREE.TorusGeometry(0.050, 0.006, 6, 16);
    const cageRibGeo = makeTaperedTube([
      [-0.050, 0.028, 0], [-0.054, 0.088, 0], [-0.036, 0.136, 0],
      [0, 0.146, 0],
      [0.036, 0.136, 0], [0.054, 0.088, 0], [0.050, 0.028, 0]
    ], 0.0055, 16, 6);

    for (const sgn of [-1, 1]) {
      const side = sgn > 0 ? 'l' : 'r';
      const bx = sgn * L.postX;
      const by = L.postTopY + 0.004;

      const ped = markNamedPart(makeMesh(`beacon_pedestal_${side}`, pedGeo, matDarkSteel));
      ped.position.set(bx, by, 0);
      animGroup.add(ped);

      const core = markNamedPart(makeMesh(`beacon_core_${side}`, coreGeo, matBeaconCore, false));
      core.position.set(bx, by, 0);
      animGroup.add(core);

      const dome = markNamedPart(makeMesh(`beacon_dome_${side}`, domeGeo, matBeaconGlass, false));
      dome.position.set(bx, by, 0);
      animGroup.add(dome);

      const ring = makeMesh(`beacon_guard_ring_${side}`, guardRingGeo, matBrightSteel);
      ring.rotation.x = Math.PI * 0.5;
      ring.position.set(bx, by + 0.095, 0);
      animGroup.add(ring);

      for (let ci = 0; ci < 2; ci++) {
        const rib = makeMesh(`beacon_cage_rib_${side}_${ci + 1}`, cageRibGeo, matBrightSteel);
        rib.position.set(bx, by, 0);
        rib.rotation.y = ci * Math.PI * 0.5;
        animGroup.add(rib);
      }
    }
    pedGeo.dispose(); coreGeo.dispose(); domeGeo.dispose(); guardRingGeo.dispose(); cageRibGeo.dispose();

    // Rear asymmetric battery control unit + armored cable conduit on right stanchion (-X, -Z)
    const boxY = L.jerseyTopY + 0.145;
    const batteryBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115, 0.145, 0.068, 0.010, 1, 2.5));
    const batteryBox = markNamedPart(makeMesh('barrier_battery_box', batteryBoxGeo, matDarkSteel));
    batteryBox.position.set(-L.postX, boxY, -0.064);
    animGroup.add(batteryBox);
    batteryBoxGeo.dispose();

    const ledGeo = new THREE.SphereGeometry(0.010, 8, 6);
    const statusLed = makeMesh('barrier_battery_led', ledGeo, matBeaconCore, false);
    statusLed.position.set(-L.postX + 0.032, boxY + 0.038, -0.096);
    animGroup.add(statusLed);
    ledGeo.dispose();

    const conduitGeo = makeTaperedTube([
      [-L.postX, boxY + 0.062, -0.064],
      [-L.postX, boxY + 0.115, -0.064],
      [-L.postX, boxY + 0.155, -0.048],
      [-L.postX, L.postTopY - 0.025, -0.044],
      [-L.postX, L.postTopY + 0.015, -0.022]
    ], L.rConduit, 14, 6);
    const conduit = makeMesh('barrier_beacon_conduit', conduitGeo, matRubber);
    animGroup.add(conduit);
    conduitGeo.dispose();
  }

  addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['prop_small', 'pipe_port'],
    provides: 'prop_small'
  });
  addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['prop_small', 'pipe_port'],
    provides: 'prop_small'
  });
  addSocket('top_beacon_slot', animGroup, [0, L.postTopY + 0.01, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_road_barrier_main',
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
    alignMode: 'locked',
    rigMetrics: {}
  });
}