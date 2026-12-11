// Asset: steampunk_crate | Pack: steampunk | OpenPoly3D V1.0 Recipe
// Pressurized Victorian brass & walnut cargo crate with hollow vaulted lid, clockwork lock, and copper steam manifold.
// Rig: hinge_mechanism (lid_pivot + optional valve_pivot) | Sockets: interior_socket, top_stack, pipe_port

export const meta = {
  id: 'steampunk_crate',
  name: 'Steampunk Pressurized Crate',
  pack: 'steampunk',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'loot_source', 'customizable_colorway'],
  sceneTags: ['steampunk', 'crate', 'brass', 'clockwork', 'container', 'prop', 'industrial'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside hollow crate cavity for pressurized canisters, cogs, or loot pickups',
    top_stack: 'Top center of closed lid for stacking lanterns, toolboxes, or small props',
    pipe_port: 'Side brass pressure manifold port for external steam hoses or pipes'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'victorian_brass',
      options: ['victorian_brass', 'copper_boiler', 'soot_iron']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    crateWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.98,
      min: 0.78,
      max: 1.24,
      step: 0.05
    },
    hasSteamManifold: {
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
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Victorian Brass Crate',
      values: { colorway: 'victorian_brass', accentColor: '', crateWidth: 0.98, hasSteamManifold: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Soot Cargo Box',
      values: { colorway: 'soot_iron', accentColor: '', crateWidth: 0.78, hasSteamManifold: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Boiler Vault',
      values: { colorway: 'copper_boiler', accentColor: '', crateWidth: 1.24, hasSteamManifold: true, openAmount: 0.5, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Aether Charged Night Crate',
      values: { colorway: 'soot_iron', accentColor: '#00E5FF', crateWidth: 1.02, hasSteamManifold: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Sealed Copper Trunk',
      values: { colorway: 'copper_boiler', accentColor: '#FF9E2C', crateWidth: 1.12, hasSteamManifold: false, openAmount: 0.25, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'steampunk_pressure_barrel',
    'clockwork_lantern_post',
    'brass_aether_canister',
    'victorian_steam_valve'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeCogPoints, makeLatheProfile, makeTaperedTube, makeStrutBetween,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['victorian_brass', 'copper_boiler', 'soot_iron'], 'victorian_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const crateWidth = clamp(options.crateWidth, 0.78, 1.24, 0.98);
  const hasSteamManifold = options.hasSteamManifold !== undefined ? Boolean(options.hasSteamManifold) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, crateWidth, hasSteamManifold, openAmount, nightMode, scale: scaleVal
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
    victorian_brass: { wood: '#7A4B2A', brass: '#D4A24C', copper: '#C26D43', iron: '#3A414A', lining: '#4C262C', glow: '#FF9E2C' },
    copper_boiler:   { wood: '#5E3824', brass: '#E2B45A', copper: '#CE6B3C', iron: '#363238', lining: '#2E3B3E', glow: '#00E5FF' },
    soot_iron:       { wood: '#48382E', brass: '#B69454', copper: '#9F5C3C', iron: '#2A3038', lining: '#382B36', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.victorian_brass;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const baseW = crateWidth * S;
  const baseH = 0.60 * S;
  const baseD = 0.72 * S;
  const footH = 0.052 * S;
  const wallT = 0.058 * S;
  const recessD = baseH * 0.76;
  const lidH = 0.095 * S;
  const archH = 0.068 * S;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.65, 2.45);
  const L = strictLayout({
    S, baseW, baseH, baseD, footH, wallT, recessD, lidH, archH,
    lidHingeY, lidHingeZ, smooth, hasSteamManifold
  });

  const matWood = makeMat('mat_crate_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.03, weathering: 'subtle'
  });
  const matBrass = makeMat('mat_crate_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, weathering: 'subtle'
  });
  const matCopper = makeMat('mat_crate_copper', 'metal_hardware', {
    color: pal.copper, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88, weathering: 'subtle'
  });
  const matIron = makeMat('mat_crate_iron', 'secondary_trim', {
    color: pal.iron, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.84, weathering: 'subtle'
  });
  const matLining = makeMat('mat_crate_lining', 'cloth_accent', {
    color: pal.lining, roughness: 0.84, metalness: 0.02, microKind: 'leather'
  });
  const matGlass = makeMat('mat_crate_glass', 'glass_clear', {
    color: '#A9DEF9', roughness: 0.10, metalness: 0.15,
    transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_crate_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.14,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.4 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.4,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.victorian_brass;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_crate_wood) matByName.mat_crate_wood.color.set(p.wood);
    if (matByName.mat_crate_brass) matByName.mat_crate_brass.color.set(p.brass);
    if (matByName.mat_crate_copper) matByName.mat_crate_copper.color.set(p.copper);
    if (matByName.mat_crate_iron) matByName.mat_crate_iron.color.set(p.iron);
    if (matByName.mat_crate_lining) matByName.mat_crate_lining.color.set(p.lining);
    if (matByName.mat_crate_glow) {
      matByName.mat_crate_glow.color.set(gHex);
      setDayEmissive(matByName.mat_crate_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_crate_glow, gHex, 1.4);
    }
  });

  // 1. Hollow Crate Body + Interior Lining
  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallT, L.recessD, 0.015 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('crate_base', baseGeo, matWood));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const innerW = L.baseW - L.wallT * 2 - 0.016 * S;
  const innerD = L.baseD - L.wallT * 2 - 0.016 * S;
  const cavityFloorY = L.footH + (L.baseH - L.recessD);
  const liningGeo = makeRoundedBox(innerW, 0.022 * S, innerD, 0.008 * S, 1, 2.6);
  const liningMesh = makeMesh('crate_lining', liningGeo, matLining);
  liningMesh.position.set(0, cavityFloorY + 0.011 * S, 0);
  animGroup.add(liningMesh);
  liningGeo.dispose();

  // 2. Heavy Forged Corner Feet, Skids, Corner Brackets & Rivets
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, L.footH, 0.115 * S, 0.014 * S, 2, L.smooth));
  const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, L.footH * 0.72, L.baseD - 0.18 * S, 0.010 * S, 1, L.smooth));
  const cornerPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.066 * S, L.baseH + 0.010 * S, 0.066 * S, 0.012 * S, 2, L.smooth));
  const rRivet = 0.012 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    const skid = makeMesh(`crate_skid_${sx > 0 ? 'l' : 'r'}`, skidGeo, matIron);
    skid.position.set(sx * (L.baseW * 0.5 - 0.062 * S), L.footH * 0.36, 0);
    animGroup.add(skid);

    for (const sz of [-1, 1]) {
      const foot = makeMesh(`crate_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matIron);
      foot.position.set(sx * (L.baseW * 0.5 - 0.062 * S), L.footH * 0.5, sz * (L.baseD * 0.5 - 0.062 * S));
      animGroup.add(foot);

      const post = makeMesh(`crate_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerPostGeo, matBrass);
      post.position.set(sx * (L.baseW * 0.5 - 0.018 * S), L.footH + L.baseH * 0.5, sz * (L.baseD * 0.5 - 0.018 * S));
      animGroup.add(post);

      for (const [ryIdx, ryFrac] of [0.16, 0.50, 0.84].entries()) {
        const rivetZ = makeMesh(`crate_rivet_z_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}_${ryIdx}`, rivetGeo, matBrass);
        rivetZ.position.set(sx * (L.baseW * 0.5 - 0.016 * S), L.footH + L.baseH * ryFrac, sz * (L.baseD * 0.5 + 0.015 * S));
        animGroup.add(rivetZ);

        const rivetX = makeMesh(`crate_rivet_x_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}_${ryIdx}`, rivetGeo, matBrass);
        rivetX.position.set(sx * (L.baseW * 0.5 + 0.015 * S), L.footH + L.baseH * ryFrac, sz * (L.baseD * 0.5 - 0.016 * S));
        animGroup.add(rivetX);
      }
    }
  }
  footGeo.dispose(); skidGeo.dispose(); cornerPostGeo.dispose();

  // 3. Perimeter Iron Straps (Stepped Proud, Non-Overlapping with Corner Posts)
  const strapFBGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW - 0.115 * S, 0.044 * S, 0.018 * S, 0.005 * S, 1, 2.8));
  const strapLRGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.044 * S, L.baseD - 0.115 * S, 0.005 * S, 1, 2.8));
  for (const [bandIdx, yFrac] of [0.18, 0.82].entries()) {
    const bandY = L.footH + L.baseH * yFrac;
    for (const sz of [-1, 1]) {
      const strapFB = makeMesh(`crate_strap_fb_${sz > 0 ? 'f' : 'b'}_${bandIdx}`, strapFBGeo, matIron);
      strapFB.position.set(0, bandY, sz * (L.baseD * 0.5 + 0.006 * S));
      animGroup.add(strapFB);
    }
    for (const sx of [-1, 1]) {
      const strapLR = makeMesh(`crate_strap_lr_${sx > 0 ? 'l' : 'r'}_${bandIdx}`, strapLRGeo, matIron);
      strapLR.position.set(sx * (L.baseW * 0.5 + 0.006 * S), bandY, 0);
      animGroup.add(strapLR);
    }
  }
  strapFBGeo.dispose(); strapLRGeo.dispose();

  // 4. Back-Face Industrial X-Bracing (Back-3/4 Polish)
  const backZ = -L.baseD * 0.5 - 0.008 * S;
  const bxSpan = L.baseW * 0.36;
  const byBot = L.footH + L.baseH * 0.22;
  const byTop = L.footH + L.baseH * 0.78;
  makeStrutBetween('crate_back_brace_1', [-bxSpan, byBot, backZ], [bxSpan, byTop, backZ], 0.016 * S, matBrass, { embed: 0.012 * S, parent: animGroup });
  makeStrutBetween('crate_back_brace_2', [bxSpan, byBot, backZ - 0.012 * S], [-bxSpan, byTop, backZ - 0.012 * S], 0.016 * S, matBrass, { embed: 0.012 * S, parent: animGroup });

  const backHubGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(8, 0.056 * S, 0.038 * S, 0.45), 0.020 * S, 0.004 * S, { axis: 'z' }));
  const backHub = makeMesh('crate_back_cog', backHubGeo, matCopper);
  backHub.position.set(0, L.footH + L.baseH * 0.5, backZ - 0.016 * S);
  animGroup.add(backHub);
  backHubGeo.dispose();

  // 5. Front Hero Clockwork Lock Plate, Cog, Glowing Aether Gem & Stencil Decal
  const lockPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.088 * S, 0.068 * S], [0.088 * S, 0.068 * S], [0.072 * S, -0.072 * S], [0, -0.105 * S], [-0.072 * S, -0.072 * S]],
    0.022 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2 }
  ));
  const lockPlate = markNamedPart(makeMesh('crate_lock_plate', lockPlateGeo, matBrass));
  lockPlate.position.set(0, L.lidHingeY - 0.095 * S, L.baseD * 0.5 + 0.012 * S);
  animGroup.add(lockPlate);
  lockPlateGeo.dispose();

  const frontCogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeCogPoints(10, 0.062 * S, 0.044 * S, 0.44),
    0.016 * S, 0.004 * S, { axis: 'z' }
  ));
  const frontCog = markNamedPart(makeMesh('crate_front_cog', frontCogGeo, matCopper));
  frontCog.position.set(0, L.lidHingeY - 0.102 * S, L.baseD * 0.5 + 0.026 * S);
  animGroup.add(frontCog);
  frontCogGeo.dispose();

  const lockGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.028 * S, 0)));
  const lockGem = markNamedPart(makeMesh('crate_lock_gem', lockGemGeo, matGlow, false));
  lockGem.position.set(0, L.lidHingeY - 0.102 * S, L.baseD * 0.5 + 0.040 * S);
  animGroup.add(lockGem);
  lockGemGeo.dispose();

  const matStencilDecal = makeCanvasDecal('mat_crate_stencil_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = 'rgba(42, 28, 16, 0.82)';
    ctx2d.fillRect(6, 6, w - 12, h - 12);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F2CA6B';
    ctx2d.font = 'bold 28px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('AETHER CARGO', w * 0.5, h * 0.38, w - 36);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('PRESSURE MK-IV', w * 0.5, h * 0.70, w - 40);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.22 });
  mountSurfaceDecal('crate_front_stencil', baseMesh, matStencilDecal, [0.34 * S, 0.15 * S], {
    face: '+z',
    offsetUV: [0, -0.075 * S],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  // 6. Side Carry Handles (Right side always; Left side only when Steam Manifold is disabled)
  const handlePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.095 * S, 0.145 * S, 0.006 * S, 1, 2.8));
  const handleRingGeo = new THREE.TorusGeometry(0.056 * S, 0.012 * S, 8, 16);
  const handleSides = hasSteamManifold ? [-1] : [-1, 1];
  for (const sx of handleSides) {
    const tag = sx > 0 ? 'l' : 'r';
    const hPlate = makeMesh(`crate_handle_plate_${tag}`, handlePlateGeo, matBrass);
    hPlate.position.set(sx * (L.baseW * 0.5 + 0.008 * S), L.footH + L.baseH * 0.52, 0);
    animGroup.add(hPlate);

    const hRing = markNamedPart(makeMesh(`crate_handle_${tag}`, handleRingGeo, matIron));
    hRing.rotation.y = Math.PI / 2;
    hRing.position.set(sx * (L.baseW * 0.5 + 0.024 * S), L.footH + L.baseH * 0.48, 0);
    animGroup.add(hRing);
  }
  handlePlateGeo.dispose(); handleRingGeo.dispose();

  // 7. Conditional Structure: Copper Steam Manifold, Pressure Gauge, Articulated Valve & Interior Aether Canisters
  if (hasSteamManifold) {
    const wallX = L.baseW * 0.5;
    const pipeOutX = wallX + 0.068 * S;
    const pipeTopY = L.footH + L.baseH * 0.72;
    const pipeBotY = L.footH + L.baseH * 0.28;
    const pipeZ = 0.08 * S;

    const manifoldPts = [
      [wallX - 0.02 * S, pipeTopY, pipeZ],
      [pipeOutX, pipeTopY, pipeZ],
      [pipeOutX, L.footH + L.baseH * 0.50, pipeZ],
      [pipeOutX, pipeBotY, pipeZ],
      [wallX - 0.02 * S, pipeBotY, pipeZ]
    ];
    const manifoldGeo = makeTaperedTube(manifoldPts, 0.020 * S, 18, 10);
    const manifoldMesh = markNamedPart(makeMesh('crate_steam_manifold', manifoldGeo, matCopper));
    animGroup.add(manifoldMesh);
    manifoldGeo.dispose();

    const flangeGeo = makeLatheProfile([
      [0, -0.014 * S], [0.038 * S, -0.014 * S], [0.038 * S, 0.008 * S],
      [0.028 * S, 0.014 * S], [0, 0.014 * S]
    ], 12);
    for (const [fIdx, fy] of [[1, pipeTopY], [2, pipeBotY]]) {
      const flange = makeMesh(`crate_manifold_flange_${fIdx}`, flangeGeo, matBrass);
      flange.rotation.z = -Math.PI * 0.5;
      flange.position.set(wallX + 0.008 * S, fy, pipeZ);
      animGroup.add(flange);
    }
    flangeGeo.dispose();

    // Brass Pressure Gauge mounted on upper manifold branch
    const rGauge = 0.056 * S;
    const gaugeGeo = makeLatheProfile([
      [0, -0.022 * S], [rGauge * 0.88, -0.022 * S], [rGauge, -0.012 * S],
      [rGauge, 0.018 * S], [rGauge * 0.86, 0.024 * S], [0, 0.024 * S]
    ], 16);
    const gaugeMesh = markNamedPart(makeMesh('crate_pressure_gauge', gaugeGeo, matBrass));
    gaugeMesh.rotation.z = -Math.PI * 0.5;
    gaugeMesh.position.set(pipeOutX + 0.016 * S, pipeTopY, -0.08 * S);
    animGroup.add(gaugeMesh);
    gaugeGeo.dispose();

    makeStrutBetween('crate_gauge_stem', [wallX - 0.02 * S, pipeTopY, -0.08 * S], [pipeOutX + 0.004 * S, pipeTopY, -0.08 * S], 0.014 * S, matCopper, { embed: 0.010 * S, parent: animGroup });

    const matGaugeDial = makeCanvasDecal('mat_crate_gauge_dial', (ctx2d, w, h) => {
      const cx = w * 0.5;
      const cy = h * 0.5;
      const r = w * 0.46;
      ctx2d.fillStyle = '#F7EFE0';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.strokeStyle = '#C93B4B';
      ctx2d.lineWidth = 14;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, r * 0.78, -Math.PI * 0.25, Math.PI * 0.25);
      ctx2d.stroke();
      ctx2d.strokeStyle = '#2B2520';
      ctx2d.lineWidth = 5;
      for (let i = 0; i < 9; i++) {
        const a = -Math.PI * 1.15 + (i / 8) * Math.PI * 1.3;
        ctx2d.beginPath();
        ctx2d.moveTo(cx + Math.cos(a) * r * 0.62, cy + Math.sin(a) * r * 0.62);
        ctx2d.lineTo(cx + Math.cos(a) * r * 0.86, cy + Math.sin(a) * r * 0.86);
        ctx2d.stroke();
      }
      ctx2d.strokeStyle = '#C93B4B';
      ctx2d.lineWidth = 7;
      ctx2d.beginPath();
      ctx2d.moveTo(cx, cy);
      ctx2d.lineTo(cx + r * 0.55, cy - r * 0.35);
      ctx2d.stroke();
      ctx2d.fillStyle = '#3A414A';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, 12, 0, Math.PI * 2);
      ctx2d.fill();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.30, metalness: 0.08 });
    mountSurfaceDecal('crate_gauge_face', gaugeMesh, matGaugeDial, [rGauge * 1.62, rGauge * 1.62], {
      face: '+x',
      shape: 'circle',
      surfaceOffset: 0.004 * S,
      parent: animGroup
    });

    const gaugeGlassGeo = new THREE.CylinderGeometry(rGauge * 0.84, rGauge * 0.84, 0.008 * S, 16);
    const gaugeGlass = makeMesh('crate_gauge_glass', gaugeGlassGeo, matGlass, false);
    gaugeGlass.rotation.z = -Math.PI * 0.5;
    gaugeGlass.position.set(pipeOutX + 0.044 * S, pipeTopY, -0.08 * S);
    animGroup.add(gaugeGlass);
    gaugeGlassGeo.dispose();

    // Articulated Rotary Valve Wheel on Manifold Center
    const valveY = L.footH + L.baseH * 0.50;
    const valvePivot = markNamedPart(mountPivotAtLocal('valve_pivot', animGroup, [pipeOutX + 0.042 * S, valveY, pipeZ], {
      role: 'valve_wheel',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-360, 360] }
    }));
    makeStrutBetween('crate_valve_stem', [pipeOutX - 0.005 * S, valveY, pipeZ], [pipeOutX + 0.042 * S, valveY, pipeZ], 0.013 * S, matBrass, { embed: 0.008 * S, parent: animGroup });

    const rValve = 0.068 * S;
    const valveRimGeo = new THREE.TorusGeometry(rValve, 0.012 * S, 8, 18);
    const valveRim = makeMesh('crate_valve_rim', valveRimGeo, matCopper);
    valveRim.rotation.y = Math.PI * 0.5;
    valvePivot.add(valveRim);
    valveRimGeo.dispose();

    const valveHubGeo = new THREE.CylinderGeometry(0.018 * S, 0.018 * S, 0.024 * S, 10);
    const valveHub = makeMesh('crate_valve_hub', valveHubGeo, matBrass);
    valveHub.rotation.z = Math.PI * 0.5;
    valvePivot.add(valveHub);
    valveHubGeo.dispose();

    for (let sIdx = 0; sIdx < 4; sIdx++) {
      const ang = (sIdx * Math.PI) * 0.5;
      makeStrutBetween(`crate_valve_spoke_${sIdx}`, [0, 0, 0], [0, Math.cos(ang) * rValve, Math.sin(ang) * rValve], 0.007 * S, matBrass, { embed: 0.005 * S, parent: valvePivot });
    }

    // Interior Pressurized Aether Canisters (3x packed inside hollow bay)
    const rCanister = Math.min(0.062 * S, innerW * 0.14);
    const canisterH = L.recessD * 0.72;
    const canBodyGeo = makeLatheProfile([
      [0, 0], [rCanister * 0.92, 0], [rCanister, 0.018 * S],
      [rCanister, canisterH - 0.032 * S], [rCanister * 0.62, canisterH - 0.014 * S],
      [rCanister * 0.56, canisterH], [0, canisterH]
    ], 14);
    const canGlowGeo = new THREE.CylinderGeometry(rCanister * 1.03, rCanister * 1.03, canisterH * 0.34, 14);

    for (const [cIdx, cxFrac, czFrac] of [[1, -0.28, 0.04], [2, 0.0, -0.05], [3, 0.28, 0.04]]) {
      const cx = innerW * cxFrac;
      const cz = innerD * czFrac;
      const can = makeMesh(`crate_aether_canister_${cIdx}`, canBodyGeo, cIdx === 2 ? matBrass : matCopper);
      can.position.set(cx, cavityFloorY + 0.020 * S, cz);
      animGroup.add(can);

      const glowBand = makeMesh(`crate_canister_glow_${cIdx}`, canGlowGeo, matGlow, false);
      glowBand.position.set(cx, cavityFloorY + 0.020 * S + canisterH * 0.48, cz);
      animGroup.add(glowBand);
    }
    canBodyGeo.dispose(); canGlowGeo.dispose();
  }

  // 8. Articulated Hinged Lid (Zeroed Rest Pose + Hollow Vaulted Shell + Top Hatch + Rear Hinges)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-100, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.45, 0, 0] });

  const lidGeo = makeVaultedChestBox(L.baseW + 0.016 * S, L.baseW * 0.94, L.lidH, L.baseD + 0.016 * S, L.baseD * 0.94, L.archH, {
    hollow: true, wallThickness: 0.036 * S
  });
  const lidMesh = markNamedPart(makeMesh('crate_lid', lidGeo, matWood));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const lidBandGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.072 * S, 0.072 * S, L.lidH + 0.014 * S, L.baseD + 0.038 * S, L.baseD * 0.94 + 0.028 * S, L.archH + 0.014 * S,
    { hollow: true, wallThickness: 0.024 * S }
  ));
  for (const [bIdx, bx] of [[1, -L.baseW * 0.31], [2, L.baseW * 0.31]]) {
    const band = makeMesh(`crate_lid_band_${bIdx}`, lidBandGeo, matBrass);
    band.position.set(bx, L.lidH * 0.5, L.baseD * 0.5);
    lidOffset.add(band);
  }
  lidBandGeo.dispose();

  // Top-Down Inspection Hatch & Circular Serial Medallion
  const rHatch = Math.min(0.115 * S, L.baseW * 0.13);
  const hatchGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [rHatch, 0], [rHatch, 0.018 * S], [rHatch * 0.86, 0.026 * S], [0, 0.026 * S]
  ], 16));
  const hatchMesh = markNamedPart(makeMesh('crate_lid_hatch', hatchGeo, matIron));
  hatchMesh.position.set(0, L.lidH + L.archH - 0.006 * S, L.baseD * 0.5);
  lidOffset.add(hatchMesh);
  hatchGeo.dispose();

  const matHatchDecal = makeCanvasDecal('mat_crate_hatch_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.45;
    ctx2d.fillStyle = '#3A2A1A';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.stroke();
    ctx2d.fillStyle = '#F2CA6B';
    ctx2d.font = 'bold 34px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('OP-1889', cx, cy, w * 0.72);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.34, metalness: 0.25 });
  mountSurfaceDecal('crate_hatch_medallion', hatchMesh, matHatchDecal, [rHatch * 1.50, rHatch * 1.50], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.004 * S,
    parent: lidOffset
  });

  // Front Lid Hasp Clasp & Twin Rear Brass Hinges
  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, 0.105 * S, 0.026 * S, 0.008 * S, 1, 2.8));
  const hasp = markNamedPart(makeMesh('crate_lid_hasp', haspGeo, matBrass));
  hasp.position.set(0, -0.018 * S, L.baseD + 0.020 * S);
  lidOffset.add(hasp);
  haspGeo.dispose();

  const rHinge = 0.022 * S;
  const hingeBarrelGeo = new THREE.CylinderGeometry(rHinge, rHinge, 0.105 * S, 10);
  for (const [hIdx, hx] of [[1, -L.baseW * 0.31], [2, L.baseW * 0.31]]) {
    const hinge = makeMesh(`crate_rear_hinge_${hIdx}`, hingeBarrelGeo, matBrass);
    hinge.rotation.z = Math.PI * 0.5;
    hinge.position.set(hx, L.lidHingeY, L.lidHingeZ - 0.012 * S);
    animGroup.add(hinge);
  }
  hingeBarrelGeo.dispose();
  rivetGeo.dispose();

  // 9. Sockets & Analytical Physics Collider
  addSocket('interior_socket', animGroup, [0, cavityFloorY + L.recessD * 0.42, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.archH + 0.022 * S, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('pipe_port', animGroup, [L.baseW * 0.5 + (hasSteamManifold ? 0.088 * S : 0.018 * S), L.footH + L.baseH * 0.5, 0.08 * S], [0, Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });
  addAutoCollider(animGroup, {
    name: 'col_steampunk_crate',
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