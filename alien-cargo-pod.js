// Asset: alien_cargo_pod | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Openable bio-alloy alien cargo pod with hollow vaulted lid, glowing lock core, and optional stasis cargo.

export const meta = {
  id: 'alien_cargo_pod',
  name: 'Alien Cargo Pod',
  pack: 'crafting_resource',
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
  sceneTags: ['alien', 'scifi', 'cargo', 'pod', 'container', 'exoplanet', 'resource', 'loot'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside stasis cargo bay for xenocrystal samples or pickup items',
    top_stack: 'Top center of closed bio-alloy lid for stacking beacons or small props',
    slot_1: 'Left cargo bay stasis canister mount',
    slot_2: 'Right cargo bay stasis canister mount'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'xeno_chitin',
      options: ['xeno_chitin', 'nebula_alloy', 'bio_obsidian']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    podWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.98,
      min: 0.78,
      max: 1.22,
      step: 0.04
    },
    hasBioCargo: {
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
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Xeno Chitin Cargo Pod',
      values: { colorway: 'xeno_chitin', accentColor: '', podWidth: 0.98, hasBioCargo: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Drop Pod',
      values: { colorway: 'bio_obsidian', accentColor: '', podWidth: 0.78, hasBioCargo: false, openAmount: 0.0, nightMode: false, scale: 0.78 }
    },
    grand_max: {
      label: 'Heavy Nebula Freight Pod',
      values: { colorway: 'nebula_alloy', accentColor: '', podWidth: 1.22, hasBioCargo: true, openAmount: 0.6, nightMode: false, scale: 1.22 }
    },
    night_or_state: {
      label: 'Bioluminescent Stasis Pod',
      values: { colorway: 'bio_obsidian', accentColor: '#00E5FF', podWidth: 1.02, hasBioCargo: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Unloaded Relay Pod',
      values: { colorway: 'nebula_alloy', accentColor: '#FF3B6B', podWidth: 1.14, hasBioCargo: false, openAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'alien_stasis_canister',
    'xenocrystal_ore_cluster',
    'exoplanet_beacon_pylon',
    'alien_data_terminal'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['xeno_chitin', 'nebula_alloy', 'bio_obsidian'], 'xeno_chitin');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const podWidth = clamp(options.podWidth, 0.78, 1.22, 0.98);
  const hasBioCargo = options.hasBioCargo !== undefined ? Boolean(options.hasBioCargo) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, podWidth, hasBioCargo, openAmount, nightMode, scale: scaleVal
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
    xeno_chitin:  { shell: '#4A5D6E', hullDark: '#2C3440', hardware: '#B8C4D0', lining: '#383E4A', glass: '#8FD3F4', core: '#00E5FF' },
    nebula_alloy: { shell: '#5E4B7A', hullDark: '#2D263E', hardware: '#D4A24C', lining: '#3B314E', glass: '#A5E4FF', core: '#FF9E2C' },
    bio_obsidian: { shell: '#353D47', hullDark: '#1E232A', hardware: '#7B8C9C', lining: '#252D30', glass: '#7CF2B8', core: '#3FB950' }
  };
  const pal = PALETTES[colorway] || PALETTES.xeno_chitin;
  const coreHex = resolveHex(accentColor, pal.core);

  const S = scaleVal;
  const baseW = podWidth * S;
  const baseH = 0.40 * S;
  const baseD = 0.60 * S;
  const footH = 0.055 * S;
  const wallThick = 0.058 * S;
  const cavityDepth = baseH * 0.72;
  const cavityFloorY = footH + baseH - cavityDepth;
  const innerW = baseW - wallThick * 2;
  const innerD = baseD - wallThick * 2;
  const lidH = 0.13 * S;
  const archH = 0.13 * S;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const rCanister = 0.052 * S;
  const rCore = 0.024 * S;
  const rManifold = 0.044 * S;
  const rRivet = 0.011 * S;
  const rAntenna = 0.009 * S;

  const L = strictLayout({
    S, baseW, baseH, baseD, footH, wallThick, cavityDepth, cavityFloorY,
    innerW, innerD, lidH, archH, lidHingeY, lidHingeZ,
    rCanister, rCore, rManifold, rRivet, rAntenna,
    smoothness: clamp(roleProfile.smoothness, 2.15, 2.65, 2.35)
  });

  const matShell = makeMat('mat_pod_shell', 'primary_surface', {
    color: pal.shell, roughness: 0.44, metalness: 0.18,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matHullDark = makeMat('mat_pod_hull_dark', 'secondary_trim', {
    color: pal.hullDark, roughness: 0.78, metalness: 0.06,
    microTexture: true, microKind: 'rubber', weathering: 'subtle'
  });
  const matHardware = makeMat('mat_pod_hardware', 'metal_hardware', {
    color: pal.hardware, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
    microTexture: true, microKind: 'metal'
  });
  const matLining = makeMat('mat_pod_lining', 'cloth_accent', {
    color: pal.lining, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matGlass = makeMat('mat_pod_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
  });
  const matCore = makeMat('mat_pod_emissive', 'emissive_core', {
    color: coreHex, roughness: 0.12, metalness: 0.14,
    emissive: coreHex, emissiveIntensity: nightMode ? 1.35 : 0.22,
    dayEmissive: coreHex, dayEmissiveIntensity: 0.22,
    nightEmissive: coreHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.xeno_chitin;
    const cHex = rHex(applied.accentColor, p.core);
    if (matByName.mat_pod_shell) matByName.mat_pod_shell.color.set(p.shell);
    if (matByName.mat_pod_hull_dark) matByName.mat_pod_hull_dark.color.set(p.hullDark);
    if (matByName.mat_pod_hardware) matByName.mat_pod_hardware.color.set(p.hardware);
    if (matByName.mat_pod_lining) matByName.mat_pod_lining.color.set(p.lining);
    if (matByName.mat_pod_glass) matByName.mat_pod_glass.color.set(p.glass);
    if (matByName.mat_pod_emissive) {
      matByName.mat_pod_emissive.color.set(cHex);
      setDayEmissive(matByName.mat_pod_emissive, cHex, 0.22);
      setNightEmissive(matByName.mat_pod_emissive, cHex, 1.35);
    }
  });

  // Primary hollow pod base
  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallThick, L.cavityDepth, 0.018 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('pod_base', baseGeo, matShell));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  // Lower impact keel under hull
  const keelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.72, 0.044 * S, L.baseD * 0.72, 0.012 * S, 2, L.smoothness, 1.08));
  const keelMesh = markNamedPart(makeMesh('pod_keel', keelGeo, matHullDark));
  keelMesh.position.set(0, L.footH + 0.008 * S, 0);
  animGroup.add(keelMesh);
  keelGeo.dispose();

  // Splayed landing pads, angled shock struts, corner exoskeleton ribs & rivets
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.135 * S, L.footH, 0.135 * S, 0.014 * S, 2, L.smoothness, 0.86));
  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.baseH + 0.014 * S, 0.056 * S, 0.012 * S, 2, L.smoothness));
  const rivetGeo = new THREE.CylinderGeometry(L.rRivet, L.rRivet, 0.014 * S, 6);
  rivetGeo.rotateX(Math.PI * 0.5);

  for (const sx of [-1, 1]) {
    const xTag = sx > 0 ? 'l' : 'r';
    for (const sz of [-1, 1]) {
      const zTag = sz > 0 ? 'f' : 'b';
      const footX = sx * (L.baseW * 0.5 - 0.032 * S);
      const footZ = sz * (L.baseD * 0.5 - 0.032 * S);

      const foot = makeMesh(`pod_foot_${xTag}_${zTag}`, footGeo, matHullDark);
      foot.position.set(footX, L.footH * 0.5, footZ);
      animGroup.add(foot);

      makeStrutBetween(
        `pod_strut_${xTag}_${zTag}`,
        [footX, L.footH * 0.65, footZ],
        [sx * (L.baseW * 0.5 - 0.075 * S), L.footH + L.baseH * 0.24, sz * (L.baseD * 0.5 - 0.075 * S)],
        [0.022 * S, 0.018 * S],
        matHardware,
        { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
      );

      const rib = makeMesh(`pod_corner_rib_${xTag}_${zTag}`, ribGeo, matHullDark);
      rib.position.set(sx * (L.baseW * 0.5 - 0.014 * S), L.footH + L.baseH * 0.5, sz * (L.baseD * 0.5 - 0.014 * S));
      animGroup.add(rib);

      for (const [rIdx, ry] of [0.22, 0.78].entries()) {
        const rivet = makeMesh(`pod_rivet_${xTag}_${zTag}_${rIdx + 1}`, rivetGeo, matHardware);
        rivet.position.set(sx * (L.baseW * 0.5 - 0.014 * S), L.footH + L.baseH * ry, sz * (L.baseD * 0.5 + 0.012 * S));
        animGroup.add(rivet);
      }
    }

    // Side ergonomic grab bars
    const handlePts = [
      [sx * (L.baseW * 0.5 - 0.010 * S), L.footH + L.baseH * 0.64, -0.095 * S],
      [sx * (L.baseW * 0.5 + 0.042 * S), L.footH + L.baseH * 0.64, -0.072 * S],
      [sx * (L.baseW * 0.5 + 0.042 * S), L.footH + L.baseH * 0.64,  0.072 * S],
      [sx * (L.baseW * 0.5 - 0.010 * S), L.footH + L.baseH * 0.64,  0.095 * S]
    ];
    const handleGeo = makeTaperedTube(handlePts, 0.013 * S, lodSeg(14, 10), 8, { capEnds: true });
    const handleMesh = markNamedPart(makeMesh(`pod_handle_${xTag}`, handleGeo, matHardware));
    animGroup.add(handleMesh);
    handleGeo.dispose();

    // Side swept stabilizer fins
    const finPts = [
      [-0.14 * S, -0.065 * S],
      [ 0.14 * S, -0.045 * S],
      [ 0.10 * S,  0.055 * S],
      [-0.11 * S,  0.065 * S]
    ];
    const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(finPts, 0.036 * S, 0.008 * S, {
      axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2
    }));
    const finMesh = markNamedPart(makeMesh(`pod_side_fin_${xTag}`, finGeo, matHullDark));
    finMesh.position.set(sx * (L.baseW * 0.5 + 0.008 * S), L.footH + L.baseH * 0.30, 0);
    animGroup.add(finMesh);
    finGeo.dispose();
  }
  footGeo.dispose();
  ribGeo.dispose();
  rivetGeo.dispose();

  // Front hexagonal alien lock housing & rotating energy lock core (core_pivot)
  const lockPts = [
    [-0.078 * S,  0.042 * S],
    [ 0.078 * S,  0.042 * S],
    [ 0.092 * S, -0.015 * S],
    [ 0.056 * S, -0.076 * S],
    [-0.056 * S, -0.076 * S],
    [-0.092 * S, -0.015 * S]
  ];
  const lockHousingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(lockPts, 0.026 * S, 0.007 * S, {
    axis: 'z', cornerRadius: 0.009 * S, bevelSegments: 2
  }));
  const lockHousing = markNamedPart(makeMesh('pod_lock_housing', lockHousingGeo, matHardware));
  lockHousing.position.set(0, L.lidHingeY - 0.064 * S, L.baseD * 0.5 + 0.009 * S);
  animGroup.add(lockHousing);
  lockHousingGeo.dispose();

  const lockCollarGeo = new THREE.TorusGeometry(L.rCore * 1.38, 0.0065 * S, 8, lodSeg(16, 12));
  const lockCollar = makeMesh('pod_lock_collar', lockCollarGeo, matHullDark);
  lockCollar.position.set(0, L.lidHingeY - 0.078 * S, L.baseD * 0.5 + 0.024 * S);
  animGroup.add(lockCollar);
  lockCollarGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.lidHingeY - 0.078 * S, L.baseD * 0.5 + 0.028 * S], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    idleMotion: { spinRpm: 14, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
  }));
  const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)));
  const coreMesh = markNamedPart(makeMesh('pod_lock_core', coreGeo, matCore, false));
  corePivot.add(coreMesh);
  coreGeo.dispose();

  // Front alien cargo telemetry stencil decal (unobstructed left-front bay)
  const matFrontDecal = makeCanvasDecal('mat_pod_front_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1B222C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FF9E2C';
    for (let i = 0; i < 4; i++) {
      ctx2d.fillRect(20 + i * 22, 18, 12, 12);
    }
    ctx2d.fillStyle = '#E8F6FF';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('XENO-09', 20, h * 0.66, w - 40);
  }, { width: 256, height: 128, roughness: 0.34, metalness: 0.22 });
  const frontDecalW = Math.min(0.20 * S, Math.max(0.13 * S, (L.baseW * 0.5 - 0.165 * S) * 0.84));
  mountSurfaceDecal('pod_front_telemetry_decal', baseMesh, matFrontDecal, [frontDecalW, 0.085 * S], {
    face: '+z',
    offsetUV: [-L.baseW * 0.26, -0.045 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Rear 3/4 detail: pressure manifolds, rear hinge knuckles & emissive status strip
  const manifoldGeo = makeLatheProfile([
    [0, -0.095 * S],
    [L.rManifold * 0.78, -0.095 * S],
    [L.rManifold, -0.072 * S],
    [L.rManifold,  0.072 * S],
    [L.rManifold * 0.78,  0.095 * S],
    [0,  0.095 * S]
  ], lodSeg(14, 10));
  const knuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.046 * S, 0.042 * S, 0.010 * S, 2, L.smoothness));

  for (const sx of [-1, 1]) {
    const xTag = sx > 0 ? 'l' : 'r';
    const manifold = makeMesh(`pod_rear_manifold_${xTag}`, manifoldGeo, matHardware);
    manifold.position.set(sx * (L.baseW * 0.24), L.footH + L.baseH * 0.44, -L.baseD * 0.5 - 0.022 * S);
    animGroup.add(manifold);

    const knuckle = makeMesh(`pod_hinge_knuckle_${xTag}`, knuckleGeo, matHardware);
    knuckle.position.set(sx * (L.baseW * 0.28), L.lidHingeY - 0.008 * S, L.lidHingeZ - 0.010 * S);
    animGroup.add(knuckle);
  }
  manifoldGeo.dispose();
  knuckleGeo.dispose();

  const rearStripGeo = makeRoundedBox(L.baseW * 0.30, 0.024 * S, 0.018 * S, 0.006 * S, 1, 2.2);
  const rearStrip = makeMesh('pod_rear_status_strip', rearStripGeo, matCore, false);
  rearStrip.position.set(0, L.footH + L.baseH * 0.52, -L.baseD * 0.5 - 0.008 * S);
  animGroup.add(rearStrip);
  rearStripGeo.dispose();

  // Interior shock-absorber pad
  const padGeo = makeRoundedBox(L.innerW - 0.018 * S, 0.024 * S, L.innerD - 0.018 * S, 0.008 * S, 1, 2.2);
  const padMesh = markNamedPart(makeMesh('pod_interior_pad', padGeo, matLining));
  padMesh.position.set(0, L.cavityFloorY + 0.012 * S, 0);
  animGroup.add(padMesh);
  padGeo.dispose();

  // Structure knob: optional alien bio-cargo (stasis canisters + xenocrystal cluster)
  const slotOffsetX = L.innerW * 0.28;
  const cargoBaseY = L.cavityFloorY + 0.024 * S;

  if (hasBioCargo) {
    const canCapGeo = makeLatheProfile([
      [0, 0],
      [L.rCanister * 1.04, 0],
      [L.rCanister * 1.04, 0.032 * S],
      [L.rCanister * 0.86, 0.044 * S],
      [0, 0.044 * S]
    ], lodSeg(14, 10));
    const canCoreGeo = new THREE.CylinderGeometry(L.rCanister * 0.68, L.rCanister * 0.68, 0.155 * S, lodSeg(12, 8));
    const canGlassGeo = new THREE.CylinderGeometry(L.rCanister * 0.94, L.rCanister * 0.94, 0.165 * S, lodSeg(14, 10));

    for (const sx of [-1, 1]) {
      const xTag = sx > 0 ? 'l' : 'r';
      const cx = sx * slotOffsetX;

      const botCap = makeMesh(`pod_canister_bot_${xTag}`, canCapGeo, matHardware);
      botCap.position.set(cx, cargoBaseY, 0);
      animGroup.add(botCap);

      const topCap = makeMesh(`pod_canister_top_${xTag}`, canCapGeo, matHardware);
      topCap.rotation.x = Math.PI;
      topCap.position.set(cx, cargoBaseY + 0.235 * S, 0);
      animGroup.add(topCap);

      const fluid = makeMesh(`pod_canister_core_${xTag}`, canCoreGeo, matCore, false);
      fluid.position.set(cx, cargoBaseY + 0.118 * S, 0);
      animGroup.add(fluid);

      const glass = makeMesh(`pod_canister_glass_${xTag}`, canGlassGeo, matGlass, false);
      glass.position.set(cx, cargoBaseY + 0.118 * S, 0);
      animGroup.add(glass);
    }
    canCapGeo.dispose();
    canCoreGeo.dispose();
    canGlassGeo.dispose();

    const cradleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerW * 0.28, 0.042 * S, L.innerD * 0.56, 0.010 * S, 2, L.smoothness));
    const cradle = markNamedPart(makeMesh('pod_crystal_cradle', cradleGeo, matHullDark));
    cradle.position.set(0, cargoBaseY + 0.021 * S, 0);
    animGroup.add(cradle);
    cradleGeo.dispose();

    const crystalSpecs = [
      [1,  0.00, 0.135,  0.00, 0.044,  0.05,  0.20,  0.04],
      [2, -0.05, 0.095,  0.04, 0.032,  0.22,  0.75,  0.28],
      [3,  0.05, 0.105, -0.03, 0.034, -0.18, -0.55, -0.24]
    ];
    for (const [ci, cx, cy, cz, cr, rx, ry, rz] of crystalSpecs) {
      const cGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(cr * S, 0)));
      cGeo.scale(0.72, 1.75, 0.72);
      const cMesh = makeMesh(`pod_xenocrystal_${ci}`, cGeo, matCore, false);
      cMesh.position.set(cx * S, cargoBaseY + cy * S, cz * S);
      cMesh.rotation.set(rx, ry, rz);
      animGroup.add(cMesh);
      cGeo.dispose();
    }
  }

  // Zeroed rear lid hinge & preview open offset
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-100, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.45, 0, 0] });

  // Hollow vaulted bio-alloy lid shell & reinforcing rib bands
  const lidGeo = makeVaultedChestBox(L.baseW, L.baseW * 0.94, L.lidH, L.baseD, L.baseD * 0.92, L.archH, {
    hollow: true, wallThickness: 0.036 * S
  });
  const lidMesh = markNamedPart(makeMesh('pod_lid', lidGeo, matShell));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const bandGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.068 * S, 0.066 * S, L.lidH + 0.016 * S, L.baseD + 0.022 * S, L.baseD * 0.92 + 0.022 * S, L.archH + 0.014 * S,
    { hollow: true, wallThickness: 0.026 * S }
  ));
  for (const [bIdx, bx] of [-L.baseW * 0.30, L.baseW * 0.30].entries()) {
    const band = makeMesh(`pod_lid_band_${bIdx + 1}`, bandGeo, matHullDark);
    band.position.set(bx, L.lidH * 0.5, L.baseD * 0.5);
    lidOffset.add(band);
  }
  bandGeo.dispose();

  // Top-down stasis viewport frame & glass on lid crest
  const vpFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.028 * S, 0.16 * S, 0.009 * S, 2, L.smoothness));
  const vpFrame = markNamedPart(makeMesh('pod_lid_viewport_frame', vpFrameGeo, matHardware));
  vpFrame.position.set(0, L.lidH + L.archH - 0.008 * S, L.baseD * 0.5);
  lidOffset.add(vpFrame);
  vpFrameGeo.dispose();

  const vpGlassGeo = makeRoundedBox(0.19 * S, 0.014 * S, 0.115 * S, 0.005 * S, 1, 2.2);
  const vpGlass = makeMesh('pod_lid_viewport_glass', vpGlassGeo, matGlass, false);
  vpGlass.position.set(0, L.lidH + L.archH + 0.008 * S, L.baseD * 0.5);
  lidOffset.add(vpGlass);
  vpGlassGeo.dispose();

  // Asymmetric telemetry antenna on left-rear crest (+X)
  const antBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.026 * S, 0.052 * S, 0.008 * S, 1, 2.4));
  const antBase = makeMesh('pod_antenna_base', antBaseGeo, matHardware);
  antBase.position.set(L.baseW * 0.30, L.lidH + L.archH * 0.72, L.baseD * 0.24);
  lidOffset.add(antBase);
  antBaseGeo.dispose();

  const antMastGeo = new THREE.CylinderGeometry(L.rAntenna * 0.55, L.rAntenna, 0.145 * S, 8);
  const antMast = markNamedPart(makeMesh('pod_antenna_mast', antMastGeo, matHardware));
  antMast.position.set(L.baseW * 0.30, L.lidH + L.archH * 0.72 + 0.075 * S, L.baseD * 0.24);
  lidOffset.add(antMast);
  antMastGeo.dispose();

  const antTipGeo = new THREE.SphereGeometry(L.rAntenna * 1.45, 10, 8);
  const antTip = makeMesh('pod_antenna_tip', antTipGeo, matCore, false);
  antTip.position.set(L.baseW * 0.30, L.lidH + L.archH * 0.72 + 0.152 * S, L.baseD * 0.24);
  lidOffset.add(antTip);
  antTipGeo.dispose();

  // Front lid latch tongue
  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.052 * S, 0.026 * S, 0.008 * S, 2, L.smoothness));
  const latch = makeMesh('pod_lid_latch', latchGeo, matHardware);
  latch.position.set(0, -0.006 * S, L.baseD + 0.016 * S);
  lidOffset.add(latch);
  latchGeo.dispose();

  // Standard sockets & analytical collider
  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + 0.04 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [slotOffsetX, cargoBaseY, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', animGroup, [-slotOffsetX, cargoBaseY, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.archH + 0.015 * S, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_pod_body',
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