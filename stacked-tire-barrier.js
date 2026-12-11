// Asset: stacked_tire_barrier | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'stacked_tire_barrier',
  name: 'Stacked Tire Barrier',
  pack: 'destructible_debris',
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
  affordances: ['placeable_floor', 'destructible_cover', 'impact_absorber', 'customizable_colorway'],
  sceneTags: ['racing', 'motorsport', 'barrier', 'tire', 'safety', 'obstacle', 'hazard', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.74 },
  socketDescriptions: {
    top_stack: 'Top center of the middle tire stack for mounting beacons, cones, or small props',
    snap_left: 'Left end anchor for chaining adjacent tire barrier segments',
    snap_right: 'Right end anchor for chaining adjacent tire barrier segments'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'motorsport_red_white',
      options: ['motorsport_red_white', 'hazard_yellow_black', 'rally_weathered']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    columns: {
      type: 'number',
      group: 'proportion',
      default: 3,
      min: 2,
      max: 4,
      step: 1
    },
    tiers: {
      type: 'number',
      group: 'proportion',
      default: 3,
      min: 2,
      max: 4,
      step: 1
    },
    hasSafetyRig: {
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
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Motorsport Red & White Wall',
      values: { colorway: 'motorsport_red_white', accentColor: '', columns: 3, tiers: 3, hasSafetyRig: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Rally Stack',
      values: { colorway: 'rally_weathered', accentColor: '', columns: 2, tiers: 2, hasSafetyRig: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Chicane Tire Wall',
      values: { colorway: 'motorsport_red_white', accentColor: '', columns: 4, tiers: 4, hasSafetyRig: true, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Night Hazard Strobe Barrier',
      values: { colorway: 'hazard_yellow_black', accentColor: '#FF9E2C', columns: 3, tiers: 3, hasSafetyRig: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Low Wide Pit-Lane Wall',
      values: { colorway: 'hazard_yellow_black', accentColor: '#00E5FF', columns: 4, tiers: 2, hasSafetyRig: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'racing_traffic_cone',
    'concrete_jersey_barrier',
    'portable_warning_beacon',
    'trackside_chevron_sign'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeStrutBetween, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['motorsport_red_white', 'hazard_yellow_black', 'rally_weathered'], 'motorsport_red_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const columns = clampInt(options.columns, 2, 4, 3);
  const tiers = clampInt(options.tiers, 2, 4, 3);
  const hasSafetyRig = options.hasSafetyRig !== undefined ? Boolean(options.hasSafetyRig) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, columns, tiers, hasSafetyRig, nightMode, scale: scaleVal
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
    motorsport_red_white: {
      tireA: '#C93B4B',
      tireB: '#E6EAEF',
      belt: '#2B3038',
      steelDark: '#3A414A',
      steelBright: '#B8C4D0',
      beacon: '#FF9E2C',
      stripe: '#FF3B4E'
    },
    hazard_yellow_black: {
      tireA: '#E5B22A',
      tireB: '#323842',
      belt: '#252A32',
      steelDark: '#383F48',
      steelBright: '#C2CCD6',
      beacon: '#FF9E2C',
      stripe: '#F2C037'
    },
    rally_weathered: {
      tireA: '#3A3E46',
      tireB: '#525862',
      belt: '#2A2D33',
      steelDark: '#484540',
      steelBright: '#9DA6B0',
      beacon: '#FF6B35',
      stripe: '#E8E2D6'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.motorsport_red_white;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const S = scaleVal;
  const rTireOuter = 0.34 * S;
  const rTireInner = 0.172 * S;
  const tireH = 0.255 * S;
  const tierStepY = tireH - 0.008 * S;
  const colStepX = rTireOuter * 2.0 + 0.014 * S;
  const skidH = 0.048 * S;
  const totalW = (columns - 1) * colStepX + rTireOuter * 2.0;
  const stackH = (tiers - 1) * tierStepY + tireH;
  const topY = skidH + stackH;
  const rearFrameZ = -rTireOuter - 0.048 * S;
  const apronZ = rTireOuter + 0.022 * S;
  const apronW = totalW - 0.12 * S;
  const apronH = Math.max(0.32 * S, stackH * 0.72);
  const apronY = skidH + stackH * 0.5;
  const rPost = 0.042 * S;
  const rBolt = 0.014 * S;
  const rBeacon = 0.068 * S;

  const L = strictLayout({
    S, columns, tiers, hasSafetyRig,
    rTireOuter, rTireInner, tireH, tierStepY, colStepX,
    skidH, totalW, stackH, topY, rearFrameZ,
    apronZ, apronW, apronH, apronY, rPost, rBolt, rBeacon
  });

  const matTireA = makeMat('mat_tire_primary', 'primary_surface', {
    color: pal.tireA, roughness: 0.84, metalness: 0.02,
    microTexture: true, microKind: 'rubber', weathering: roleProfile.weatheringPreset
  });
  const matTireB = makeMat('mat_tire_secondary', 'secondary_trim', {
    color: pal.tireB, roughness: 0.82, metalness: 0.02,
    microTexture: true, microKind: 'rubber', weathering: roleProfile.weatheringPreset
  });
  const matBelt = makeMat('mat_belt_rubber', 'secondary_trim', {
    color: pal.belt, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'rubber', weathering: 'subtle'
  });
  const matSteelDark = makeMat('mat_steel_dark', 'metal_hardware', {
    color: pal.steelDark, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.86,
    microTexture: true, microKind: 'metal'
  });
  const matSteelBright = makeMat('mat_steel_bright', 'metal_hardware', {
    color: pal.steelBright, roughness: 0.25, metalness: 0.58, hdrMetalness: 0.92,
    microTexture: true, microKind: 'metal'
  });
  const matBeaconGlass = makeMat('mat_beacon_glass', 'glass_clear', {
    color: beaconHex, roughness: 0.12, metalness: 0.12,
    transparent: true, opacity: 0.44, depthWrite: false, side: THREE.FrontSide
  });
  const matBeaconCore = makeMat('mat_beacon_core', 'emissive_core', {
    color: beaconHex, roughness: 0.14, metalness: 0.15,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.65 : 0.22,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.22,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  const matChevronDecal = makeCanvasDecal('mat_chevron_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E232A';
    ctx2d.fillRect(0, 0, w, h);

    const stripeW = 36;
    ctx2d.save();
    ctx2d.beginPath();
    ctx2d.rect(12, 12, w - 24, 42);
    ctx2d.rect(12, h - 54, w - 24, 42);
    ctx2d.clip();
    for (let sx = -h; sx < w + h; sx += stripeW * 2) {
      ctx2d.fillStyle = pal.stripe;
      ctx2d.beginPath();
      ctx2d.moveTo(sx, 0);
      ctx2d.lineTo(sx + stripeW, 0);
      ctx2d.lineTo(sx + stripeW - 44, h);
      ctx2d.lineTo(sx - 44, h);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.restore();

    ctx2d.strokeStyle = '#C8D2DC';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);

    ctx2d.fillStyle = '#F4F7FA';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CAUTION // TIRE WALL', w * 0.5, h * 0.5, w - 56);
  }, {
    width: 512, height: 192, roughness: 0.46, metalness: 0.08,
    dayEmissive: '#000000', dayEmissiveIntensity: 0.0,
    nightEmissive: pal.stripe, nightEmissiveIntensity: 0.28
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.motorsport_red_white;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_tire_primary) matByName.mat_tire_primary.color.set(p.tireA);
    if (matByName.mat_tire_secondary) matByName.mat_tire_secondary.color.set(p.tireB);
    if (matByName.mat_belt_rubber) matByName.mat_belt_rubber.color.set(p.belt);
    if (matByName.mat_steel_dark) matByName.mat_steel_dark.color.set(p.steelDark);
    if (matByName.mat_steel_bright) matByName.mat_steel_bright.color.set(p.steelBright);
    if (matByName.mat_beacon_glass) matByName.mat_beacon_glass.color.set(bHex);
    if (matByName.mat_beacon_core) {
      matByName.mat_beacon_core.color.set(bHex);
      setDayEmissive(matByName.mat_beacon_core, bHex, 0.22);
      setNightEmissive(matByName.mat_beacon_core, bHex, 1.65);
    }
    if (matByName.mat_chevron_decal) {
      setDayEmissive(matByName.mat_chevron_decal, '#000000', 0.0);
      setNightEmissive(matByName.mat_chevron_decal, p.stripe, 0.28);
    }
  });

  const colPositionsX = [];
  for (let c = 0; c < L.columns; c++) {
    colPositionsX.push((c - (L.columns - 1) * 0.5) * L.colStepX);
  }

  // 1. Heavy Steel Base Skid Frame (keeps all columns grounded & connected)
  const skidRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.totalW + 0.08 * S, L.skidH, 0.085 * S, 0.012 * S, 2, 2.5));
  for (const [ri, rz] of [['front', L.rTireOuter * 0.56], ['rear', -L.rTireOuter * 0.56]]) {
    const rail = markNamedPart(makeMesh(`base_skid_rail_${ri}`, skidRailGeo, matSteelDark));
    rail.position.set(0, L.skidH * 0.5, rz);
    animGroup.add(rail);
  }
  skidRailGeo.dispose();

  const skidCrossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, L.skidH * 0.92, L.rTireOuter * 1.92, 0.010 * S, 2, 2.5));
  const anchorBoltGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.026 * S, 6)));
  for (let c = 0; c < L.columns; c++) {
    const cx = colPositionsX[c];
    const cross = makeMesh(`base_skid_cross_${c + 1}`, skidCrossGeo, matSteelDark);
    cross.position.set(cx, L.skidH * 0.46, 0);
    animGroup.add(cross);

    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`skid_anchor_bolt_${c + 1}_${sz > 0 ? 'f' : 'b'}`, anchorBoltGeo, matSteelBright);
      bolt.position.set(cx, L.skidH + 0.008 * S, sz * (L.rTireOuter * 0.56));
      animGroup.add(bolt);
    }
  }
  skidCrossGeo.dispose();

  // 2. Sculpted Racing Tires (Closed-Loop Lathe Profile with Tread Groove & Sidewall Shoulders)
  const hH = L.tireH * 0.5;
  const rMid = (L.rTireInner + L.rTireOuter) * 0.52;
  const rShoulder = L.rTireOuter - 0.032 * S;
  const tireProfilePts = [
    [L.rTireInner + 0.008 * S, -hH],
    [rMid, -hH],
    [rShoulder, -hH + 0.018 * S],
    [L.rTireOuter, -hH + 0.048 * S],
    [L.rTireOuter, -0.024 * S],
    [L.rTireOuter - 0.010 * S, -0.013 * S],
    [L.rTireOuter - 0.010 * S, 0.013 * S],
    [L.rTireOuter, 0.024 * S],
    [L.rTireOuter, hH - 0.048 * S],
    [rShoulder, hH - 0.018 * S],
    [rMid, hH],
    [L.rTireInner + 0.008 * S, hH],
    [L.rTireInner, hH - 0.022 * S],
    [L.rTireInner, -hH + 0.022 * S],
    [L.rTireInner + 0.008 * S, -hH]
  ];
  const tireGeo = makeLatheProfile(tireProfilePts, lodSeg(20, 12), null, 38);

  const postH = L.stackH + 0.045 * S;
  const postProfile = [
    [0, 0],
    [L.rPost * 1.45, 0],
    [L.rPost * 1.45, 0.028 * S],
    [L.rPost, 0.042 * S],
    [L.rPost, postH - 0.032 * S],
    [L.rPost * 2.25, postH - 0.024 * S],
    [L.rPost * 2.25, postH],
    [0, postH]
  ];
  const guidePostGeo = bakeConvexEdgeHighlight(makeLatheProfile(postProfile, lodSeg(12, 8), null, 35));
  const collarRingGeo = new THREE.TorusGeometry(L.rTireInner + 0.012 * S, 0.018 * S, 8, lodSeg(16, 10));
  collarRingGeo.rotateX(Math.PI * 0.5);

  for (let c = 0; c < L.columns; c++) {
    const cx = colPositionsX[c];
    const colMat = c % 2 === 0 ? matTireA : matTireB;

    const post = markNamedPart(makeMesh(`stack_guide_post_${c + 1}`, guidePostGeo, matSteelDark));
    post.position.set(cx, L.skidH - 0.012 * S, 0);
    animGroup.add(post);

    const topCapNut = makeMesh(`stack_top_nut_${c + 1}`, anchorBoltGeo, matSteelBright);
    topCapNut.position.set(cx, L.skidH - 0.012 * S + postH + 0.010 * S, 0);
    animGroup.add(topCapNut);

    const topCollar = makeMesh(`stack_top_collar_${c + 1}`, collarRingGeo, matSteelDark);
    topCollar.position.set(cx, L.topY - 0.016 * S, 0);
    animGroup.add(topCollar);

    for (let t = 0; t < L.tiers; t++) {
      const tireY = L.skidH + L.tireH * 0.5 + t * L.tierStepY;
      const jitterX = t === 0 ? 0 : (rand() - 0.5) * 0.014 * S;
      const jitterZ = t === 0 ? 0 : (rand() - 0.5) * 0.014 * S;
      const yaw = (rand() - 0.5) * 0.45;
      const tireMesh = markNamedPart(makeMesh(`tire_c${c + 1}_t${t + 1}`, tireGeo, colMat));
      tireMesh.position.set(cx + jitterX, tireY, jitterZ);
      tireMesh.rotation.y = yaw;
      animGroup.add(tireMesh);
    }
  }
  tireGeo.dispose();
  guidePostGeo.dispose();
  collarRingGeo.dispose();

  // 3. Rear Steel Retaining Cage (Back-3/4 Industrial Detail & Anti-Tip Support)
  const stanchionH = L.stackH * 0.92;
  const stanchionGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, stanchionH, 0.056 * S, 0.010 * S, 2, 2.6));
  const rearBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.totalW - 0.14 * S, 0.048 * S, 0.044 * S, 0.008 * S, 2, 2.6));
  const stanchionIndices = L.columns >= 3 ? [0, L.columns - 1] : [0, 1];
  for (const si of stanchionIndices) {
    const sx = colPositionsX[si];
    const stanchion = markNamedPart(makeMesh(`rear_stanchion_${si + 1}`, stanchionGeo, matSteelDark));
    stanchion.position.set(sx, L.skidH + stanchionH * 0.5 - 0.01 * S, L.rearFrameZ);
    animGroup.add(stanchion);

    makeStrutBetween(
      `rear_gusset_${si + 1}`,
      [sx, L.skidH + 0.01 * S, -L.rTireOuter * 0.56],
      [sx, L.skidH + stanchionH * 0.55, L.rearFrameZ],
      0.018 * S,
      matSteelBright,
      { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
    );
  }
  for (const [bi, frac] of [['low', 0.28], ['high', 0.78]]) {
    const bar = markNamedPart(makeMesh(`rear_guard_bar_${bi}`, rearBarGeo, matSteelBright));
    bar.position.set(0, L.skidH + stanchionH * frac, L.rearFrameZ - 0.016 * S);
    animGroup.add(bar);
  }
  stanchionGeo.dispose();
  rearBarGeo.dispose();

  // 4. Optional FIA Safety Rig (Front Conveyor-Belt Apron, Clamping Battens, Tie Straps & Strobe Beacon)
  if (L.hasSafetyRig) {
    const apronGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.apronW, L.apronH, 0.036 * S, 0.010 * S, 2, 2.5));
    const apronMesh = markNamedPart(makeMesh('safety_impact_apron', apronGeo, matBelt));
    apronMesh.position.set(0, L.apronY, L.apronZ);
    animGroup.add(apronMesh);
    apronGeo.dispose();

    const decalW = Math.min(L.apronW * 0.62, 1.18 * S);
    const decalH = Math.min(L.apronH * 0.66, 0.36 * S);
    mountSurfaceDecal('safety_chevron_stencil', apronMesh, matChevronDecal, [decalW, decalH], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    const battenGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, L.apronH + 0.024 * S, 0.026 * S, 0.007 * S, 2, 2.8));
    for (const [sideTag, sgn] of [['l', 1], ['r', -1]]) {
      const bx = sgn * (L.apronW * 0.5 - 0.068 * S);
      const batten = markNamedPart(makeMesh(`apron_clamp_batten_${sideTag}`, battenGeo, matSteelBright));
      batten.position.set(bx, L.apronY, L.apronZ + 0.014 * S);
      animGroup.add(batten);

      for (const bzY of [-L.apronH * 0.34, 0, L.apronH * 0.34]) {
        const bBolt = makeMesh(`apron_bolt_${sideTag}_${bzY > 0 ? 't' : (bzY < 0 ? 'b' : 'm')}`, anchorBoltGeo, matSteelDark);
        bBolt.rotation.x = Math.PI * 0.5;
        bBolt.position.set(bx, L.apronY + bzY, L.apronZ + 0.028 * S);
        animGroup.add(bBolt);
      }

      // Wrap-around heavy steel tie strap linking front batten to rear stanchion
      const edgeX = sgn * (L.totalW * 0.5 + 0.026 * S);
      const strapPts = [
        [bx, L.apronY, L.apronZ + 0.006 * S],
        [edgeX, L.apronY, L.rTireOuter * 0.65],
        [edgeX, L.apronY, 0],
        [edgeX, L.apronY, -L.rTireOuter * 0.65],
        [colPositionsX[sgn > 0 ? L.columns - 1 : 0], L.apronY, L.rearFrameZ]
      ];
      const strapGeo = makeTaperedTube(strapPts, 0.022 * S, lodSeg(16, 10), 6, {
        profile: 'strap', aspect: 2.2, normalHint: [0, 1, 0]
      });
      const strapMesh = makeMesh(`tie_down_strap_${sideTag}`, strapGeo, matSteelDark);
      animGroup.add(strapMesh);
      strapGeo.dispose();
    }
    battenGeo.dispose();

    // Asymmetric Top-Mounted Safety Strobe Beacon (Rightmost Column)
    const beaconX = colPositionsX[L.columns - 1];
    const beaconBaseY = L.topY - 0.006 * S;
    const beaconPedestalGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [L.rBeacon * 1.45, 0],
      [L.rBeacon * 1.35, 0.028 * S],
      [L.rBeacon * 1.15, 0.058 * S],
      [0, 0.058 * S]
    ], lodSeg(14, 8), null, 35));
    const beaconPedestal = markNamedPart(makeMesh('safety_beacon_base', beaconPedestalGeo, matSteelDark));
    beaconPedestal.position.set(beaconX, beaconBaseY, 0);
    animGroup.add(beaconPedestal);
    beaconPedestalGeo.dispose();

    const domeY = beaconBaseY + 0.054 * S;
    const beaconCoreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rBeacon * 0.56, 0)));
    const beaconCore = markNamedPart(makeMesh('safety_beacon_core', beaconCoreGeo, matBeaconCore, false));
    beaconCore.position.set(beaconX, domeY + 0.052 * S, 0);
    animGroup.add(beaconCore);
    beaconCoreGeo.dispose();

    const domeGeo = makeLatheProfile([
      [0, 0],
      [L.rBeacon, 0],
      [L.rBeacon * 0.96, 0.072 * S],
      [L.rBeacon * 0.72, 0.112 * S],
      [L.rBeacon * 0.34, 0.128 * S],
      [0, 0.132 * S]
    ], lodSeg(16, 10), null, 45);
    const beaconDome = markNamedPart(makeMesh('safety_beacon_dome', domeGeo, matBeaconGlass, false));
    beaconDome.position.set(beaconX, domeY, 0);
    animGroup.add(beaconDome);
    domeGeo.dispose();

    const cageRingGeo = new THREE.TorusGeometry(L.rBeacon * 1.12, 0.007 * S, 6, lodSeg(14, 10));
    cageRingGeo.rotateX(Math.PI * 0.5);
    const cageRing = makeMesh('safety_beacon_cage_ring', cageRingGeo, matSteelBright);
    cageRing.position.set(beaconX, domeY + 0.068 * S, 0);
    animGroup.add(cageRing);
    cageRingGeo.dispose();
  }
  anchorBoltGeo.dispose();

  // 5. Standard Sockets & Analytical Collider
  const midColX = colPositionsX[Math.floor((L.columns - 1) * 0.5)];
  addSocket('top_stack', animGroup, [midColX, L.topY + 0.02 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('snap_left', animGroup, [L.totalW * 0.5 + 0.02 * S, L.skidH + L.stackH * 0.5, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['prop_small']
  });
  addSocket('snap_right', animGroup, [-L.totalW * 0.5 - 0.02 * S, L.skidH + L.stackH * 0.5, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_tire_barrier_body',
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