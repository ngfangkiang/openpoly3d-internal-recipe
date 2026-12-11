// Asset: arena_barrel_stack | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Blueprint: Stylized heavy-hazard arena barrel stack on reinforced timber pallet with cradled top drum, ratchet straps & strobe beacon.
// Rig: static_diorama (bottom-only ground alignment, optional core_pivot strobe node, 1-3 analytical colliders).

export const meta = {
  id: 'arena_barrel_stack',
  name: 'Arena Barrel Stack',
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
  affordances: ['placeable_floor', 'tactical_cover', 'destructible_hazard', 'customizable_colorway'],
  sceneTags: ['arena', 'barrel', 'stack', 'hazard', 'cover', 'industrial', 'destructible'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center surface of the barrel stack for mounting small props, loot crates, or charges',
    vfx_emitter: 'Hazard beacon or top-rim anchor for warning pulse, smoke, or combustion VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'hazard_red',
      options: ['hazard_red', 'toxic_yellow', 'tactical_olive']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    barrelHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.86,
      min: 0.72,
      max: 1.02,
      step: 0.05
    },
    hasTopBarrel: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasHazardBeacon: {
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
      label: 'Arena Hazard Stack',
      values: { colorway: 'hazard_red', accentColor: '', barrelHeight: 0.86, hasTopBarrel: true, hasHazardBeacon: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Low Cover Drum Trio',
      values: { colorway: 'tactical_olive', accentColor: '', barrelHeight: 0.72, hasTopBarrel: false, hasHazardBeacon: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Heavy Industrial Stack',
      values: { colorway: 'toxic_yellow', accentColor: '', barrelHeight: 1.02, hasTopBarrel: true, hasHazardBeacon: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Strobe Barricade',
      values: { colorway: 'hazard_red', accentColor: '#FF9E2C', barrelHeight: 0.90, hasTopBarrel: true, hasHazardBeacon: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Beacon Cluster',
      values: { colorway: 'tactical_olive', accentColor: '#00E5FF', barrelHeight: 0.82, hasTopBarrel: false, hasHazardBeacon: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'arena_concrete_barrier',
    'destructible_supply_crate',
    'industrial_hazard_pylon',
    'tactical_ammo_pallet'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeBeveledExtrude, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['hazard_red', 'toxic_yellow', 'tactical_olive'], 'hazard_red');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const barrelHeight = clamp(options.barrelHeight, 0.72, 1.02, 0.86);
  const hasTopBarrel = options.hasTopBarrel !== undefined ? Boolean(options.hasTopBarrel) : true;
  const hasHazardBeacon = options.hasHazardBeacon !== undefined ? Boolean(options.hasHazardBeacon) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, barrelHeight, hasTopBarrel, hasHazardBeacon, nightMode, scale: scaleVal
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
    hazard_red:     { body: '#C93B4B', altBody: '#A8323F', trim: '#3A414A', wood: '#9C6B3F', strap: '#2F3640', brass: '#D4A24C', glow: '#FF9E2C', label: 'FLAMMABLE' },
    toxic_yellow:   { body: '#E0A82E', altBody: '#C48E24', trim: '#2E333B', wood: '#8A5E36', strap: '#3A414A', brass: '#B8C4D0', glow: '#3FB950', label: 'BIO-HAZARD' },
    tactical_olive: { body: '#4E6B48', altBody: '#3F583B', trim: '#363C44', wood: '#7D5430', strap: '#5A3A22', brass: '#D4A24C', glow: '#00E5FF', label: 'ARENA-04' }
  };
  const pal = PALETTES[colorway] || PALETTES.hazard_red;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rBarrel = 0.285 * S;
  const rHoop = rBarrel + 0.017 * S;
  const hBarrel = barrelHeight * S;
  const skidH = 0.072 * S;
  const slatH = 0.042 * S;
  const palletH = skidH + slatH;
  const xFront = rHoop + 0.024 * S;
  const pairDist = 2 * rHoop + 0.048 * S;
  const dzTri = Math.sqrt(Math.max(0.01, pairDist * pairDist - xFront * xFront));
  const zFront = dzTri * 0.44;
  const zRear = zFront - dzTri;
  const palletW = 2 * (xFront + rHoop) + 0.16 * S;
  const palletD = (zFront - zRear) + 2 * rHoop + 0.16 * S;
  const palletCenterZ = (zFront + zRear) * 0.5;
  const yTopBarrelCenter = palletH + hBarrel + rHoop + 0.014 * S;
  const rBeacon = 0.068 * S;
  const rGauge = 0.048 * S;
  const smoothness = roleProfile.smoothness || 2.55;

  const L = strictLayout({
    S, rBarrel, rHoop, hBarrel, skidH, slatH, palletH,
    xFront, dzTri, zFront, zRear, palletW, palletD, palletCenterZ,
    yTopBarrelCenter, rBeacon, rGauge, smoothness
  });

  const matWood = makeMat('mat_pallet_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.78, metalness: 0.02, weathering: 'subtle'
  });
  const matBarrel = makeMat('mat_barrel_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.22, hdrMetalness: 0.48,
    microKind: 'panel_lines', weathering: 'subtle'
  });
  const matBarrelAlt = makeMat('mat_barrel_alt', 'primary_surface', {
    color: pal.altBody, roughness: 0.48, metalness: 0.20, hdrMetalness: 0.44,
    microKind: 'panel_lines', weathering: 'subtle'
  });
  const matTrim = makeMat('mat_barrel_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.34, metalness: 0.50, hdrMetalness: 0.82
  });
  const matHardware = makeMat('mat_hardware_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matStrap = makeMat('mat_strap_webbing', 'cloth_accent', {
    color: pal.strap, roughness: 0.84, metalness: 0.02, microKind: 'cloth'
  });
  const matBeacon = makeMat('mat_beacon_core', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.hazard_red;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_pallet_wood) matByName.mat_pallet_wood.color.set(p.wood);
    if (matByName.mat_barrel_body) matByName.mat_barrel_body.color.set(p.body);
    if (matByName.mat_barrel_alt) matByName.mat_barrel_alt.color.set(p.altBody);
    if (matByName.mat_barrel_trim) matByName.mat_barrel_trim.color.set(p.trim);
    if (matByName.mat_hardware_brass) matByName.mat_hardware_brass.color.set(p.brass);
    if (matByName.mat_strap_webbing) matByName.mat_strap_webbing.color.set(p.strap);
    if (matByName.mat_beacon_core) {
      matByName.mat_beacon_core.color.set(gHex);
      setDayEmissive(matByName.mat_beacon_core, gHex, 0.22);
      setNightEmissive(matByName.mat_beacon_core, gHex, 1.55);
    }
  });

  // ---- 1. Reinforced Industrial Timber Pallet Base (y = 0 -> L.palletH) ----
  const palletGroup = markNamedPart(new THREE.Group());
  palletGroup.name = 'pallet_base_group';
  animGroup.add(palletGroup);

  const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, L.skidH, L.palletD - 0.04 * S, 0.010 * S, 1, L.smoothness));
  for (const [idx, sx] of [[-1, -L.palletW * 0.42], [0, 0], [1, L.palletW * 0.42]].entries()) {
    const skid = makeMesh(`pallet_skid_${idx + 1}`, skidGeo, matWood);
    skid.position.set(sx[1], L.skidH * 0.5, L.palletCenterZ);
    palletGroup.add(skid);
  }
  skidGeo.dispose();

  const slatCount = 5;
  const slatD = (L.palletD - 0.14 * S) / slatCount;
  const slatGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.palletW, L.slatH, slatD * 0.86, 0.008 * S, 1, L.smoothness));
  for (let i = 0; i < slatCount; i++) {
    const t = slatCount > 1 ? i / (slatCount - 1) - 0.5 : 0;
    const sz = L.palletCenterZ + t * (L.palletD - slatD - 0.04 * S);
    const slat = makeMesh(`pallet_slat_${i + 1}`, slatGeo, matWood);
    slat.position.set(0, L.skidH + L.slatH * 0.5, sz);
    slat.rotation.y = (rand() - 0.5) * 0.018;
    palletGroup.add(slat);
  }
  slatGeo.dispose();

  const cornerGuardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.092 * S, L.palletH + 0.008 * S, 0.092 * S, 0.012 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const cx = sx * (L.palletW * 0.5 - 0.036 * S);
      const cz = L.palletCenterZ + sz * (L.palletD * 0.5 - 0.036 * S);
      const guard = makeMesh(`pallet_guard_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerGuardGeo, matTrim);
      guard.position.set(cx, L.palletH * 0.5 + 0.004 * S, cz);
      palletGroup.add(guard);

      const rivet = makeMesh(`pallet_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matHardware);
      rivet.position.set(cx + sx * 0.012 * S, L.palletH * 0.72, cz + sz * 0.044 * S);
      palletGroup.add(rivet);
    }
  }
  cornerGuardGeo.dispose();
  rivetGeo.dispose();

  // ---- 2. Sculpted Steel Drum Geometry (Watertight Lathe Profile + Twin Rolling Hoops) ----
  const h = L.hBarrel;
  const rB = L.rBarrel;
  const drumPts = [
    [0, 0],
    [rB * 0.90, 0],
    [rB * 0.98, 0.012 * S],
    [rB * 1.01, 0.030 * S],
    [rB * 0.97, 0.046 * S],
    [rB * 0.985, h * 0.28],
    [rB * 1.015, h * 0.31],
    [rB * 1.015, h * 0.34],
    [rB * 0.985, h * 0.37],
    [rB * 0.985, h * 0.63],
    [rB * 1.015, h * 0.66],
    [rB * 1.015, h * 0.69],
    [rB * 0.985, h * 0.72],
    [rB * 0.97, h - 0.046 * S],
    [rB * 1.01, h - 0.028 * S],
    [rB * 1.00, h],
    [rB * 0.92, h],
    [rB * 0.90, h - 0.022 * S],
    [0, h - 0.022 * S]
  ];
  const drumGeo = makeLatheProfile(drumPts, 20, null, 38);

  const hoopGeo = new THREE.TorusGeometry(rB + 0.004 * S, 0.015 * S, 8, 22);
  hoopGeo.rotateX(Math.PI * 0.5);

  const bungMainGeo = makeLatheProfile([
    [0, 0], [0.030 * S, 0], [0.032 * S, 0.018 * S], [0.026 * S, 0.026 * S], [0, 0.026 * S]
  ], 10, null, 35);
  const bungVentGeo = makeLatheProfile([
    [0, 0], [0.018 * S, 0], [0.019 * S, 0.015 * S], [0.014 * S, 0.020 * S], [0, 0.020 * S]
  ], 8, null, 35);

  const matHazardDecal = makeCanvasDecal('mat_barrel_hazard_decal', (ctx2d, w, hC) => {
    ctx2d.fillStyle = '#1E232A';
    ctx2d.fillRect(0, 0, w, hC);
    ctx2d.fillStyle = '#F2B83B';
    for (let x = -hC; x < w + hC; x += 34) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0);
      ctx2d.lineTo(x + 16, 0);
      ctx2d.lineTo(x - 10, 26);
      ctx2d.lineTo(x - 26, 26);
      ctx2d.closePath();
      ctx2d.fill();

      ctx2d.beginPath();
      ctx2d.moveTo(x, hC - 26);
      ctx2d.lineTo(x + 16, hC - 26);
      ctx2d.lineTo(x - 10, hC);
      ctx2d.lineTo(x - 26, hC);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.strokeStyle = '#F2B83B';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(8, 30, w - 16, hC - 60);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(pal.label, w * 0.5, hC * 0.5, w - 36);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.10 });

  const lowerBarrelsGroup = markNamedPart(new THREE.Group());
  lowerBarrelsGroup.name = 'lower_barrels_group';
  animGroup.add(lowerBarrelsGroup);

  const lowerConfigs = [
    { tag: 'bot_l', x: L.xFront, z: L.zFront, yaw: -0.18, mat: matBarrel, decalFace: '+z' },
    { tag: 'bot_r', x: -L.xFront, z: L.zFront, yaw: 0.14, mat: matBarrel, decalFace: '+z' },
    { tag: 'bot_rear', x: 0, z: L.zRear, yaw: 0.08, mat: matBarrelAlt, decalFace: '-z' }
  ];

  const lowerMeshes = {};
  for (const cfg of lowerConfigs) {
    const bGroup = new THREE.Group();
    bGroup.name = `barrel_${cfg.tag}_group`;
    bGroup.position.set(cfg.x, L.palletH - 0.004 * S, cfg.z);
    bGroup.rotation.y = cfg.yaw;
    lowerBarrelsGroup.add(bGroup);

    const body = markNamedPart(makeMesh(`barrel_${cfg.tag}_body`, drumGeo, cfg.mat));
    bGroup.add(body);
    lowerMeshes[cfg.tag] = body;

    for (const [hIdx, hy] of [L.hBarrel * 0.325, L.hBarrel * 0.675].entries()) {
      const hoop = makeMesh(`barrel_${cfg.tag}_hoop_${hIdx + 1}`, hoopGeo, matTrim);
      hoop.position.set(0, hy, 0);
      bGroup.add(hoop);
    }

    const bungMain = makeMesh(`barrel_${cfg.tag}_bung`, bungMainGeo, matHardware);
    bungMain.position.set(rB * 0.48, L.hBarrel - 0.022 * S, rB * 0.18);
    bGroup.add(bungMain);

    const bungVent = makeMesh(`barrel_${cfg.tag}_vent`, bungVentGeo, matHardware);
    bungVent.position.set(-rB * 0.45, L.hBarrel - 0.022 * S, -rB * 0.22);
    bGroup.add(bungVent);

    mountSurfaceDecal(`barrel_${cfg.tag}_stencil`, body, matHazardDecal, [0.34 * S, 0.16 * S], {
      face: cfg.decalFace,
      offsetUV: [0, 0],
      surfaceOffset: 0.005 * S,
      conformToSurface: 'auto',
      parent: bGroup
    });
  }

  // Rear barrel tactile shutoff valve wheel for rich back_34 silhouette
  const valveStem = makeStrutBetween(
    'rear_valve_stem',
    [0, L.palletH + L.hBarrel * 0.78, L.zRear - L.rBarrel * 0.85],
    [0, L.palletH + L.hBarrel * 0.78, L.zRear - L.rBarrel - 0.068 * S],
    0.016 * S,
    matTrim,
    { embed: 0.012 * S, parent: animGroup }
  );
  markNamedPart(valveStem);

  const valveWheelGeo = new THREE.TorusGeometry(0.056 * S, 0.011 * S, 8, 16);
  const valveWheel = markNamedPart(makeMesh('rear_valve_wheel', valveWheelGeo, matHardware));
  valveWheel.position.set(0, L.palletH + L.hBarrel * 0.78, L.zRear - L.rBarrel - 0.072 * S);
  animGroup.add(valveWheel);
  valveWheelGeo.dispose();

  // ---- 3. Optional Cradled Horizontal Top Barrel + Chocks + Ratchet Straps ----
  let upperBarrelGroup = null;
  if (hasTopBarrel) {
    upperBarrelGroup = markNamedPart(new THREE.Group());
    upperBarrelGroup.name = 'upper_barrel_group';
    animGroup.add(upperBarrelGroup);

    const chockPts = [
      [-0.22 * S, 0],
      [0.22 * S, 0],
      [0.20 * S, 0.072 * S],
      [0.12 * S, 0.042 * S],
      [0, 0.028 * S],
      [-0.12 * S, 0.042 * S],
      [-0.20 * S, 0.072 * S]
    ];
    const chockGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(chockPts, 0.064 * S, 0.007 * S, {
      axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 1
    }));
    for (const [cIdx, cx] of [-L.xFront * 0.66, L.xFront * 0.66].entries()) {
      const chock = makeMesh(`top_barrel_chock_${cIdx + 1}`, chockGeo, matWood);
      chock.position.set(cx, L.palletH + L.hBarrel - 0.008 * S, L.zFront);
      upperBarrelGroup.add(chock);
    }
    chockGeo.dispose();

    const topDrumPivot = new THREE.Group();
    topDrumPivot.name = 'barrel_top_holder';
    topDrumPivot.position.set(0, L.yTopBarrelCenter, L.zFront);
    upperBarrelGroup.add(topDrumPivot);

    const topBody = markNamedPart(makeMesh('barrel_top_body', drumGeo, matBarrel));
    topBody.rotation.z = -Math.PI * 0.5;
    topBody.position.set(-L.hBarrel * 0.5, 0, 0);
    topDrumPivot.add(topBody);

    for (const [hIdx, hx] of [-L.hBarrel * 0.175, L.hBarrel * 0.175].entries()) {
      const hoop = makeMesh(`barrel_top_hoop_${hIdx + 1}`, hoopGeo, matTrim);
      hoop.rotation.z = -Math.PI * 0.5;
      hoop.position.set(hx, 0, 0);
      topDrumPivot.add(hoop);
    }

    const topBung = makeMesh('barrel_top_bung', bungMainGeo, matHardware);
    topBung.rotation.z = -Math.PI * 0.5;
    topBung.position.set(L.hBarrel * 0.5 - 0.022 * S, rB * 0.36, rB * 0.22);
    topDrumPivot.add(topBung);

    mountSurfaceDecal('barrel_top_stencil', topBody, matHazardDecal, [0.32 * S, 0.15 * S], {
      face: '+z',
      offsetUV: [0, 0],
      surfaceOffset: 0.005 * S,
      conformToSurface: 'auto',
      parent: topDrumPivot
    });

    // Twin heavy ratchet lashing straps cinching top barrel to pallet rails
    const rStrap = L.rHoop + 0.010 * S;
    const strapBuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.082 * S, 0.028 * S, 0.008 * S, 1, 2.8));
    for (const [sIdx, sx] of [-L.hBarrel * 0.30, L.hBarrel * 0.30].entries()) {
      const strapPts = [
        [sx, L.palletH - 0.015 * S, L.zFront + rStrap + 0.012 * S],
        [sx, L.yTopBarrelCenter, L.zFront + rStrap],
        [sx, L.yTopBarrelCenter + rStrap * 0.78, L.zFront + rStrap * 0.62],
        [sx, L.yTopBarrelCenter + rStrap, L.zFront],
        [sx, L.yTopBarrelCenter + rStrap * 0.78, L.zFront - rStrap * 0.62],
        [sx, L.yTopBarrelCenter, L.zFront - rStrap],
        [sx, L.palletH - 0.015 * S, L.zFront - rStrap - 0.012 * S]
      ];
      const strapGeo = makeTaperedTube(strapPts, 0.018 * S, {
        tubularSeg: 26, radialSeg: 6, profile: 'strap', aspect: 0.32, normalHint: [0, 0, 1]
      });
      const strap = makeMesh(`cargo_strap_${sIdx + 1}`, strapGeo, matStrap);
      upperBarrelGroup.add(strap);
      strapGeo.dispose();

      const buckle = makeMesh(`strap_buckle_${sIdx + 1}`, strapBuckleGeo, matHardware);
      buckle.position.set(sx, L.palletH + L.hBarrel * 0.56, L.zFront + rStrap + 0.014 * S);
      upperBarrelGroup.add(buckle);
    }
    strapBuckleGeo.dispose();
  }

  drumGeo.dispose();
  hoopGeo.dispose();
  bungMainGeo.dispose();
  bungVentGeo.dispose();

  // ---- 4. Optional Strobe Hazard Beacon & Pressure Gauge on Rear Drum ----
  let beaconPivot = null;
  if (hasHazardBeacon) {
    const beaconBaseY = L.palletH + L.hBarrel - 0.022 * S;
    beaconPivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, beaconBaseY, L.zRear], {
      role: 'energy_core',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      idleMotion: { spinRpm: 24, spinAxis: 'y' }
    }));

    const collarGeo = makeLatheProfile([
      [0, 0], [L.rBeacon * 1.25, 0], [L.rBeacon * 1.18, 0.042 * S], [L.rBeacon * 0.96, 0.056 * S], [0, 0.056 * S]
    ], 14, null, 36);
    const collar = makeMesh('beacon_collar', collarGeo, matTrim);
    beaconPivot.add(collar);
    collarGeo.dispose();

    const domeGeo = makeFaceted(makeLatheProfile([
      [0, 0.050 * S],
      [L.rBeacon * 0.88, 0.050 * S],
      [L.rBeacon * 0.84, 0.145 * S],
      [L.rBeacon * 0.58, 0.195 * S],
      [0, 0.210 * S]
    ], 10, null, 25));
    const dome = markNamedPart(makeMesh('beacon_core', domeGeo, matBeacon, false));
    beaconPivot.add(dome);
    domeGeo.dispose();

    const capGeo = makeLatheProfile([
      [0, 0.200 * S], [L.rBeacon * 0.66, 0.200 * S], [L.rBeacon * 0.54, 0.226 * S], [0, 0.232 * S]
    ], 12, null, 35);
    const cap = makeMesh('beacon_cap', capGeo, matTrim);
    beaconPivot.add(cap);
    capGeo.dispose();

    for (let k = 0; k < 4; k++) {
      const ang = (k * Math.PI) * 0.5 + Math.PI * 0.25;
      const rCage = L.rBeacon * 1.04;
      makeStrutBetween(
        `beacon_cage_rib_${k + 1}`,
        [Math.cos(ang) * rCage, 0.036 * S, Math.sin(ang) * rCage],
        [Math.cos(ang) * (L.rBeacon * 0.62), 0.212 * S, Math.sin(ang) * (L.rBeacon * 0.62)],
        0.007 * S,
        matHardware,
        { embed: 0.008 * S, parent: beaconPivot }
      );
    }

    // Side-mounted pressure gauge with circular 256px dial decal
    makeStrutBetween(
      'gauge_stem',
      [L.rBeacon * 0.95, 0.032 * S, 0],
      [L.rBeacon * 1.85, 0.085 * S, 0.025 * S],
      0.011 * S,
      matTrim,
      { embed: 0.010 * S, parent: beaconPivot }
    );

    const gaugeGeo = makeLatheProfile([
      [0, -0.016 * S], [L.rGauge, -0.016 * S], [L.rGauge * 1.04, 0.012 * S], [L.rGauge * 0.92, 0.020 * S], [0, 0.020 * S]
    ], 16, null, 35);
    gaugeGeo.rotateX(Math.PI * 0.5);
    const gaugeBody = markNamedPart(makeMesh('pressure_gauge', gaugeGeo, matTrim));
    gaugeBody.position.set(L.rBeacon * 1.92, 0.092 * S, 0.032 * S);
    beaconPivot.add(gaugeBody);
    gaugeGeo.dispose();

    const matGaugeDecal = makeCanvasDecal('mat_gauge_dial_decal', (ctx2d, w, hC) => {
      const cx = w * 0.5;
      const cy = hC * 0.5;
      const rad = w * 0.44;
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.strokeStyle = '#2E333B';
      ctx2d.lineWidth = 8;
      ctx2d.stroke();
      ctx2d.strokeStyle = '#C93B4B';
      ctx2d.lineWidth = 10;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, rad * 0.78, -Math.PI * 0.25, Math.PI * 0.15);
      ctx2d.stroke();
      ctx2d.strokeStyle = '#1E232A';
      ctx2d.lineWidth = 6;
      ctx2d.beginPath();
      ctx2d.moveTo(cx, cy);
      ctx2d.lineTo(cx + rad * 0.58, cy - rad * 0.36);
      ctx2d.stroke();
      ctx2d.fillStyle = '#C93B4B';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, 10, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.fillStyle = '#2E333B';
      ctx2d.font = 'bold 20px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('PSI', cx, cy + rad * 0.48, w * 0.5);
    }, { width: 128, height: 128, clipCircle: true, roughness: 0.22, metalness: 0.05 });

    mountSurfaceDecal('pressure_gauge_dial', gaugeBody, matGaugeDecal, [L.rGauge * 1.65, L.rGauge * 1.65], {
      face: '+z',
      shape: 'circle',
      surfaceOffset: 0.004 * S,
      parent: beaconPivot
    });
  }

  // ---- 5. Standard Sockets & Low-Poly Analytical Colliders ----
  const topStackY = hasTopBarrel ? L.yTopBarrelCenter + L.rHoop : L.palletH + L.hBarrel;
  const topStackZ = hasTopBarrel ? L.zFront : L.zRear;
  addSocket('top_stack', animGroup, [0, topStackY, topStackZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  if (beaconPivot) {
    addSocket('vfx_emitter', beaconPivot, [0, 0.235 * S, 0], [0, 0, 0], {
      accepts: ['vfx_status', 'vfx_impact']
    });
  } else {
    addSocket('vfx_emitter', animGroup, [L.xFront, L.palletH + L.hBarrel, L.zFront], [0, 0, 0], {
      accepts: ['vfx_status', 'vfx_impact']
    });
  }

  addAutoCollider(palletGroup, {
    name: 'col_pallet_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lowerBarrelsGroup, {
    name: 'col_barrels_lower',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (upperBarrelGroup) {
    addAutoCollider(upperBarrelGroup, {
      name: 'col_barrel_upper',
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