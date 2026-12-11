// Asset: urban_alley_dumpster | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Blueprint: Commercial alley dumpster with hollow recessed steel bin, fork pockets,
// swivel casters, hinged ribbed HDPE lid assembly, overflowing trash bags, and hazard decals.

export const meta = {
  id: 'urban_alley_dumpster',
  name: 'Urban Alley Dumpster',
  pack: 'destructible_debris',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.05,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'cover_prop', 'customizable_colorway'],
  sceneTags: ['urban', 'alley', 'dumpster', 'industrial', 'hazard', 'waste', 'container', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside hollow dumpster bin for hidden loot, trash props, or status VFX',
    top_stack: 'Top center of hinged lid for stacking cardboard boxes, raccoons, or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'municipal_green',
      options: ['municipal_green', 'hazard_blue', 'rust_industrial']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    binWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.56,
      min: 1.25,
      max: 1.95,
      step: 0.05
    },
    hasTrashBags: {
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
      label: 'Municipal Alley Dumpster',
      values: { colorway: 'municipal_green', accentColor: '', binWidth: 1.56, hasTrashBags: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Bin',
      values: { colorway: 'hazard_blue', accentColor: '', binWidth: 1.25, hasTrashBags: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Oversized Industrial Skip',
      values: { colorway: 'rust_industrial', accentColor: '', binWidth: 1.95, hasTrashBags: true, openAmount: 0.5, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Alley Hazard Bin',
      values: { colorway: 'hazard_blue', accentColor: '#FF9E2C', binWidth: 1.60, hasTrashBags: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Open Salvage Bin',
      values: { colorway: 'rust_industrial', accentColor: '#00E5FF', binWidth: 1.80, hasTrashBags: false, openAmount: 0.7, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'black_trash_bag_cluster',
    'wooden_shipping_pallet',
    'alley_traffic_cone',
    'metal_oil_drum'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    makeOffsetGroup, mountPivotAtLocal, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeSmoothBlob, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['municipal_green', 'hazard_blue', 'rust_industrial'], 'municipal_green');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const binWidth = clamp(options.binWidth, 1.25, 1.95, 1.56);
  const hasTrashBags = options.hasTrashBags !== undefined ? Boolean(options.hasTrashBags) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, binWidth, hasTrashBags, openAmount, nightMode, scale: scaleVal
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
    municipal_green: { body: '#2F644B', lid: '#2B3038', steel: '#9BA7B4', rubber: '#22262C', bag: '#272F3A', accent: '#FF9E2C' },
    hazard_blue:     { body: '#2D588A', lid: '#252B34', steel: '#A8B5C2', rubber: '#1F2329', bag: '#222A35', accent: '#F2C94C' },
    rust_industrial: { body: '#824B36', lid: '#322E2C', steel: '#7D858E', rubber: '#242426', bag: '#2E3238', accent: '#FF6B35' }
  };
  const pal = PALETTES[colorway] || PALETTES.municipal_green;
  const accentHex = resolveHex(accentColor, pal.accent);

  const S = scaleVal;
  const bodyW = binWidth * S;
  const bodyD = 1.00 * S;
  const bodyH = 0.94 * S;
  const wallT = 0.068 * S;
  const recessDepth = bodyH * 0.78;
  const rWheel = 0.056 * S;
  const wheelW = 0.044 * S;
  const casterH = 0.145 * S;
  const baseY = casterH;
  const rimY = baseY + bodyH;
  const cavityFloorY = rimY - recessDepth;
  const lidThick = 0.058 * S;
  const lidHingeY = rimY + 0.016 * S;
  const lidHingeZ = -bodyD * 0.5 - 0.016 * S;
  const rRod = 0.016 * S;
  const smooth = clamp(roleProfile.smoothness, 2.25, 2.65, 2.50);

  const L = strictLayout({
    S, bodyW, bodyD, bodyH, wallT, recessDepth,
    rWheel, wheelW, casterH, baseY, rimY, cavityFloorY,
    lidThick, lidHingeY, lidHingeZ, rRod, smooth
  });

  const matBody = makeMat('mat_dumpster_body', 'primary_surface', {
    color: pal.body, roughness: 0.56, metalness: 0.24, hdrMetalness: 0.46,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matLid = makeMat('mat_dumpster_lid', 'secondary_trim', {
    color: pal.lid, roughness: 0.80, metalness: 0.04,
    microTexture: true, microKind: 'rubber', weathering: 'subtle'
  });
  const matSteel = makeMat('mat_dumpster_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88,
    microTexture: true, microKind: 'metal', weathering: 'subtle'
  });
  const matRubber = makeMat('mat_dumpster_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'rubber', aoAxis: 'radial_y'
  });
  const matBag = makeMat('mat_trash_bag', 'cloth_accent', {
    color: pal.bag, roughness: 0.24, metalness: 0.06,
    clearcoat: 0.48, clearcoatRoughness: 0.20,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matCardboard = makeMat('mat_trash_cardboard', 'wood_natural', {
    color: '#B58858', roughness: 0.84, metalness: 0.02,
    microTexture: true, microKind: 'cloth'
  });
  const matHazard = makeMat('mat_dumpster_hazard', 'emissive_core', {
    color: accentHex, roughness: 0.16, metalness: 0.12,
    emissive: accentHex, emissiveIntensity: nightMode ? 1.35 : 0.14,
    dayEmissive: accentHex, dayEmissiveIntensity: 0.14,
    nightEmissive: accentHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.municipal_green;
    const aHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_dumpster_body) matByName.mat_dumpster_body.color.set(p.body);
    if (matByName.mat_dumpster_lid) matByName.mat_dumpster_lid.color.set(p.lid);
    if (matByName.mat_dumpster_steel) matByName.mat_dumpster_steel.color.set(p.steel);
    if (matByName.mat_dumpster_rubber) matByName.mat_dumpster_rubber.color.set(p.rubber);
    if (matByName.mat_trash_bag) matByName.mat_trash_bag.color.set(p.bag);
    if (matByName.mat_dumpster_hazard) {
      matByName.mat_dumpster_hazard.color.set(aHex);
      setDayEmissive(matByName.mat_dumpster_hazard, aHex, 0.14);
      setNightEmissive(matByName.mat_dumpster_hazard, aHex, 1.35);
    }
  });

  // 1. Primary hollow bin body (true upward recessed cavity)
  const bodyGeo = makeRecessedPanel(L.bodyW, L.bodyH, L.bodyD, L.wallT, L.recessDepth, 0.018 * S, { upAxis: '+y' });
  const bodyMesh = markNamedPart(makeMesh('dumpster_body', bodyGeo, matBody));
  bodyMesh.position.set(0, L.baseY + L.bodyH * 0.5, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // 2. Top perimeter rolled steel lip (4 non-overlapping bars)
  const rimH = 0.048 * S;
  const rimT = 0.056 * S;
  const rimYCenter = L.rimY - 0.014 * S;
  const rimFrontGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.046 * S, rimH, rimT, 0.012 * S, { segments: 2, smoothness: L.smooth }));
  const rimSideGeo = bakeConvexEdgeHighlight(makeRoundedBox(rimT, rimH, L.bodyD - rimT + 0.008 * S, 0.012 * S, { segments: 2, smoothness: L.smooth }));
  for (const sz of [-1, 1]) {
    const rail = makeMesh(`dumpster_rim_${sz > 0 ? 'f' : 'b'}`, rimFrontGeo, matBody);
    rail.position.set(0, rimYCenter, sz * (L.bodyD * 0.5 + 0.004 * S));
    animGroup.add(rail);
  }
  for (const sx of [-1, 1]) {
    const rail = makeMesh(`dumpster_rim_${sx > 0 ? 'l' : 'r'}`, rimSideGeo, matBody);
    rail.position.set(sx * (L.bodyW * 0.5 + 0.004 * S), rimYCenter, 0);
    animGroup.add(rail);
  }
  rimFrontGeo.dispose();
  rimSideGeo.dispose();

  // 3. Corner steel reinforcement posts, rivets, hazard markers, and vertical wall ribs
  const cornerH = L.bodyH - rimH - 0.016 * S;
  const cornerY = L.baseY + 0.016 * S + cornerH * 0.5;
  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, cornerH, 0.064 * S, 0.012 * S, { segments: 2, smoothness: L.smooth }));
  const hazardStripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.145 * S, 0.014 * S, 0.004 * S, { segments: 1, smoothness: 2.8 }));
  const rivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const post = makeMesh(`dumpster_corner_${tag}`, cornerGeo, matSteel);
      post.position.set(sx * (L.bodyW * 0.5 - 0.014 * S), cornerY, sz * (L.bodyD * 0.5 - 0.014 * S));
      animGroup.add(post);

      const hStrip = makeMesh(`dumpster_hazard_${tag}`, hazardStripGeo, matHazard, false);
      hStrip.position.set(sx * (L.bodyW * 0.5 - 0.014 * S), L.baseY + L.bodyH * 0.72, sz * (L.bodyD * 0.5 + 0.020 * S));
      animGroup.add(hStrip);

      const rivet = makeMesh(`dumpster_rivet_${tag}`, rivetGeo, matSteel);
      rivet.position.set(sx * (L.bodyW * 0.5 - 0.014 * S), L.baseY + L.bodyH * 0.22, sz * (L.bodyD * 0.5 + 0.018 * S));
      animGroup.add(rivet);
    }
  }
  cornerGeo.dispose();
  hazardStripGeo.dispose();
  rivetGeo.dispose();

  const wallRibH = L.bodyH - rimH - 0.05 * S;
  const wallRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, wallRibH, 0.028 * S, 0.008 * S, { segments: 1, smoothness: L.smooth }));
  for (const sz of [-1, 1]) {
    for (const sx of [-1, 1]) {
      const rib = makeMesh(`dumpster_rib_${sz > 0 ? 'f' : 'b'}_${sx > 0 ? 'l' : 'r'}`, wallRibGeo, matBody);
      rib.position.set(sx * L.bodyW * 0.34, L.baseY + 0.032 * S + wallRibH * 0.5, sz * (L.bodyD * 0.5 + 0.008 * S));
      animGroup.add(rib);
    }
  }
  wallRibGeo.dispose();

  // Horizontal lower kick-plate on front & back
  const kickGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW - 0.14 * S, 0.095 * S, 0.024 * S, 0.008 * S, { segments: 1, smoothness: L.smooth }));
  for (const sz of [-1, 1]) {
    const kick = makeMesh(`dumpster_kick_${sz > 0 ? 'f' : 'b'}`, kickGeo, matSteel);
    kick.position.set(0, L.baseY + 0.068 * S, sz * (L.bodyD * 0.5 + 0.006 * S));
    animGroup.add(kick);
  }
  kickGeo.dispose();

  // 4. Side forklift sleeve channels, deflection gussets, grab handles & drain bung
  const pocketW = 0.115 * S;
  const pocketH = 0.165 * S;
  const pocketD = L.bodyD * 0.62;
  const handlePts = [
    [0, 0.065 * S, -0.055 * S],
    [0.045 * S, 0.065 * S, -0.055 * S],
    [0.045 * S, 0.065 * S, 0.055 * S],
    [0, 0.065 * S, 0.055 * S]
  ];
  const sideHandleGeo = makeTaperedTube(handlePts, 0.011 * S, 10, 8, { profile: 'round' });

  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const pocketGeo = makeRecessedPanel(pocketW, pocketH, pocketD, 0.022 * S, 0.075 * S, 0.009 * S, {
      upAxis: sx > 0 ? '+x' : '-x'
    });
    const pocket = markNamedPart(makeMesh(`fork_pocket_${sideTag}`, pocketGeo, matSteel));
    pocket.position.set(sx * (L.bodyW * 0.5 + pocketW * 0.5 - 0.022 * S), L.baseY + L.bodyH * 0.44, 0);
    animGroup.add(pocket);
    pocketGeo.dispose();

    const hMesh = makeMesh(`side_handle_${sideTag}`, sideHandleGeo, matSteel);
    hMesh.position.set(sx * (L.bodyW * 0.5 - 0.008 * S), L.baseY + L.bodyH * 0.72, 0);
    if (sx < 0) hMesh.rotation.y = Math.PI;
    animGroup.add(hMesh);
  }
  sideHandleGeo.dispose();

  // Lower right-side drain plug (asymmetric industrial detail)
  const drainPlugGeo = makeLatheProfile([
    [0, 0], [0.024 * S, 0], [0.024 * S, 0.018 * S], [0.016 * S, 0.028 * S], [0, 0.028 * S]
  ], 10);
  const drainPlug = makeMesh('dumpster_drain_plug', drainPlugGeo, matRubber);
  drainPlug.rotation.z = Math.PI * 0.5;
  drainPlug.position.set(-L.bodyW * 0.5 + 0.004 * S, L.baseY + 0.075 * S, -L.bodyD * 0.28);
  animGroup.add(drainPlug);
  drainPlugGeo.dispose();

  // 5. Underside steel skid rails & 4 heavy-duty swivel caster wheels (touching y = 0)
  const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.036 * S, L.bodyD - 0.08 * S, 0.008 * S, { segments: 1, smoothness: L.smooth }));
  for (const sx of [-1, 1]) {
    const skid = makeMesh(`dumpster_skid_${sx > 0 ? 'l' : 'r'}`, skidGeo, matSteel);
    skid.position.set(sx * (L.bodyW * 0.5 - 0.14 * S), L.baseY - 0.008 * S, 0);
    animGroup.add(skid);
  }
  skidGeo.dispose();

  const casterYokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wheelW + 0.028 * S, L.baseY - L.rWheel + 0.014 * S, 0.078 * S, 0.008 * S, { segments: 1, smoothness: L.smooth }));
  const wheelProfile = [
    [0, -L.wheelW * 0.5],
    [L.rWheel * 0.84, -L.wheelW * 0.5],
    [L.rWheel, -L.wheelW * 0.34],
    [L.rWheel, L.wheelW * 0.34],
    [L.rWheel * 0.84, L.wheelW * 0.5],
    [0, L.wheelW * 0.5]
  ];
  const wheelGeo = makeLatheProfile(wheelProfile, 14);
  const hubGeo = makeLatheProfile([
    [0, -L.wheelW * 0.58], [L.rWheel * 0.42, -L.wheelW * 0.58],
    [L.rWheel * 0.42, L.wheelW * 0.58], [0, L.wheelW * 0.58]
  ], 10);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const cTag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const cx = sx * (L.bodyW * 0.5 - 0.14 * S);
      const cz = sz * (L.bodyD * 0.5 - 0.15 * S);

      const yoke = makeMesh(`caster_yoke_${cTag}`, casterYokeGeo, matSteel);
      yoke.position.set(cx, L.rWheel + (L.baseY - L.rWheel) * 0.5, cz);
      animGroup.add(yoke);

      const wheel = markNamedPart(makeMesh(`caster_wheel_${cTag}`, wheelGeo, matRubber));
      wheel.rotation.z = Math.PI * 0.5;
      wheel.position.set(cx, L.rWheel, cz);
      animGroup.add(wheel);

      const hub = makeMesh(`caster_hub_${cTag}`, hubGeo, matSteel);
      hub.rotation.z = Math.PI * 0.5;
      hub.position.set(cx, L.rWheel, cz);
      animGroup.add(hub);
    }
  }
  casterYokeGeo.dispose();
  wheelGeo.dispose();
  hubGeo.dispose();

  // 6. Front & back industrial stencil decals
  const matFrontDecal = makeCanvasDecal('mat_dumpster_front_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E232A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#F2C94C';
    ctx2d.fillRect(10, 10, w - 20, 36);
    ctx2d.fillStyle = '#1E232A';
    for (let x = -20; x < w; x += 38) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 10);
      ctx2d.lineTo(x + 18, 10);
      ctx2d.lineTo(x + 6, 46);
      ctx2d.lineTo(x - 12, 46);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.strokeStyle = '#F2C94C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F4F7FA';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('WASTE ONLY', w * 0.5, h * 0.48, w - 64);
    ctx2d.fillStyle = '#F2C94C';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.fillText('DO NOT BLOCK  •  UNIT D-042', w * 0.5, h * 0.76, w - 64);
  }, { width: 512, height: 256, roughness: 0.42, metalness: 0.10 });

  mountSurfaceDecal('dumpster_front_decal', bodyMesh, matFrontDecal, [L.bodyW * 0.48, L.bodyH * 0.38], {
    face: '+z',
    offsetUV: [0, 0.06 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const matBackDecal = makeCanvasDecal('mat_dumpster_back_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1D2228';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D5DEE6';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F4F7FA';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('METRO SANITATION', w * 0.5, h * 0.36, w - 36);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('MAX LOAD 1200 KG', w * 0.5, h * 0.68, w - 36);
  }, { width: 256, height: 128, roughness: 0.44, metalness: 0.12 });

  mountSurfaceDecal('dumpster_back_decal', bodyMesh, matBackDecal, [L.bodyW * 0.42, L.bodyH * 0.28], {
    face: '-z',
    offsetUV: [0, 0.08 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 7. Interior trash bags & cardboard parcel (strictly below closed lid rim)
  if (hasTrashBags) {
    const innerW = L.bodyW - L.wallT * 2.4;
    const innerD = L.bodyD - L.wallT * 2.4;
    const bagSpecs = [
      { id: '1', x: -innerW * 0.24, z: 0.04 * innerD, rBag: 0.22 * S, sy: 0.92, seed: 11 },
      { id: '2', x: 0.05 * innerW, z: -0.06 * innerD, rBag: 0.24 * S, sy: 0.96, seed: 23 },
      { id: '3', x: innerW * 0.26, z: 0.07 * innerD, rBag: 0.20 * S, sy: 0.88, seed: 37 }
    ];
    const knotGeo = makeLatheProfile([
      [0, 0], [0.032 * S, 0.012 * S], [0.018 * S, 0.036 * S], [0.044 * S, 0.072 * S], [0, 0.080 * S]
    ], 10);

    for (const b of bagSpecs) {
      const bagGeo = makeSmoothBlob(b.rBag, {
        wSeg: 12, hSeg: 9, amp: 0.11, freq: 2.8, scaleX: 1.08, scaleY: b.sy, scaleZ: 1.02, seed: b.seed
      });
      const bag = markNamedPart(makeMesh(`trash_bag_${b.id}`, bagGeo, matBag));
      const bagCenterY = Math.min(L.cavityFloorY + b.rBag * b.sy * 0.85 + 0.18 * S, L.rimY - b.rBag * b.sy - 0.085 * S);
      bag.position.set(b.x, bagCenterY, b.z);
      bag.rotation.set((rand() - 0.5) * 0.14, rand() * Math.PI, (rand() - 0.5) * 0.14);
      animGroup.add(bag);
      bagGeo.dispose();

      const knot = makeMesh(`trash_bag_knot_${b.id}`, knotGeo, matBag);
      knot.position.set(b.x, bagCenterY + b.rBag * b.sy * 0.82, b.z);
      knot.rotation.set((rand() - 0.5) * 0.25, rand() * Math.PI, (rand() - 0.5) * 0.25);
      animGroup.add(knot);
    }
    knotGeo.dispose();

    const parcelW = Math.min(0.36 * S, innerW * 0.30);
    const parcelH = 0.26 * S;
    const parcelD = Math.min(0.32 * S, innerD * 0.42);
    const parcelGeo = bakeConvexEdgeHighlight(makeRoundedBox(parcelW, parcelH, parcelD, 0.010 * S, { segments: 1, smoothness: 2.8 }));
    const parcel = markNamedPart(makeMesh('trash_cardboard_box', parcelGeo, matCardboard));
    parcel.position.set(-innerW * 0.22, L.cavityFloorY + parcelH * 0.5 + 0.22 * S, -innerD * 0.22);
    parcel.rotation.set(0.06, 0.28, -0.05);
    animGroup.add(parcel);
    parcelGeo.dispose();
  }

  // 8. Rear hinge rod & static knuckles mounted on upper rear rim
  const hingeRod = makeStrutBetween(
    'lid_hinge_rod',
    [-L.bodyW * 0.48, L.lidHingeY, L.lidHingeZ],
    [L.bodyW * 0.48, L.lidHingeY, L.lidHingeZ],
    L.rRod, matSteel, { embed: 0.012 * S, radialSeg: 10, parent: animGroup }
  );
  markNamedPart(hingeRod);

  const knuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.052 * S, 0.058 * S, 0.010 * S, { segments: 1, smoothness: L.smooth }));
  for (const [kIdx, kx] of [-L.bodyW * 0.38, 0, L.bodyW * 0.38].entries()) {
    const knuckle = makeMesh(`lid_hinge_knuckle_${kIdx + 1}`, knuckleGeo, matSteel);
    knuckle.position.set(kx, L.lidHingeY - 0.014 * S, L.lidHingeZ + 0.018 * S);
    animGroup.add(knuckle);
  }
  knuckleGeo.dispose();

  // 9. Hinged lid pivot (Zeroed Rest Pose; preview openAmount sunk into lidOffset)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-110, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.65, 0, 0] });

  // Twin sloped ribbed HDPE lid panels with front overhang lip
  const lidSpanD = L.bodyD + 0.052 * S;
  const halfLidW = (L.bodyW + 0.036 * S) * 0.5 - 0.010 * S;
  const lidProfile2D = [
    [0.008 * S, -0.012 * S],
    [lidSpanD, -0.022 * S],
    [lidSpanD + 0.026 * S, -0.048 * S],
    [lidSpanD + 0.026 * S, 0.006 * S],
    [lidSpanD * 0.88, L.lidThick * 0.72],
    [lidSpanD * 0.12, L.lidThick],
    [0.008 * S, L.lidThick * 0.82]
  ];
  const lidHalfGeo = makeBeveledExtrude(lidProfile2D, halfLidW, 0.012 * S, {
    axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2
  });
  const lidRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.024 * S, lidSpanD * 0.74, 0.008 * S, { segments: 1, smoothness: L.smooth }));
  const lidHandleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.026 * S, 0.044 * S, 0.008 * S, { segments: 1, smoothness: L.smooth }));
  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.024 * S, 0.14 * S, 0.006 * S, { segments: 1, smoothness: L.smooth }));

  let leftLidMesh = null;
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const panelX = sx * (halfLidW * 0.5 + 0.008 * S);
    const panel = markNamedPart(makeMesh(`dumpster_lid_${tag}`, lidHalfGeo, matLid));
    panel.position.set(panelX, 0, 0);
    lidOffset.add(panel);
    if (sx > 0) leftLidMesh = panel;

    for (const [rIdx, rxOff] of [-halfLidW * 0.28, 0, halfLidW * 0.28].entries()) {
      const rib = makeMesh(`lid_rib_${tag}_${rIdx + 1}`, lidRibGeo, matLid);
      rib.position.set(panelX + rxOff, L.lidThick * 0.88, lidSpanD * 0.48);
      lidOffset.add(rib);
    }

    const handle = makeMesh(`lid_handle_${tag}`, lidHandleGeo, matSteel);
    handle.position.set(panelX, -0.014 * S, lidSpanD + 0.022 * S);
    lidOffset.add(handle);

    const strap = makeMesh(`lid_strap_${tag}`, strapGeo, matSteel);
    strap.position.set(panelX, L.lidThick * 0.62, 0.052 * S);
    lidOffset.add(strap);
  }
  lidHalfGeo.dispose();
  lidRibGeo.dispose();
  lidHandleGeo.dispose();
  strapGeo.dispose();

  // Top-down asymmetric lid warning sticker
  if (leftLidMesh) {
    const matLidSticker = makeCanvasDecal('mat_lid_sticker_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#F2C94C';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#1E232A';
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);
      ctx2d.fillStyle = '#1E232A';
      ctx2d.font = 'bold 30px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('KEEP CLOSED', w * 0.5, h * 0.5, w - 36);
    }, { width: 256, height: 128, roughness: 0.45, metalness: 0.05 });

    mountSurfaceDecal('dumpster_lid_sticker', leftLidMesh, matLidSticker, [halfLidW * 0.52, 0.18 * S], {
      face: '+y',
      offsetUV: [0, -0.18 * S],
      surfaceOffset: 0.005 * S,
      parent: lidOffset
    });
  }

  // 10. Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + 0.28 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidThick + 0.022 * S, lidSpanD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_dumpster_body',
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