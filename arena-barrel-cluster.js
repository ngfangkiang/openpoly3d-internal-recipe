// Asset: arena_barrel_cluster | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Role: industrial_heavy_hazard
// Sum-of-radii spaced 2-4 ribbed steel arena drums, convex ratchet strap, timber pallet & detonator crate.

export const meta = {
  id: 'arena_barrel_cluster',
  name: 'Arena Barrel Cluster',
  pack: 'destructible_debris',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.92,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'destructible_cover', 'explosive_hazard', 'customizable_colorway'],
  sceneTags: ['arena', 'barrel', 'drum', 'explosive', 'hazard', 'cover', 'destructible', 'industrial'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top crown anchor on primary drum cluster for stacking small crates, pickups, or beacons',
    vfx_emitter: 'Pressure-relief hazard valve nozzle on hero drum for smoke, sparks, or leak VFX',
    front_entry: 'Front-center interaction anchor for detonator charges or small arena pickups'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'hazard_crimson',
      options: ['hazard_crimson', 'toxic_sludge', 'tactical_olive', 'cryo_cobalt']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    barrelCount: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 2,
      max: 4,
      step: 1
    },
    hasPalletAndCrate: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    barrelHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.92,
      min: 0.76,
      max: 1.12,
      step: 0.04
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
      label: 'Hazard Crimson Trio',
      values: {
        colorway: 'hazard_crimson',
        accentColor: '',
        barrelCount: 3,
        hasPalletAndCrate: true,
        barrelHeight: 0.92,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Olive Pair',
      values: {
        colorway: 'tactical_olive',
        accentColor: '',
        barrelCount: 2,
        hasPalletAndCrate: false,
        barrelHeight: 0.76,
        nightMode: false,
        scale: 0.80
      }
    },
    grand_max: {
      label: 'Stacked Arena Depot',
      values: {
        colorway: 'hazard_crimson',
        accentColor: '#FF9E2C',
        barrelCount: 4,
        hasPalletAndCrate: true,
        barrelHeight: 1.12,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Bio-Hazard Night Cache',
      values: {
        colorway: 'toxic_sludge',
        accentColor: '#00E5FF',
        barrelCount: 3,
        hasPalletAndCrate: true,
        barrelHeight: 0.96,
        nightMode: true,
        scale: 1.05
      }
    },
    alt_silhouette: {
      label: 'Cryo 4-Drum Pyramid',
      values: {
        colorway: 'cryo_cobalt',
        accentColor: '#FF3B6B',
        barrelCount: 4,
        hasPalletAndCrate: false,
        barrelHeight: 0.88,
        nightMode: false,
        scale: 0.95
      }
    }
  },
  relatedAssets: [
    'arena_concrete_barricade',
    'explosive_ammo_crate',
    'industrial_hazard_beacon',
    'shattered_barrel_debris'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, makeBeveledExtrude, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['hazard_crimson', 'toxic_sludge', 'tactical_olive', 'cryo_cobalt'], 'hazard_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const barrelCount = clampInt(options.barrelCount, 2, 4, 3);
  const hasPalletAndCrate = options.hasPalletAndCrate !== undefined ? Boolean(options.hasPalletAndCrate) : true;
  const barrelHeight = clamp(options.barrelHeight, 0.76, 1.12, 0.92);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, barrelCount, hasPalletAndCrate, barrelHeight, nightMode, scale: scaleVal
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
    hazard_crimson: {
      primary: '#C93B4B',
      band: '#F2B83B',
      crate: '#4A525D',
      iron: '#3A414A',
      brass: '#D4A24C',
      wood: '#9C6B3F',
      strap: '#2B3038',
      glow: '#FF9E2C',
      code: 'FLAM-04'
    },
    toxic_sludge: {
      primary: '#3B8C5A',
      band: '#E8D24C',
      crate: '#3C4642',
      iron: '#353C44',
      brass: '#C9A24B',
      wood: '#825B36',
      strap: '#282E34',
      glow: '#00E5FF',
      code: 'BIO-09'
    },
    tactical_olive: {
      primary: '#566B47',
      band: '#E2C285',
      crate: '#484E45',
      iron: '#394048',
      brass: '#CFA049',
      wood: '#8E623A',
      strap: '#2D3238',
      glow: '#FF9E2C',
      code: 'ORD-12'
    },
    cryo_cobalt: {
      primary: '#2F6FD6',
      band: '#EEF5FB',
      crate: '#3B485C',
      iron: '#363F4B',
      brass: '#C5CED8',
      wood: '#7E5A3B',
      strap: '#262C36',
      glow: '#00E5FF',
      code: 'CRYO-07'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.hazard_crimson;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const barrelH = barrelHeight * S;
  const rBarrel = 0.285 * S;
  const rRim = 0.298 * S;
  const rRib = 0.304 * S;
  const palletH = hasPalletAndCrate ? 0.11 * S : 0;
  const deckY = hasPalletAndCrate ? (palletH - 0.008 * S) : 0;
  const palletW = 1.50 * S;
  const palletD = 1.62 * S;
  const palletZ = 0.07 * S;

  const b1X = -0.33 * S;
  const b1Z = 0.24 * S;
  const b2X = 0.33 * S;
  const b2Z = 0.18 * S;
  const b3X = -0.02 * S;
  const b3Z = -0.36 * S;
  const b4X = 0.0;
  const b4Z = 0.21 * S;
  const b4Y = deckY + barrelH + rRib + 0.016 * S;

  const crateW = 0.38 * S;
  const crateH = 0.24 * S;
  const crateD = 0.24 * S;
  const crateX = 0.0;
  const crateZ = 0.68 * S;

  const L = strictLayout({
    S, barrelH, rBarrel, rRim, rRib, palletH, deckY, palletW, palletD, palletZ,
    b1X, b1Z, b2X, b2Z, b3X, b3Z, b4X, b4Z, b4Y,
    crateW, crateH, crateD, crateX, crateZ,
    barrelCount, hasPalletAndCrate
  });

  const smooth = roleProfile.smoothness || 2.5;
  const matPrimary = makeMat('mat_barrel_primary', 'primary_surface', {
    color: pal.primary,
    roughness: 0.44,
    metalness: 0.22,
    hdrMetalness: 0.48,
    microTexture: true,
    microKind: 'panel_lines',
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matBand = makeMat('mat_barrel_band', 'secondary_trim', {
    color: pal.band,
    roughness: 0.52,
    metalness: 0.10,
    weathering: 'subtle'
  });
  const matIron = makeMat('mat_steel_hardware', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.30,
    metalness: 0.56,
    hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_brass_valve', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matWood = makeMat('mat_pallet_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.80,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood',
    weathering: 'subtle'
  });
  const matStrap = makeMat('mat_strap_rubber', 'cloth_accent', {
    color: pal.strap,
    roughness: 0.86,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matCrate = makeMat('mat_crate_body', 'primary_surface', {
    color: pal.crate,
    roughness: 0.68,
    metalness: 0.08,
    microTexture: true,
    microKind: 'panel_lines'
  });
  const matBeacon = makeMat('mat_beacon_core', 'emissive_core', {
    color: glowHex,
    roughness: 0.12,
    metalness: 0.14,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matGlass = makeMat('mat_gauge_glass', 'glass_clear', {
    color: '#D8F2FF',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.34,
    depthWrite: false
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.hazard_crimson;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_barrel_primary) matByName.mat_barrel_primary.color.set(p.primary);
    if (matByName.mat_barrel_band) matByName.mat_barrel_band.color.set(p.band);
    if (matByName.mat_steel_hardware) matByName.mat_steel_hardware.color.set(p.iron);
    if (matByName.mat_brass_valve) matByName.mat_brass_valve.color.set(p.brass);
    if (matByName.mat_pallet_wood) matByName.mat_pallet_wood.color.set(p.wood);
    if (matByName.mat_strap_rubber) matByName.mat_strap_rubber.color.set(p.strap);
    if (matByName.mat_crate_body) matByName.mat_crate_body.color.set(p.crate);
    if (matByName.mat_beacon_core) {
      matByName.mat_beacon_core.color.set(gHex);
      setDayEmissive(matByName.mat_beacon_core, gHex, 0.22);
      setNightEmissive(matByName.mat_beacon_core, gHex, 1.45);
    }
  });

  // ---- 1. Industrial Timber Pallet Base (optional structure knob) ----
  const palletMeshes = [];
  if (L.hasPalletAndCrate) {
    const runnerH = 0.068 * S;
    const slatH = L.palletH - runnerH;
    const runnerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, runnerH, L.palletD - 0.04 * S, 0.012 * S, 1, smooth));
    for (const [rIdx, rx] of [-L.palletW * 0.42, 0, L.palletW * 0.42].entries()) {
      const runner = makeMesh(`pallet_runner_${rIdx + 1}`, runnerGeo, matWood);
      runner.position.set(rx, runnerH * 0.5, L.palletZ);
      animGroup.add(runner);
      palletMeshes.push(runner);
    }
    runnerGeo.dispose();

    const slatCount = 6;
    const slatDepth = 0.21 * S;
    const slatGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.palletW, slatH, slatDepth, 0.010 * S, 1, smooth));
    for (let i = 0; i < slatCount; i++) {
      const t = i / (slatCount - 1);
      const sz = L.palletZ - (L.palletD * 0.5 - slatDepth * 0.5) + t * (L.palletD - slatDepth);
      const slat = makeMesh(`pallet_slat_${i + 1}`, slatGeo, matWood);
      slat.position.set(0, runnerH + slatH * 0.5, sz);
      animGroup.add(slat);
      palletMeshes.push(slat);
    }
    slatGeo.dispose();

    const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, L.palletH + 0.008 * S, 0.14 * S, 0.012 * S, 1, 3.0));
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const bumper = makeMesh(`pallet_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bumperGeo, matIron);
        bumper.position.set(
          sx * (L.palletW * 0.5 - 0.045 * S),
          L.palletH * 0.5 + 0.004 * S,
          L.palletZ + sz * (L.palletD * 0.5 - 0.045 * S)
        );
        animGroup.add(bumper);
      }
    }
    bumperGeo.dispose();
  }

  // ---- 2. Sculpted Ribbed Steel Drums (Watertight Lathe Profile) ----
  const h = L.barrelH;
  const barrelProfile = [
    [0, 0],
    [L.rBarrel * 0.94, 0],
    [L.rRim, 0.014 * S],
    [L.rRim, 0.042 * S],
    [L.rBarrel, 0.056 * S],
    [L.rBarrel, h * 0.30],
    [L.rRib, h * 0.325],
    [L.rRib, h * 0.355],
    [L.rBarrel, h * 0.38],
    [L.rBarrel, h * 0.62],
    [L.rRib, h * 0.645],
    [L.rRib, h * 0.675],
    [L.rBarrel, h * 0.70],
    [L.rBarrel, h - 0.056 * S],
    [L.rRim, h - 0.042 * S],
    [L.rRim, h - 0.012 * S],
    [L.rBarrel * 0.91, h],
    [L.rBarrel * 0.87, h - 0.022 * S],
    [0, h - 0.022 * S]
  ];
  const barrelSeg = lodSeg(22, 14);
  const barrelGeo = makeLatheProfile(barrelProfile, barrelSeg, null, 38);

  const bandH = h * 0.21;
  const bandProfile = [
    [L.rBarrel - 0.002 * S, -bandH * 0.5],
    [L.rBarrel + 0.006 * S, -bandH * 0.44],
    [L.rBarrel + 0.006 * S, bandH * 0.44],
    [L.rBarrel - 0.002 * S, bandH * 0.5]
  ];
  const bandGeo = makeLatheProfile(bandProfile, barrelSeg, null, 38);

  const bungBigGeo = makeLatheProfile([
    [0, 0], [0.036 * S, 0], [0.040 * S, 0.016 * S], [0.034 * S, 0.032 * S], [0, 0.032 * S]
  ], 10);
  const bungSmallGeo = makeLatheProfile([
    [0, 0], [0.022 * S, 0], [0.025 * S, 0.014 * S], [0.020 * S, 0.026 * S], [0, 0.026 * S]
  ], 8);

  const uprightSpecs = [
    { name: 'barrel_hero_1', x: L.b1X, z: L.b1Z, yaw: 0.18 },
    { name: 'barrel_hero_2', x: L.b2X, z: L.b2Z, yaw: -0.32 }
  ];
  if (L.barrelCount >= 3) {
    uprightSpecs.push({ name: 'barrel_hero_3', x: L.b3X, z: L.b3Z, yaw: 2.65 });
  }

  const barrelMeshes = [];
  for (const [idx, sp] of uprightSpecs.entries()) {
    const drum = markNamedPart(makeMesh(sp.name, barrelGeo, matPrimary));
    drum.position.set(sp.x, L.deckY, sp.z);
    drum.rotation.y = sp.yaw;
    animGroup.add(drum);
    barrelMeshes.push(drum);

    const band = makeMesh(`${sp.name}_band`, bandGeo, matBand);
    band.position.set(sp.x, L.deckY + h * 0.50, sp.z);
    animGroup.add(band);

    const lidY = L.deckY + h - 0.026 * S;
    const bBig = makeMesh(`${sp.name}_bung_main`, bungBigGeo, matIron);
    bBig.position.set(sp.x + Math.cos(sp.yaw) * 0.11 * S, lidY, sp.z + Math.sin(sp.yaw) * 0.11 * S);
    animGroup.add(bBig);

    const bSm = makeMesh(`${sp.name}_bung_vent`, bungSmallGeo, matBrass);
    bSm.position.set(sp.x - Math.cos(sp.yaw) * 0.12 * S, lidY, sp.z - Math.sin(sp.yaw) * 0.12 * S);
    animGroup.add(bSm);

    // Subtle secondary top lifting lug on rear/third barrel
    if (idx === 1) {
      const nozzlePts = [
        [sp.x - 0.08 * S, lidY + 0.005 * S, sp.z - 0.06 * S],
        [sp.x - 0.08 * S, lidY + 0.12 * S, sp.z - 0.05 * S],
        [sp.x - 0.02 * S, lidY + 0.15 * S, sp.z + 0.03 * S],
        [sp.x + 0.04 * S, lidY + 0.11 * S, sp.z + 0.08 * S]
      ];
      const siphonGeo = makeTaperedTube(nozzlePts, [0.024 * S, 0.020 * S, 0.018 * S, 0.015 * S], 14, 8, { capEnds: true });
      const siphon = markNamedPart(makeMesh('barrel2_siphon_pump', siphonGeo, matIron));
      animGroup.add(siphon);
      siphonGeo.dispose();

      const handleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.024 * S, 0.10 * S, 0.006 * S, 1, 2.6));
      const handle = makeMesh('barrel2_siphon_lever', handleGeo, matBrass);
      handle.position.set(sp.x - 0.08 * S, lidY + 0.09 * S, sp.z - 0.11 * S);
      animGroup.add(handle);
      handleGeo.dispose();
    }
  }

  // ---- 3. Optional 4th Cradled Horizontal Top Barrel ----
  let barrel4Mesh = null;
  if (L.barrelCount >= 4) {
    const chockPts = [
      [-0.18 * S, 0], [0.18 * S, 0], [0.16 * S, 0.075 * S],
      [0.09 * S, 0.032 * S], [-0.09 * S, 0.032 * S], [-0.16 * S, 0.075 * S]
    ];
    const chockGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(chockPts, 0.09 * S, 0.008 * S, {
      axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 1
    }));
    for (const [cIdx, cx, cz] of [[1, L.b1X + 0.06 * S, L.b1Z - 0.02 * S], [2, L.b2X - 0.06 * S, L.b2Z + 0.02 * S]]) {
      const chock = makeMesh(`top_barrel_chock_${cIdx}`, chockGeo, matStrap);
      chock.position.set(cx, L.deckY + h - 0.022 * S, cz);
      animGroup.add(chock);
    }
    chockGeo.dispose();

    barrel4Mesh = markNamedPart(makeMesh('barrel_top_4', barrelGeo, matPrimary));
    barrel4Mesh.rotation.z = -Math.PI * 0.5;
    barrel4Mesh.position.set(L.b4X - h * 0.5, L.b4Y, L.b4Z);
    animGroup.add(barrel4Mesh);
    barrelMeshes.push(barrel4Mesh);

    const band4 = makeMesh('barrel_top_4_band', bandGeo, matBand);
    band4.rotation.z = -Math.PI * 0.5;
    band4.position.set(L.b4X, L.b4Y, L.b4Z);
    animGroup.add(band4);
  }
  barrelGeo.dispose();
  bandGeo.dispose();
  bungBigGeo.dispose();
  bungSmallGeo.dispose();

  // ---- 4. Hero Pressure Valve, Analog Gauge & Hazard Beacon (High-Contrast Affordance) ----
  const valveX = L.b1X - 0.04 * S;
  const valveZ = L.b1Z + 0.02 * S;
  const valveBaseY = L.deckY + h - 0.026 * S;

  const collarGeo = makeLatheProfile([
    [0, 0], [0.088 * S, 0], [0.088 * S, 0.028 * S], [0.064 * S, 0.044 * S],
    [0.056 * S, 0.115 * S], [0.068 * S, 0.125 * S], [0.068 * S, 0.145 * S], [0, 0.145 * S]
  ], 14);
  const valveCollar = markNamedPart(makeMesh('hero_valve_collar', collarGeo, matIron));
  valveCollar.position.set(valveX, valveBaseY, valveZ);
  animGroup.add(valveCollar);
  collarGeo.dispose();

  const wheelY = valveBaseY + 0.165 * S;
  const rWheel = 0.085 * S;
  const wheelRim = markNamedPart(makeMesh('hero_valve_wheel', new THREE.TorusGeometry(rWheel, 0.015 * S, 8, 16), matBrass));
  wheelRim.rotation.x = Math.PI * 0.5;
  wheelRim.position.set(valveX, wheelY, valveZ);
  animGroup.add(wheelRim);

  for (let i = 0; i < 4; i++) {
    const ang = (i / 4) * Math.PI * 2;
    makeStrutBetween(
      `hero_valve_spoke_${i + 1}`,
      [valveX, wheelY, valveZ],
      [valveX + Math.cos(ang) * rWheel, wheelY, valveZ + Math.sin(ang) * rWheel],
      0.010 * S,
      matBrass,
      { embed: 0.008 * S, radialSeg: 6, parent: animGroup }
    );
  }

  // Localized emissive beacon_core mounted on valve crown (<= 5% surface area)
  const beaconPivot = markNamedPart(mountPivotAtLocal('beacon_core', animGroup, [valveX, wheelY + 0.026 * S, valveZ], {
    role: 'hazard_beacon',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));
  const beaconCap = makeMesh('beacon_core_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0))), matBeacon, false);
  beaconCap.position.set(0, 0.022 * S, 0);
  beaconPivot.add(beaconCap);

  // Analog Pressure Gauge facing +Z on Hero Barrel collar
  const rGauge = 0.056 * S;
  const gaugeY = valveBaseY + 0.095 * S;
  const gaugeZ = valveZ + 0.085 * S;
  const gaugeGeo = makeLatheProfile([
    [0, 0], [rGauge, 0], [rGauge, 0.034 * S], [rGauge * 0.88, 0.038 * S], [0, 0.038 * S]
  ], 16);
  const gaugeBody = markNamedPart(makeMesh('hero_pressure_gauge', gaugeGeo, matBrass));
  gaugeBody.rotation.x = Math.PI * 0.5;
  gaugeBody.position.set(valveX, gaugeY, gaugeZ);
  animGroup.add(gaugeBody);
  gaugeGeo.dispose();

  makeStrutBetween(
    'hero_gauge_stem',
    [valveX, gaugeY, valveZ],
    [valveX, gaugeY, gaugeZ + 0.01 * S],
    0.016 * S,
    matIron,
    { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
  );

  const gaugeGlass = makeMesh('hero_gauge_glass', new THREE.SphereGeometry(rGauge * 0.86, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.45), matGlass, false);
  gaugeGlass.rotation.x = Math.PI * 0.5;
  gaugeGlass.position.set(valveX, gaugeY, gaugeZ + 0.034 * S);
  animGroup.add(gaugeGlass);

  // ---- 5. Convex-Hull Ratchet Containment Strap Around Upright Barrels ----
  const strapY = L.deckY + h * 0.50;
  const rStrap = L.rBarrel + 0.014 * S;
  const strapPts = [];
  const pushArc = (cx, cz, degStart, degEnd, steps) => {
    for (let i = 0; i <= steps; i++) {
      const deg = degStart + (degEnd - degStart) * (i / steps);
      const rad = (deg * Math.PI) / 180;
      strapPts.push([cx + Math.cos(rad) * rStrap, strapY, cz + Math.sin(rad) * rStrap]);
    }
  };
  if (L.barrelCount >= 3) {
    pushArc(L.b2X, L.b2Z, -35, 85, 5);
    pushArc(L.b1X, L.b1Z, 95, 205, 5);
    pushArc(L.b3X, L.b3Z, 215, 320, 5);
  } else {
    pushArc(L.b2X, L.b2Z, -85, 85, 6);
    pushArc(L.b1X, L.b1Z, 95, 265, 6);
  }
  const strapGeo = makeTaperedTube(strapPts, 0.016 * S, 48, 8, {
    closed: true,
    profile: 'strap',
    aspect: 2.6,
    normalHint: [0, 1, 0]
  });
  const strapMesh = markNamedPart(makeMesh('cluster_ratchet_strap', strapGeo, matStrap));
  animGroup.add(strapMesh);
  strapGeo.dispose();

  const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.072 * S, 0.044 * S, 0.008 * S, 1, 2.8));
  const buckle = markNamedPart(makeMesh('cluster_ratchet_buckle', buckleGeo, matBrass));
  buckle.position.set(0.0, strapY, Math.max(L.b1Z, L.b2Z) + rStrap - 0.016 * S);
  animGroup.add(buckle);
  buckleGeo.dispose();

  // ---- 6. Front Tactical Detonator / Supply Crate + Armored Cable (when hasPalletAndCrate) ----
  let crateMesh = null;
  if (L.hasPalletAndCrate) {
    const crateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.crateW, L.crateH, L.crateD, 0.016 * S, 2, smooth));
    crateMesh = markNamedPart(makeMesh('arena_supply_crate', crateGeo, matCrate));
    crateMesh.position.set(L.crateX, L.deckY + L.crateH * 0.5, L.crateZ);
    animGroup.add(crateMesh);
    crateGeo.dispose();

    const lidCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.crateW + 0.018 * S, 0.042 * S, L.crateD + 0.018 * S, 0.010 * S, 1, 2.8));
    const crateLid = makeMesh('arena_supply_crate_lid', lidCapGeo, matIron);
    crateLid.position.set(L.crateX, L.deckY + L.crateH - 0.012 * S, L.crateZ);
    animGroup.add(crateLid);
    lidCapGeo.dispose();

    const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.040 * S, 0.068 * S, 0.022 * S, 0.006 * S, 1, 2.8));
    for (const sx of [-1, 1]) {
      const clasp = makeMesh(`crate_clasp_${sx > 0 ? 'l' : 'r'}`, claspGeo, matBrass);
      clasp.position.set(L.crateX + sx * (L.crateW * 0.30), L.deckY + L.crateH - 0.036 * S, L.crateZ + L.crateD * 0.5 + 0.006 * S);
      animGroup.add(clasp);
    }
    claspGeo.dispose();

    const cablePts = [
      [L.crateX - L.crateW * 0.36, L.deckY + L.crateH - 0.01 * S, L.crateZ - L.crateD * 0.30],
      [L.b1X + 0.04 * S, L.deckY + L.crateH + 0.06 * S, L.b1Z + L.rRim + 0.03 * S],
      [L.b1X - 0.02 * S, L.deckY + h * 0.62, L.b1Z + L.rRib + 0.025 * S],
      [valveX, valveBaseY + 0.04 * S, valveZ + 0.04 * S]
    ];
    const cableGeo = makeTaperedTube(cablePts, 0.012 * S, 20, 8, { capEnds: true });
    const cable = markNamedPart(makeMesh('detonator_jumper_cable', cableGeo, matStrap));
    animGroup.add(cable);
    cableGeo.dispose();
  }

  // ---- 7. High-Resolution Stencil Decals & Circular Pressure Gauge Dial ----
  const matHazardDecal = makeCanvasDecal('mat_barrel_hazard_decal', (ctx2d, w, h2) => {
    ctx2d.clearRect(0, 0, w, h2);
    ctx2d.fillStyle = '#1E232A';
    ctx2d.fillRect(10, 10, w - 20, h2 - 20);
    ctx2d.strokeStyle = '#F2B83B';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(18, 18, w - 36, h2 - 36);

    // Hazard diamond
    ctx2d.fillStyle = '#F2B83B';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 42);
    ctx2d.lineTo(w * 0.5 + 58, 108);
    ctx2d.lineTo(w * 0.5, 174);
    ctx2d.lineTo(w * 0.5 - 58, 108);
    ctx2d.closePath();
    ctx2d.fill();

    ctx2d.fillStyle = '#1E232A';
    ctx2d.font = '900 72px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('!', w * 0.5, 112, 80);

    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = '700 32px monospace';
    ctx2d.fillText(pal.code, w * 0.5, h2 - 44, w - 56);
  }, { width: 256, height: 256, roughness: 0.42, metalness: 0.12 });

  mountSurfaceDecal('barrel1_hazard_placard', barrelMeshes[0], matHazardDecal, [0.22 * S, 0.22 * S], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  if (barrelMeshes.length >= 3) {
    mountSurfaceDecal('barrel3_rear_placard', barrelMeshes[2], matHazardDecal, [0.20 * S, 0.20 * S], {
      face: '-z',
      offsetUV: [0, 0],
      surfaceOffset: 0.005 * S,
      conformToSurface: 'auto',
      parent: animGroup
    });
  }

  const matGaugeDial = makeCanvasDecal('mat_pressure_gauge_dial', (ctx2d, w, h2) => {
    const cx = w * 0.5;
    const cy = h2 * 0.5;
    const rad = w * 0.45;
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 14;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.78, -Math.PI * 0.25, Math.PI * 0.18);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#222831';
    ctx2d.lineWidth = 6;
    for (let i = 0; i <= 8; i++) {
      const a = Math.PI * 0.75 + (i / 8) * Math.PI * 1.5;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * rad * 0.68, cy + Math.sin(a) * rad * 0.68);
      ctx2d.lineTo(cx + Math.cos(a) * rad * 0.88, cy + Math.sin(a) * rad * 0.88);
      ctx2d.stroke();
    }

    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + rad * 0.62, cy - rad * 0.22);
    ctx2d.stroke();

    ctx2d.fillStyle = '#222831';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 12, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.25, metalness: 0.05 });

  mountSurfaceDecal('hero_gauge_dial', gaugeBody, matGaugeDial, [rGauge * 1.64, rGauge * 1.64], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.003 * S,
    parent: animGroup
  });

  if (crateMesh) {
    const matCrateDecal = makeCanvasDecal('mat_crate_stencil', (ctx2d, w, h2) => {
      ctx2d.clearRect(0, 0, w, h2);
      ctx2d.fillStyle = '#20262E';
      ctx2d.fillRect(8, 8, w - 16, h2 - 16);
      ctx2d.strokeStyle = '#F2B83B';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(14, 14, w - 28, h2 - 28);
      ctx2d.fillStyle = '#F2B83B';
      ctx2d.font = '900 34px monospace';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('ARENA // C4', w * 0.5, h2 * 0.52, w - 44);
    }, { width: 256, height: 128, roughness: 0.55, metalness: 0.08 });

    mountSurfaceDecal('crate_front_stencil', crateMesh, matCrateDecal, [L.crateW * 0.72, L.crateH * 0.50], {
      face: '+z',
      offsetUV: [0, -0.015 * S],
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  // ---- 8. Standard Sockets & Analytical Colliders ----
  const topStackY = L.barrelCount >= 4 ? (L.b4Y + L.rRib) : (L.deckY + h);
  addSocket('top_stack', animGroup, [0, topStackY, L.b1Z], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('vfx_emitter', animGroup, [valveX, wheelY + 0.06 * S, valveZ], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_impact']
  });
  addSocket('front_entry', animGroup, [0, L.deckY + (crateMesh ? L.crateH : 0.02 * S), L.crateZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(barrelMeshes, {
    name: 'col_barrel_cluster',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (palletMeshes.length > 0) {
    addAutoCollider(palletMeshes, {
      name: 'col_pallet_base',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
    });
  }
  if (crateMesh) {
    addAutoCollider(crateMesh, {
      name: 'col_supply_crate',
      type: 'box',
      parentNode: animGroup,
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