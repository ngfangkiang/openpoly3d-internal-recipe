// Asset: concrete_culvert_pipe | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Hollow precast bell-and-spigot reinforced concrete culvert pipe with timber chocks, steel reinforcement band, bolted trash-rack grate, and solar hazard beacon.
export const meta = {
  id: 'concrete_culvert_pipe',
  name: 'Concrete Culvert Pipe',
  pack: 'destructible_debris',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.35,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'cover_obstacle', 'walkthrough_tunnel', 'customizable_colorway'],
  sceneTags: ['construction', 'concrete', 'culvert', 'pipe', 'drainage', 'industrial', 'urban', 'debris'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    entry_port: 'Front spigot mouth (+Z) for chaining culvert segments or drainage flow effects',
    exit_port: 'Rear bell socket (-Z) for chaining culvert segments',
    interior_socket: 'Inside lower pipe bore for stashed loot, debris, or small props',
    top_stack: 'Top crown of pipe barrel for stacking warning cones, tools, or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'precast_grey',
      options: ['precast_grey', 'weathered_storm', 'hazard_utility']
    },
    pipeDiameter: {
      type: 'number',
      group: 'proportion',
      default: 1.20,
      min: 0.85,
      max: 1.65,
      step: 0.05
    },
    pipeLength: {
      type: 'number',
      group: 'proportion',
      default: 2.10,
      min: 1.40,
      max: 2.80,
      step: 0.10
    },
    hasChocksAndStraps: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasDrainageGrate: {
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
      label: 'Precast Drainage Culvert',
      values: { colorway: 'precast_grey', pipeDiameter: 1.20, pipeLength: 2.10, hasChocksAndStraps: true, hasDrainageGrate: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Bare Pipe Segment',
      values: { colorway: 'precast_grey', pipeDiameter: 0.85, pipeLength: 1.40, hasChocksAndStraps: false, hasDrainageGrate: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Heavy Storm Main Culvert',
      values: { colorway: 'weathered_storm', pipeDiameter: 1.65, pipeLength: 2.80, hasChocksAndStraps: true, hasDrainageGrate: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Workzone Culvert',
      values: { colorway: 'hazard_utility', pipeDiameter: 1.25, pipeLength: 2.20, hasChocksAndStraps: true, hasDrainageGrate: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Tunnel Chocked Pipe',
      values: { colorway: 'weathered_storm', pipeDiameter: 1.45, pipeLength: 1.80, hasChocksAndStraps: true, hasDrainageGrate: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'roadside_safety_cone',
    'timber_dunnage_pallet',
    'steel_trench_shoring_box',
    'portable_workzone_barricade'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, rand, lodSeg, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeLatheProfile, makeRoundedBox, makeBeveledExtrude,
    makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['precast_grey', 'weathered_storm', 'hazard_utility'], 'precast_grey');
  const pipeDiameter = clamp(options.pipeDiameter, 0.85, 1.65, 1.20);
  const pipeLength = clamp(options.pipeLength, 1.40, 2.80, 2.10);
  const hasChocksAndStraps = options.hasChocksAndStraps !== undefined ? Boolean(options.hasChocksAndStraps) : true;
  const hasDrainageGrate = options.hasDrainageGrate !== undefined ? Boolean(options.hasDrainageGrate) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, pipeDiameter, pipeLength, hasChocksAndStraps, hasDrainageGrate, nightMode, scale: scaleVal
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
    precast_grey:    { concrete: '#9DA4AD', concreteDark: '#6C737C', timber: '#9B6B3E', steel: '#B4BFC9', iron: '#3A414A', rubber: '#2B3036', accent: '#F2A51A', beacon: '#FF9E2C' },
    weathered_storm: { concrete: '#868D88', concreteDark: '#5A615B', timber: '#7A5434', steel: '#8E99A2', iron: '#353A40', rubber: '#262A2E', accent: '#D4A24C', beacon: '#FF9E2C' },
    hazard_utility:  { concrete: '#959DA8', concreteDark: '#636B75', timber: '#8E5E35', steel: '#BCC7D2', iron: '#323842', rubber: '#252930', accent: '#E8B828', beacon: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.precast_grey;

  const S = scaleVal;
  const rOuter = (pipeDiameter * 0.5) * S;
  const wallThick = Math.max(0.085 * S, rOuter * 0.175);
  const rInner = rOuter - wallThick;
  const rBellOut = rOuter + wallThick * 0.62;
  const rSpigotOut = rOuter - wallThick * 0.34;
  const totalLen = pipeLength * S;
  const halfLen = totalLen * 0.5;
  const bellLen = Math.min(0.28 * S, totalLen * 0.16);
  const spigotLen = Math.min(0.16 * S, totalLen * 0.10);
  const sleeperH = hasChocksAndStraps ? 0.11 * S : 0;
  const sleeperW = rBellOut * 2.18;
  const sleeperD = 0.16 * S;
  const pipeCenterY = hasChocksAndStraps ? (sleeperH + rOuter - 0.010 * S) : rBellOut;
  const barrelZStart = -halfLen + bellLen;
  const barrelZEnd = halfLen - spigotLen;
  const barrelLen = barrelZEnd - barrelZStart;
  const barrelMidZ = (barrelZStart + barrelZEnd) * 0.5;
  const L = strictLayout({
    S, rOuter, wallThick, rInner, rBellOut, rSpigotOut,
    totalLen, halfLen, bellLen, spigotLen,
    sleeperH, sleeperW, sleeperD, pipeCenterY,
    barrelZStart, barrelZEnd, barrelLen, barrelMidZ
  });

  const matConcrete = makeMat('mat_culvert_concrete', 'stone_mineral', {
    color: pal.concrete, roughness: 0.90, metalness: 0.02, weathering: 'subtle'
  });
  const matConcreteDark = makeMat('mat_culvert_interior', 'stone_mineral', {
    color: pal.concreteDark, roughness: 0.86, metalness: 0.02, weathering: 'subtle'
  });
  const matTimber = makeMat('mat_culvert_timber', 'wood_natural', {
    color: pal.timber, roughness: 0.76, metalness: 0.02, weathering: 'subtle'
  });
  const matSteel = makeMat('mat_culvert_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
  });
  const matIron = makeMat('mat_culvert_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.84
  });
  const matRubber = makeMat('mat_culvert_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.82, metalness: 0.02, microKind: 'rubber'
  });
  const matAccent = makeMat('mat_culvert_accent', 'secondary_trim', {
    color: pal.accent, roughness: 0.44, metalness: 0.08
  });
  const matBeacon = makeMat('mat_culvert_beacon', 'emissive_core', {
    color: pal.beacon, roughness: 0.14, metalness: 0.12,
    emissive: pal.beacon, emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: pal.beacon, dayEmissiveIntensity: 0.18,
    nightEmissive: pal.beacon, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.precast_grey;
    if (matByName.mat_culvert_concrete) matByName.mat_culvert_concrete.color.set(p.concrete);
    if (matByName.mat_culvert_interior) matByName.mat_culvert_interior.color.set(p.concreteDark);
    if (matByName.mat_culvert_timber) matByName.mat_culvert_timber.color.set(p.timber);
    if (matByName.mat_culvert_steel) matByName.mat_culvert_steel.color.set(p.steel);
    if (matByName.mat_culvert_iron) matByName.mat_culvert_iron.color.set(p.iron);
    if (matByName.mat_culvert_rubber) matByName.mat_culvert_rubber.color.set(p.rubber);
    if (matByName.mat_culvert_accent) matByName.mat_culvert_accent.color.set(p.accent);
    if (matByName.mat_culvert_beacon) {
      matByName.mat_culvert_beacon.color.set(p.beacon);
      setDayEmissive(matByName.mat_culvert_beacon, p.beacon, 0.18);
      setNightEmissive(matByName.mat_culvert_beacon, p.beacon, 1.45);
    }
  });

  const radSeg = lodSeg(28, 16);
  const bellChamfer = 0.018 * S;
  const rBellInner = L.rInner + L.wallThick * 0.42;
  const pipeProfile = [
    [L.rBellOut - bellChamfer, -L.halfLen],
    [L.rBellOut, -L.halfLen + bellChamfer],
    [L.rBellOut, L.barrelZStart - 0.055 * S],
    [L.rOuter, L.barrelZStart + 0.025 * S],
    [L.rOuter, L.barrelZEnd - 0.015 * S],
    [L.rSpigotOut, L.barrelZEnd],
    [L.rSpigotOut, L.halfLen - bellChamfer],
    [L.rSpigotOut - bellChamfer, L.halfLen],
    [L.rInner + bellChamfer, L.halfLen],
    [L.rInner, L.halfLen - bellChamfer],
    [L.rInner, L.barrelZStart + 0.03 * S],
    [rBellInner, L.barrelZStart - 0.02 * S],
    [rBellInner, -L.halfLen + bellChamfer],
    [rBellInner + bellChamfer, -L.halfLen],
    [L.rBellOut - bellChamfer, -L.halfLen]
  ];
  const pipeGeo = makeLatheProfile(pipeProfile, radSeg, null, 34);
  const pipeMesh = markNamedPart(makeMesh('culvert_pipe_body', pipeGeo, matConcrete));
  pipeMesh.rotation.x = Math.PI / 2;
  pipeMesh.position.set(0, L.pipeCenterY, 0);
  animGroup.add(pipeMesh);
  pipeGeo.dispose();

  const linerGeo = makeLatheProfile([
    [L.rInner - 0.002 * S, L.barrelZStart + 0.04 * S],
    [L.rInner + 0.005 * S, L.barrelZStart + 0.04 * S],
    [L.rInner + 0.005 * S, L.barrelZEnd - 0.04 * S],
    [L.rInner - 0.002 * S, L.barrelZEnd - 0.04 * S],
    [L.rInner - 0.002 * S, L.barrelZStart + 0.04 * S]
  ], radSeg, null, 36);
  const linerMesh = makeMesh('culvert_bore_invert', linerGeo, matConcreteDark);
  linerMesh.rotation.x = Math.PI / 2;
  linerMesh.position.set(0, L.pipeCenterY, 0);
  animGroup.add(linerMesh);
  linerGeo.dispose();

  const ribHalfW = 0.032 * S;
  const ribOut = L.rOuter + 0.014 * S;
  const ribIn = L.rOuter - 0.008 * S;
  const ribGeo = makeLatheProfile([
    [ribIn, -ribHalfW],
    [ribOut, -ribHalfW * 0.65],
    [ribOut, ribHalfW * 0.65],
    [ribIn, ribHalfW],
    [ribIn, -ribHalfW]
  ], radSeg, null, 30);
  for (const [rIdx, rz] of [L.barrelMidZ - L.barrelLen * 0.24, L.barrelMidZ + L.barrelLen * 0.24].entries()) {
    const rib = makeMesh(`culvert_rib_collar_${rIdx + 1}`, ribGeo, matConcrete);
    rib.rotation.x = Math.PI / 2;
    rib.position.set(0, L.pipeCenterY, rz);
    animGroup.add(rib);
  }
  ribGeo.dispose();

  const rGasket = L.rSpigotOut + 0.006 * S;
  const gasketGeo = new THREE.TorusGeometry(rGasket, 0.018 * S, 10, radSeg);
  const gasketMesh = markNamedPart(makeMesh('spigot_rubber_gasket', gasketGeo, matRubber));
  gasketMesh.position.set(0, L.pipeCenterY, L.barrelZEnd + L.spigotLen * 0.45);
  animGroup.add(gasketMesh);
  gasketGeo.dispose();

  const bandHalfW = 0.042 * S;
  const bandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rBellOut - 0.006 * S, -bandHalfW],
    [L.rBellOut + 0.016 * S, -bandHalfW + 0.006 * S],
    [L.rBellOut + 0.016 * S, bandHalfW - 0.006 * S],
    [L.rBellOut - 0.006 * S, bandHalfW],
    [L.rBellOut - 0.006 * S, -bandHalfW]
  ], radSeg, null, 28));
  const bellBand = markNamedPart(makeMesh('bell_reinforcement_band', bandGeo, matSteel));
  bellBand.rotation.x = Math.PI / 2;
  bellBand.position.set(0, L.pipeCenterY, -L.halfLen + L.bellLen * 0.44);
  animGroup.add(bellBand);
  bandGeo.dispose();

  const clampBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, 0.075 * S, 0.095 * S, 0.008 * S, 1, 2.8));
  const clampBoltGeo = new THREE.CylinderGeometry(0.012 * S, 0.012 * S, 0.095 * S, 6);
  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const lugBlock = makeMesh(`bell_clamp_block_${sideTag}`, clampBlockGeo, matIron);
    lugBlock.position.set(sx * (L.rBellOut + 0.018 * S), L.pipeCenterY, -L.halfLen + L.bellLen * 0.44);
    animGroup.add(lugBlock);

    const lugBolt = makeMesh(`bell_clamp_bolt_${sideTag}`, clampBoltGeo, matSteel);
    lugBolt.position.set(sx * (L.rBellOut + 0.032 * S), L.pipeCenterY, -L.halfLen + L.bellLen * 0.44);
    animGroup.add(lugBolt);
  }
  clampBlockGeo.dispose();
  clampBoltGeo.dispose();

  const pocketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.042 * S, 0.14 * S, 0.010 * S, 1, 2.6));
  const bailGeo = new THREE.TorusGeometry(0.046 * S, 0.012 * S, 8, 14);
  for (const [lIdx, lz] of [L.barrelMidZ - L.barrelLen * 0.28, L.barrelMidZ + L.barrelLen * 0.28].entries()) {
    const pocket = makeMesh(`lifting_pocket_${lIdx + 1}`, pocketGeo, matConcreteDark);
    pocket.position.set(0, L.pipeCenterY + L.rOuter - 0.008 * S, lz);
    animGroup.add(pocket);

    const bail = markNamedPart(makeMesh(`steel_lifting_lug_${lIdx + 1}`, bailGeo, matSteel));
    bail.rotation.y = Math.PI / 2;
    bail.position.set(0, L.pipeCenterY + L.rOuter + 0.022 * S, lz);
    animGroup.add(bail);
  }
  pocketGeo.dispose();
  bailGeo.dispose();

  const dowelGeo = new THREE.CylinderGeometry(0.016 * S, 0.018 * S, 0.045 * S, 8);
  for (const [dIdx, angDeg] of [35, 145, 215, 325].entries()) {
    const rad = (angDeg * Math.PI) / 180;
    const dRadius = (L.rBellOut + rBellInner) * 0.5;
    const dowel = makeMesh(`bell_alignment_lug_${dIdx + 1}`, dowelGeo, matIron);
    dowel.rotation.x = Math.PI / 2;
    dowel.position.set(Math.cos(rad) * dRadius, L.pipeCenterY + Math.sin(rad) * dRadius, -L.halfLen - 0.008 * S);
    animGroup.add(dowel);
  }
  dowelGeo.dispose();

  if (hasChocksAndStraps) {
    const sleeperGeo = makeRoundedBox(L.sleeperW, L.sleeperH, L.sleeperD, 0.014 * S, 1, roleProfile.smoothness);
    const chockH = Math.min(0.24 * S, L.rOuter * 0.42);
    const chockW = chockH * 1.18;
    const chockD = L.sleeperD * 0.86;
    const chockPts = [
      [0, 0],
      [chockW, 0],
      [chockW, chockH * 0.16],
      [chockW * 0.18, chockH],
      [0, chockH * 0.86]
    ];
    const chockGeo = makeBeveledExtrude(chockPts, chockD, 0.008 * S, {
      axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1
    });
    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, L.sleeperH * 0.86, L.sleeperD + 0.016 * S, 0.006 * S, 1, 2.8));

    const sleeperZList = [L.barrelMidZ - L.barrelLen * 0.30, L.barrelMidZ + L.barrelLen * 0.30];
    const chockBaseX = Math.sqrt(Math.max(0.04, L.rOuter * L.rOuter - Math.pow(L.rOuter - chockH * 0.58, 2))) - 0.014 * S;

    for (const [sIdx, sz] of sleeperZList.entries()) {
      const sTag = sIdx === 0 ? 'r' : 'f';
      const sleeper = markNamedPart(makeMesh(`timber_sleeper_${sTag}`, sleeperGeo, matTimber));
      sleeper.position.set(0, L.sleeperH * 0.5, sz);
      sleeper.rotation.y = (rand() - 0.5) * 0.03;
      animGroup.add(sleeper);

      for (const sx of [-1, 1]) {
        const xTag = sx > 0 ? 'l' : 'r';
        const chock = makeMesh(`chock_wedge_${sTag}_${xTag}`, chockGeo, matTimber);
        chock.position.set(sx * chockBaseX, L.sleeperH - 0.008 * S, sz);
        if (sx < 0) chock.rotation.y = Math.PI;
        animGroup.add(chock);

        const endBracket = makeMesh(`sleeper_bracket_${sTag}_${xTag}`, bracketGeo, matIron);
        endBracket.position.set(sx * (L.sleeperW * 0.5 - 0.055 * S), L.sleeperH * 0.52, sz);
        animGroup.add(endBracket);
      }
    }
    sleeperGeo.dispose();
    chockGeo.dispose();
    bracketGeo.dispose();
  }

  if (hasDrainageGrate) {
    const grateZ = L.halfLen + 0.016 * S;
    const grateFrameGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [L.rInner - 0.012 * S, -0.022 * S],
      [L.rSpigotOut - 0.008 * S, -0.022 * S],
      [L.rSpigotOut - 0.008 * S, 0.022 * S],
      [L.rInner - 0.012 * S, 0.022 * S],
      [L.rInner - 0.012 * S, -0.022 * S]
    ], radSeg, null, 28));
    const grateFrame = markNamedPart(makeMesh('drainage_grate_frame', grateFrameGeo, matIron));
    grateFrame.rotation.x = Math.PI / 2;
    grateFrame.position.set(0, L.pipeCenterY, grateZ);
    animGroup.add(grateFrame);
    grateFrameGeo.dispose();

    const rBar = Math.max(0.014 * S, L.rInner * 0.034);
    const barCount = 5;
    for (let i = 0; i < barCount; i++) {
      const frac = -0.68 + (i / (barCount - 1)) * 1.36;
      const bx = frac * L.rInner;
      const halfSpan = Math.sqrt(Math.max(0.01, L.rInner * L.rInner - bx * bx));
      makeStrutBetween(
        `grate_bar_${i + 1}`,
        [bx, L.pipeCenterY - halfSpan, grateZ - 0.006 * S],
        [bx, L.pipeCenterY + halfSpan, grateZ - 0.006 * S],
        rBar,
        matIron,
        { embed: 0.024 * S, radialSeg: 8, parent: animGroup }
      );
    }

    makeStrutBetween(
      'grate_crossbar_mid',
      [-L.rInner * 0.96, L.pipeCenterY, grateZ + 0.014 * S],
      [L.rInner * 0.96, L.pipeCenterY, grateZ + 0.014 * S],
      rBar * 1.05,
      matSteel,
      { embed: 0.024 * S, radialSeg: 8, parent: animGroup }
    );

    const boltGeo = new THREE.CylinderGeometry(0.016 * S, 0.016 * S, 0.028 * S, 6);
    const rBoltRing = (L.rInner + L.rSpigotOut) * 0.5;
    for (let b = 0; b < 6; b++) {
      const ang = (b / 6) * Math.PI * 2 + Math.PI / 6;
      const bolt = makeMesh(`grate_bolt_${b + 1}`, boltGeo, matSteel);
      bolt.rotation.x = Math.PI / 2;
      bolt.position.set(Math.cos(ang) * rBoltRing, L.pipeCenterY + Math.sin(ang) * rBoltRing, grateZ + 0.022 * S);
      animGroup.add(bolt);
    }
    boltGeo.dispose();

    const beaconAng = 0.42;
    const beaconX = Math.sin(beaconAng) * (L.rOuter + 0.010 * S);
    const beaconY = L.pipeCenterY + Math.cos(beaconAng) * (L.rOuter + 0.010 * S);
    const beaconZ = L.barrelZEnd - 0.16 * S;

    const beaconMountGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.075 * S, 0.11 * S, 0.012 * S, 1, 2.6));
    const beaconMount = markNamedPart(makeMesh('hazard_beacon_base', beaconMountGeo, matAccent));
    beaconMount.position.set(beaconX, beaconY, beaconZ);
    beaconMount.rotation.z = -beaconAng;
    animGroup.add(beaconMount);
    beaconMountGeo.dispose();

    const lensGeo = makeLatheProfile([
      [0, 0],
      [0.042 * S, 0],
      [0.038 * S, 0.078 * S],
      [0.026 * S, 0.095 * S],
      [0, 0.098 * S]
    ], 14, null, 32);
    const beaconLens = markNamedPart(makeMesh('hazard_beacon_lens', lensGeo, matBeacon, false));
    beaconLens.position.set(
      beaconX + Math.sin(beaconAng) * 0.032 * S,
      beaconY + Math.cos(beaconAng) * 0.032 * S,
      beaconZ
    );
    beaconLens.rotation.z = -beaconAng;
    animGroup.add(beaconLens);
    lensGeo.dispose();

    const cageRingGeo = new THREE.TorusGeometry(0.048 * S, 0.007 * S, 6, 12);
    const cageRing = makeMesh('hazard_beacon_cage', cageRingGeo, matIron);
    cageRing.rotation.x = Math.PI / 2;
    cageRing.rotation.y = beaconAng;
    cageRing.position.set(
      beaconX + Math.sin(beaconAng) * 0.088 * S,
      beaconY + Math.cos(beaconAng) * 0.088 * S,
      beaconZ
    );
    animGroup.add(cageRing);
    cageRingGeo.dispose();
  }

  const diamMm = Math.round(pipeDiameter * 1000);
  const matStencilDecal = makeCanvasDecal('mat_culvert_stencil', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = 'rgba(28, 32, 38, 0.78)';
    ctx2d.fillRect(16, 16, w - 32, h - 32);
    ctx2d.fillStyle = pal.accent;
    for (let x = 24; x < w - 40; x += 48) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 24);
      ctx2d.lineTo(x + 24, 24);
      ctx2d.lineTo(x + 12, 56);
      ctx2d.lineTo(x - 12, 56);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.strokeStyle = 'rgba(230, 236, 242, 0.72)';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(20, 20, w - 40, h - 40);
    ctx2d.fillStyle = '#E8EEF4';
    ctx2d.font = 'bold 46px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText(`RCP-CL4  D${diamMm}`, w * 0.5, 134, w - 64);
    ctx2d.fillStyle = '#C7D1DC';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.fillText('ASTM C76 · HEAVY DRAINAGE', w * 0.5, 192, w - 64);
  }, { width: 512, height: 256, roughness: 0.78, metalness: 0.04 });

  const decalW = Math.min(L.barrelLen * 0.42, 0.68 * S);
  const decalH = decalW * 0.5;
  mountSurfaceDecal('culvert_stencil_l', pipeMesh, matStencilDecal, [decalW, decalH], {
    face: '+x',
    offsetUV: [0, 0],
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });
  mountSurfaceDecal('culvert_stencil_r', pipeMesh, matStencilDecal, [decalW, decalH], {
    face: '-x',
    offsetUV: [0, 0],
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  addSocket('entry_port', animGroup, [0, L.pipeCenterY, L.halfLen], [0, 0, 0], {
    provides: 'pipe_port',
    accepts: ['pipe_port', 'vfx_status']
  });
  addSocket('exit_port', animGroup, [0, L.pipeCenterY, -L.halfLen], [0, Math.PI, 0], {
    provides: 'pipe_port',
    accepts: ['pipe_port', 'vfx_status']
  });
  addSocket('interior_socket', animGroup, [0, L.pipeCenterY - L.rInner * 0.72, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.pipeCenterY + L.rOuter, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_culvert_pipe',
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