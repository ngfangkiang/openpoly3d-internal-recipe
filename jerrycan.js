// Asset: jerrycan | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Iconic 20L steel fuel jerrycan with stamped X-rib panels, triple-bar carry handle,
// hinged cam-lock spout cap, optional side pour nozzle, and rugged protective cage.

export const meta = {
  id: 'jerrycan',
  name: 'Steel Fuel Jerrycan',
  pack: 'destructible_debris',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.34,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'hazard_prop', 'customizable_colorway'],
  sceneTags: ['jerrycan', 'fuel', 'canister', 'industrial', 'hazard', 'garage', 'survival', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Open filler spout throat for fuel pour VFX, funnel, or flame trigger',
    top_stack: 'Top center of triple-bar handle for small tools or stacked props',
    slot_1: 'Right-side utility flank for vehicle rack straps or side accessories'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'hazard_red',
      options: ['hazard_red', 'olive_tactical', 'diesel_yellow', 'water_cobalt']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bodyWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.42,
      min: 0.34,
      max: 0.50,
      step: 0.02
    },
    hasPourNozzle: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasProtectiveCage: {
      type: 'boolean',
      group: 'structure',
      default: false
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
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Red 20L Jerrycan',
      values: {
        colorway: 'hazard_red',
        accentColor: '',
        bodyWidth: 0.42,
        hasPourNozzle: true,
        hasProtectiveCage: false,
        openAmount: 0.0,
        nightMode: false
      }
    },
    compact_min: {
      label: 'Compact Olive Reserve Can',
      values: {
        colorway: 'olive_tactical',
        accentColor: '',
        bodyWidth: 0.34,
        hasPourNozzle: false,
        hasProtectiveCage: false,
        openAmount: 0.0,
        nightMode: false
      }
    },
    grand_max: {
      label: 'Armored Diesel Jerrycan',
      values: {
        colorway: 'diesel_yellow',
        accentColor: '',
        bodyWidth: 0.50,
        hasPourNozzle: true,
        hasProtectiveCage: true,
        openAmount: 0.8,
        nightMode: false
      }
    },
    night_or_state: {
      label: 'Night Hazard Beacon Can',
      values: {
        colorway: 'hazard_red',
        accentColor: '#FF9E2C',
        bodyWidth: 0.44,
        hasPourNozzle: true,
        hasProtectiveCage: true,
        openAmount: 0.6,
        nightMode: true
      }
    },
    alt_silhouette: {
      label: 'Expedition Water Canister',
      values: {
        colorway: 'water_cobalt',
        accentColor: '#00E5FF',
        bodyWidth: 0.46,
        hasPourNozzle: false,
        hasProtectiveCage: true,
        openAmount: 0.3,
        nightMode: false
      }
    }
  },
  relatedAssets: [
    'fuel_funnel_nozzle',
    'explosive_oil_drum',
    'industrial_hazard_crate',
    'portable_generator'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['hazard_red', 'olive_tactical', 'diesel_yellow', 'water_cobalt'], 'hazard_red');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bodyWidth = clamp(options.bodyWidth, 0.34, 0.50, 0.42);
  const hasPourNozzle = options.hasPourNozzle !== undefined ? Boolean(options.hasPourNozzle) : true;
  const hasProtectiveCage = options.hasProtectiveCage !== undefined ? Boolean(options.hasProtectiveCage) : false;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, bodyWidth, hasPourNozzle, hasProtectiveCage, openAmount, nightMode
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
    hazard_red:     { body: '#C4322B', stripe: '#F5B82E', steel: '#A8B3BE', iron: '#363D46', rubber: '#282C33', brass: '#D4A24C', beacon: '#FF9E2C', label: 'FUEL 20L' },
    olive_tactical: { body: '#4D5D3B', stripe: '#D6C68B', steel: '#8E98A2', iron: '#2F3630', rubber: '#252926', brass: '#C79B44', beacon: '#7DFF6B', label: 'NATO 20L' },
    diesel_yellow:  { body: '#D99B26', stripe: '#262A30', steel: '#B0BAC4', iron: '#353B42', rubber: '#262930', brass: '#DFAD52', beacon: '#FF5238', label: 'DIESEL' },
    water_cobalt:   { body: '#2B67B2', stripe: '#E8F2FA', steel: '#BCC7D4', iron: '#333C48', rubber: '#2A3038', brass: '#D4A24C', beacon: '#00E5FF', label: 'H2O 20L' }
  };
  const pal = PALETTES[colorway] || PALETTES.hazard_red;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const S = bodyWidth / 0.42;
  const bodyW = bodyWidth;
  const bodyH = 0.50 * S;
  const bodyD = 0.20 * S;
  const skidH = 0.018 * S;
  const cornerR = 0.030 * S;
  const panelW = bodyW * 0.72;
  const panelH = bodyH * 0.54;
  const panelCenterY = skidH + bodyH * 0.40;
  const handleH = 0.082 * S;
  const handleLeftX = -bodyW * 0.40;
  const handleRightX = bodyW * 0.13;
  const handleSpreadZ = 0.044 * S;
  const rHandle = 0.0115 * S;
  const neckX = bodyW * 0.30;
  const rNeck = 0.035 * S;
  const neckH = 0.066 * S;
  const lidHingeY = skidH + bodyH + neckH;
  const lidHingeZ = -rNeck;
  const rNozzle = 0.015 * S;
  const rRivet = 0.0075 * S;
  const rBeacon = 0.016 * S;

  const L = strictLayout({
    S, bodyW, bodyH, bodyD, skidH, cornerR,
    panelW, panelH, panelCenterY,
    handleH, handleLeftX, handleRightX, handleSpreadZ, rHandle,
    neckX, rNeck, neckH, lidHingeY, lidHingeZ,
    rNozzle, rRivet, rBeacon,
    hasPourNozzle, hasProtectiveCage
  });

  const smoothVal = clamp(roleProfile.smoothness, 2.25, 2.65, 2.5);
  const matBody = makeMat('mat_can_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.24, hdrMetalness: 0.52,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matSteel = makeMat('mat_can_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_can_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.82
  });
  const matRubber = makeMat('mat_can_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matBrass = makeMat('mat_can_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matBeacon = makeMat('mat_can_beacon', 'emissive_core', {
    color: beaconHex, roughness: 0.12, metalness: 0.15,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.16,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.hazard_red;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_can_body) matByName.mat_can_body.color.set(p.body);
    if (matByName.mat_can_steel) matByName.mat_can_steel.color.set(p.steel);
    if (matByName.mat_can_iron) matByName.mat_can_iron.color.set(p.iron);
    if (matByName.mat_can_rubber) matByName.mat_can_rubber.color.set(p.rubber);
    if (matByName.mat_can_brass) matByName.mat_can_brass.color.set(p.brass);
    if (matByName.mat_can_beacon) {
      matByName.mat_can_beacon.color.set(bHex);
      setDayEmissive(matByName.mat_can_beacon, bHex, 0.16);
      setNightEmissive(matByName.mat_can_beacon, bHex, 1.45);
    }
  });

  // 1. Primary Tank Body, Perimeter Weld Seam & Base Skid Rails
  const bodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW, L.bodyH, L.bodyD, L.cornerR, {
    segments: 3, smoothness: smoothVal, taper: 0.985
  }));
  const bodyMesh = markNamedPart(makeMesh('jerrycan_body', bodyGeo, matBody));
  bodyMesh.position.set(0, L.skidH + L.bodyH * 0.5, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  const seamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.016 * S, L.bodyH + 0.014 * S, 0.016 * S, 0.008 * S, 2, 2.6));
  const seamMesh = markNamedPart(makeMesh('jerrycan_weld_seam', seamGeo, matIron));
  seamMesh.position.set(0, L.skidH + L.bodyH * 0.5, 0);
  animGroup.add(seamMesh);
  seamGeo.dispose();

  const skidGeo = makeRoundedBox(L.bodyW * 0.86, L.skidH + 0.010 * S, 0.036 * S, 0.007 * S, 1, 2.6);
  for (const [si, sz] of [[1, -L.bodyD * 0.34], [2, L.bodyD * 0.34]]) {
    const skid = makeMesh(`jerrycan_base_skid_${si}`, skidGeo, matRubber);
    skid.position.set(0, (L.skidH + 0.010 * S) * 0.5, sz);
    animGroup.add(skid);
  }
  skidGeo.dispose();

  // 2. Front (+Z) & Back (-Z) Stamped X-Rib Panels (4 radial arms + central boss, zero coplanar overlap)
  const panelGeoF = makeRecessedPanel(L.panelW, L.panelH, 0.020 * S, 0.022 * S, 0.009 * S, 0.006 * S, { upAxis: '+z' });
  const panelGeoB = makeRecessedPanel(L.panelW, L.panelH, 0.020 * S, 0.022 * S, 0.009 * S, 0.006 * S, { upAxis: '-z' });
  const xBossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.068 * S, 0.016 * S, 0.008 * S, 1, 2.4));
  const ribSpanX = L.panelW * 0.36;
  const ribSpanY = L.panelH * 0.34;
  const ribLen = Math.hypot(ribSpanX, ribSpanY) - 0.026 * S;
  const ribAng = Math.atan2(ribSpanY, ribSpanX);
  const xArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(ribLen, 0.026 * S, 0.013 * S, 0.005 * S, 1, 2.4));

  for (const [sideTag, sgn, pGeo] of [['f', 1, panelGeoF], ['b', -1, panelGeoB]]) {
    const panel = markNamedPart(makeMesh(`jerrycan_panel_${sideTag}`, pGeo, matBody));
    panel.position.set(0, L.panelCenterY, sgn * (L.bodyD * 0.5 + 0.001 * S));
    animGroup.add(panel);

    const boss = makeMesh(`jerrycan_xboss_${sideTag}`, xBossGeo, matBody);
    boss.position.set(0, L.panelCenterY, sgn * (L.bodyD * 0.5 + 0.008 * S));
    animGroup.add(boss);

    let armIdx = 0;
    for (const sx of [-1, 1]) {
      for (const sy of [-1, 1]) {
        armIdx++;
        const arm = makeMesh(`jerrycan_xrib_${sideTag}_${armIdx}`, xArmGeo, matBody);
        arm.position.set(sx * ribSpanX * 0.56, L.panelCenterY + sy * ribSpanY * 0.56, sgn * (L.bodyD * 0.5 + 0.006 * S));
        arm.rotation.z = sx * sy * ribAng;
        animGroup.add(arm);
      }
    }
  }
  panelGeoF.dispose(); panelGeoB.dispose(); xBossGeo.dispose(); xArmGeo.dispose();

  // 3. Top Triple-Bar Carry Handle & Welded Mounting Saddles
  const saddleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.026 * S, L.bodyD * 0.72, 0.008 * S, 1, 2.5));
  for (const [tag, hx] of [['l', L.handleLeftX], ['r', L.handleRightX]]) {
    const saddle = makeMesh(`jerrycan_handle_saddle_${tag}`, saddleGeo, matIron);
    saddle.position.set(hx, L.skidH + L.bodyH + 0.002 * S, 0);
    animGroup.add(saddle);
  }
  saddleGeo.dispose();

  const hTopY = L.skidH + L.bodyH + L.handleH;
  const hBaseY = L.skidH + L.bodyH - 0.012 * S;
  const hSpanX = L.handleRightX - L.handleLeftX;
  for (const [hi, hz] of [[1, -L.handleSpreadZ], [2, 0], [3, L.handleSpreadZ]]) {
    const pts = [
      [L.handleLeftX, hBaseY, hz],
      [L.handleLeftX + hSpanX * 0.06, hTopY - 0.006 * S, hz],
      [L.handleLeftX + hSpanX * 0.25, hTopY, hz],
      [L.handleRightX - hSpanX * 0.25, hTopY, hz],
      [L.handleRightX - hSpanX * 0.06, hTopY - 0.006 * S, hz],
      [L.handleRightX, hBaseY, hz]
    ];
    const barGeo = makeTaperedTube(pts, L.rHandle, { tubularSeg: 16, radialSeg: 10, capEnds: true });
    const bar = markNamedPart(makeMesh(`jerrycan_handle_bar_${hi}`, barGeo, hi === 2 ? matSteel : matBody));
    animGroup.add(bar);
    barGeo.dispose();
  }

  // 4. Stepped Filler Neck & Hollow Spout Throat
  const neckGeo = makeLatheProfile([
    [0, -0.014 * S],
    [L.rNeck * 1.48, -0.014 * S],
    [L.rNeck * 1.42, 0.012 * S],
    [L.rNeck * 1.06, 0.022 * S],
    [L.rNeck * 1.04, L.neckH - 0.008 * S],
    [L.rNeck * 1.16, L.neckH - 0.004 * S],
    [L.rNeck * 1.14, L.neckH],
    [L.rNeck * 0.80, L.neckH],
    [L.rNeck * 0.78, 0.018 * S],
    [0, 0.018 * S]
  ], 18);
  const neckMesh = markNamedPart(makeMesh('jerrycan_spout_collar', neckGeo, matSteel));
  neckMesh.position.set(L.neckX, L.skidH + L.bodyH, 0);
  animGroup.add(neckMesh);
  neckGeo.dispose();

  const throatGeo = makeLatheProfile([
    [0, 0.014 * S],
    [L.rNeck * 0.74, 0.014 * S],
    [L.rNeck * 0.74, L.neckH - 0.014 * S],
    [0, L.neckH - 0.014 * S]
  ], 14);
  const throatMesh = makeMesh('jerrycan_spout_throat', throatGeo, matIron, false);
  throatMesh.userData.aoOccluder = false;
  throatMesh.position.set(L.neckX, L.skidH + L.bodyH, 0);
  animGroup.add(throatMesh);
  throatGeo.dispose();

  // Rear hinge lug mounted statically on collar
  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.028 * S, 0.022 * S, 0.005 * S, 1, 2.4));
  const rearLug = makeMesh('jerrycan_hinge_lug', lugGeo, matIron);
  rearLug.position.set(L.neckX, L.lidHingeY - 0.010 * S, L.lidHingeZ - 0.004 * S);
  animGroup.add(rearLug);
  lugGeo.dispose();

  // 5. Hinged Cam-Lock Cap Assembly (Zeroed Rest Pose lid_pivot at upper-rear rim Z <= 0)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [L.neckX, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-115, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.65, 0, 0] });

  const hingePinGeo = new THREE.CylinderGeometry(0.0055 * S, 0.0055 * S, 0.052 * S, 8);
  const hingePin = makeMesh('jerrycan_hinge_pin', hingePinGeo, matBrass);
  hingePin.rotation.z = Math.PI * 0.5;
  lidOffset.add(hingePin);
  hingePinGeo.dispose();

  const gasketGeo = makeLatheProfile([
    [0, -0.006 * S],
    [L.rNeck * 0.96, -0.006 * S],
    [L.rNeck * 0.96, 0.002 * S],
    [0, 0.002 * S]
  ], 16);
  const gasketMesh = makeMesh('jerrycan_cap_gasket', gasketGeo, matRubber);
  gasketMesh.position.set(0, 0.002 * S, L.rNeck);
  lidOffset.add(gasketMesh);
  gasketGeo.dispose();

  const capGeo = makeLatheProfile([
    [0, 0.001 * S],
    [L.rNeck * 1.24, 0.001 * S],
    [L.rNeck * 1.26, 0.014 * S],
    [L.rNeck * 1.12, 0.024 * S],
    [L.rNeck * 0.72, 0.028 * S],
    [0, 0.029 * S]
  ], 18);
  const capMesh = markNamedPart(makeMesh('jerrycan_cap_dome', capGeo, matSteel));
  capMesh.position.set(0, 0.002 * S, L.rNeck);
  lidOffset.add(capMesh);
  capGeo.dispose();

  const leverGeo = makeTaperedTube([
    [0, 0.006 * S, 0],
    [0, 0.036 * S, L.rNeck * 0.75],
    [0, 0.038 * S, L.rNeck * 1.65],
    [0, 0.014 * S, L.rNeck * 2.25],
    [0, -0.014 * S, L.rNeck * 2.38]
  ], [0.009 * S, 0.010 * S, 0.010 * S, 0.009 * S, 0.008 * S], {
    tubularSeg: 12, radialSeg: 8, profile: 'strap', aspect: 1.5, capEnds: true
  });
  const camLever = markNamedPart(makeMesh('jerrycan_cam_lever', leverGeo, matSteel));
  lidOffset.add(camLever);
  leverGeo.dispose();

  const pinRingGeo = new THREE.TorusGeometry(0.011 * S, 0.0032 * S, 6, 12);
  const safetyPin = makeMesh('jerrycan_safety_pin', pinRingGeo, matBrass);
  safetyPin.rotation.y = Math.PI * 0.5;
  safetyPin.position.set(0.018 * S, -0.006 * S, L.rNeck * 2.22);
  lidOffset.add(safetyPin);
  pinRingGeo.dispose();

  // 6. Front Shoulder Safety Beacon (Localized Night Affordance <= 10%)
  const beaconBaseGeo = makeLatheProfile([
    [0, -0.008 * S],
    [L.rBeacon * 1.32, -0.008 * S],
    [L.rBeacon * 1.24, 0.010 * S],
    [L.rBeacon * 0.96, 0.013 * S],
    [0, 0.013 * S]
  ], 14);
  const beaconBase = makeMesh('jerrycan_beacon_housing', beaconBaseGeo, matIron);
  beaconBase.rotation.x = Math.PI * 0.5;
  beaconBase.position.set(L.neckX, L.skidH + L.bodyH - 0.068 * S, L.bodyD * 0.5);
  animGroup.add(beaconBase);
  beaconBaseGeo.dispose();

  const beaconLensGeo = new THREE.SphereGeometry(L.rBeacon * 0.88, 12, 8);
  const beaconLens = markNamedPart(makeMesh('jerrycan_beacon_lens', beaconLensGeo, matBeacon, false));
  beaconLens.scale.set(1, 1, 0.52);
  beaconLens.position.set(L.neckX, L.skidH + L.bodyH - 0.068 * S, L.bodyD * 0.5 + 0.011 * S);
  animGroup.add(beaconLens);
  beaconLensGeo.dispose();

  // 7. Front Hazard Stencil & Rear Spec Plate Decals (positioned cleanly above stamped X-panels)
  const matFrontStencil = makeCanvasDecal('mat_can_front_stencil', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E2228';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = pal.stripe;
    for (let i = -h; i < w + h; i += 28) {
      ctx2d.beginPath();
      ctx2d.moveTo(i, h - 22);
      ctx2d.lineTo(i + 14, h - 22);
      ctx2d.lineTo(i + 4, h);
      ctx2d.lineTo(i - 10, h);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.strokeStyle = pal.stripe;
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(pal.label, w * 0.5, h * 0.42, w - 28);
  }, { width: 256, height: 112, roughness: 0.48, metalness: 0.10 });

  mountSurfaceDecal('jerrycan_stencil_front', bodyMesh, matFrontStencil, [L.bodyW * 0.52, L.bodyH * 0.13], {
    face: '+z',
    offsetUV: [-L.bodyW * 0.12, L.bodyH * 0.34],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const matRearSpec = makeCanvasDecal('mat_can_rear_spec', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252A30';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#B8C4D0';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#E6EDF5';
    ctx2d.font = 'bold 30px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('UN 3A1 · 20L', w * 0.5, h * 0.5, w - 24);
  }, { width: 256, height: 80, roughness: 0.42, metalness: 0.18 });

  mountSurfaceDecal('jerrycan_stencil_rear', bodyMesh, matRearSpec, [L.bodyW * 0.46, L.bodyH * 0.10], {
    face: '-z',
    offsetUV: [0, L.bodyH * 0.34],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // 8. Structure Knob 1: Side-Clipped Flexible Pour Nozzle
  if (L.hasPourNozzle) {
    const nozX = -L.bodyW * 0.5 - 0.032 * S;
    const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.022 * S, 0.042 * S, 0.005 * S, 1, 2.4));
    for (const [ci, cy] of [[1, L.skidH + L.bodyH * 0.34], [2, L.skidH + L.bodyH * 0.68]]) {
      const clip = makeMesh(`jerrycan_nozzle_clip_${ci}`, clipGeo, matSteel);
      clip.position.set(-L.bodyW * 0.5 - 0.016 * S, cy, 0);
      animGroup.add(clip);
    }
    clipGeo.dispose();

    const collarGeo = makeLatheProfile([
      [0, 0],
      [L.rNozzle * 1.95, 0],
      [L.rNozzle * 2.02, 0.028 * S],
      [L.rNozzle * 1.48, 0.056 * S],
      [L.rNozzle * 1.18, 0.068 * S],
      [0, 0.068 * S]
    ], 14);
    const nozCollar = markNamedPart(makeMesh('jerrycan_nozzle_collar', collarGeo, matSteel));
    nozCollar.position.set(nozX, L.skidH + L.bodyH * 0.16, 0);
    animGroup.add(nozCollar);
    collarGeo.dispose();

    const nozTubeGeo = makeTaperedTube([
      [nozX, L.skidH + L.bodyH * 0.16 + 0.056 * S, 0],
      [nozX, L.skidH + L.bodyH * 0.50, 0],
      [nozX - 0.006 * S, L.skidH + L.bodyH * 0.74, 0.008 * S],
      [nozX - 0.024 * S, L.skidH + L.bodyH * 0.88, 0.022 * S]
    ], [L.rNozzle * 1.12, L.rNozzle * 0.98, L.rNozzle * 0.86, L.rNozzle * 0.74], {
      tubularSeg: 14, radialSeg: 10, capEnds: true
    });
    const nozTube = markNamedPart(makeMesh('jerrycan_nozzle_tube', nozTubeGeo, matRubber));
    animGroup.add(nozTube);
    nozTubeGeo.dispose();

    const tipGeo = makeLatheProfile([
      [0, 0],
      [L.rNozzle * 0.88, 0],
      [L.rNozzle * 0.82, 0.024 * S],
      [0, 0.024 * S]
    ], 12);
    const nozTip = makeMesh('jerrycan_nozzle_tip', tipGeo, matBrass);
    nozTip.position.set(nozX - 0.024 * S, L.skidH + L.bodyH * 0.88, 0.022 * S);
    nozTip.rotation.set(0.32, 0, 0.36);
    animGroup.add(nozTip);
    tipGeo.dispose();
  }

  // 9. Structure Knob 2: Heavy-Duty Protective Bumper Cage
  if (L.hasProtectiveCage) {
    const cageX = L.bodyW * 0.5 + 0.016 * S;
    const cageZ = L.bodyD * 0.5 + 0.016 * S;
    const postBotY = L.skidH + 0.030 * S;
    const postTopY = L.skidH + L.bodyH - 0.036 * S;
    const padGeo = makeRoundedBox(0.038 * S, 0.048 * S, 0.038 * S, 0.010 * S, 1, 2.5);
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

    let pIdx = 0;
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        pIdx++;
        makeStrutBetween(
          `jerrycan_cage_post_${pIdx}`,
          [sx * cageX, postBotY, sz * cageZ],
          [sx * cageX, postTopY, sz * cageZ],
          0.010 * S,
          matSteel,
          { embed: 0.008 * S, radialSeg: 8, parent: animGroup }
        );
        makeStrutBetween(
          `jerrycan_cage_tie_bot_${pIdx}`,
          [sx * (L.bodyW * 0.5 - 0.014 * S), postBotY + 0.016 * S, sz * (L.bodyD * 0.5 - 0.014 * S)],
          [sx * cageX, postBotY + 0.016 * S, sz * cageZ],
          0.009 * S,
          matIron,
          { embed: 0.010 * S, radialSeg: 8, parent: animGroup }
        );
        makeStrutBetween(
          `jerrycan_cage_tie_top_${pIdx}`,
          [sx * (L.bodyW * 0.5 - 0.014 * S), postTopY - 0.016 * S, sz * (L.bodyD * 0.5 - 0.014 * S)],
          [sx * cageX, postTopY - 0.016 * S, sz * cageZ],
          0.009 * S,
          matIron,
          { embed: 0.010 * S, radialSeg: 8, parent: animGroup }
        );

        const padBot = makeMesh(`jerrycan_bumper_pad_b_${pIdx}`, padGeo, matRubber);
        padBot.position.set(sx * cageX, postBotY, sz * cageZ);
        animGroup.add(padBot);

        const padTop = makeMesh(`jerrycan_bumper_pad_t_${pIdx}`, padGeo, matRubber);
        padTop.position.set(sx * cageX, postTopY, sz * cageZ);
        animGroup.add(padTop);

        const bolt = makeMesh(`jerrycan_cage_bolt_${pIdx}`, rivetGeo, matBrass);
        bolt.position.set(sx * cageX, postTopY, sz * (cageZ + 0.018 * S));
        animGroup.add(bolt);
      }
    }
    padGeo.dispose(); rivetGeo.dispose();

    for (const [ri, rz] of [[1, cageZ], [2, -cageZ]]) {
      makeStrutBetween(
        `jerrycan_cage_rail_bot_${ri}`,
        [-cageX, postBotY, rz],
        [cageX, postBotY, rz],
        0.009 * S,
        matSteel,
        { embed: 0.010 * S, radialSeg: 8, parent: animGroup }
      );
    }
  }

  // 10. Sockets & Analytical Physics Collider
  addSocket('interior_socket', animGroup, [L.neckX, L.lidHingeY - 0.008 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [(L.handleLeftX + L.handleRightX) * 0.5, L.skidH + L.bodyH + L.handleH + L.rHandle, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.bodyW * 0.5 + 0.008 * S, L.skidH + L.bodyH * 0.5, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_jerrycan_body',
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