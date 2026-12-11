// Asset: tactical_road_barrier | Pack: boundary_fence | OpenPoly3D V1.0 Recipe
// Modular 2.0m tactical Jersey road barrier with armored gussets, optional ballistic shield, sandbags, and night beacons.
// Grid-locked 2.000m mating faces (x = +-1.0m) with continuous world-height AO and dual-side tactical detail.

export const meta = {
  id: 'tactical_road_barrier',
  name: 'Tactical Road Barrier',
  pack: 'boundary_fence',
  archetype: 'modular_2m_kit',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 2.0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.0,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['modular_2m_snap', 'tactical_cover', 'roadblock_barrier', 'night_beacon', 'customizable_colorway'],
  sceneTags: ['tactical', 'barrier', 'roadblock', 'military', 'fence', 'modular', 'hazard'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    snap_left: 'Left 2.0m modular tile mating face at x = -1.0m',
    snap_right: 'Right 2.0m modular tile mating face at x = +1.0m',
    top_stack: 'Top center of barrier cap for mounting beacons, signage, or tactical sensors'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'urban_olive',
      options: ['urban_olive', 'desert_tan', 'cyber_security']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    barrierHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.15,
      min: 0.90,
      max: 1.45,
      step: 0.05
    },
    ribCount: {
      type: 'integer',
      group: 'structure',
      default: 3,
      min: 2,
      max: 4,
      step: 1
    },
    hasBlastShield: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSandbags: {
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
      label: 'Tactical Checkpoint Barrier',
      values: {
        colorway: 'urban_olive',
        accentColor: '',
        barrierHeight: 1.15,
        ribCount: 3,
        hasBlastShield: true,
        hasSandbags: true,
        nightMode: false
      }
    },
    compact_min: {
      label: 'Low Concrete Jersey Block',
      values: {
        colorway: 'urban_olive',
        accentColor: '',
        barrierHeight: 0.90,
        ribCount: 2,
        hasBlastShield: false,
        hasSandbags: false,
        nightMode: false
      }
    },
    grand_max: {
      label: 'Fortified Heavy Roadblock',
      values: {
        colorway: 'desert_tan',
        accentColor: '',
        barrierHeight: 1.45,
        ribCount: 4,
        hasBlastShield: true,
        hasSandbags: true,
        nightMode: false
      }
    },
    night_or_state: {
      label: 'Night Security Checkpoint',
      values: {
        colorway: 'cyber_security',
        accentColor: '#00E5FF',
        barrierHeight: 1.20,
        ribCount: 3,
        hasBlastShield: true,
        hasSandbags: true,
        nightMode: true
      }
    },
    alt_silhouette: {
      label: 'Open-Top Sandbagged Barrier',
      values: {
        colorway: 'desert_tan',
        accentColor: '#FF9E2C',
        barrierHeight: 1.05,
        ribCount: 4,
        hasBlastShield: false,
        hasSandbags: true,
        nightMode: false
      }
    }
  },
  relatedAssets: [
    'tactical_checkpoint_booth',
    'foldable_spike_strip',
    'armored_concrete_bollard',
    'portable_radar_floodlight'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeSmoothBlob, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['urban_olive', 'desert_tan', 'cyber_security'], 'urban_olive');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const barrierHeight = clamp(options.barrierHeight, 0.90, 1.45, 1.15);
  const ribCount = clampInt(options.ribCount, 2, 4, 3);
  const hasBlastShield = options.hasBlastShield !== undefined ? Boolean(options.hasBlastShield) : true;
  const hasSandbags = options.hasSandbags !== undefined ? Boolean(options.hasSandbags) : true;
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, barrierHeight, ribCount, hasBlastShield, hasSandbags, nightMode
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
    urban_olive: {
      concrete: '#777F88',
      steelDark: '#363D46',
      steelTrim: '#5B6756',
      hazard: '#E8A825',
      sandbag: '#9C8A6B',
      crate: '#465442',
      glass: '#7CC6DF',
      beacon: '#FF9E2C',
      stripeBg: '#262B32'
    },
    desert_tan: {
      concrete: '#B7A78F',
      steelDark: '#47433D',
      steelTrim: '#8A7659',
      hazard: '#E59A24',
      sandbag: '#C8B48E',
      crate: '#736249',
      glass: '#8FD3F4',
      beacon: '#FF9E2C',
      stripeBg: '#342F28'
    },
    cyber_security: {
      concrete: '#4F5764',
      steelDark: '#262C36',
      steelTrim: '#3C4657',
      hazard: '#00D2E8',
      sandbag: '#555E6B',
      crate: '#2F3847',
      glass: '#6FE7FF',
      beacon: '#00E5FF',
      stripeBg: '#191E26'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.urban_olive;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const wallW = 2.0;
  const wallH = barrierHeight;
  const footHalfD = 0.35;
  const footLipH = 0.14;
  const haunchTopY = Math.min(0.46, wallH * 0.44);
  const upperHalfD = 0.16;
  const capH = 0.055;
  const capTopY = wallH + capH;
  const shieldH = hasBlastShield ? 0.52 : 0.0;
  const totalH = capTopY + shieldH + 0.14;
  const rBolt = 0.014;
  const rBeacon = 0.042;
  const rRing = 0.044;

  const L = strictLayout({
    wallW, wallH, footHalfD, footLipH, haunchTopY, upperHalfD,
    capH, capTopY, shieldH, totalH, ribCount,
    hasBlastShield, hasSandbags, rBolt, rBeacon, rRing
  });

  const matConcrete = makeMat('mat_barrier_concrete', 'stone_mineral', {
    color: pal.concrete,
    roughness: 0.88,
    metalness: 0.02,
    aoYRange: [0, L.totalH],
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matSteelDark = makeMat('mat_barrier_steel_dark', 'metal_hardware', {
    color: pal.steelDark,
    roughness: 0.34,
    metalness: 0.56,
    hdrMetalness: 0.88,
    microTexture: true,
    microKind: 'panel_lines',
    aoYRange: [0, L.totalH]
  });
  const matSteelTrim = makeMat('mat_barrier_steel_trim', 'metal_hardware', {
    color: pal.steelTrim,
    roughness: 0.28,
    metalness: 0.58,
    hdrMetalness: 0.90,
    aoYRange: [0, L.totalH]
  });
  const matHazard = makeMat('mat_barrier_hazard', 'secondary_trim', {
    color: pal.hazard,
    roughness: 0.46,
    metalness: 0.08,
    aoYRange: [0, L.totalH]
  });
  const matSandbag = makeMat('mat_barrier_sandbag', 'cloth_accent', {
    color: pal.sandbag,
    roughness: 0.86,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matCrate = makeMat('mat_barrier_crate', 'primary_surface', {
    color: pal.crate,
    roughness: 0.56,
    metalness: 0.14,
    microTexture: true,
    microKind: 'panel_lines'
  });
  const matGlass = makeMat('mat_barrier_glass', 'glass_clear', {
    color: pal.glass,
    roughness: 0.12,
    metalness: 0.12,
    transparent: true,
    opacity: 0.48,
    depthWrite: false
  });
  const matBeacon = makeMat('mat_barrier_beacon', 'emissive_core', {
    color: beaconHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: beaconHex,
    emissiveIntensity: nightMode ? 1.65 : 0.22,
    dayEmissive: beaconHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: beaconHex,
    nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.urban_olive;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_barrier_concrete) matByName.mat_barrier_concrete.color.set(p.concrete);
    if (matByName.mat_barrier_steel_dark) matByName.mat_barrier_steel_dark.color.set(p.steelDark);
    if (matByName.mat_barrier_steel_trim) matByName.mat_barrier_steel_trim.color.set(p.steelTrim);
    if (matByName.mat_barrier_hazard) matByName.mat_barrier_hazard.color.set(p.hazard);
    if (matByName.mat_barrier_sandbag) matByName.mat_barrier_sandbag.color.set(p.sandbag);
    if (matByName.mat_barrier_crate) matByName.mat_barrier_crate.color.set(p.crate);
    if (matByName.mat_barrier_glass) matByName.mat_barrier_glass.color.set(p.glass);
    if (matByName.mat_barrier_beacon) {
      matByName.mat_barrier_beacon.color.set(bHex);
      setDayEmissive(matByName.mat_barrier_beacon, bHex, 0.22);
      setNightEmissive(matByName.mat_barrier_beacon, bHex, 1.65);
    }
  });

  // 1. Primary 2.000m Jersey Concrete Core (strict flat mating faces at x = +-1.000m)
  const jerseyPts = [
    [-L.footHalfD, 0.0],
    [L.footHalfD, 0.0],
    [L.footHalfD, L.footLipH],
    [L.upperHalfD, L.haunchTopY],
    [L.upperHalfD, L.wallH],
    [-L.upperHalfD, L.wallH],
    [-L.upperHalfD, L.haunchTopY],
    [-L.footHalfD, L.footLipH]
  ];
  const coreGeo = makeBeveledExtrude(jerseyPts, L.wallW, 0.0, {
    axis: 'x',
    cornerRadius: 0.018,
    bevelDepth: 0.0,
    bevelSegments: 0
  });
  const coreMesh = markNamedPart(makeMesh('barrier_concrete_core', coreGeo, matConcrete));
  coreMesh.position.set(0, 0, 0);
  animGroup.add(coreMesh);
  coreGeo.dispose();

  // Top Armored Steel Cap Rail (inset 4mm from x = +-1.0m to prevent inter-tile Z-fighting)
  const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.992, L.capH, L.upperHalfD * 2 + 0.036, 0.012, {
    segments: 1,
    smoothness: 2.5,
    flatAxes: ['x']
  }));
  const capMesh = markNamedPart(makeMesh('barrier_top_cap', capGeo, matSteelDark));
  capMesh.position.set(0, L.wallH + L.capH * 0.5 - 0.004, 0);
  animGroup.add(capMesh);
  capGeo.dispose();

  // Interlocking End-Coupler Lugs (strictly within |x| <= 0.996m)
  const couplerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052, 0.22, 0.16, 0.010, 1, 2.6));
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const lug = markNamedPart(makeMesh(`barrier_coupler_${tag}`, couplerGeo, matSteelTrim));
    lug.position.set(sgn * 0.968, L.haunchTopY + (L.wallH - L.haunchTopY) * 0.42, 0);
    animGroup.add(lug);
  }
  couplerGeo.dispose();

  // 2. Forklift Lift-Pockets (Front +Z and Rear -Z at base foot)
  const pocketGeoFront = makeRecessedPanel(0.28, 0.11, 0.06, 0.024, 0.038, 0.006, { face: '+z' });
  const pocketGeoRear = makeRecessedPanel(0.28, 0.11, 0.06, 0.024, 0.038, 0.006, { face: '-z' });
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const pFront = makeMesh(`barrier_fork_slot_f_${tag}`, pocketGeoFront, matSteelDark);
    pFront.position.set(sgn * 0.52, 0.065, L.footHalfD - 0.012);
    animGroup.add(pFront);

    const pRear = makeMesh(`barrier_fork_slot_b_${tag}`, pocketGeoRear, matSteelDark);
    pRear.position.set(sgn * 0.52, 0.065, -(L.footHalfD - 0.012));
    animGroup.add(pRear);
  }
  pocketGeoFront.dispose();
  pocketGeoRear.dispose();

  // 3. Heavy Steel Reinforcement Gusset Ribs & Domed Bolts (ribCount = 2..4)
  const ribPts = [
    [-(L.footHalfD + 0.014), 0.01],
    [L.footHalfD + 0.014, 0.01],
    [L.footHalfD + 0.014, L.footLipH + 0.01],
    [L.upperHalfD + 0.018, L.haunchTopY + 0.01],
    [L.upperHalfD + 0.018, L.wallH - 0.01],
    [-(L.upperHalfD + 0.018), L.wallH - 0.01],
    [-(L.upperHalfD + 0.018), L.haunchTopY + 0.01],
    [-(L.footHalfD + 0.014), L.footLipH + 0.01]
  ];
  const ribGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(ribPts, 0.064, 0.008, {
    axis: 'x',
    cornerRadius: 0.012,
    bevelSegments: 1
  }));
  const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.022, 6);
  boltGeo.rotateX(Math.PI * 0.5);

  const ribSpan = 1.48;
  for (let i = 0; i < L.ribCount; i++) {
    const frac = L.ribCount === 1 ? 0.5 : i / (L.ribCount - 1);
    const rx = -ribSpan * 0.5 + frac * ribSpan;
    const rib = makeMesh(`barrier_steel_rib_${i + 1}`, ribGeo, matSteelTrim);
    rib.position.set(rx, 0, 0);
    animGroup.add(rib);

    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`barrier_rib_bolt_${i + 1}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matSteelDark);
      bolt.position.set(rx, L.haunchTopY + (L.wallH - L.haunchTopY) * 0.72, sz * (L.upperHalfD + 0.022));
      animGroup.add(bolt);
    }
  }
  ribGeo.dispose();
  boltGeo.dispose();

  // 4. Front Hazard Fascia Plate & High-Contrast Chevron Decal (+Z)
  const fasciaH = Math.min(0.26, (L.wallH - L.haunchTopY) * 0.56);
  const fasciaY = L.haunchTopY + (L.wallH - L.haunchTopY) * 0.52;
  const frontFasciaGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.78, fasciaH, 0.028, 0.008, 1, 2.5));
  const frontFascia = markNamedPart(makeMesh('barrier_front_fascia', frontFasciaGeo, matSteelDark));
  frontFascia.position.set(0, fasciaY, L.upperHalfD + 0.018);
  animGroup.add(frontFascia);
  frontFasciaGeo.dispose();

  const matHazardDecal = makeCanvasDecal('mat_barrier_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.stripeBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = pal.hazard;
    const stripeW = 36;
    for (let x = -h; x < w + h; x += stripeW * 2) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, h);
      ctx2d.lineTo(x + stripeW, h);
      ctx2d.lineTo(x + stripeW + h * 0.72, 0);
      ctx2d.lineTo(x + h * 0.72, 0);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = pal.stripeBg;
    ctx2d.fillRect(w * 0.24, h * 0.16, w * 0.52, h * 0.68);
    ctx2d.strokeStyle = pal.hazard;
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(w * 0.24 + 4, h * 0.16 + 4, w * 0.52 - 8, h * 0.68 - 8);
    ctx2d.fillStyle = '#F2F5F8';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CHECKPOINT // STOP', w * 0.5, h * 0.51, w * 0.46);
  }, { width: 512, height: 128, roughness: 0.36, metalness: 0.12 });

  mountSurfaceDecal('barrier_hazard_stencil', frontFascia, matHazardDecal, [1.70, fasciaH * 0.84], {
    face: '+z',
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  // Rear Tactical Spec Plate & Stencil Decal (-Z)
  const rearPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.76, fasciaH * 0.82, 0.024, 0.008, 1, 2.5));
  const rearPlate = markNamedPart(makeMesh('barrier_rear_plate', rearPlateGeo, matSteelDark));
  rearPlate.position.set(0, fasciaY, -(L.upperHalfD + 0.016));
  animGroup.add(rearPlate);
  rearPlateGeo.dispose();

  const matRearDecal = makeCanvasDecal('mat_barrier_rear_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#232830';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.hazard;
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#E6ECF2';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('UNIT-2M // BALLISTIC', w * 0.5, h * 0.38, w - 28);
    ctx2d.fillStyle = pal.hazard;
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('CLASS IV - MAX 12T', w * 0.5, h * 0.70, w - 28);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.10 });

  mountSurfaceDecal('barrier_rear_stencil', rearPlate, matRearDecal, [0.68, fasciaH * 0.68], {
    face: '-z',
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  // Top Lifting Eye-Rings (Crane Hoist Points for top-down readability)
  const ringGeo = new THREE.TorusGeometry(L.rRing, 0.012, 8, 14);
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const ring = makeMesh(`barrier_hoist_ring_${tag}`, ringGeo, matSteelTrim);
    ring.position.set(sgn * 0.56, L.capTopY + 0.022, 0);
    animGroup.add(ring);
  }
  ringGeo.dispose();

  // 5. Optional Upper Ballistic Blast Shield & Caged Strobe Beacons
  const beaconBaseGeo = new THREE.CylinderGeometry(L.rBeacon * 1.18, L.rBeacon * 1.32, 0.036, 8);
  const beaconLensGeo = new THREE.CylinderGeometry(L.rBeacon * 0.88, L.rBeacon * 0.96, 0.068, 10);
  const beaconCapGeo = new THREE.CylinderGeometry(L.rBeacon * 0.98, L.rBeacon * 0.98, 0.018, 10);

  if (L.hasBlastShield) {
    const postX = 0.80;
    const postH = L.shieldH;
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.075, postH, 0.088, 0.010, 1, 2.6));
    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      const post = markNamedPart(makeMesh(`shield_post_${tag}`, postGeo, matSteelDark));
      post.position.set(sgn * postX, L.capTopY + postH * 0.5 - 0.012, 0.02);
      animGroup.add(post);

      // Rear Diagonal Brace Strut connecting upper post into rear bulkhead
      makeStrutBetween(
        `shield_brace_${tag}`,
        [sgn * postX, L.capTopY + postH * 0.62, -0.01],
        [sgn * postX, L.wallH - 0.14, -(L.upperHalfD - 0.01)],
        0.018,
        matSteelTrim,
        { embed: 0.02, radialSeg: 8, parent: animGroup }
      );

      // Corner Strobe Beacon atop each stanchion
      const bY = L.capTopY + postH - 0.012;
      const bBase = makeMesh(`beacon_base_${tag}`, beaconBaseGeo, matSteelDark);
      bBase.position.set(sgn * postX, bY + 0.018, 0.02);
      const bLens = markNamedPart(makeMesh(`beacon_lens_${tag}`, beaconLensGeo, matBeacon, false));
      bLens.position.set(sgn * postX, bY + 0.068, 0.02);
      const bCap = makeMesh(`beacon_cap_${tag}`, beaconCapGeo, matSteelDark);
      bCap.position.set(sgn * postX, bY + 0.108, 0.02);
      animGroup.add(bBase, bLens, bCap);
    }
    postGeo.dispose();

    // Horizontal Shield Frame Rails
    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(postX * 2 + 0.04, 0.052, 0.064, 0.008, 1, 2.6));
    const botRail = makeMesh('shield_rail_bot', railGeo, matSteelTrim);
    botRail.position.set(0, L.capTopY + 0.06, 0.02);
    const topRail = markNamedPart(makeMesh('shield_rail_top', railGeo, matSteelTrim));
    topRail.position.set(0, L.capTopY + postH - 0.04, 0.02);
    animGroup.add(botRail, topRail);
    railGeo.dispose();

    // Armored Louver Plates Flanking Central Ballistic Viewport
    const wingPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46, postH - 0.14, 0.036, 0.008, 1, 2.5));
    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      const plate = markNamedPart(makeMesh(`shield_armor_wing_${tag}`, wingPlateGeo, matSteelTrim));
      plate.position.set(sgn * 0.52, L.capTopY + postH * 0.5, 0.02);
      animGroup.add(plate);
    }
    wingPlateGeo.dispose();

    // Central Recessed Ballistic Viewport Frame & Tinted Glass
    const vpFrameGeo = makeRecessedPanel(0.56, postH - 0.16, 0.056, 0.045, 0.032, 0.006, { face: '+z' });
    const vpFrame = markNamedPart(makeMesh('shield_viewport_frame', vpFrameGeo, matSteelDark));
    vpFrame.position.set(0, L.capTopY + postH * 0.5, 0.02);
    animGroup.add(vpFrame);
    vpFrameGeo.dispose();

    const vpGlassGeo = makeRoundedBox(0.46, postH - 0.26, 0.014, 0.003, 1, 2.5);
    const vpGlass = makeMesh('shield_viewport_glass', vpGlassGeo, matGlass, false);
    vpGlass.position.set(0, L.capTopY + postH * 0.5, 0.024);
    animGroup.add(vpGlass);
    vpGlassGeo.dispose();

    // Asymmetric Comms Whip Antenna on Rear-Right Post (-X)
    const whipGeo = makeTaperedTube(
      [[-postX, L.capTopY + postH - 0.04, -0.02], [-postX - 0.03, L.capTopY + postH + 0.18, -0.05], [-postX - 0.07, L.capTopY + postH + 0.36, -0.09]],
      [0.012, 0.008, 0.004],
      10,
      6
    );
    const whipMesh = markNamedPart(makeMesh('shield_comms_antenna', whipGeo, matSteelDark));
    animGroup.add(whipMesh);
    whipGeo.dispose();
  } else {
    // Low-Profile Corner Warning Beacons mounted directly on top steel cap
    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      const bx = sgn * 0.80;
      const bBase = makeMesh(`beacon_base_${tag}`, beaconBaseGeo, matSteelDark);
      bBase.position.set(bx, L.capTopY + 0.014, 0);
      const bLens = markNamedPart(makeMesh(`beacon_lens_${tag}`, beaconLensGeo, matBeacon, false));
      bLens.position.set(bx, L.capTopY + 0.062, 0);
      const bCap = makeMesh(`beacon_cap_${tag}`, beaconCapGeo, matSteelDark);
      bCap.position.set(bx, L.capTopY + 0.102, 0);
      animGroup.add(bBase, bLens, bCap);
    }
  }
  beaconBaseGeo.dispose();
  beaconLensGeo.dispose();
  beaconCapGeo.dispose();

  // 6. Optional Rear Sandbag Breastwork & Field Battery Crate (strictly inboard |x| <= 0.86m)
  if (L.hasSandbags) {
    const bagGeo = makeSmoothBlob(0.14, {
      wSeg: 10,
      hSeg: 7,
      amp: 0.07,
      freq: 2.6,
      scaleX: 1.55,
      scaleY: 0.56,
      scaleZ: 0.86,
      seed: 19
    });
    const bagSpecs = [
      [-0.58, 0.078, -0.47, 0.06],
      [-0.18, 0.078, -0.48, -0.05],
      [0.20, 0.078, -0.47, 0.04],
      [-0.38, 0.212, -0.44, -0.04],
      [0.01, 0.212, -0.44, 0.05]
    ];
    for (let i = 0; i < bagSpecs.length; i++) {
      const [bx, by, bz, yaw] = bagSpecs[i];
      const bag = makeMesh(`barrier_sandbag_${i + 1}`, bagGeo, matSandbag);
      bag.position.set(bx, by, bz);
      bag.rotation.set((rand() - 0.5) * 0.04, yaw, (rand() - 0.5) * 0.04);
      animGroup.add(bag);
    }
    bagGeo.dispose();

    // Asymmetric Field Power / Ammo Case on Rear-Left (+X, -Z)
    const crateW = 0.34;
    const crateH = 0.22;
    const crateD = 0.22;
    const crateGeo = bakeConvexEdgeHighlight(makeRoundedBox(crateW, crateH, crateD, 0.016, 1, 2.6));
    const crateMesh = markNamedPart(makeMesh('barrier_field_crate', crateGeo, matCrate));
    crateMesh.position.set(0.62, crateH * 0.5, -0.49);
    crateMesh.rotation.y = -0.14;
    animGroup.add(crateMesh);
    crateGeo.dispose();

    const lidGeo = bakeConvexEdgeHighlight(makeRoundedBox(crateW + 0.014, 0.036, crateD + 0.014, 0.010, 1, 2.6));
    const lidMesh = makeMesh('barrier_field_crate_lid', lidGeo, matSteelDark);
    lidMesh.position.set(0, crateH * 0.5 - 0.012, 0);
    crateMesh.add(lidMesh);
    lidGeo.dispose();

    const ledGeo = makeRoundedBox(0.055, 0.022, 0.016, 0.004, 1, 2.5);
    const ledMesh = makeMesh('barrier_field_crate_led', ledGeo, matBeacon, false);
    ledMesh.position.set(-0.08, 0.03, -(crateD * 0.5 + 0.004));
    crateMesh.add(ledMesh);
    ledGeo.dispose();
  }

  // 7. Standard 2.0m Modular Sockets & Analytical Colliders
  addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['modular_wall']
  });
  addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['modular_wall']
  });
  addSocket('top_stack', animGroup, [0, L.capTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addCollider({
    name: 'col_barrier_core',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.capTopY * 0.5, 0],
    halfExtents: [1.0, L.capTopY * 0.5, L.footHalfD],
    layer: 'architecture'
  });
  if (L.hasBlastShield) {
    addCollider({
      name: 'col_blast_shield',
      type: 'box',
      parentNode: animGroup,
      center: [0, L.capTopY + L.shieldH * 0.5, 0.02],
      halfExtents: [0.84, L.shieldH * 0.5, 0.08],
      layer: 'architecture'
    });
  }
  if (L.hasSandbags) {
    addCollider({
      name: 'col_rear_sandbags',
      type: 'box',
      parentNode: animGroup,
      center: [0, 0.16, -0.49],
      halfExtents: [0.82, 0.16, 0.14],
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
    alignMode: 'locked',
    rigMetrics: {}
  });
}