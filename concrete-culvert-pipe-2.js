// Asset: concrete_culvert_pipe | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Heavy precast concrete drainage culvert with bell-and-spigot flange, timber chocks, steel grate & hazard beacon.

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
    clearanceRadius: 1.25,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'cover_prop', 'modular_drainage', 'customizable_colorway'],
  sceneTags: ['construction', 'concrete', 'culvert', 'pipe', 'drainage', 'industrial', 'debris', 'hazard'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    entry_port: 'Front bell flange opening (+Z) for chaining adjacent culvert pipe sections',
    exit_port: 'Rear spigot end (-Z) for interlocking into an upstream bell flange',
    top_stack: 'Top barrel crown between lifting lugs for stacking small site props or cones',
    interior_socket: 'Hollow culvert bore floor for loot caches, debris, or water flow VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'precast_gray',
      options: ['precast_gray', 'weathered_storm', 'industrial_ochre']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    pipeLength: {
      type: 'number',
      group: 'proportion',
      default: 2.0,
      min: 1.4,
      max: 2.6,
      step: 0.1
    },
    pipeDiameter: {
      type: 'number',
      group: 'proportion',
      default: 1.05,
      min: 0.80,
      max: 1.35,
      step: 0.05
    },
    hasDrainageGrate: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasTimberChocks: {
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
      label: 'Standard Site Culvert',
      values: { colorway: 'precast_gray', accentColor: '', pipeLength: 2.0, pipeDiameter: 1.05, hasDrainageGrate: true, hasTimberChocks: true, nightMode: false }
    },
    compact_min: {
      label: 'Short Bare Culvert',
      values: { colorway: 'precast_gray', accentColor: '', pipeLength: 1.4, pipeDiameter: 0.80, hasDrainageGrate: false, hasTimberChocks: false, nightMode: false }
    },
    grand_max: {
      label: 'Heavy Storm Main',
      values: { colorway: 'industrial_ochre', accentColor: '', pipeLength: 2.6, pipeDiameter: 1.35, hasDrainageGrate: true, hasTimberChocks: true, nightMode: false }
    },
    night_or_state: {
      label: 'Night Hazard Culvert',
      values: { colorway: 'weathered_storm', accentColor: '#FF9E2C', pipeLength: 2.1, pipeDiameter: 1.10, hasDrainageGrate: true, hasTimberChocks: true, nightMode: true }
    },
    alt_silhouette: {
      label: 'Open Storm Tunnel',
      values: { colorway: 'weathered_storm', accentColor: '#00E5FF', pipeLength: 2.3, pipeDiameter: 0.95, hasDrainageGrate: false, hasTimberChocks: true, nightMode: false }
    }
  },
  relatedAssets: [
    'concrete_jersey_barrier',
    'construction_traffic_cone',
    'steel_rebar_bundle',
    'portable_work_floodlight'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['precast_gray', 'weathered_storm', 'industrial_ochre'], 'precast_gray');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const pipeLength = clamp(options.pipeLength, 1.4, 2.6, 2.0);
  const pipeDiameter = clamp(options.pipeDiameter, 0.80, 1.35, 1.05);
  const hasDrainageGrate = options.hasDrainageGrate !== undefined ? Boolean(options.hasDrainageGrate) : true;
  const hasTimberChocks = options.hasTimberChocks !== undefined ? Boolean(options.hasTimberChocks) : true;
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, pipeLength, pipeDiameter, hasDrainageGrate, hasTimberChocks, nightMode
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
    precast_gray:     { concrete: '#9097A1', concreteDark: '#6A717B', timber: '#9C6B3F', steel: '#4A525D', hazard: '#E8A825', beacon: '#FF9E2C' },
    weathered_storm:  { concrete: '#778089', concreteDark: '#555E67', timber: '#7A5434', steel: '#3B424C', hazard: '#D97B29', beacon: '#FF8C1A' },
    industrial_ochre: { concrete: '#A3998B', concreteDark: '#7C7367', timber: '#8A5A32', steel: '#424952', hazard: '#E6B22E', beacon: '#FFB020' }
  };
  const pal = PALETTES[colorway] || PALETTES.precast_gray;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const S = pipeDiameter / 1.05;
  const rOuter = pipeDiameter * 0.5;
  const wallThick = Math.max(0.082, pipeDiameter * 0.105);
  const rInner = rOuter - wallThick;
  const bellFlare = Math.max(0.062, pipeDiameter * 0.082);
  const rBell = rOuter + bellFlare;
  const halfL = pipeLength * 0.5;
  const bellLen = Math.min(0.28 * S, pipeLength * 0.14);
  const spigotLen = Math.min(0.16 * S, pipeLength * 0.09);
  const rSpigot = rOuter - wallThick * 0.34;
  const skidH = hasTimberChocks ? bellFlare + 0.045 * S : 0;
  const pipeCenterY = hasTimberChocks ? skidH + rOuter - 0.008 * S : rBell;
  const skidFrontZ = halfL * 0.18;
  const skidRearZ = -halfL * 0.46;
  const beaconAngle = 0.56;
  const L = strictLayout({
    S, rOuter, wallThick, rInner, bellFlare, rBell, halfL, bellLen, spigotLen, rSpigot,
    skidH, pipeCenterY, skidFrontZ, skidRearZ, beaconAngle,
    hasDrainageGrate, hasTimberChocks
  });

  const smoothVal = roleProfile.smoothness || 2.5;
  const matConcrete = makeMat('mat_culvert_concrete', 'stone_mineral', {
    color: pal.concrete, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
  });
  const matConcreteDark = makeMat('mat_culvert_concrete_dark', 'stone_mineral', {
    color: pal.concreteDark, roughness: 0.90, metalness: 0.02,
    microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
  });
  const matTimber = makeMat('mat_culvert_timber', 'wood_natural', {
    color: pal.timber, roughness: 0.76, metalness: 0.03,
    microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matRubber = makeMat('mat_culvert_rubber', 'secondary_trim', {
    color: '#2B3038', roughness: 0.62, metalness: 0.04,
    microTexture: true, microKind: 'rubber'
  });
  const matSteel = makeMat('mat_culvert_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88,
    microTexture: true, microKind: 'metal', weathering: 'subtle'
  });
  const matHazard = makeMat('mat_culvert_hazard', 'secondary_trim', {
    color: pal.hazard, roughness: 0.42, metalness: 0.10
  });
  const matBeaconLens = makeMat('mat_culvert_beacon_lens', 'emissive_core', {
    color: beaconHex, roughness: 0.14, metalness: 0.12,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.65 : 0.16,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.16,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.precast_gray;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_culvert_concrete) matByName.mat_culvert_concrete.color.set(p.concrete);
    if (matByName.mat_culvert_concrete_dark) matByName.mat_culvert_concrete_dark.color.set(p.concreteDark);
    if (matByName.mat_culvert_timber) matByName.mat_culvert_timber.color.set(p.timber);
    if (matByName.mat_culvert_steel) matByName.mat_culvert_steel.color.set(p.steel);
    if (matByName.mat_culvert_hazard) matByName.mat_culvert_hazard.color.set(p.hazard);
    if (matByName.mat_culvert_beacon_lens) {
      matByName.mat_culvert_beacon_lens.color.set(bHex);
      setDayEmissive(matByName.mat_culvert_beacon_lens, bHex, 0.16);
      setNightEmissive(matByName.mat_culvert_beacon_lens, bHex, 1.65);
    }
  });

  // 1. Primary Concrete Culvert Pipe Body (True Hollow Thick-Walled Bell-and-Spigot Lathe)
  const yBot = -L.halfL;
  const ySpigotEnd = -L.halfL + L.spigotLen;
  const yBellStart = L.halfL - L.bellLen;
  const yBellShoulder = yBellStart + L.bellLen * 0.28;
  const yTop = L.halfL;
  const ch = 0.016 * S;
  const pipeProfile = [
    [L.rSpigot - ch, yBot],
    [L.rSpigot, yBot + ch],
    [L.rSpigot, ySpigotEnd - ch * 0.6],
    [L.rOuter, ySpigotEnd + ch * 0.8],
    [L.rOuter, yBellStart],
    [L.rBell, yBellShoulder],
    [L.rBell, yTop - ch],
    [L.rBell - ch, yTop],
    [L.rInner + L.wallThick * 0.42, yTop],
    [L.rInner + L.wallThick * 0.34, yTop - L.bellLen * 0.48],
    [L.rInner + ch * 0.6, yBellStart + ch],
    [L.rInner, yBellStart - ch],
    [L.rInner, yBot + ch],
    [L.rInner + ch, yBot],
    [L.rSpigot - ch, yBot]
  ];
  const radialSeg = lodSeg(32, 20);
  const pipeGeo = bakeConvexEdgeHighlight(makeLatheProfile(pipeProfile, radialSeg, null, 38), 0.12);
  const pipeMesh = markNamedPart(makeMesh('culvert_pipe_body', pipeGeo, matConcrete));
  pipeMesh.rotation.x = Math.PI / 2;
  pipeMesh.position.set(0, L.pipeCenterY, 0);
  animGroup.add(pipeMesh);
  pipeGeo.dispose();

  // 2. Secondary Pipe Hardware: Bell Rubber Gasket, Spigot Collar & Precast Barrel Ribs
  const gasketR = L.rInner + L.wallThick * 0.34;
  const gasketGeo = new THREE.TorusGeometry(gasketR, 0.017 * S, 10, radialSeg);
  const gasketMesh = markNamedPart(makeMesh('bell_gasket_ring', gasketGeo, matRubber));
  gasketMesh.position.set(0, L.pipeCenterY, yTop - L.bellLen * 0.42);
  animGroup.add(gasketMesh);
  gasketGeo.dispose();

  const spigotBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rSpigot - 0.004 * S, -0.022 * S],
    [L.rSpigot + 0.010 * S, -0.018 * S],
    [L.rSpigot + 0.010 * S, 0.018 * S],
    [L.rSpigot - 0.004 * S, 0.022 * S],
    [L.rSpigot - 0.004 * S, -0.022 * S]
  ], radialSeg, null, 40));
  const spigotBand = markNamedPart(makeMesh('spigot_reinforce_band', spigotBandGeo, matConcreteDark));
  spigotBand.rotation.x = Math.PI / 2;
  spigotBand.position.set(0, L.pipeCenterY, ySpigotEnd - 0.03 * S);
  animGroup.add(spigotBand);
  spigotBandGeo.dispose();

  const ribProfile = [
    [L.rOuter - 0.006 * S, -0.026 * S],
    [L.rOuter + 0.016 * S, -0.014 * S],
    [L.rOuter + 0.016 * S, 0.014 * S],
    [L.rOuter - 0.006 * S, 0.026 * S],
    [L.rOuter - 0.006 * S, -0.026 * S]
  ];
  const ribGeo = bakeConvexEdgeHighlight(makeLatheProfile(ribProfile, radialSeg, null, 38));
  for (const [rTag, rz] of [['front', L.halfL * 0.34], ['rear', -L.halfL * 0.36]]) {
    const rib = makeMesh(`barrel_rib_${rTag}`, ribGeo, matConcreteDark);
    rib.rotation.x = Math.PI / 2;
    rib.position.set(0, L.pipeCenterY, rz);
    animGroup.add(rib);
  }
  ribGeo.dispose();

  // 3. Forged Steel Crane Lifting Lugs on Top Crown
  const lugPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, 0.026 * S, 0.16 * S, 0.008 * S, 1, smoothVal));
  const lugLoopGeo = makeTaperedTube([
    [0, -0.018 * S, -0.048 * S],
    [0, 0.055 * S, -0.036 * S],
    [0, 0.072 * S, 0],
    [0, 0.055 * S, 0.036 * S],
    [0, -0.018 * S, 0.048 * S]
  ], 0.014 * S, 12, 8);
  for (const [lTag, lz] of [['front', L.halfL * 0.20], ['rear', -L.halfL * 0.24]]) {
    const pad = makeMesh(`lifting_pad_${lTag}`, lugPadGeo, matSteel);
    pad.position.set(0, L.pipeCenterY + L.rOuter - 0.004 * S, lz);
    animGroup.add(pad);

    const loop = markNamedPart(makeMesh(`lifting_lug_${lTag}`, lugLoopGeo, matSteel));
    loop.position.set(0, L.pipeCenterY + L.rOuter + 0.006 * S, lz);
    animGroup.add(loop);
  }
  lugPadGeo.dispose();
  lugLoopGeo.dispose();

  // 4. Asymmetric Focal Accent: Clip-On Construction Warning Beacon on Bell Flange
  const beaconGroup = markNamedPart(makeGroup('hazard_beacon_assembly'));
  const zBeacon = yTop - L.bellLen * 0.44;
  beaconGroup.position.set(
    Math.sin(L.beaconAngle) * (L.rBell - 0.008 * S),
    L.pipeCenterY + Math.cos(L.beaconAngle) * (L.rBell - 0.008 * S),
    zBeacon
  );
  beaconGroup.rotation.z = -L.beaconAngle;
  animGroup.add(beaconGroup);

  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.045 * S, 0.12 * S, 0.010 * S, 1, smoothVal));
  const clampMesh = makeMesh('beacon_clamp_bracket', clampGeo, matSteel);
  clampMesh.position.set(0, 0.012 * S, 0);
  beaconGroup.add(clampMesh);
  clampGeo.dispose();

  const housingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.095 * S, 0.088 * S, 0.014 * S, 2, smoothVal));
  const housingMesh = makeMesh('beacon_housing', housingGeo, matHazard);
  housingMesh.position.set(0, 0.072 * S, 0);
  beaconGroup.add(housingMesh);
  housingGeo.dispose();

  const lensGeo = makeLatheProfile([
    [0, 0],
    [0.036 * S, 0],
    [0.034 * S, 0.058 * S],
    [0.024 * S, 0.078 * S],
    [0, 0.084 * S]
  ], 16);
  const lensMesh = markNamedPart(makeMesh('beacon_lens', lensGeo, matBeaconLens, false));
  lensMesh.position.set(0, 0.112 * S, 0);
  beaconGroup.add(lensMesh);
  lensGeo.dispose();

  const cageGeo = new THREE.TorusGeometry(0.042 * S, 0.006 * S, 8, 16);
  const cageMesh = makeMesh('beacon_guard_ring', cageGeo, matSteel);
  cageMesh.rotation.x = Math.PI / 2;
  cageMesh.position.set(0, 0.156 * S, 0);
  beaconGroup.add(cageMesh);
  cageGeo.dispose();

  // 5. Support Structure: Heavy Timber Cradle Skids + Wedge Chocks OR Precast Bedding Blocks
  const boltGeo = new THREE.CylinderGeometry(0.013 * S, 0.013 * S, 0.016 * S, 6);
  if (L.hasTimberChocks) {
    const skidW = pipeDiameter * 1.18;
    const skidD = 0.16 * S;
    const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(skidW, L.skidH, skidD, 0.014 * S, 1, smoothVal));
    const chockH = 0.155 * S;
    const chockW = 0.19 * S;
    const chockPts = [
      [0, 0],
      [chockW, 0],
      [chockW, chockH * 0.24],
      [chockW * 0.16, chockH],
      [0, chockH * 0.88]
    ];
    const chockGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(chockPts, skidD * 0.84, 0.009 * S, {
      axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1
    }));
    const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.09 * S, 0.018 * S, skidD * 0.62, 0.005 * S, 1, 3.0));

    const contactY = L.skidH + chockH * 0.42;
    const dyBarrel = L.pipeCenterY - contactY;
    const xContact = Math.sqrt(Math.max(0.02, L.rOuter * L.rOuter - dyBarrel * dyBarrel));

    let boltIdx = 1;
    for (const [sTag, sz] of [['front', L.skidFrontZ], ['rear', L.skidRearZ]]) {
      const skid = markNamedPart(makeMesh(`timber_skid_${sTag}`, skidGeo, matTimber));
      skid.position.set(0, L.skidH * 0.5, sz);
      skid.rotation.y = (rand() - 0.5) * 0.025;
      animGroup.add(skid);

      for (const sx of [-1, 1]) {
        const sideTag = sx > 0 ? 'l' : 'r';
        const chock = makeMesh(`chock_wedge_${sTag}_${sideTag}`, chockGeo, matTimber);
        chock.position.set(sx * (xContact - 0.016 * S), L.skidH - 0.006 * S, sz);
        if (sx < 0) chock.rotation.y = Math.PI;
        animGroup.add(chock);

        const strap = makeMesh(`chock_strap_${sTag}_${sideTag}`, strapGeo, matSteel);
        strap.position.set(sx * (xContact + chockW * 0.62), L.skidH + 0.006 * S, sz);
        animGroup.add(strap);

        for (const bz of [-0.032 * S, 0.032 * S]) {
          const bolt = makeMesh(`chock_bolt_${boltIdx++}`, boltGeo, matSteel);
          bolt.position.set(sx * (xContact + chockW * 0.68), L.skidH + 0.018 * S, sz + bz);
          animGroup.add(bolt);
        }
      }
    }
    skidGeo.dispose();
    chockGeo.dispose();
    strapGeo.dispose();
  } else {
    const bedH = L.bellFlare + 0.020 * S;
    const bedW = pipeDiameter * 0.72;
    const bedD = 0.18 * S;
    const bedGeo = bakeConvexEdgeHighlight(makeRoundedBox(bedW, bedH, bedD, 0.014 * S, 1, smoothVal));
    let padBoltIdx = 1;
    for (const [bTag, bz] of [['front', L.skidFrontZ], ['rear', L.skidRearZ]]) {
      const bed = markNamedPart(makeMesh(`concrete_bed_${bTag}`, bedGeo, matConcreteDark));
      bed.position.set(0, bedH * 0.5, bz);
      animGroup.add(bed);
      for (const sx of [-1, 1]) {
        const anchor = makeMesh(`bed_anchor_${padBoltIdx++}`, boltGeo, matSteel);
        anchor.position.set(sx * (bedW * 0.36), bedH + 0.004 * S, bz);
        animGroup.add(anchor);
      }
    }
    bedGeo.dispose();
  }
  boltGeo.dispose();

  // 6. Optional Heavy Steel Drainage Grate Inside Front Bell Throat (+Z)
  if (L.hasDrainageGrate) {
    const zGrate = yTop - L.bellLen * 0.34;
    const rGrate = L.rInner + 0.010 * S;
    const rBar = 0.015 * S;

    const ringGeo = new THREE.TorusGeometry(rGrate, 0.020 * S, 10, radialSeg);
    const ringMesh = markNamedPart(makeMesh('grate_outer_ring', ringGeo, matSteel));
    ringMesh.position.set(0, L.pipeCenterY, zGrate);
    animGroup.add(ringMesh);
    ringGeo.dispose();

    const vFracs = [-0.66, -0.33, 0, 0.33, 0.66];
    for (const [vi, vf] of vFracs.entries()) {
      const bx = vf * rGrate;
      const barLen = 2 * Math.sqrt(Math.max(0.01, rGrate * rGrate - bx * bx));
      const vBarGeo = new THREE.CylinderGeometry(rBar, rBar, barLen, 8);
      const vBar = makeMesh(`grate_vbar_${vi + 1}`, vBarGeo, matSteel);
      vBar.position.set(bx, L.pipeCenterY, zGrate - 0.006 * S);
      animGroup.add(vBar);
      vBarGeo.dispose();
    }

    for (const [hi, hf] of [-0.34, 0.34].entries()) {
      const by = hf * rGrate;
      const hBarLen = 2 * Math.sqrt(Math.max(0.01, rGrate * rGrate - by * by));
      const hBarGeo = new THREE.CylinderGeometry(rBar * 0.9, rBar * 0.9, hBarLen, 8);
      const hBar = makeMesh(`grate_hbar_${hi + 1}`, hBarGeo, matSteel);
      hBar.rotation.z = Math.PI / 2;
      hBar.position.set(0, L.pipeCenterY + by, zGrate + 0.010 * S);
      animGroup.add(hBar);
      hBarGeo.dispose();
    }

    const tabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.048 * S, 0.032 * S, 0.006 * S, 1, 3.0));
    for (const [ti, ang] of [Math.PI * 0.25, Math.PI * 0.75, Math.PI * 1.25, Math.PI * 1.75].entries()) {
      const tab = makeMesh(`grate_mount_tab_${ti + 1}`, tabGeo, matSteel);
      tab.position.set(
        Math.cos(ang) * (rGrate + 0.006 * S),
        L.pipeCenterY + Math.sin(ang) * (rGrate + 0.006 * S),
        zGrate + 0.012 * S
      );
      tab.rotation.z = ang;
      animGroup.add(tab);
    }
    tabGeo.dispose();
  }

  // 7. Crisp Industrial Stencil & Hazard Stripe Decals on Both Flanks
  const diaMm = Math.round(pipeDiameter * 1000);
  const matStencilHero = makeCanvasDecal('mat_culvert_stencil_hero', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#E8A825';
    ctx2d.fillRect(12, 16, w - 24, 34);
    ctx2d.fillStyle = '#1E2228';
    for (let x = -40; x < w + 40; x += 48) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 16);
      ctx2d.lineTo(x + 22, 16);
      ctx2d.lineTo(x + 4, 50);
      ctx2d.lineTo(x - 18, 50);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#22272F';
    ctx2d.font = 'bold 58px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(`RC-${diaMm} CL-IV`, w * 0.5, 118, w - 44);
    ctx2d.font = 'bold 34px monospace';
    ctx2d.fillStyle = '#343B46';
    ctx2d.fillText('STORM DRAIN · LIFT HERE', w * 0.5, 178, w - 44);
    ctx2d.fillStyle = '#E8A825';
    ctx2d.fillRect(12, h - 42, w - 24, 20);
  }, { width: 512, height: 256, roughness: 0.72, metalness: 0.05 });

  const matStencilBack = makeCanvasDecal('mat_culvert_stencil_back', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2A3038';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.fillStyle = '#2A3038';
    ctx2d.font = 'bold 46px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(`LOT 04-${diaMm}`, w * 0.5, h * 0.42, w - 48);
    ctx2d.font = 'bold 30px monospace';
    ctx2d.fillText('PRECAST CONCRETE', w * 0.5, h * 0.72, w - 48);
  }, { width: 384, height: 192, roughness: 0.78, metalness: 0.02 });

  const decalW = Math.min(0.68 * S, pipeLength * 0.36);
  const decalH = decalW * 0.48;
  mountSurfaceDecal('culvert_stencil_side_l', pipeMesh, matStencilHero, [decalW, decalH], {
    face: '+x',
    offsetUV: [-0.04 * S, 0.02 * S],
    surfaceOffset: 0.005 * S,
    conformToSurface: true,
    conformSegX: 8,
    conformSegY: 8,
    parent: animGroup
  });
  mountSurfaceDecal('culvert_stencil_side_r', pipeMesh, matStencilBack, [decalW * 0.82, decalH * 0.82], {
    face: '-x',
    offsetUV: [0.04 * S, 0.02 * S],
    surfaceOffset: 0.005 * S,
    conformToSurface: true,
    conformSegX: 8,
    conformSegY: 8,
    parent: animGroup
  });

  // 8. Standard Sockets & Analytical Collider
  addSocket('entry_port', animGroup, [0, L.pipeCenterY, L.halfL], [0, 0, 0], {
    accepts: ['pipe_port', 'vfx_status'],
    provides: 'pipe_port'
  });
  addSocket('exit_port', animGroup, [0, L.pipeCenterY, -L.halfL], [0, Math.PI, 0], {
    accepts: ['pipe_port', 'vfx_status'],
    provides: 'pipe_port'
  });
  addSocket('top_stack', animGroup, [0, L.pipeCenterY + L.rOuter, -0.02 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, L.pipeCenterY - L.rInner + 0.05 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_culvert_body',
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