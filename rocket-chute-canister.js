// Asset: rocket_chute_canister | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop (#11) | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'rocket_chute_canister',
  name: 'Rocket Chute Canister',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.56,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'deployable_mechanism', 'customizable_colorway'],
  sceneTags: ['rocket', 'chute', 'parachute', 'canister', 'aerospace', 'retro_tech', 'hazard', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside canister chamber for packed parachute bundle, drogue charge, or recovery beacon',
    top_stack: 'Top center of ejection lid for stacking telemetry beacons or small aerospace props',
    slot_1: 'Right-side manifold port for pneumatic pressure hoses or telemetry modules'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'orbital_white',
      options: ['orbital_white', 'hazard_amber', 'tactical_olive']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    canisterHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.86,
      min: 0.68,
      max: 1.12,
      step: 0.04
    },
    hasChutePack: {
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
      min: 0.70,
      max: 1.40,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Orbital Recovery Canister',
      values: { colorway: 'orbital_white', accentColor: '', canisterHeight: 0.86, hasChutePack: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Drogue Pod',
      values: { colorway: 'tactical_olive', accentColor: '', canisterHeight: 0.68, hasChutePack: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Heavy Booster Chute Canister',
      values: { colorway: 'hazard_amber', accentColor: '', canisterHeight: 1.12, hasChutePack: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Armed Night Telemetry Pod',
      values: { colorway: 'tactical_olive', accentColor: '#00E5FF', canisterHeight: 0.90, hasChutePack: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tall Empty Service Shell',
      values: { colorway: 'hazard_amber', accentColor: '#FF9E2C', canisterHeight: 1.04, hasChutePack: false, openAmount: 0.4, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'rocket_booster_nozzle',
    'telemetry_launch_console',
    'pressurized_propellant_tank',
    'aerospace_recovery_beacon'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['orbital_white', 'hazard_amber', 'tactical_olive'], 'orbital_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const canisterHeight = clamp(options.canisterHeight, 0.68, 1.12, 0.86);
  const hasChutePack = options.hasChutePack !== undefined ? Boolean(options.hasChutePack) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.70, 1.40, 1.0);

  setAppliedOptions({
    colorway, accentColor, canisterHeight, hasChutePack, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'interactive_prop',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    orbital_white:  { shell: '#E6ECF2', trim: '#3A4350', metal: '#C2CCD6', brass: '#E09F3E', chute: '#E85D2A', strap: '#FFF6E5', rubber: '#2B3038', beacon: '#00E5FF' },
    hazard_amber:   { shell: '#D99326', trim: '#2E333B', metal: '#B8C4D0', brass: '#E6B84C', chute: '#C93B4B', strap: '#E2C285', rubber: '#262A31', beacon: '#FF9E2C' },
    tactical_olive: { shell: '#4E5D46', trim: '#32383F', metal: '#9EA8B3', brass: '#D4A24C', chute: '#E8A838', strap: '#D8CDB8', rubber: '#25292E', beacon: '#3FB950' }
  };
  const pal = PALETTES[colorway] || PALETTES.orbital_white;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const S = scaleVal;
  const bodyH = canisterHeight * S;
  const baseFlangeH = 0.056 * S;
  const rFlangeBase = 0.305 * S;
  const rBody = 0.258 * S;
  const wallThick = 0.032 * S;
  const rInner = rBody - wallThick;
  const rFlangeTop = rBody + 0.024 * S;
  const rLid = rFlangeTop - 0.004 * S;
  const lidH = 0.125 * S;
  const cavityFloorY = baseFlangeH + bodyH * 0.18;
  const lidHingeY = baseFlangeH + bodyH;
  const lidHingeZ = -rFlangeTop;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.65, 2.5);
  const segRadial = lodSeg(24, 14);

  const L = strictLayout({
    S, bodyH, baseFlangeH, rFlangeBase, rBody, wallThick, rInner,
    rFlangeTop, rLid, lidH, cavityFloorY, lidHingeY, lidHingeZ,
    hasChutePack
  });

  const matShell = makeMat('mat_canister_shell', 'primary_surface', {
    color: pal.shell, roughness: 0.44, metalness: 0.14, hdrMetalness: 0.28,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matTrim = makeMat('mat_canister_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.38, metalness: 0.46, hdrMetalness: 0.78,
    microTexture: true, microKind: 'metal', weathering: 'subtle'
  });
  const matMetal = makeMat('mat_canister_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_canister_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.92
  });
  const matRubber = makeMat('mat_canister_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.82, metalness: 0.04,
    microTexture: true, microKind: 'rubber'
  });
  const matChute = makeMat('mat_chute_nylon', 'cloth_accent', {
    color: pal.chute, roughness: 0.84, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matStrap = makeMat('mat_chute_strap', 'cloth_accent', {
    color: pal.strap, roughness: 0.76, metalness: 0.02,
    microTexture: true, microKind: 'cloth'
  });
  const matGlass = makeMat('mat_gauge_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.38, depthWrite: false
  });
  const matBeacon = makeMat('mat_canister_beacon', 'emissive_core', {
    color: beaconHex, roughness: 0.14, metalness: 0.12,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.22,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_canister_shell) matByName.mat_canister_shell.color.set(p.shell);
    if (matByName.mat_canister_trim) matByName.mat_canister_trim.color.set(p.trim);
    if (matByName.mat_canister_metal) matByName.mat_canister_metal.color.set(p.metal);
    if (matByName.mat_canister_brass) matByName.mat_canister_brass.color.set(p.brass);
    if (matByName.mat_canister_rubber) matByName.mat_canister_rubber.color.set(p.rubber);
    if (matByName.mat_chute_nylon) matByName.mat_chute_nylon.color.set(p.chute);
    if (matByName.mat_chute_strap) matByName.mat_chute_strap.color.set(p.strap);
    if (matByName.mat_canister_beacon) {
      matByName.mat_canister_beacon.color.set(bHex);
      setDayEmissive(matByName.mat_canister_beacon, bHex, 0.22);
      setNightEmissive(matByName.mat_canister_beacon, bHex, 1.45);
    }
  });

  // 1. Primary Massing: Heavy Base Flange + 4 Bolted Mounting Lugs
  const baseFlangeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rFlangeBase - 0.014 * S, 0],
    [L.rFlangeBase, 0.012 * S],
    [L.rFlangeBase, L.baseFlangeH - 0.012 * S],
    [L.rFlangeBase - 0.016 * S, L.baseFlangeH],
    [L.rBody - 0.015 * S, L.baseFlangeH],
    [0, L.baseFlangeH]
  ], segRadial, null, 38));
  const baseFlange = markNamedPart(makeMesh('canister_base_flange', baseFlangeGeo, matTrim));
  animGroup.add(baseFlange);
  baseFlangeGeo.dispose();

  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, L.baseFlangeH * 0.92, 0.095 * S, 0.012 * S, 2, smooth));
  const rBolt = 0.016 * S;
  const boltGeo = new THREE.CylinderGeometry(rBolt, rBolt, 0.022 * S, 6);
  for (let i = 0; i < 4; i++) {
    const ang = (Math.PI * 0.25) + i * (Math.PI * 0.5);
    const lugDist = L.rFlangeBase - 0.008 * S;
    const lug = makeMesh(`canister_mount_lug_${i + 1}`, lugGeo, matMetal);
    lug.position.set(Math.cos(ang) * lugDist, L.baseFlangeH * 0.46, Math.sin(ang) * lugDist);
    lug.rotation.y = -ang + Math.PI * 0.5;
    animGroup.add(lug);

    const bolt = makeMesh(`canister_anchor_bolt_${i + 1}`, boltGeo, matBrass);
    bolt.position.set(Math.cos(ang) * (lugDist + 0.018 * S), L.baseFlangeH * 0.92 + 0.008 * S, Math.sin(ang) * (lugDist + 0.018 * S));
    animGroup.add(bolt);
  }
  lugGeo.dispose();
  boltGeo.dispose();

  // 2. Hollow Cylindrical Pressure Vessel (Watertight Double-Walled Lathe)
  const vesselGeo = makeLatheProfile([
    [0, L.baseFlangeH - 0.010 * S],
    [L.rBody - 0.010 * S, L.baseFlangeH - 0.010 * S],
    [L.rBody, L.baseFlangeH + 0.008 * S],
    [L.rBody, L.lidHingeY - 0.052 * S],
    [L.rFlangeTop, L.lidHingeY - 0.034 * S],
    [L.rFlangeTop, L.lidHingeY - 0.008 * S],
    [L.rFlangeTop - 0.008 * S, L.lidHingeY],
    [L.rInner + 0.008 * S, L.lidHingeY],
    [L.rInner, L.lidHingeY - 0.010 * S],
    [L.rInner, L.cavityFloorY + 0.010 * S],
    [L.rInner - 0.010 * S, L.cavityFloorY],
    [0, L.cavityFloorY]
  ], segRadial, null, 36);
  const vesselMesh = markNamedPart(makeMesh('canister_vessel_body', vesselGeo, matShell));
  animGroup.add(vesselMesh);
  vesselGeo.dispose();

  // Interior shock-absorber pad & 3 vertical internal chute guide rails
  const padGeo = makeLatheProfile([
    [0, 0],
    [L.rInner - 0.010 * S, 0],
    [L.rInner - 0.006 * S, 0.014 * S],
    [L.rInner - 0.016 * S, 0.020 * S],
    [0, 0.020 * S]
  ], lodSeg(18, 12), null, 35);
  const innerPad = makeMesh('canister_interior_pad', padGeo, matRubber);
  innerPad.position.set(0, L.cavityFloorY + 0.006 * S, 0);
  animGroup.add(innerPad);
  padGeo.dispose();

  const guideH = (L.lidHingeY - L.cavityFloorY) - 0.055 * S;
  const guideGeo = makeRoundedBox(0.018 * S, guideH, 0.018 * S, 0.004 * S, 1, 2.4);
  for (let i = 0; i < 3; i++) {
    const ang = (i * Math.PI * 2) / 3 + Math.PI / 6;
    const rail = makeMesh(`canister_inner_guide_${i + 1}`, guideGeo, matMetal);
    rail.position.set(
      Math.cos(ang) * (L.rInner - 0.008 * S),
      L.cavityFloorY + 0.026 * S + guideH * 0.5,
      Math.sin(ang) * (L.rInner - 0.008 * S)
    );
    rail.rotation.y = -ang;
    animGroup.add(rail);
  }
  guideGeo.dispose();

  // 3. Secondary Structural Collars, Vertical Ribs & 1.5x Domed Rivets
  const bandYLow = L.baseFlangeH + L.bodyH * 0.20;
  const bandYHigh = L.baseFlangeH + L.bodyH * 0.78;
  const bandH = 0.052 * S;
  const rBand = L.rBody + 0.014 * S;
  const bandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rBody - 0.008 * S, -bandH * 0.5],
    [rBand - 0.006 * S, -bandH * 0.5],
    [rBand, -bandH * 0.34],
    [rBand, bandH * 0.34],
    [rBand - 0.006 * S, bandH * 0.5],
    [L.rBody - 0.008 * S, bandH * 0.5]
  ], segRadial, null, 36));
  const lowerBand = markNamedPart(makeMesh('canister_band_lower', bandGeo, matTrim));
  lowerBand.position.set(0, bandYLow, 0);
  animGroup.add(lowerBand);
  const upperBand = markNamedPart(makeMesh('canister_band_upper', bandGeo, matTrim));
  upperBand.position.set(0, bandYHigh, 0);
  animGroup.add(upperBand);
  bandGeo.dispose();

  const ribH = (bandYHigh - bandYLow) - bandH * 0.65;
  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, ribH, 0.032 * S, 0.008 * S, 2, smooth));
  const rRivet = 0.010 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);
  for (let i = 0; i < 4; i++) {
    const ang = (Math.PI * 0.25) + i * (Math.PI * 0.5);
    const rib = makeMesh(`canister_stiffener_rib_${i + 1}`, ribGeo, matTrim);
    rib.position.set(Math.cos(ang) * (L.rBody + 0.004 * S), (bandYLow + bandYHigh) * 0.5, Math.sin(ang) * (L.rBody + 0.004 * S));
    rib.rotation.y = -ang + Math.PI * 0.5;
    animGroup.add(rib);
  }
  for (const [bTag, by] of [['low', bandYLow], ['high', bandYHigh]]) {
    for (let i = 0; i < 8; i++) {
      const ang = (i * Math.PI * 2) / 8 + Math.PI / 8;
      const riv = makeMesh(`canister_rivet_${bTag}_${i + 1}`, rivetGeo, matMetal);
      riv.position.set(Math.cos(ang) * (rBand + 0.002 * S), by, Math.sin(ang) * (rBand + 0.002 * S));
      animGroup.add(riv);
    }
  }
  ribGeo.dispose();
  rivetGeo.dispose();

  // 4. Front Armed-Status Latch Bezel, Beacon & Aerospace Stencils (+Z / -Z)
  const bezelW = 0.165 * S;
  const bezelH = 0.175 * S;
  const bezelD = 0.056 * S;
  const bezelY = L.lidHingeY - 0.115 * S;
  const bezelGeo = bakeConvexEdgeHighlight(makeRecessedPanel(bezelW, bezelH, bezelD, 0.022 * S, 0.020 * S, 0.008 * S, { face: '+z' }));
  const latchBezel = markNamedPart(makeMesh('canister_front_latch_bezel', bezelGeo, matTrim));
  latchBezel.position.set(0, bezelY, L.rBody + 0.012 * S);
  animGroup.add(latchBezel);
  bezelGeo.dispose();

  const latchLeverGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.072 * S, 0.026 * S, 0.007 * S, 2, smooth));
  const latchLever = markNamedPart(makeMesh('canister_latch_lever', latchLeverGeo, matBrass));
  latchLever.position.set(0, bezelY - 0.018 * S, L.rBody + 0.042 * S);
  latchLever.rotation.x = openAmount * 0.35;
  animGroup.add(latchLever);
  latchLeverGeo.dispose();

  const beaconGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.020 * S, 1)));
  const armedBeacon = markNamedPart(makeMesh('canister_armed_beacon', beaconGeo, matBeacon, false));
  armedBeacon.position.set(0, bezelY + 0.046 * S, L.rBody + 0.042 * S);
  animGroup.add(armedBeacon);
  beaconGeo.dispose();

  const matFrontStencil = makeCanvasDecal('mat_canister_front_stencil', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E242D';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E09F3E';
    for (let x = -h; x < w + h; x += 28) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0);
      ctx2d.lineTo(x + 14, 0);
      ctx2d.lineTo(x - 4, 22);
      ctx2d.lineTo(x - 18, 22);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.strokeStyle = '#C2CCD6';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CHUTE-01', w * 0.5, h * 0.52, w - 28);
    ctx2d.fillStyle = '#E85D2A';
    ctx2d.font = 'bold 18px monospace';
    ctx2d.fillText('PYRO ARMED // STAND CLEAR', w * 0.5, h * 0.80, w - 28);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.10 });

  mountSurfaceDecal('canister_front_stencil', vesselMesh, matFrontStencil, [0.22 * S, 0.11 * S], {
    face: '+z',
    offsetUV: [0, -L.bodyH * 0.03],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const matRearStencil = makeCanvasDecal('mat_canister_rear_stencil', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252B34';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E09F3E';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('RECOVERY SYS', w * 0.5, h * 0.38, w - 28);
    ctx2d.fillStyle = '#8FD3F4';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('MAX 450 PSI · LOT 09', w * 0.5, h * 0.70, w - 28);
  }, { width: 256, height: 128, roughness: 0.46, metalness: 0.10 });

  mountSurfaceDecal('canister_rear_stencil', vesselMesh, matRearStencil, [0.20 * S, 0.10 * S], {
    face: '-z',
    offsetUV: [0, -L.bodyH * 0.04],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // 5. Asymmetric Side Hardware: +X Pyrotechnic Pressure Manifold & Gauge, -X Carry Handle & Transponder
  const manifoldY = L.baseFlangeH + L.bodyH * 0.52;
  const manifoldGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.195 * S, 0.135 * S, 0.014 * S, 2, smooth));
  const manifold = markNamedPart(makeMesh('canister_pressure_manifold', manifoldGeo, matTrim));
  manifold.position.set(L.rBody + 0.026 * S, manifoldY, 0);
  animGroup.add(manifold);
  manifoldGeo.dispose();

  const rGauge = 0.044 * S;
  const gaugeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [rGauge * 0.65, 0],
    [rGauge, 0.010 * S],
    [rGauge, 0.032 * S],
    [rGauge - 0.005 * S, 0.036 * S],
    [0, 0.036 * S]
  ], lodSeg(18, 12), null, 35));
  const gaugeHousing = markNamedPart(makeMesh('canister_pressure_gauge', gaugeGeo, matBrass));
  gaugeHousing.rotation.z = -Math.PI * 0.5;
  gaugeHousing.position.set(L.rBody + 0.060 * S, manifoldY + 0.036 * S, 0.012 * S);
  animGroup.add(gaugeHousing);
  gaugeGeo.dispose();

  const matGaugeDial = makeCanvasDecal('mat_pressure_gauge_dial', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.44;
    ctx2d.fillStyle = '#F4F7FA';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#2B3038';
    ctx2d.lineWidth = 8;
    ctx2d.stroke();
    ctx2d.strokeStyle = '#3FB950';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.76, Math.PI * 0.85, Math.PI * 1.65);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.76, Math.PI * 1.65, Math.PI * 2.10);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#1E242D';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + r * 0.58, cy - r * 0.36);
    ctx2d.stroke();
    ctx2d.fillStyle = '#1E242D';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 10, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.font = 'bold 20px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('PSI', cx, cy + r * 0.52, w * 0.5);
  }, { width: 128, height: 128, clipCircle: true, roughness: 0.25, metalness: 0.05 });

  mountSurfaceDecal('canister_gauge_dial', gaugeHousing, matGaugeDial, [rGauge * 1.68, rGauge * 1.68], {
    face: '+x',
    shape: 'circle',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  const gaugeGlassGeo = new THREE.CylinderGeometry(rGauge * 0.84, rGauge * 0.84, 0.005 * S, 16);
  const gaugeGlass = makeMesh('canister_gauge_glass', gaugeGlassGeo, matGlass, false);
  gaugeGlass.rotation.z = -Math.PI * 0.5;
  gaugeGlass.position.set(L.rBody + 0.100 * S, manifoldY + 0.036 * S, 0.012 * S);
  animGroup.add(gaugeGlass);
  gaugeGlassGeo.dispose();

  const valveWheel = makeMesh('canister_valve_wheel', new THREE.TorusGeometry(0.030 * S, 0.007 * S, 8, 14), matBrass);
  valveWheel.rotation.y = Math.PI * 0.5;
  valveWheel.position.set(L.rBody + 0.080 * S, manifoldY - 0.052 * S, -0.020 * S);
  animGroup.add(valveWheel);

  const hoseGeo = makeTaperedTube([
    [L.rBody + 0.052 * S, manifoldY - 0.088 * S, 0.025 * S],
    [L.rBody + 0.088 * S, manifoldY - 0.165 * S, 0.055 * S],
    [L.rBody + 0.055 * S, bandYLow + 0.012 * S, 0.052 * S],
    [L.rBody - 0.008 * S, bandYLow, 0.036 * S]
  ], 0.015 * S, 12, 8);
  const hoseMesh = markNamedPart(makeMesh('canister_pressure_hose', hoseGeo, matRubber));
  animGroup.add(hoseMesh);
  hoseGeo.dispose();

  // -X Side Carry Handle & Telemetry Antenna Stub
  const handleY = L.baseFlangeH + L.bodyH * 0.52;
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.036 * S, 0.036 * S, 0.007 * S, 1, 2.6));
  for (const [hTag, hz] of [['f', 0.072 * S], ['b', -0.072 * S]]) {
    const brk = makeMesh(`canister_handle_bracket_${hTag}`, bracketGeo, matMetal);
    brk.position.set(-(L.rBody + 0.012 * S), handleY, hz);
    animGroup.add(brk);
  }
  bracketGeo.dispose();

  const bailGeo = makeTaperedTube([
    [-(L.rBody + 0.022 * S), handleY, 0.072 * S],
    [-(L.rBody + 0.068 * S), handleY - 0.008 * S, 0.058 * S],
    [-(L.rBody + 0.068 * S), handleY - 0.008 * S, -0.058 * S],
    [-(L.rBody + 0.022 * S), handleY, -0.072 * S]
  ], 0.013 * S, 12, 8);
  const bailHandle = markNamedPart(makeMesh('canister_side_handle', bailGeo, matRubber));
  animGroup.add(bailHandle);
  bailGeo.dispose();

  const podGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.115 * S, 0.064 * S, 0.010 * S, 2, smooth));
  const transponder = markNamedPart(makeMesh('canister_telemetry_pod', podGeo, matTrim));
  transponder.position.set(-(L.rBody + 0.016 * S), bandYHigh - 0.065 * S, -0.042 * S);
  animGroup.add(transponder);
  podGeo.dispose();

  const stubGeo = new THREE.CylinderGeometry(0.006 * S, 0.009 * S, 0.088 * S, 8);
  const stub = makeMesh('canister_antenna_stub', stubGeo, matMetal);
  stub.position.set(-(L.rBody + 0.022 * S), bandYHigh + 0.032 * S, -0.042 * S);
  animGroup.add(stub);
  stubGeo.dispose();

  const stubLed = makeMesh('canister_antenna_led', new THREE.SphereGeometry(0.011 * S, 8, 6), matBeacon, false);
  stubLed.position.set(-(L.rBody + 0.022 * S), bandYHigh + 0.078 * S, -0.042 * S);
  animGroup.add(stubLed);

  // 6. Rear Dual-Knuckle Hinge Assembly (-Z)
  const hingeGussetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.145 * S, 0.095 * S, 0.044 * S, 0.010 * S, 2, smooth));
  const hingeGusset = markNamedPart(makeMesh('canister_rear_hinge_base', hingeGussetGeo, matTrim));
  hingeGusset.position.set(0, L.lidHingeY - 0.048 * S, -(L.rBody + 0.012 * S));
  animGroup.add(hingeGusset);
  hingeGussetGeo.dispose();

  const pinGeo = new THREE.CylinderGeometry(0.016 * S, 0.016 * S, 0.165 * S, 10);
  const hingePin = makeMesh('canister_hinge_pin', pinGeo, matMetal);
  hingePin.rotation.z = Math.PI * 0.5;
  hingePin.position.set(0, L.lidHingeY, L.lidHingeZ);
  animGroup.add(hingePin);
  pinGeo.dispose();

  // 7. Structure Knob: Packed Parachute Bundle, Riser Webbing & Drogue Beacon
  if (L.hasChutePack) {
    const chuteH = (L.lidHingeY - L.cavityFloorY) * 0.74;
    const chuteY = L.cavityFloorY + 0.024 * S + chuteH * 0.52;
    const chuteGeo = makeSmoothBlob(L.rInner * 0.84, {
      wSeg: 16, hSeg: 10, amp: 0.065, freq: 3.6,
      scaleX: 1.0, scaleY: (chuteH * 0.58) / (L.rInner * 0.84), scaleZ: 1.0, seed: 19
    });
    const chutePack = markNamedPart(makeMesh('canister_chute_bundle', chuteGeo, matChute));
    chutePack.position.set(0, chuteY, 0);
    animGroup.add(chutePack);
    chuteGeo.dispose();

    const rStrapArc = L.rInner * 0.86;
    const strapTopY = chuteY + chuteH * 0.52;
    const strapBotY = L.cavityFloorY + 0.048 * S;
    for (const [sIdx, rotY] of [[1, 0], [2, Math.PI * 0.5]]) {
      const strapGeo = makeTaperedTube([
        [-rStrapArc, strapBotY, 0],
        [-rStrapArc * 0.92, strapTopY - 0.032 * S, 0],
        [0, strapTopY + 0.008 * S, 0],
        [rStrapArc * 0.92, strapTopY - 0.032 * S, 0],
        [rStrapArc, strapBotY, 0]
      ], 0.015 * S, 14, 6, { profile: 'strap', aspect: 0.35 });
      const strap = makeMesh(`chute_riser_strap_${sIdx}`, strapGeo, matStrap);
      strap.rotation.y = rotY;
      animGroup.add(strap);
      strapGeo.dispose();
    }

    const drogueCapGeo = makeLatheProfile([
      [0, 0],
      [0.062 * S, 0],
      [0.066 * S, 0.016 * S],
      [0.048 * S, 0.032 * S],
      [0, 0.034 * S]
    ], lodSeg(16, 10), null, 34);
    const drogueCap = markNamedPart(makeMesh('chute_drogue_cap', drogueCapGeo, matBrass));
    drogueCap.position.set(0, strapTopY - 0.004 * S, 0);
    animGroup.add(drogueCap);
    drogueCapGeo.dispose();

    const drogueRing = makeMesh('chute_drogue_beacon', new THREE.TorusGeometry(0.036 * S, 0.008 * S, 8, 16), matBeacon, false);
    drogueRing.rotation.x = Math.PI * 0.5;
    drogueRing.position.set(0, strapTopY + 0.030 * S, 0);
    animGroup.add(drogueRing);
  }

  // 8. Articulated Hinged Ejection Lid (Zeroed Rest Pose via lid_open_offset)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-98, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.55, 0, 0] });

  const lidCenterZ = L.rFlangeTop;
  const lidShellGeo = makeLatheProfile([
    [L.rInner - 0.008 * S, 0],
    [L.rLid, 0],
    [L.rLid, 0.038 * S],
    [L.rLid - 0.022 * S, 0.066 * S],
    [L.rLid * 0.68, L.lidH - 0.014 * S],
    [L.rLid * 0.52, L.lidH],
    [0, L.lidH],
    [0, L.lidH - 0.030 * S],
    [L.rInner * 0.72, L.lidH - 0.032 * S],
    [L.rInner - 0.008 * S, 0.026 * S],
    [L.rInner - 0.008 * S, 0]
  ], segRadial, null, 36);
  const lidShell = markNamedPart(makeMesh('canister_ejection_lid', lidShellGeo, matShell));
  lidShell.position.set(0, 0, lidCenterZ);
  lidOffset.add(lidShell);
  lidShellGeo.dispose();

  const lidRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rLid - 0.012 * S, -0.002 * S],
    [L.rLid + 0.010 * S, -0.002 * S],
    [L.rLid + 0.010 * S, 0.034 * S],
    [L.rLid - 0.012 * S, 0.038 * S]
  ], segRadial, null, 36));
  const lidRim = makeMesh('canister_lid_rim', lidRimGeo, matTrim);
  lidRim.position.set(0, 0, lidCenterZ);
  lidOffset.add(lidRim);
  lidRimGeo.dispose();

  // Underside ejection spring plate (visible when lid is opened)
  const plateGeo = makeLatheProfile([
    [0, 0],
    [L.rInner * 0.58, 0],
    [L.rInner * 0.58, 0.014 * S],
    [0, 0.014 * S]
  ], lodSeg(16, 10), null, 35);
  const underPlate = makeMesh('canister_lid_ejection_plate', plateGeo, matMetal);
  underPlate.position.set(0, L.lidH - 0.044 * S, lidCenterZ);
  lidOffset.add(underPlate);
  plateGeo.dispose();

  // Top radial reinforcement ribs & central pull-ring handle
  const lidRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.030 * S, 0.022 * S, L.rLid * 1.56, 0.006 * S, 1, 2.5));
  for (const [rIdx, rotY] of [[1, Math.PI * 0.25], [2, -Math.PI * 0.25]]) {
    const lRib = makeMesh(`canister_lid_rib_${rIdx}`, lidRibGeo, matTrim);
    lRib.position.set(0, L.lidH - 0.022 * S, lidCenterZ);
    lRib.rotation.y = rotY;
    lidOffset.add(lRib);
  }
  lidRibGeo.dispose();

  const pullBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.024 * S, 0.072 * S, 0.007 * S, 1, 2.5));
  const pullBase = makeMesh('canister_lid_pull_base', pullBaseGeo, matMetal);
  pullBase.position.set(0, L.lidH + 0.008 * S, lidCenterZ);
  lidOffset.add(pullBase);
  pullBaseGeo.dispose();

  const pullRing = markNamedPart(makeMesh('canister_lid_pull_ring', new THREE.TorusGeometry(0.040 * S, 0.009 * S, 8, 16), matBrass));
  pullRing.position.set(0, L.lidH + 0.044 * S, lidCenterZ);
  lidOffset.add(pullRing);

  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.072 * S, 0.026 * S, 0.007 * S, 1, 2.6));
  const lidHasp = markNamedPart(makeMesh('canister_lid_hasp', haspGeo, matMetal));
  lidHasp.position.set(0, -0.012 * S, lidCenterZ + L.rLid + 0.010 * S);
  lidOffset.add(lidHasp);
  haspGeo.dispose();

  const matTopCapDecal = makeCanvasDecal('mat_lid_warning_cap', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.46;
    ctx2d.fillStyle = '#252B34';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#E09F3E';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.86, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#E85D2A';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('EJECTION CAP', cx, cy - 34, w * 0.68);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillText('KEEP CLEAR', cx, cy + 40, w * 0.62);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.40, metalness: 0.12 });

  const capDecalDia = L.rLid * 0.92;
  mountSurfaceDecal('canister_lid_warning_decal', lidShell, matTopCapDecal, [capDecalDia, capDecalDia], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  // 9. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + (L.lidHingeY - L.cavityFloorY) * 0.55, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.085 * S, lidCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.rBody + 0.072 * S, manifoldY, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['pipe_port', 'prop_small']
  });

  addAutoCollider([baseFlange, vesselMesh, manifold, latchBezel], {
    name: 'col_canister_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([lidShell, lidRim], {
    name: 'col_canister_lid',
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