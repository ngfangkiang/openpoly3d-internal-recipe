// Asset: urban_storm_grate | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Industrial urban catch-basin storm grate with hinged cast-iron bar lid, recessed sump, and optional curbstone throat hood.
export const meta = {
  id: 'urban_storm_grate',
  name: 'Urban Storm Grate',
  pack: 'destructible_debris',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.74,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'sewer_access', 'customizable_colorway'],
  sceneTags: ['urban', 'city', 'street', 'storm_grate', 'drain', 'sewer', 'industrial', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside recessed catch basin for fallen loot, debris, or sewer steam VFX',
    top_stack: 'Top center of cast-iron storm grate lid for traffic cones, leaves, or small props',
    slot_1: 'Front-left concrete collar deck for warning beacons or roadside scatter'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'municipal_iron',
      options: ['municipal_iron', 'weathered_rust', 'hazard_yellow']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    grateWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.96,
      min: 0.76,
      max: 1.24,
      step: 0.06
    },
    hasCurbHood: {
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
      label: 'Municipal Curb Drain',
      values: { colorway: 'municipal_iron', accentColor: '', grateWidth: 0.96, hasCurbHood: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Alley Grate',
      values: { colorway: 'weathered_rust', accentColor: '', grateWidth: 0.76, hasCurbHood: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Wide Hazard Catch Basin',
      values: { colorway: 'hazard_yellow', accentColor: '', grateWidth: 1.24, hasCurbHood: true, openAmount: 0.65, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Telemetry Drain',
      values: { colorway: 'municipal_iron', accentColor: '#00E5FF', grateWidth: 1.02, hasCurbHood: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Flush Highway Grate',
      values: { colorway: 'hazard_yellow', accentColor: '#FF9E2C', grateWidth: 1.14, hasCurbHood: false, openAmount: 0.35, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'urban_traffic_cone',
    'cast_iron_manhole_cover',
    'street_fire_hydrant',
    'municipal_trash_bin'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['municipal_iron', 'weathered_rust', 'hazard_yellow'], 'municipal_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const grateWidth = clamp(options.grateWidth, 0.76, 1.24, 0.96);
  const hasCurbHood = options.hasCurbHood !== undefined ? Boolean(options.hasCurbHood) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, grateWidth, hasCurbHood, openAmount, nightMode, scale: scaleVal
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
    municipal_iron: { concrete: '#8A929E', asphalt: '#2E333B', iron: '#3A414A', trim: '#B8C4D0', water: '#1E3F4A', leaf: '#B86B2B', glow: '#FF9E2C' },
    weathered_rust: { concrete: '#7D7B76', asphalt: '#2A2D33', iron: '#5B3E31', trim: '#9E7856', water: '#233B36', leaf: '#9C5424', glow: '#FF6B2B' },
    hazard_yellow:  { concrete: '#8F96A0', asphalt: '#2B3038', iron: '#323842', trim: '#E6B830', water: '#1A3E4C', leaf: '#C47A2C', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.municipal_iron;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const basinW = grateWidth * S;
  const basinD = 0.74 * S;
  const basinH = 0.26 * S;
  const basinBaseY = 0.012 * S;
  const apronW = basinW + 0.16 * S;
  const apronD = basinD + 0.16 * S;
  const apronH = 0.048 * S;
  const wallThick = 0.075 * S;
  const recessDepth = basinH * 0.78;
  const basinTopY = basinBaseY + basinH;
  const basinFloorY = basinTopY - recessDepth;
  const frameH = 0.026 * S;
  const grateW = basinW - wallThick * 1.15;
  const grateD = basinD - wallThick * 1.25;
  const lidThick = 0.028 * S;
  const lidHingeY = basinTopY + frameH + lidThick * 0.5;
  const lidHingeZ = -grateD * 0.5;
  const barCount = Math.max(5, Math.min(9, Math.round(5 + (grateWidth - 0.76) * 8.3)));
  const hoodW = basinW + 0.04 * S;
  const hoodH = 0.22 * S;
  const hoodD = 0.20 * S;
  const hoodFrontZ = -basinD * 0.5 + 0.016 * S;
  const hoodCenterZ = hoodFrontZ - hoodD * 0.5;
  const smoothVal = Math.max(2.3, Math.min(2.65, roleProfile.smoothness || 2.5));

  const L = strictLayout({
    S, basinW, basinD, basinH, basinBaseY, apronW, apronD, apronH,
    wallThick, recessDepth, basinTopY, basinFloorY, frameH,
    grateW, grateD, lidThick, lidHingeY, lidHingeZ, barCount,
    hoodW, hoodH, hoodD, hoodFrontZ, hoodCenterZ, smoothVal
  });

  const matAsphalt = makeMat('mat_grate_asphalt', 'stone_mineral', {
    color: pal.asphalt, roughness: 0.90, metalness: 0.02, microTexture: true, microKind: 'stone'
  });
  const matConcrete = makeMat('mat_grate_concrete', 'primary_surface', {
    color: pal.concrete, roughness: 0.84, metalness: 0.02, microTexture: true, microKind: 'stone', weathering: 'subtle'
  });
  const matIron = makeMat('mat_grate_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.32, metalness: 0.56, hdrMetalness: 0.88, microTexture: true, microKind: 'metal', weathering: 'subtle'
  });
  const matTrim = makeMat('mat_grate_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.86
  });
  const matWater = makeMat('mat_grate_water', 'glass_clear', {
    color: pal.water, roughness: 0.10, metalness: 0.12
  });
  const matLeaf = makeMat('mat_grate_leaf', 'wood_natural', {
    color: pal.leaf, roughness: 0.72, metalness: 0.02
  });
  const matGlow = makeMat('mat_grate_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.municipal_iron;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_grate_asphalt) matByName.mat_grate_asphalt.color.set(p.asphalt);
    if (matByName.mat_grate_concrete) matByName.mat_grate_concrete.color.set(p.concrete);
    if (matByName.mat_grate_iron) matByName.mat_grate_iron.color.set(p.iron);
    if (matByName.mat_grate_trim) matByName.mat_grate_trim.color.set(p.trim);
    if (matByName.mat_grate_water) matByName.mat_grate_water.color.set(p.water);
    if (matByName.mat_grate_leaf) matByName.mat_grate_leaf.color.set(p.leaf);
    if (matByName.mat_grate_glow) {
      matByName.mat_grate_glow.color.set(gHex);
      setDayEmissive(matByName.mat_grate_glow, gHex, 0.18);
      setNightEmissive(matByName.mat_grate_glow, gHex, 1.35);
    }
  });

  // 1. Stepped Asphalt Road Apron & Hollow Concrete Catch Basin
  const apronGeo = makeRoundedBox(L.apronW, L.apronH, L.apronD, 0.014 * S, 2, L.smoothVal, 0.96);
  const apronMesh = markNamedPart(makeMesh('grate_asphalt_apron', apronGeo, matAsphalt));
  apronMesh.position.set(0, L.apronH * 0.5, 0);
  animGroup.add(apronMesh);
  apronGeo.dispose();

  const basinGeo = makeRecessedPanel(L.basinW, L.basinH, L.basinD, L.wallThick, L.recessDepth, 0.016 * S, { upAxis: '+y' });
  const basinMesh = markNamedPart(makeMesh('grate_basin_body', basinGeo, matConcrete));
  basinMesh.position.set(0, L.basinBaseY + L.basinH * 0.5, 0);
  animGroup.add(basinMesh);
  basinGeo.dispose();

  // Corner concrete anchor bosses & heavy hex anchor bolts
  const bossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.016 * S, 0.056 * S, 0.006 * S, 1, 2.5));
  const rBolt = 0.013 * S;
  const boltGeo = new THREE.CylinderGeometry(rBolt, rBolt, 0.018 * S, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const bx = sx * (L.basinW * 0.5 - 0.036 * S);
      const bz = sz * (L.basinD * 0.5 - 0.036 * S);
      const boss = makeMesh(`grate_corner_boss_${tag}`, bossGeo, matIron);
      boss.position.set(bx, L.basinTopY + 0.006 * S, bz);
      animGroup.add(boss);

      const bolt = makeMesh(`grate_corner_bolt_${tag}`, boltGeo, matTrim);
      bolt.position.set(bx, L.basinTopY + 0.018 * S, bz);
      animGroup.add(bolt);
    }
  }
  bossGeo.dispose();
  boltGeo.dispose();

  // 2. Interior Catch Basin: Sump Water, Outflow Culvert Pipe, Debris Basket & Telemetry Probe
  const innerW = L.basinW - L.wallThick * 2 - 0.016 * S;
  const innerD = L.basinD - L.wallThick * 2 - 0.016 * S;
  const waterGeo = makeRoundedBox(innerW, 0.018 * S, innerD, 0.005 * S, 1, 2.4);
  const waterMesh = markNamedPart(makeMesh('grate_sump_water', waterGeo, matWater, false));
  waterMesh.position.set(0, L.basinFloorY + 0.012 * S, 0);
  animGroup.add(waterMesh);
  waterGeo.dispose();

  const rPipeOuter = 0.072 * S;
  const rPipeInner = 0.050 * S;
  const pipeLen = 0.075 * S;
  const pipeGeo = makeLatheProfile([
    [0, 0], [rPipeOuter * 1.14, 0], [rPipeOuter * 1.14, pipeLen * 0.28],
    [rPipeOuter, pipeLen * 0.34], [rPipeOuter, pipeLen],
    [rPipeInner, pipeLen], [rPipeInner, pipeLen * 0.24], [0, pipeLen * 0.24]
  ], 14, null, 35);
  const pipeMesh = markNamedPart(makeMesh('grate_outflow_pipe', pipeGeo, matIron));
  pipeMesh.rotation.x = Math.PI * 0.5;
  pipeMesh.position.set(0, L.basinFloorY + rPipeOuter + 0.018 * S, -innerD * 0.5 - 0.008 * S);
  animGroup.add(pipeMesh);
  pipeGeo.dispose();

  const trayW = innerW * 0.72;
  const trayD = innerD * 0.52;
  const trayY = L.basinFloorY + 0.095 * S;
  const trayFrameGeo = bakeConvexEdgeHighlight(makeRecessedPanel(trayW, 0.036 * S, trayD, 0.020 * S, 0.026 * S, 0.006 * S, { upAxis: '+y' }));
  const trayMesh = markNamedPart(makeMesh('grate_debris_tray', trayFrameGeo, matTrim));
  trayMesh.position.set(0, trayY, 0.04 * S);
  animGroup.add(trayMesh);
  trayFrameGeo.dispose();

  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.022 * S, trayD * 0.65, 0.004 * S, 1, 2.5));
  for (const sx of [-1, 1]) {
    const brk = makeMesh(`grate_tray_bracket_${sx > 0 ? 'l' : 'r'}`, bracketGeo, matIron);
    brk.position.set(sx * (innerW * 0.5 - 0.012 * S), trayY - 0.016 * S, 0.04 * S);
    animGroup.add(brk);
  }
  bracketGeo.dispose();

  const leafGeo = makeSmoothBlob(0.034 * S, { wSeg: 8, hSeg: 6, amp: 0.14, freq: 2.6, scaleX: 1.35, scaleY: 0.26, scaleZ: 0.85, seed: 19 });
  for (const [idx, lx, lz, ry] of [[1, -0.07, 0.02, 0.45], [2, 0.09, 0.06, -0.72]]) {
    const leaf = makeMesh(`grate_sump_leaf_${idx}`, leafGeo, matLeaf);
    leaf.position.set(lx * S, trayY + 0.004 * S, lz * S);
    leaf.rotation.set(0.06, ry, -0.04);
    animGroup.add(leaf);
  }
  leafGeo.dispose();

  const probeGeo = new THREE.CylinderGeometry(0.010 * S, 0.010 * S, L.recessDepth * 0.78, 8);
  const probeMesh = makeMesh('grate_sensor_probe', probeGeo, matTrim);
  probeMesh.position.set(-innerW * 0.5 + 0.028 * S, L.basinFloorY + L.recessDepth * 0.40, 0.05 * S);
  animGroup.add(probeMesh);
  probeGeo.dispose();

  const probeLedGeo = makeRoundedBox(0.028 * S, 0.022 * S, 0.028 * S, 0.006 * S, 1, 2.4);
  const probeLed = markNamedPart(makeMesh('grate_sensor_led', probeLedGeo, matGlow, false));
  probeLed.position.set(-innerW * 0.5 + 0.028 * S, L.basinFloorY + L.recessDepth * 0.80, 0.05 * S);
  animGroup.add(probeLed);
  probeLedGeo.dispose();

  // 3. Heavy Cast-Iron Seating Frame & Rear Barrel Hinges
  const frameRailW = L.grateW + 0.056 * S;
  const frameRailD = 0.028 * S;
  const frameFBGeo = bakeConvexEdgeHighlight(makeRoundedBox(frameRailW, L.frameH, frameRailD, 0.006 * S, 1, 2.5));
  const frameLRGeo = bakeConvexEdgeHighlight(makeRoundedBox(frameRailD, L.frameH - 0.002 * S, L.grateD - 0.002 * S, 0.006 * S, 1, 2.5));

  for (const sz of [-1, 1]) {
    const rail = makeMesh(`grate_frame_${sz > 0 ? 'front' : 'rear'}`, frameFBGeo, matIron);
    rail.position.set(0, L.basinTopY + L.frameH * 0.5, sz * (L.grateD * 0.5 + frameRailD * 0.5));
    animGroup.add(rail);
  }
  for (const sx of [-1, 1]) {
    const stile = makeMesh(`grate_frame_${sx > 0 ? 'l' : 'r'}`, frameLRGeo, matIron);
    stile.position.set(sx * (L.grateW * 0.5 + frameRailD * 0.5), L.basinTopY + L.frameH * 0.5, 0);
    animGroup.add(stile);
  }
  frameFBGeo.dispose();
  frameLRGeo.dispose();

  const rHinge = 0.017 * S;
  const hingeGeo = new THREE.CylinderGeometry(rHinge, rHinge, 0.068 * S, 10);
  hingeGeo.rotateZ(Math.PI * 0.5);
  for (const sx of [-1, 1]) {
    const knuckle = makeMesh(`grate_hinge_${sx > 0 ? 'l' : 'r'}`, hingeGeo, matTrim);
    knuckle.position.set(sx * (L.grateW * 0.34), L.lidHingeY, L.lidHingeZ);
    animGroup.add(knuckle);
  }
  hingeGeo.dispose();

  // Front Municipal Identification Stencil Decal
  const matFrontStencil = makeCanvasDecal('mat_grate_front_stencil', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#262B32';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E6B830';
    for (let x = -h; x < w + h; x += 36) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0);
      ctx2d.lineTo(x + 16, 0);
      ctx2d.lineTo(x - h + 16, h);
      ctx2d.lineTo(x - h, h);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#1E232A';
    ctx2d.fillRect(14, 14, w - 28, h - 28);
    ctx2d.strokeStyle = '#E6B830';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(16, 16, w - 32, h - 32);
    ctx2d.fillStyle = '#F5F7FA';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('DPW-04 · STORM DRAIN', w * 0.5, h * 0.52, w - 48);
  }, { width: 256, height: 80, roughness: 0.42, metalness: 0.15 });
  mountSurfaceDecal('grate_front_stencil', basinMesh, matFrontStencil, [L.basinW * 0.56, L.basinH * 0.44], {
    face: '+z',
    offsetUV: [0, 0.018 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 4. Hinged Cast-Iron Storm Grate Lid (Zeroed Rest Pose + Open Offset)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-82, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.32, 0, 0] });

  const lidRailD = 0.036 * S;
  const lidSpanZ = L.grateD - lidRailD * 2;
  const lidFBGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.grateW, L.lidThick, lidRailD, 0.006 * S, 1, 2.5));
  const lidLRGeo = bakeConvexEdgeHighlight(makeRoundedBox(lidRailD, L.lidThick - 0.002 * S, lidSpanZ, 0.006 * S, 1, 2.5));

  const lidRear = markNamedPart(makeMesh('grate_lid_rear_rail', lidFBGeo, matIron));
  lidRear.position.set(0, 0, lidRailD * 0.5);
  lidOffset.add(lidRear);

  const lidFront = markNamedPart(makeMesh('grate_lid_front_rail', lidFBGeo, matIron));
  lidFront.position.set(0, 0, L.grateD - lidRailD * 0.5);
  lidOffset.add(lidFront);

  for (const sx of [-1, 1]) {
    const stile = makeMesh(`grate_lid_stile_${sx > 0 ? 'l' : 'r'}`, lidLRGeo, matIron);
    stile.position.set(sx * (L.grateW * 0.5 - lidRailD * 0.5), 0, L.grateD * 0.5);
    lidOffset.add(stile);
  }
  lidFBGeo.dispose();
  lidLRGeo.dispose();

  // Longitudinal cast-iron drainage bars & thinner transverse tie-ribs (zero Z-fighting)
  const barGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, L.lidThick - 0.004 * S, lidSpanZ + 0.004 * S, 0.005 * S, 1, 2.4));
  const usableBarW = L.grateW - lidRailD * 2 - 0.044 * S;
  for (let i = 0; i < L.barCount; i++) {
    const u = L.barCount > 1 ? i / (L.barCount - 1) - 0.5 : 0;
    const bar = makeMesh(`grate_lid_bar_${i + 1}`, barGeo, matIron);
    bar.position.set(u * usableBarW, 0, L.grateD * 0.5);
    lidOffset.add(bar);
  }
  barGeo.dispose();

  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.grateW - lidRailD * 2 + 0.004 * S, L.lidThick - 0.010 * S, 0.018 * S, 0.004 * S, 1, 2.4));
  for (const [rIdx, zFrac] of [[1, 0.34], [2, 0.66]]) {
    const rib = makeMesh(`grate_lid_rib_${rIdx}`, ribGeo, matIron);
    rib.position.set(0, -0.001 * S, L.grateD * zFrac);
    lidOffset.add(rib);
  }
  ribGeo.dispose();

  // Front Pry-Latch Affordance, Reflector Strip & 1.5x Domed Corner Rivets
  const latchBaseGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.055 * S, 0.016 * S], [0.055 * S, 0.016 * S], [0.044 * S, -0.020 * S], [-0.044 * S, -0.020 * S]],
    0.024 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 }
  ));
  const latchBase = markNamedPart(makeMesh('grate_lid_latch', latchBaseGeo, matTrim));
  latchBase.position.set(0, 0.002 * S, L.grateD + 0.004 * S);
  lidOffset.add(latchBase);
  latchBaseGeo.dispose();

  const reflectorGeo = makeRoundedBox(0.064 * S, 0.010 * S, 0.010 * S, 0.003 * S, 1, 2.4);
  const reflector = markNamedPart(makeMesh('grate_lid_reflector', reflectorGeo, matGlow, false));
  reflector.position.set(0, 0.004 * S, L.grateD + 0.017 * S);
  lidOffset.add(reflector);
  reflectorGeo.dispose();

  const rRivet = 0.011 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);
  for (const sx of [-1, 1]) {
    for (const [rTag, rz] of [['b', lidRailD * 0.5], ['f', L.grateD - lidRailD * 0.5]]) {
      const rv = makeMesh(`grate_lid_rivet_${sx > 0 ? 'l' : 'r'}_${rTag}`, rivetGeo, matTrim);
      rv.position.set(sx * (L.grateW * 0.5 - 0.020 * S), L.lidThick * 0.5, rz);
      lidOffset.add(rv);
    }
  }
  rivetGeo.dispose();

  // 5. Optional Raised Concrete Curbstone Throat Hood, Back Inspection Hatch & Curb Beacon
  if (hasCurbHood) {
    const hoodTotalH = L.basinTopY + L.hoodH;
    const hoodGeo = makeRecessedPanel(L.hoodW, hoodTotalH, L.hoodD, 0.055 * S, 0.058 * S, 0.014 * S, { face: '+z' });
    const hoodMesh = markNamedPart(makeMesh('grate_curb_hood', hoodGeo, matConcrete));
    hoodMesh.position.set(0, hoodTotalH * 0.5, L.hoodCenterZ);
    animGroup.add(hoodMesh);
    hoodGeo.dispose();

    const guardGeo = new THREE.CylinderGeometry(0.009 * S, 0.009 * S, L.hoodH * 0.72, 8);
    for (const [gIdx, gx] of [[1, -0.22], [2, 0], [3, 0.22]]) {
      const guard = makeMesh(`grate_throat_guard_${gIdx}`, guardGeo, matIron);
      guard.position.set(gx * L.hoodW, L.basinTopY + L.hoodH * 0.36, L.hoodFrontZ - 0.022 * S);
      animGroup.add(guard);
    }
    guardGeo.dispose();

    // Back-3/4 Polish: Cast-iron rear inspection hatch & 4 oversized bolts
    const backPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hoodW * 0.42, L.hoodH * 0.76, 0.020 * S, 0.006 * S, 1, 2.5));
    const backPlate = markNamedPart(makeMesh('grate_rear_hatch', backPlateGeo, matIron));
    backPlate.position.set(-L.hoodW * 0.12, L.basinTopY + L.hoodH * 0.36, L.hoodCenterZ - L.hoodD * 0.5 - 0.006 * S);
    animGroup.add(backPlate);
    backPlateGeo.dispose();

    const rBackBolt = 0.010 * S;
    const backBoltGeo = new THREE.CylinderGeometry(rBackBolt, rBackBolt, 0.014 * S, 6);
    backBoltGeo.rotateX(Math.PI * 0.5);
    for (const sx of [-1, 1]) {
      for (const sy of [-1, 1]) {
        const bb = makeMesh(`grate_rear_bolt_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, backBoltGeo, matTrim);
        bb.position.set(
          -L.hoodW * 0.12 + sx * (L.hoodW * 0.16),
          L.basinTopY + L.hoodH * 0.36 + sy * (L.hoodH * 0.24),
          L.hoodCenterZ - L.hoodD * 0.5 - 0.016 * S
        );
        animGroup.add(bb);
      }
    }
    backBoltGeo.dispose();

    // Asymmetric Curbside Telemetry Reflector Beacon (Right Corner)
    const beaconBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.078 * S, 0.068 * S, 0.010 * S, 1, 2.5));
    const beaconBase = markNamedPart(makeMesh('grate_curb_beacon_base', beaconBaseGeo, matTrim));
    beaconBase.position.set(L.hoodW * 0.36, hoodTotalH + 0.036 * S, L.hoodCenterZ);
    animGroup.add(beaconBase);
    beaconBaseGeo.dispose();

    const rBeacon = 0.022 * S;
    const beaconLensGeo = new THREE.CylinderGeometry(rBeacon, rBeacon * 1.12, 0.026 * S, 10);
    const beaconLens = markNamedPart(makeMesh('grate_curb_beacon_lens', beaconLensGeo, matGlow, false));
    beaconLens.position.set(L.hoodW * 0.36, hoodTotalH + 0.086 * S, L.hoodCenterZ);
    animGroup.add(beaconLens);
    beaconLensGeo.dispose();

    // Top-Down Polish: Municipal "NO DUMPING" Curb Plaque Decal
    const matCurbDecal = makeCanvasDecal('mat_grate_curb_plaque', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#2B313B';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#B8C4D0';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);
      ctx2d.fillStyle = '#E6B830';
      ctx2d.font = 'bold 26px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('DRAINS TO WATERWAY', w * 0.5, h * 0.52, w - 32);
    }, { width: 256, height: 64, roughness: 0.38, metalness: 0.22 });
    mountSurfaceDecal('grate_curb_plaque', hoodMesh, matCurbDecal, [L.hoodW * 0.52, L.hoodD * 0.58], {
      face: '+y',
      offsetUV: [-L.hoodW * 0.10, 0],
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  // 6. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.basinFloorY + 0.055 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidThick * 0.5 + 0.006 * S, L.grateD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.basinW * 0.5 - 0.07 * S, L.basinTopY + 0.006 * S, L.basinD * 0.5 - 0.07 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_grate_basin',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lidOffset, {
    name: 'col_grate_lid',
    type: 'box',
    parentNode: lidOffset,
    layer: 'mechanism'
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