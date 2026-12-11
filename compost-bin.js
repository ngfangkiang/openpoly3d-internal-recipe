// Asset: compost_bin | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Stylized cedar & recycled-polymer backyard compost bin with hollow cavity, vaulted lid,
// bottom harvest hatch, interior organic mound, rear drainage tap, and optional side tool rack.

export const meta = {
  id: 'compost_bin',
  name: 'Stylized Compost Bin',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.68,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'crafting_station', 'customizable_colorway'],
  sceneTags: ['compost', 'garden', 'crafting', 'eco', 'outdoor', 'bin', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside hollow compost cavity for organic scraps, fertilizer pickups, or steam VFX',
    top_stack: 'Top center of closed compost lid for stacking pots, watering cans, or garden tools',
    slot_1: 'Right-side utility hook for hanging a bucket, shears, or seed pouch'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cedar_garden',
      options: ['cedar_garden', 'eco_polymer', 'charred_cedar']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    binWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.86,
      min: 0.68,
      max: 1.08,
      step: 0.04
    },
    hasSideToolRack: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Cedar Garden Composter',
      values: { colorway: 'cedar_garden', accentColor: '', binWidth: 0.86, hasSideToolRack: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Patio Bin',
      values: { colorway: 'eco_polymer', accentColor: '', binWidth: 0.68, hasSideToolRack: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Estate Composter',
      values: { colorway: 'cedar_garden', accentColor: '', binWidth: 1.08, hasSideToolRack: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Eco-Sensor Night Bin',
      values: { colorway: 'eco_polymer', accentColor: '#00E5FF', binWidth: 0.90, hasSideToolRack: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Charred Cedar Bin',
      values: { colorway: 'charred_cedar', accentColor: '#FF9E2C', binWidth: 1.00, hasSideToolRack: false, openAmount: 0.3, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'wooden_watering_can',
    'garden_wheelbarrow',
    'raised_planter_bed',
    'fertilizer_sack_bundle'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeVaultedChestBox, makeBeveledExtrude,
    makeSmoothBlob, makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cedar_garden', 'eco_polymer', 'charred_cedar'], 'cedar_garden');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const binWidth = clamp(options.binWidth, 0.68, 1.08, 0.86);
  const hasSideToolRack = options.hasSideToolRack !== undefined ? Boolean(options.hasSideToolRack) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, binWidth, hasSideToolRack, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway,
    roleHint: 'cozy_artisan_wood'
  });

  const PALETTES = {
    cedar_garden: {
      body: '#9C6B3F',
      slat: '#84562F',
      lid: '#3B8C5A',
      iron: '#3A414A',
      brass: '#D4A24C',
      soil: '#4B3322',
      leaf: '#56A846',
      scrap: '#E87A35',
      beacon: '#FF9E2C'
    },
    eco_polymer: {
      body: '#3B8C5A',
      slat: '#2E6F40',
      lid: '#2A5C39',
      iron: '#323942',
      brass: '#D4A24C',
      soil: '#422B1D',
      leaf: '#6AC458',
      scrap: '#E05A47',
      beacon: '#00E5FF'
    },
    charred_cedar: {
      body: '#6E4726',
      slat: '#58361B',
      lid: '#495446',
      iron: '#7F8C9B',
      brass: '#D4A24C',
      soil: '#3A2518',
      leaf: '#56A846',
      scrap: '#E6A23C',
      beacon: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.cedar_garden;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const S = scaleVal;
  const baseW = binWidth * S;
  const baseH = 0.72 * S;
  const baseD = 0.68 * S;
  const footH = 0.052 * S;
  const wallT = 0.055 * S;
  const cavityD = baseH * 0.76;
  const lidH = 0.11 * S;
  const archH = 0.095 * S;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const hatchW = Math.min(baseW * 0.56, 0.48 * S);
  const hatchH = 0.22 * S;
  const hatchY = footH + 0.055 * S + hatchH * 0.5;
  const hatchHingeY = hatchY + hatchH * 0.5;
  const rRiv = 0.011 * S;
  const rGauge = 0.068 * S;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.65, 2.4);

  const L = strictLayout({
    S, baseW, baseH, baseD, footH, wallT, cavityD,
    lidH, archH, lidHingeY, lidHingeZ,
    hatchW, hatchH, hatchY, hatchHingeY,
    rRiv, rGauge, smooth, hasSideToolRack
  });

  const isWood = colorway !== 'eco_polymer';
  const matBody = makeMat('mat_bin_body', isWood ? 'wood_natural' : 'primary_surface', {
    color: pal.body,
    roughness: isWood ? 0.74 : 0.48,
    metalness: 0.03,
    microTexture: true,
    microKind: isWood ? 'wood' : 'panel_lines',
    weathering: 'subtle'
  });
  const matSlat = makeMat('mat_bin_slat', isWood ? 'wood_natural' : 'secondary_trim', {
    color: pal.slat,
    roughness: isWood ? 0.78 : 0.52,
    metalness: 0.02,
    microTexture: true,
    microKind: isWood ? 'wood' : 'rubber'
  });
  const matLid = makeMat('mat_bin_lid', 'secondary_trim', {
    color: pal.lid,
    roughness: 0.46,
    metalness: 0.04,
    weathering: 'subtle'
  });
  const matIron = makeMat('mat_bin_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.32,
    metalness: 0.54,
    hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_bin_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.25,
    metalness: 0.56,
    hdrMetalness: 0.92
  });
  const matSoil = makeMat('mat_compost_soil', 'stone_mineral', {
    color: pal.soil,
    roughness: 0.90,
    metalness: 0.01,
    microTexture: true,
    microKind: 'cork'
  });
  const matLeaf = makeMat('mat_compost_leaf', 'cloth_accent', {
    color: pal.leaf,
    roughness: 0.50,
    metalness: 0.02
  });
  const matScrap = makeMat('mat_compost_scrap', 'organic_skin', {
    color: pal.scrap,
    roughness: 0.42,
    metalness: 0.04
  });
  const matToolWood = makeMat('mat_tool_wood', 'wood_natural', {
    color: '#A87444',
    roughness: 0.72,
    metalness: 0.02
  });
  const matSteel = makeMat('mat_tool_steel', 'metal_hardware', {
    color: '#B8C4D0',
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matBeacon = makeMat('mat_eco_beacon', 'emissive_core', {
    color: beaconHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: beaconHex,
    emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: beaconHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: beaconHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matBadgeDecal = makeCanvasDecal('mat_compost_badge_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#2B4C35';
    ctx2d.beginPath();
    ctx2d.roundRect(6, 6, w - 12, h - 12, 18);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.stroke();

    ctx2d.fillStyle = '#6AD45C';
    ctx2d.beginPath();
    ctx2d.ellipse(w * 0.20, h * 0.50, 22, 13, -0.55, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.beginPath();
    ctx2d.ellipse(w * 0.27, h * 0.54, 18, 10, 0.55, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('COMPOST', w * 0.37, h * 0.52, w * 0.56);
  }, { width: 256, height: 112, roughness: 0.36, metalness: 0.12 });

  const matThermoDial = makeCanvasDecal('mat_thermo_dial_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.46;
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.lineWidth = 10;
    ctx2d.strokeStyle = '#56A846';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.78, Math.PI * 0.78, Math.PI * 1.35);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#FF9E2C';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.78, Math.PI * 1.35, Math.PI * 1.85);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.78, Math.PI * 1.85, Math.PI * 2.22);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#2E333B';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + r * 0.54, cy - r * 0.36);
    ctx2d.stroke();

    ctx2d.fillStyle = '#D4A24C';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 10, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.fillStyle = '#3A414A';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ACTIVE', cx, cy + r * 0.44, r * 1.2);
  }, {
    width: 256,
    height: 256,
    clipCircle: true,
    roughness: 0.22,
    metalness: 0.05,
    dayEmissive: '#000000',
    dayEmissiveIntensity: 0.0,
    nightEmissive: '#FFE8B6',
    nightEmissiveIntensity: 0.42
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cedar_garden;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_bin_body) matByName.mat_bin_body.color.set(p.body);
    if (matByName.mat_bin_slat) matByName.mat_bin_slat.color.set(p.slat);
    if (matByName.mat_bin_lid) matByName.mat_bin_lid.color.set(p.lid);
    if (matByName.mat_bin_iron) matByName.mat_bin_iron.color.set(p.iron);
    if (matByName.mat_bin_brass) matByName.mat_bin_brass.color.set(p.brass);
    if (matByName.mat_compost_soil) matByName.mat_compost_soil.color.set(p.soil);
    if (matByName.mat_compost_leaf) matByName.mat_compost_leaf.color.set(p.leaf);
    if (matByName.mat_compost_scrap) matByName.mat_compost_scrap.color.set(p.scrap);
    if (matByName.mat_eco_beacon) {
      matByName.mat_eco_beacon.color.set(bHex);
      setDayEmissive(matByName.mat_eco_beacon, bHex, 0.16);
      setNightEmissive(matByName.mat_eco_beacon, bHex, 1.45);
    }
    if (matByName.mat_thermo_dial_decal) {
      setDayEmissive(matByName.mat_thermo_dial_decal, '#000000', 0.0);
      setNightEmissive(matByName.mat_thermo_dial_decal, '#FFE8B6', 0.42);
    }
  });

  // 1. Primary Hollow Bin Tub (native upward-opening cavity)
  const bodyGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallT, L.cavityD, 0.016 * S, { upAxis: '+y' });
  const bodyMesh = markNamedPart(makeMesh('compost_body', bodyGeo, matBody));
  bodyMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // 2. Raised Corner Feet, Vertical Corner Iron Posts & Domed Brass Rivets
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, L.footH + 0.012 * S, 0.115 * S, 0.014 * S, 2, L.smooth));
  const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, L.baseH + 0.018 * S, 0.058 * S, 0.012 * S, 2, L.smooth));
  const rivetGeo = new THREE.SphereGeometry(L.rRiv, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const sideTag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`bin_foot_${sideTag}`, footGeo, matIron);
      foot.position.set(sx * (L.baseW * 0.5 - 0.052 * S), L.footH * 0.5 + 0.004 * S, sz * (L.baseD * 0.5 - 0.052 * S));
      animGroup.add(foot);

      const post = makeMesh(`bin_corner_post_${sideTag}`, postGeo, matIron);
      post.position.set(sx * (L.baseW * 0.5 - 0.012 * S), L.footH + L.baseH * 0.5, sz * (L.baseD * 0.5 - 0.012 * S));
      animGroup.add(post);

      for (const [rIdx, ryFrac] of [0.16, 0.84].entries()) {
        const riv = makeMesh(`bin_rivet_${sideTag}_${rIdx + 1}`, rivetGeo, matBrass);
        riv.position.set(sx * (L.baseW * 0.5 - 0.010 * S), L.footH + L.baseH * ryFrac, sz * (L.baseD * 0.5 + 0.018 * S));
        animGroup.add(riv);
      }
    }
  }
  footGeo.dispose();
  postGeo.dispose();
  rivetGeo.dispose();

  // 3. Sculpted Ventilation Slats (Left, Right, Back & Upper Front)
  const slatSpanX = L.baseW - 0.105 * S;
  const slatSpanZ = L.baseD - 0.105 * S;
  const slatThick = 0.022 * S;
  const slatH = 0.072 * S;
  const slatBackGeo = makeRoundedBox(slatSpanX, slatH, slatThick, 0.009 * S, 1, L.smooth);
  const slatSideGeo = makeRoundedBox(slatThick, slatH, slatSpanZ, 0.009 * S, 1, L.smooth);

  const slatFracs = [0.18, 0.40, 0.62, 0.84];
  for (const [idx, yFrac] of slatFracs.entries()) {
    const yPos = L.footH + L.baseH * yFrac;
    const tiltZ = (rand() - 0.5) * 0.016;

    const backSlat = makeMesh(`bin_slat_back_${idx + 1}`, slatBackGeo, matSlat);
    backSlat.position.set(0, yPos, -(L.baseD * 0.5 + 0.004 * S));
    backSlat.rotation.z = tiltZ;
    animGroup.add(backSlat);

    for (const sx of [-1, 1]) {
      const sideSlat = makeMesh(`bin_slat_${sx > 0 ? 'l' : 'r'}_${idx + 1}`, slatSideGeo, matSlat);
      sideSlat.position.set(sx * (L.baseW * 0.5 + 0.004 * S), yPos, 0);
      sideSlat.rotation.x = -tiltZ;
      animGroup.add(sideSlat);
    }

    if (idx === 3) {
      const frontTopSlat = makeMesh('bin_slat_front_top', slatBackGeo, matSlat);
      frontTopSlat.position.set(0, yPos, L.baseD * 0.5 + 0.004 * S);
      animGroup.add(frontTopSlat);
    }
  }
  slatBackGeo.dispose();
  slatSideGeo.dispose();

  // 4. Front Eco Badge Decal (unobstructed middle-upper +Z face)
  mountSurfaceDecal('compost_front_badge', bodyMesh, matBadgeDecal, [Math.min(L.baseW * 0.46, 0.36 * S), 0.145 * S], {
    face: '+z',
    offsetUV: [0, 0.095 * S],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  // 5. Lower Front Harvest Chute & Hinged Harvest Hatch (hatch_pivot)
  const chuteFrameGeo = makeRecessedPanel(L.hatchW + 0.06 * S, L.hatchH + 0.05 * S, 0.044 * S, 0.028 * S, 0.030 * S, 0.008 * S, { upAxis: '+z' });
  const chuteFrame = markNamedPart(makeMesh('harvest_chute_frame', chuteFrameGeo, matIron));
  chuteFrame.position.set(0, L.hatchY, L.baseD * 0.5 + 0.012 * S);
  animGroup.add(chuteFrame);
  chuteFrameGeo.dispose();

  const chuteSoilGeo = makeSmoothBlob(L.hatchW * 0.34, {
    wSeg: 10, hSeg: 8, amp: 0.10, freq: 3.2, scaleX: 1.15, scaleY: 0.56, scaleZ: 0.30, seed: 19
  });
  const chuteSoil = makeMesh('harvest_chute_soil', chuteSoilGeo, matSoil);
  chuteSoil.position.set(0, L.hatchY - L.hatchH * 0.14, L.baseD * 0.5 + 0.008 * S);
  animGroup.add(chuteSoil);
  chuteSoilGeo.dispose();

  const hatchPivot = markNamedPart(mountPivotAtLocal('hatch_pivot', animGroup, [0, L.hatchHingeY, L.baseD * 0.5 + 0.036 * S], {
    role: 'hatch_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-85, 0] },
    defaultOpenRatio: openAmount * 0.55
  }));
  const hatchOffset = makeOffsetGroup(hatchPivot, 'hatch_open_offset', { rot: [-openAmount * 0.82, 0, 0] });

  const hatchDoorGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hatchW, L.hatchH, 0.028 * S, 0.009 * S, 2, L.smooth));
  const hatchDoor = markNamedPart(makeMesh('harvest_hatch_door', hatchDoorGeo, matLid));
  hatchDoor.position.set(0, -L.hatchH * 0.5, 0.006 * S);
  hatchOffset.add(hatchDoor);
  hatchDoorGeo.dispose();

  const hatchHandleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.024 * S, 0.032 * S, 0.009 * S, 1, L.smooth));
  const hatchHandle = makeMesh('harvest_hatch_handle', hatchHandleGeo, matBrass);
  hatchHandle.position.set(0, -L.hatchH * 0.72, 0.026 * S);
  hatchOffset.add(hatchHandle);
  hatchHandleGeo.dispose();

  // 6. Back-3/4 Polish: Rear Compost-Tea Drainage Tap & Twin Rear Hinge Knuckles
  const tapSpoutGeo = makeLatheProfile(
    [[0, 0], [0.026 * S, 0], [0.024 * S, 0.035 * S], [0.016 * S, 0.045 * S], [0.015 * S, 0.088 * S], [0, 0.088 * S]],
    10
  );
  const tapSpout = markNamedPart(makeMesh('rear_drain_tap', tapSpoutGeo, matBrass));
  tapSpout.rotation.x = -Math.PI * 0.5;
  tapSpout.position.set(L.baseW * 0.24, L.footH + 0.095 * S, -(L.baseD * 0.5 - 0.010 * S));
  animGroup.add(tapSpout);
  tapSpoutGeo.dispose();

  const tapValveGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.016 * S, 0.020 * S, 0.005 * S, 1, L.smooth));
  const tapValve = makeMesh('rear_drain_valve', tapValveGeo, matIron);
  tapValve.position.set(L.baseW * 0.24, L.footH + 0.122 * S, -(L.baseD * 0.5 + 0.046 * S));
  animGroup.add(tapValve);
  tapValveGeo.dispose();

  const knuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.044 * S, 0.036 * S, 0.010 * S, 1, L.smooth));
  for (const [kIdx, kx] of [-L.baseW * 0.30, L.baseW * 0.30].entries()) {
    const knuckle = makeMesh(`rear_hinge_knuckle_${kIdx + 1}`, knuckleGeo, matIron);
    knuckle.position.set(kx, L.lidHingeY - 0.010 * S, L.lidHingeZ - 0.008 * S);
    animGroup.add(knuckle);
  }
  knuckleGeo.dispose();

  // 7. Right-Side Utility Hook (for slot_1 socket)
  const hookBase = makeMesh('side_hook_plate', makeRoundedBox(0.020 * S, 0.068 * S, 0.048 * S, 0.007 * S, 1, L.smooth), matIron);
  hookBase.position.set(-(L.baseW * 0.5 + 0.006 * S), L.footH + L.baseH * 0.56, 0);
  animGroup.add(hookBase);
  makeStrutBetween(
    'side_hook_peg',
    [-(L.baseW * 0.5), L.footH + L.baseH * 0.55, 0],
    [-(L.baseW * 0.5 + 0.052 * S), L.footH + L.baseH * 0.58, 0],
    [0.010 * S, 0.008 * S],
    matBrass,
    { embedA: 0.015 * S, parent: animGroup }
  );

  // 8. Interior Rich Compost Mound & Stylized Organic Scraps
  const moundGeo = makeSmoothBlob(Math.min(L.baseW, L.baseD) * 0.34, {
    wSeg: 14, hSeg: 10, amp: 0.11, freq: 3.1,
    scaleX: (L.baseW / L.baseD) * 1.04, scaleY: 0.44, scaleZ: 0.96, seed: 42
  });
  const moundMesh = markNamedPart(makeMesh('compost_soil_mound', moundGeo, matSoil));
  moundMesh.position.set(0, L.footH + L.baseH * 0.64, 0);
  animGroup.add(moundMesh);
  moundGeo.dispose();

  const leafGeo = makeBeveledExtrude(
    [[0, -0.055 * S], [0.042 * S, -0.015 * S], [0.036 * S, 0.045 * S], [0, 0.085 * S], [-0.036 * S, 0.045 * S], [-0.042 * S, -0.015 * S]],
    0.012 * S, 0.004 * S, { axis: 'y', cornerRadius: 0.010 * S, bevelSegments: 1 }
  );
  const leafSpots = [
    [-0.14 * S, L.footH + L.baseH * 0.77, 0.08 * S, 0.25, 0.6, -0.18],
    [0.12 * S, L.footH + L.baseH * 0.78, -0.07 * S, -0.20, 2.2, 0.22],
    [0.02 * S, L.footH + L.baseH * 0.80, 0.11 * S, 0.15, -0.8, 0.12]
  ];
  for (const [li, [lx, ly, lz, rx, ry, rz]] of leafSpots.entries()) {
    const leaf = makeMesh(`compost_leaf_${li + 1}`, leafGeo, matLeaf);
    leaf.position.set(lx, ly, lz);
    leaf.rotation.set(rx, ry, rz);
    animGroup.add(leaf);
  }
  leafGeo.dispose();

  const scrapGeo = makeSmoothBlob(0.048 * S, { wSeg: 10, hSeg: 8, amp: 0.08, freq: 2.5, scaleX: 1.25, scaleY: 0.78, scaleZ: 0.88, seed: 11 });
  const scrap1 = makeMesh('compost_organic_scrap_1', scrapGeo, matScrap);
  scrap1.position.set(-0.06 * S, L.footH + L.baseH * 0.78, -0.08 * S);
  scrap1.rotation.set(0.3, 0.8, -0.2);
  animGroup.add(scrap1);
  const scrap2 = makeMesh('compost_organic_scrap_2', scrapGeo, matScrap);
  scrap2.position.set(0.14 * S, L.footH + L.baseH * 0.76, 0.06 * S);
  scrap2.rotation.set(-0.2, 1.9, 0.4);
  animGroup.add(scrap2);
  scrapGeo.dispose();

  // 9. Hinged Hollow Vaulted Top Lid (lid_pivot -> lid_open_offset)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-100, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.42, 0, 0] });

  const lidW = L.baseW + 0.042 * S;
  const lidD = L.baseD + 0.042 * S;
  const lidGeo = makeVaultedChestBox(lidW, lidW * 0.96, L.lidH, lidD, lidD * 0.96, L.archH, {
    hollow: true,
    wallThickness: 0.034 * S
  });
  const lidMesh = markNamedPart(makeMesh('compost_lid', lidGeo, matLid));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const lidBandGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.058 * S, 0.056 * S, L.lidH + 0.016 * S, lidD + 0.020 * S, lidD * 0.96 + 0.020 * S, L.archH + 0.014 * S,
    { hollow: true, wallThickness: 0.024 * S }
  ));
  for (const [bIdx, bx] of [-L.baseW * 0.30, L.baseW * 0.30].entries()) {
    const band = makeMesh(`lid_strap_band_${bIdx + 1}`, lidBandGeo, matIron);
    band.position.set(bx, L.lidH * 0.5, L.baseD * 0.5);
    lidOffset.add(band);
  }
  lidBandGeo.dispose();

  const lidHandleBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.028 * S, 0.032 * S, 0.011 * S, 2, L.smooth));
  const lidHandleBar = markNamedPart(makeMesh('lid_front_handle', lidHandleBarGeo, matBrass));
  lidHandleBar.position.set(0, L.lidH * 0.45, L.baseD + 0.054 * S);
  lidOffset.add(lidHandleBar);
  lidHandleBarGeo.dispose();

  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `lid_handle_post_${sx > 0 ? 'l' : 'r'}`,
      [sx * 0.085 * S, L.lidH * 0.45, L.baseD + 0.012 * S],
      [sx * 0.085 * S, L.lidH * 0.45, L.baseD + 0.054 * S],
      0.011 * S,
      matIron,
      { embedA: 0.014 * S, embedB: 0.010 * S, parent: lidOffset }
    );
  }

  // Solar Eco-Status Beacon on Top-Front Lid Crest (localized <= 10% emissive accent)
  const beaconBaseGeo = makeLatheProfile(
    [[0, 0], [0.042 * S, 0], [0.038 * S, 0.018 * S], [0.028 * S, 0.024 * S], [0, 0.024 * S]],
    12
  );
  const beaconBase = makeMesh('lid_eco_beacon_base', beaconBaseGeo, matIron);
  beaconBase.position.set(L.baseW * 0.22, L.lidH + L.archH * 0.66, L.baseD * 0.78);
  lidOffset.add(beaconBase);
  beaconBaseGeo.dispose();

  const beaconGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 1)));
  const beaconGem = markNamedPart(makeMesh('lid_eco_beacon_gem', beaconGemGeo, matBeacon, false));
  beaconGem.position.set(L.baseW * 0.22, L.lidH + L.archH * 0.66 + 0.026 * S, L.baseD * 0.78);
  lidOffset.add(beaconGem);
  beaconGemGeo.dispose();

  // 10. Optional Asymmetric Side Tool Rack, Hanging Garden Trowel & Soil Thermometer (+X side)
  if (L.hasSideToolRack) {
    const sideX = L.baseW * 0.5;
    const rackRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.032 * S, L.baseD * 0.66, 0.008 * S, 1, L.smooth));
    const rackRail = markNamedPart(makeMesh('side_tool_rack_rail', rackRailGeo, matIron));
    rackRail.position.set(sideX + 0.034 * S, L.footH + L.baseH * 0.72, 0);
    animGroup.add(rackRail);
    rackRailGeo.dispose();

    for (const [sIdx, sz] of [-L.baseD * 0.24, L.baseD * 0.24].entries()) {
      makeStrutBetween(
        `side_rack_bracket_${sIdx + 1}`,
        [sideX - 0.006 * S, L.footH + L.baseH * 0.72, sz],
        [sideX + 0.034 * S, L.footH + L.baseH * 0.72, sz],
        0.011 * S,
        matIron,
        { embedA: 0.016 * S, embedB: 0.010 * S, parent: animGroup }
      );
    }

    // Hanging Garden Hand Trowel
    const trowelZ = L.baseD * 0.14;
    const trowelX = sideX + 0.056 * S;
    const handleGeo = makeLatheProfile(
      [[0, 0], [0.016 * S, 0.006 * S], [0.021 * S, 0.045 * S], [0.017 * S, 0.115 * S], [0.013 * S, 0.138 * S], [0, 0.140 * S]],
      10
    );
    const trowelHandle = markNamedPart(makeMesh('garden_trowel_handle', handleGeo, matToolWood));
    trowelHandle.position.set(trowelX, L.footH + L.baseH * 0.56, trowelZ);
    animGroup.add(trowelHandle);
    handleGeo.dispose();

    const ferruleGeo = makeLatheProfile(
      [[0, 0], [0.015 * S, 0], [0.014 * S, 0.032 * S], [0, 0.032 * S]],
      8
    );
    const trowelFerrule = makeMesh('garden_trowel_ferrule', ferruleGeo, matBrass);
    trowelFerrule.position.set(trowelX, L.footH + L.baseH * 0.56 - 0.028 * S, trowelZ);
    animGroup.add(trowelFerrule);
    ferruleGeo.dispose();

    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[0, -0.155 * S], [0.042 * S, -0.085 * S], [0.038 * S, 0], [-0.038 * S, 0], [-0.042 * S, -0.085 * S]],
      0.012 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 1 }
    ));
    const trowelBlade = markNamedPart(makeMesh('garden_trowel_blade', bladeGeo, matSteel));
    trowelBlade.position.set(trowelX, L.footH + L.baseH * 0.56 - 0.022 * S, trowelZ);
    animGroup.add(trowelBlade);
    bladeGeo.dispose();

    makeStrutBetween(
      'trowel_hang_hook',
      [sideX + 0.034 * S, L.footH + L.baseH * 0.72, trowelZ],
      [trowelX, L.footH + L.baseH * 0.56 + 0.132 * S, trowelZ],
      0.007 * S,
      matBrass,
      { embedA: 0.010 * S, embedB: 0.010 * S, parent: animGroup }
    );

    // Circular Soil-Temperature Dial Thermometer (+X side)
    const thermoY = L.footH + L.baseH * 0.52;
    const thermoZ = -L.baseD * 0.16;
    const bezelGeo = makeLatheProfile(
      [
        [0, 0],
        [L.rGauge * 0.92, 0],
        [L.rGauge, 0.014 * S],
        [L.rGauge, 0.032 * S],
        [L.rGauge * 0.84, 0.038 * S],
        [0, 0.038 * S]
      ],
      16
    );
    const thermoBezel = markNamedPart(makeMesh('compost_thermometer_bezel', bezelGeo, matBrass));
    thermoBezel.rotation.z = -Math.PI * 0.5;
    thermoBezel.position.set(sideX + 0.004 * S, thermoY, thermoZ);
    animGroup.add(thermoBezel);
    bezelGeo.dispose();

    const dialSize = L.rGauge * 1.44;
    mountSurfaceDecal('compost_thermometer_dial', thermoBezel, matThermoDial, [dialSize, dialSize], {
      face: '+x',
      shape: 'circle',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  // 11. Hardware Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.footH + L.baseH * 0.72, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.archH, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [-(L.baseW * 0.5 + 0.048 * S), L.footH + L.baseH * 0.56, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['tool', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_compost_bin',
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