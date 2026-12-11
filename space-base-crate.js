// Asset: space_base_crate | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'space_base_crate',
  name: 'Space Base Cargo Crate',
  pack: 'space_pack',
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
  affordances: ['placeable_floor', 'openable_container', 'loot_source', 'stackable_cargo', 'customizable_colorway'],
  sceneTags: ['space', 'scifi', 'base', 'crate', 'cargo', 'container', 'prop', 'storage'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of recessed cargo bay for power cells, medkits, or loot pickups',
    slot_1: 'Left interior cargo bay slot for canisters or compact equipment',
    slot_2: 'Center interior cargo bay slot for core supplies or relics',
    slot_3: 'Right interior cargo bay slot for spare cells or small props',
    top_stack: 'Top stacking deck of closed lid for stacking crates or small gear'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'lunar_white',
      options: ['lunar_white', 'orbital_amber', 'mars_colony']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    crateWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.00,
      min: 0.75,
      max: 1.30,
      step: 0.05
    },
    hasCargoCanisters: {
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
      label: 'Lunar Supply Crate',
      values: { colorway: 'lunar_white', accentColor: '', crateWidth: 1.00, hasCargoCanisters: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Case',
      values: { colorway: 'orbital_amber', accentColor: '', crateWidth: 0.75, hasCargoCanisters: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Heavy Colony Freight',
      values: { colorway: 'mars_colony', accentColor: '', crateWidth: 1.30, hasCargoCanisters: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Airlock Cargo',
      values: { colorway: 'lunar_white', accentColor: '#00E5FF', crateWidth: 1.05, hasCargoCanisters: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Empty Locker',
      values: { colorway: 'orbital_amber', accentColor: '#FF9E2C', crateWidth: 1.20, hasCargoCanisters: false, openAmount: 0.3, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'space_energy_cell',
    'space_base_console',
    'space_airlock_door',
    'space_cargo_pallet'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['lunar_white', 'orbital_amber', 'mars_colony'], 'lunar_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const crateWidth = clamp(options.crateWidth, 0.75, 1.30, 1.00);
  const hasCargoCanisters = options.hasCargoCanisters !== undefined ? Boolean(options.hasCargoCanisters) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, crateWidth, hasCargoCanisters, openAmount, nightMode, scale: scaleVal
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
    lunar_white:   { hull: '#D8DFE8', frame: '#3A424E', metal: '#A8B6C6', stripe: '#E07A2B', foam: '#2B323C', led: '#00E5FF', canister: '#4E6A85' },
    orbital_amber: { hull: '#D99B38', frame: '#323842', metal: '#B4C0CC', stripe: '#2F6FD6', foam: '#292E36', led: '#FF9E2C', canister: '#566475' },
    mars_colony:   { hull: '#B85A42', frame: '#383A40', metal: '#C8A86B', stripe: '#E8ECF0', foam: '#2D2B2E', led: '#3FB950', canister: '#635A52' }
  };
  const pal = PALETTES[colorway] || PALETTES.lunar_white;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const baseW = crateWidth * S;
  const baseH = 0.44 * S;
  const baseD = 0.66 * S;
  const footH = 0.064 * S;
  const wallT = 0.056 * S;
  const recessD = baseH * 0.76;
  const cavityFloorY = footH + baseH - recessD;
  const foamH = 0.026 * S;
  const innerW = baseW - wallT * 2;
  const innerD = baseD - wallT * 2;
  const lidH = 0.105 * S;
  const archH = 0.055 * S;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const smooth = clamp(roleProfile.smoothness, 2.25, 2.65, 2.5);

  const L = strictLayout({
    S, baseW, baseH, baseD, footH, wallT, recessD, cavityFloorY, foamH,
    innerW, innerD, lidH, archH, lidHingeY, lidHingeZ, smooth, hasCargoCanisters
  });

  const matHull = makeMat('mat_crate_hull', 'primary_surface', {
    color: pal.hull, roughness: 0.44, metalness: 0.08,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matFrame = makeMat('mat_crate_frame', 'secondary_trim', {
    color: pal.frame, roughness: 0.78, metalness: 0.06,
    microTexture: true, microKind: 'rubber', weathering: 'subtle'
  });
  const matMetal = makeMat('mat_crate_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88,
    microTexture: true, microKind: 'metal'
  });
  const matStripe = makeMat('mat_crate_stripe', 'secondary_trim', {
    color: pal.stripe, roughness: 0.42, metalness: 0.05
  });
  const matFoam = makeMat('mat_crate_foam', 'cloth_accent', {
    color: pal.foam, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matCanister = makeMat('mat_crate_canister', 'metal_hardware', {
    color: pal.canister, roughness: 0.30, metalness: 0.52, hdrMetalness: 0.84
  });
  const matEmissive = makeMat('mat_crate_emissive', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.28,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matLens = makeMat('mat_crate_lens', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.10, metalness: 0.15,
    transparent: true, opacity: 0.42, depthWrite: false
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.lunar_white;
    const eHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_crate_hull) matByName.mat_crate_hull.color.set(p.hull);
    if (matByName.mat_crate_frame) matByName.mat_crate_frame.color.set(p.frame);
    if (matByName.mat_crate_metal) matByName.mat_crate_metal.color.set(p.metal);
    if (matByName.mat_crate_stripe) matByName.mat_crate_stripe.color.set(p.stripe);
    if (matByName.mat_crate_foam) matByName.mat_crate_foam.color.set(p.foam);
    if (matByName.mat_crate_canister) matByName.mat_crate_canister.color.set(p.canister);
    if (matByName.mat_crate_emissive) {
      matByName.mat_crate_emissive.color.set(eHex);
      setDayEmissive(matByName.mat_crate_emissive, eHex, 0.28);
      setNightEmissive(matByName.mat_crate_emissive, eHex, 1.45);
    }
  });

  // --- Primary Base Skids & Hollow Crate Hull ---
  const baseMeshes = [];
  const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, L.footH + 0.012 * S, L.baseD * 0.96, 0.014 * S, 2, L.smooth));
  for (const [si, sx] of [-1, 1].entries()) {
    const skid = markNamedPart(makeMesh(`crate_skid_${si === 0 ? 'r' : 'l'}`, skidGeo, matFrame));
    skid.position.set(sx * (L.baseW * 0.5 - 0.105 * S), L.footH * 0.5 + 0.004 * S, 0);
    animGroup.add(skid);
    baseMeshes.push(skid);
  }
  skidGeo.dispose();

  const crossSkidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW - 0.24 * S, L.footH * 0.58, 0.14 * S, 0.010 * S, 1, L.smooth));
  const crossSkid = makeMesh('crate_skid_bridge', crossSkidGeo, matFrame);
  crossSkid.position.set(0, L.footH * 0.72, 0);
  animGroup.add(crossSkid);
  baseMeshes.push(crossSkid);
  crossSkidGeo.dispose();

  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallT, L.recessD, 0.020 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('crate_base', baseGeo, matHull));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseMeshes.push(baseMesh);
  baseGeo.dispose();

  const foamGeo = makeRoundedBox(L.innerW - 0.016 * S, L.foamH, L.innerD - 0.016 * S, 0.008 * S, 1, 2.6);
  const foamMesh = markNamedPart(makeMesh('crate_foam_liner', foamGeo, matFoam));
  foamMesh.position.set(0, L.cavityFloorY + L.foamH * 0.5 + 0.003 * S, 0);
  animGroup.add(foamMesh);
  foamGeo.dispose();

  // --- Secondary Armor: Corner Bumpers, Ribbing, Side Handles & Rear Vent ---
  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, L.baseH + 0.014 * S, 0.072 * S, 0.014 * S, 2, L.smooth));
  const rBolt = 0.010 * S;
  const boltGeo = new THREE.SphereGeometry(rBolt, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const bumper = makeMesh(`crate_bumper_${tag}`, cornerGeo, matFrame);
      bumper.position.set(sx * (L.baseW * 0.5 - 0.022 * S), L.footH + L.baseH * 0.5, sz * (L.baseD * 0.5 - 0.022 * S));
      animGroup.add(bumper);
      baseMeshes.push(bumper);

      for (const [bi, byFrac] of [0.22, 0.78].entries()) {
        const bolt = makeMesh(`crate_bolt_${tag}_${bi + 1}`, boltGeo, matMetal);
        bolt.position.set(sx * (L.baseW * 0.5 - 0.018 * S), L.footH + L.baseH * byFrac, sz * (L.baseD * 0.5 + 0.014 * S));
        animGroup.add(bolt);
      }
    }
  }
  cornerGeo.dispose();
  boltGeo.dispose();

  const sideRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, L.baseH * 0.72, 0.046 * S, 0.006 * S, 1, L.smooth));
  const handleMountGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.052 * S, 0.044 * S, 0.006 * S, 1, L.smooth));
  for (const sx of [-1, 1]) {
    const sTag = sx > 0 ? 'l' : 'r';
    for (const [ri, rz] of [-L.baseD * 0.25, L.baseD * 0.25].entries()) {
      const rib = makeMesh(`crate_side_rib_${sTag}_${ri + 1}`, sideRibGeo, matStripe);
      rib.position.set(sx * (L.baseW * 0.5 + 0.005 * S), L.footH + L.baseH * 0.5, rz);
      animGroup.add(rib);
    }

    const handlePts = [
      [sx * (L.baseW * 0.5 - 0.012 * S), L.footH + L.baseH * 0.58, -0.095 * S],
      [sx * (L.baseW * 0.5 + 0.036 * S), L.footH + L.baseH * 0.58, -0.088 * S],
      [sx * (L.baseW * 0.5 + 0.036 * S), L.footH + L.baseH * 0.58, 0.088 * S],
      [sx * (L.baseW * 0.5 - 0.012 * S), L.footH + L.baseH * 0.58, 0.095 * S]
    ];
    const handleGeo = makeTaperedTube(handlePts, 0.013 * S, 16, 8, { profile: 'round', capEnds: true });
    const handleBar = markNamedPart(makeMesh(`crate_handle_${sTag}`, handleGeo, matMetal));
    animGroup.add(handleBar);
    handleGeo.dispose();

    for (const [mi, mz] of [-0.095 * S, 0.095 * S].entries()) {
      const mount = makeMesh(`crate_handle_mount_${sTag}_${mi + 1}`, handleMountGeo, matFrame);
      mount.position.set(sx * (L.baseW * 0.5 + 0.004 * S), L.footH + L.baseH * 0.58, mz);
      animGroup.add(mount);
    }
  }
  sideRibGeo.dispose();
  handleMountGeo.dispose();

  // Rear equalization vent grille & twin rear hinge knuckles (Back-3/4 detail)
  const ventGeo = makeRecessedPanel(L.baseW * 0.44, 0.14 * S, 0.032 * S, 0.018 * S, 0.018 * S, 0.005 * S, { upAxis: '-z' });
  const ventMesh = markNamedPart(makeMesh('crate_rear_vent', ventGeo, matFrame));
  ventMesh.position.set(0, L.footH + L.baseH * 0.46, -L.baseD * 0.5 - 0.008 * S);
  animGroup.add(ventMesh);
  ventGeo.dispose();

  const louverGeo = makeRoundedBox(L.baseW * 0.38, 0.014 * S, 0.018 * S, 0.004 * S, 1, 2.4);
  for (const [li, lyOff] of [-0.032 * S, 0, 0.032 * S].entries()) {
    const louver = makeMesh(`crate_rear_louver_${li + 1}`, louverGeo, matMetal);
    louver.position.set(0, L.footH + L.baseH * 0.46 + lyOff, -L.baseD * 0.5 - 0.014 * S);
    animGroup.add(louver);
  }
  louverGeo.dispose();

  const hingeBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.072 * S, 0.034 * S, 0.008 * S, 1, L.smooth));
  for (const [hi, hx] of [-L.baseW * 0.28, L.baseW * 0.28].entries()) {
    const hBase = makeMesh(`crate_hinge_base_${hi === 0 ? 'r' : 'l'}`, hingeBaseGeo, matMetal);
    hBase.position.set(hx, L.lidHingeY - 0.034 * S, -L.baseD * 0.5 - 0.006 * S);
    animGroup.add(hBase);
  }
  hingeBaseGeo.dispose();

  // --- Front Mag-Lock Console, Compression Latches & Stencil Decal ---
  const lockShape = [
    [-0.105 * S, 0.056 * S], [0.105 * S, 0.056 * S],
    [0.125 * S, 0.028 * S], [0.105 * S, -0.058 * S],
    [0.068 * S, -0.082 * S], [-0.068 * S, -0.082 * S],
    [-0.105 * S, -0.058 * S], [-0.125 * S, 0.028 * S]
  ];
  const lockGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(lockShape, 0.028 * S, 0.007 * S, {
    axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2
  }));
  const lockConsole = markNamedPart(makeMesh('crate_maglock_console', lockGeo, matFrame));
  lockConsole.position.set(0, L.lidHingeY - 0.058 * S, L.baseD * 0.5 + 0.006 * S);
  animGroup.add(lockConsole);
  lockGeo.dispose();

  const ledBarGeo = makeRoundedBox(0.115 * S, 0.022 * S, 0.014 * S, 0.005 * S, 1, 2.4);
  const ledBar = markNamedPart(makeMesh('crate_status_led', ledBarGeo, matEmissive, false));
  ledBar.position.set(0, L.lidHingeY - 0.054 * S, L.baseD * 0.5 + 0.020 * S);
  animGroup.add(ledBar);
  ledBarGeo.dispose();

  const lensGeo = makeRoundedBox(0.126 * S, 0.030 * S, 0.008 * S, 0.004 * S, 1, 2.4);
  const lensMesh = makeMesh('crate_status_lens', lensGeo, matLens, false);
  lensMesh.position.set(0, L.lidHingeY - 0.054 * S, L.baseD * 0.5 + 0.026 * S);
  animGroup.add(lensMesh);
  lensGeo.dispose();

  const latchBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.092 * S, 0.028 * S, 0.007 * S, 1, L.smooth));
  const latchX = L.baseW * 0.29;
  for (const [li, lx] of [-latchX, latchX].entries()) {
    const latch = makeMesh(`crate_latch_base_${li === 0 ? 'r' : 'l'}`, latchBaseGeo, matMetal);
    latch.position.set(lx, L.lidHingeY - 0.052 * S, L.baseD * 0.5 + 0.008 * S);
    animGroup.add(latch);
  }
  latchBaseGeo.dispose();

  const matFrontDecal = makeCanvasDecal('mat_crate_front_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2A313C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E07A2B';
    ctx2d.fillRect(10, 10, w - 20, 22);
    ctx2d.fillStyle = '#1E242D';
    for (let x = 20; x < w - 30; x += 42) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 10);
      ctx2d.lineTo(x + 18, 10);
      ctx2d.lineTo(x + 6, 32);
      ctx2d.lineTo(x - 12, 32);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.strokeStyle = '#9AA8B8';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(10, 40, w - 20, h - 52);
    ctx2d.fillStyle = '#E8F0F8';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ORBITAL CARGO // SEC-04', w * 0.5, h * 0.58, w - 48);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillText('PRESSURIZED SUPPLY UNIT', w * 0.5, h * 0.80, w - 56);
  }, { width: 512, height: 192, roughness: 0.36, metalness: 0.12 });

  mountSurfaceDecal('crate_front_stencil', baseMesh, matFrontDecal, [L.baseW * 0.56, 0.14 * S], {
    face: '+z',
    offsetUV: [0, -0.095 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // --- Interior Pressurized Cargo Canisters (Structure Knob) ---
  if (L.hasCargoCanisters) {
    const cradleGeo = makeRoundedBox(L.innerW * 0.86, 0.042 * S, L.innerD * 0.72, 0.008 * S, 1, 2.5);
    const cradle = markNamedPart(makeMesh('crate_cargo_cradle', cradleGeo, matFrame));
    cradle.position.set(0, L.cavityFloorY + L.foamH + 0.022 * S, 0);
    animGroup.add(cradle);
    cradleGeo.dispose();

    const rCan = Math.min(0.072 * S, (L.innerW - 0.08 * S) / 6.8);
    const canLen = L.innerD * 0.74;
    const canProfile = [
      [0, -canLen * 0.5],
      [rCan * 0.72, -canLen * 0.5],
      [rCan, -canLen * 0.42],
      [rCan, -canLen * 0.16],
      [rCan * 0.90, -canLen * 0.12],
      [rCan * 0.90, canLen * 0.12],
      [rCan, canLen * 0.16],
      [rCan, canLen * 0.42],
      [rCan * 0.72, canLen * 0.5],
      [0, canLen * 0.5]
    ];
    const canGeo = makeLatheProfile(canProfile, 16);
    const coreRingGeo = new THREE.TorusGeometry(rCan * 0.93, 0.011 * S, 8, 16);
    const canSpacing = Math.max(rCan * 2.28, L.innerW * 0.27);
    const canY = L.cavityFloorY + L.foamH + 0.036 * S + rCan;

    for (const [ci, cx] of [-canSpacing, 0, canSpacing].entries()) {
      const can = markNamedPart(makeMesh(`crate_canister_${ci + 1}`, canGeo, matCanister));
      can.rotation.x = Math.PI * 0.5;
      can.position.set(cx, canY, 0);
      animGroup.add(can);

      const ring = makeMesh(`crate_canister_core_${ci + 1}`, coreRingGeo, matEmissive, false);
      ring.position.set(cx, canY, 0);
      animGroup.add(ring);
    }
    canGeo.dispose();
    coreRingGeo.dispose();
  }

  // --- Zeroed Hinge Lid Assembly (lid_pivot -> lid_open_offset) ---
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-102, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

  const lidMeshes = [];
  const lidGeo = makeVaultedChestBox(L.baseW * 1.01, L.baseW * 0.90, L.lidH, L.baseD * 1.01, L.baseD * 0.90, L.archH, {
    hollow: true, wallThickness: 0.036 * S
  });
  const lidMesh = markNamedPart(makeMesh('crate_lid', lidGeo, matHull));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidMeshes.push(lidMesh);
  lidGeo.dispose();

  const bandGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.072 * S, 0.068 * S, L.lidH + 0.014 * S,
    L.baseD * 1.03, L.baseD * 0.92, L.archH + 0.010 * S,
    { hollow: true, wallThickness: 0.024 * S }
  ));
  for (const [bi, bx] of [-L.baseW * 0.29, L.baseW * 0.29].entries()) {
    const band = makeMesh(`crate_lid_rib_${bi === 0 ? 'r' : 'l'}`, bandGeo, matFrame);
    band.position.set(bx, L.lidH * 0.5, L.baseD * 0.5);
    lidOffset.add(band);
    lidMeshes.push(band);
  }
  bandGeo.dispose();

  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.028 * S, 0.088 * S, 0.007 * S, 1, L.smooth));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const lug = makeMesh(`crate_stack_lug_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, lugGeo, matStripe);
      lug.position.set(sx * (L.baseW * 0.37), L.lidH + L.archH * 0.78, L.baseD * 0.5 + sz * (L.baseD * 0.32));
      lidOffset.add(lug);
      lidMeshes.push(lug);
    }
  }
  lugGeo.dispose();

  const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.072 * S, 0.026 * S, 0.006 * S, 1, L.smooth));
  for (const [ci, cx] of [-latchX, latchX].entries()) {
    const clasp = makeMesh(`crate_lid_clasp_${ci === 0 ? 'r' : 'l'}`, claspGeo, matMetal);
    clasp.position.set(cx, 0.016 * S, L.baseD + 0.012 * S);
    lidOffset.add(clasp);
  }
  claspGeo.dispose();

  const tongueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.084 * S, 0.056 * S, 0.022 * S, 0.006 * S, 1, L.smooth));
  const tongue = makeMesh('crate_lid_tongue', tongueGeo, matMetal);
  tongue.position.set(0, 0.014 * S, L.baseD + 0.014 * S);
  lidOffset.add(tongue);
  tongueGeo.dispose();

  const rHinge = 0.020 * S;
  const hingePinGeo = new THREE.CylinderGeometry(rHinge, rHinge, 0.096 * S, 10);
  for (const [hi, hx] of [-L.baseW * 0.28, L.baseW * 0.28].entries()) {
    const pin = makeMesh(`crate_lid_hinge_${hi === 0 ? 'r' : 'l'}`, hingePinGeo, matMetal);
    pin.rotation.z = Math.PI * 0.5;
    pin.position.set(hx, 0, -0.006 * S);
    lidOffset.add(pin);
  }
  hingePinGeo.dispose();

  const matTopDecal = makeCanvasDecal('mat_crate_top_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#323A46';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E07A2B';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#E8F0F8';
    ctx2d.font = 'bold 40px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('STACK ZONE // MAX 400KG', w * 0.5, h * 0.44, w - 48);
    ctx2d.fillStyle = '#A8B6C6';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.fillText('MAG-LOCK ENGAGED', w * 0.5, h * 0.72, w - 56);
  }, { width: 512, height: 256, roughness: 0.40, metalness: 0.10 });

  mountSurfaceDecal('crate_top_deck_decal', lidMesh, matTopDecal, [L.baseW * 0.42, L.baseD * 0.36], {
    face: '+y',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  // --- Sockets & Analytical Colliders ---
  const slotY = L.cavityFloorY + L.foamH + 0.055 * S;
  const slotSpreadX = L.innerW * 0.28;
  addSocket('interior_socket', animGroup, [0, slotY, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-slotSpreadX, slotY, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', animGroup, [0, slotY, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_3', animGroup, [slotSpreadX, slotY, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.archH, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(baseMeshes, {
    name: 'col_crate_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lidMeshes, {
    name: 'col_crate_lid',
    type: 'box',
    parentNode: lidOffset,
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