// Asset: tactical_supply_box | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Hard-cased stylized tactical supply box with hollow recessed cavity, hinged lid, dual latches, and optional interior supply loadout.
export const meta = {
  id: 'tactical_supply_box',
  name: 'Tactical Supply Box',
  pack: 'destructible_debris',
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
  affordances: ['placeable_floor', 'openable_container', 'loot_source', 'customizable_colorway'],
  sceneTags: ['tactical', 'supply', 'crate', 'military', 'container', 'ammo', 'medkit', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of interior tactical cavity for supply packs or glowing objective pickups',
    top_stack: 'Top center of reinforced lid for stacking gear, lanterns, or secondary crates',
    slot_1: 'Left interior supply bay for ammo magazines or field rations',
    slot_2: 'Right interior supply bay for tactical radio or power cells'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'olive_drab',
      options: ['olive_drab', 'desert_tan', 'arctic_ops']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boxWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.94,
      min: 0.72,
      max: 1.16,
      step: 0.04
    },
    hasSupplyLoadout: {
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
      label: 'Olive Tactical Supply Box',
      values: { colorway: 'olive_drab', accentColor: '', boxWidth: 0.94, hasSupplyLoadout: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Field Case',
      values: { colorway: 'desert_tan', accentColor: '', boxWidth: 0.72, hasSupplyLoadout: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Heavy Arctic Supply Trunk',
      values: { colorway: 'arctic_ops', accentColor: '', boxWidth: 1.16, hasSupplyLoadout: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Ops Beacon Crate',
      values: { colorway: 'olive_drab', accentColor: '#00E5FF', boxWidth: 0.98, hasSupplyLoadout: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Desert Empty Case',
      values: { colorway: 'desert_tan', accentColor: '#FF9E2C', boxWidth: 1.08, hasSupplyLoadout: false, openAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'tactical_ammo_canister',
    'field_medkit_pouch',
    'portable_comms_radio',
    'folding_camp_generator'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeTaperedTube, makeBeveledExtrude, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['olive_drab', 'desert_tan', 'arctic_ops'], 'olive_drab');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boxWidth = clamp(options.boxWidth, 0.72, 1.16, 0.94);
  const hasSupplyLoadout = options.hasSupplyLoadout !== undefined ? Boolean(options.hasSupplyLoadout) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, boxWidth, hasSupplyLoadout, openAmount, nightMode, scale: scaleVal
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
    olive_drab: { body: '#4A5D3E', bumper: '#2A3038', metal: '#5A6572', brass: '#D4A24C', foam: '#353B44', med: '#C93B4B', led: '#FF9E2C', radio: '#3B424D' },
    desert_tan: { body: '#B59B6F', bumper: '#3A352E', metal: '#666E78', brass: '#D9A74A', foam: '#3E3A34', med: '#C93B4B', led: '#56A846', radio: '#46423A' },
    arctic_ops: { body: '#CBD4DE', bumper: '#2F3845', metal: '#738294', brass: '#C9A355', foam: '#343D4A', med: '#D93B4E', led: '#00E5FF', radio: '#3E4857' }
  };
  const pal = PALETTES[colorway] || PALETTES.olive_drab;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.65, 2.48);
  const baseW = boxWidth * S;
  const baseH = 0.36 * S;
  const baseD = 0.56 * S;
  const footH = 0.032 * S;
  const wallT = 0.052 * S;
  const recessD = baseH * 0.74;
  const cavityFloorY = footH + baseH - recessD;
  const innerW = baseW - wallT * 2 - 0.016 * S;
  const innerD = baseD - wallT * 2 - 0.016 * S;
  const lidH = 0.115 * S;
  const archH = 0.042 * S;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const rRivet = 0.010 * S;
  const rHinge = 0.018 * S;

  const L = strictLayout({
    S, smooth, baseW, baseH, baseD, footH, wallT, recessD, cavityFloorY,
    innerW, innerD, lidH, archH, lidHingeY, lidHingeZ, rRivet, rHinge, hasSupplyLoadout
  });

  const matBody = makeMat('mat_box_body', 'primary_surface', {
    color: pal.body, roughness: 0.72, metalness: 0.06,
    microKind: 'panel_lines', weathering: 'subtle'
  });
  const matBumper = makeMat('mat_box_bumper', 'secondary_trim', {
    color: pal.bumper, roughness: 0.86, metalness: 0.04,
    microKind: 'rubber', weathering: 'subtle'
  });
  const matMetal = makeMat('mat_box_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_box_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
  });
  const matFoam = makeMat('mat_box_foam', 'cloth_accent', {
    color: pal.foam, roughness: 0.90, metalness: 0.0
  });
  const matMed = makeMat('mat_med_pack', 'cloth_accent', {
    color: pal.med, roughness: 0.62, metalness: 0.04, microKind: 'cloth_fold'
  });
  const matRadio = makeMat('mat_comms_body', 'secondary_trim', {
    color: pal.radio, roughness: 0.52, metalness: 0.16, microKind: 'knurled_grip'
  });
  const matGlass = makeMat('mat_lens_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.10, metalness: 0.20,
    transparent: true, opacity: 0.42, depthWrite: false
  });
  const matLed = makeMat('mat_status_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.12,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.olive_drab;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_box_body) matByName.mat_box_body.color.set(p.body);
    if (matByName.mat_box_bumper) matByName.mat_box_bumper.color.set(p.bumper);
    if (matByName.mat_box_metal) matByName.mat_box_metal.color.set(p.metal);
    if (matByName.mat_box_brass) matByName.mat_box_brass.color.set(p.brass);
    if (matByName.mat_box_foam) matByName.mat_box_foam.color.set(p.foam);
    if (matByName.mat_med_pack) matByName.mat_med_pack.color.set(p.med);
    if (matByName.mat_comms_body) matByName.mat_comms_body.color.set(p.radio);
    if (matByName.mat_status_led) {
      matByName.mat_status_led.color.set(lHex);
      setDayEmissive(matByName.mat_status_led, lHex, 0.22);
      setNightEmissive(matByName.mat_status_led, lHex, 1.45);
    }
  });

  // Primary hollow case tub
  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallT, L.recessD, 0.016 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('supply_box_base', baseGeo, matBody));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  // Skid runners & corner armor bumpers
  const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, L.footH, L.baseD - 0.04 * S, 0.010 * S, 2, L.smooth));
  for (const sx of [-1, 1]) {
    const skid = makeMesh(`box_skid_${sx > 0 ? 'l' : 'r'}`, skidGeo, matBumper);
    skid.position.set(sx * (L.baseW * 0.5 - 0.075 * S), L.footH * 0.5, 0);
    animGroup.add(skid);
  }
  skidGeo.dispose();

  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.baseH + 0.014 * S, 0.068 * S, 0.014 * S, 2, L.smooth));
  const rivetGeo = new THREE.CylinderGeometry(L.rRivet, L.rRivet, 0.014 * S, 6);
  rivetGeo.rotateX(Math.PI / 2);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const corner = makeMesh(`box_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerGeo, matBumper);
      corner.position.set(sx * (L.baseW * 0.5 - 0.022 * S), L.footH + L.baseH * 0.5, sz * (L.baseD * 0.5 - 0.022 * S));
      animGroup.add(corner);

      for (const ry of [0.22, 0.78]) {
        const rivet = makeMesh(`box_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}_${ry > 0.5 ? 't' : 'b'}`, rivetGeo, matBrass);
        rivet.position.set(sx * (L.baseW * 0.5 - 0.024 * S), L.footH + L.baseH * ry, sz * (L.baseD * 0.5 + 0.012 * S));
        animGroup.add(rivet);
      }
    }
  }
  cornerGeo.dispose();
  rivetGeo.dispose();

  // Front & rear vertical reinforcement ribs
  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.baseH * 0.84, 0.024 * S, 0.008 * S, 2, L.smooth));
  const ribX = L.baseW * 0.29;
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const rib = makeMesh(`box_rib_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, ribGeo, matBody);
      rib.position.set(sx * ribX, L.footH + L.baseH * 0.5, sz * (L.baseD * 0.5 + 0.006 * S));
      animGroup.add(rib);
    }
  }
  ribGeo.dispose();

  // Side heavy carry handles (left & right)
  const handlePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.13 * S, 0.24 * S, 0.007 * S, 2, L.smooth));
  const handleGripGeo = makeRoundedBox(0.028 * S, 0.028 * S, 0.125 * S, 0.009 * S, 2, 2.3);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const plate = makeMesh(`handle_plate_${tag}`, handlePlateGeo, matBumper);
    plate.position.set(sx * (L.baseW * 0.5 + 0.004 * S), L.footH + L.baseH * 0.56, 0);
    animGroup.add(plate);

    const barPts = [
      [sx * (L.baseW * 0.5 + 0.006 * S), L.footH + L.baseH * 0.62, -0.088 * S],
      [sx * (L.baseW * 0.5 + 0.056 * S), L.footH + L.baseH * 0.50, -0.072 * S],
      [sx * (L.baseW * 0.5 + 0.056 * S), L.footH + L.baseH * 0.50,  0.072 * S],
      [sx * (L.baseW * 0.5 + 0.006 * S), L.footH + L.baseH * 0.62,  0.088 * S]
    ];
    const barGeo = makeTaperedTube(barPts, 0.011 * S, 16, 8, { capEnds: true });
    const bar = markNamedPart(makeMesh(`side_handle_${tag}`, barGeo, matMetal));
    animGroup.add(bar);
    barGeo.dispose();

    const grip = makeMesh(`side_handle_grip_${tag}`, handleGripGeo, matBumper);
    grip.position.set(sx * (L.baseW * 0.5 + 0.056 * S), L.footH + L.baseH * 0.50, 0);
    animGroup.add(grip);
  }
  handlePlateGeo.dispose();
  handleGripGeo.dispose();

  // Front telemetry status lock module (+Z center upper)
  const lockHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.105 * S, 0.032 * S, 0.009 * S, 2, L.smooth));
  const lockHousing = markNamedPart(makeMesh('front_telemetry_module', lockHousingGeo, matBumper));
  lockHousing.position.set(0, L.lidHingeY - 0.072 * S, L.baseD * 0.5 + 0.012 * S);
  animGroup.add(lockHousing);
  lockHousingGeo.dispose();

  const matTelemetryScreen = makeCanvasDecal('mat_telemetry_screen', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#141B22';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#3A4A58';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.fillRect(22, 24, 96, 18);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.fillRect(22, 54, 152, 14);
    ctx2d.fillStyle = '#DCE6F0';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.textAlign = 'right';
    ctx2d.fillText('OK-94', w - 20, 98, w - 40);
  }, { width: 256, height: 128, roughness: 0.22, metalness: 0.10, transparent: false });

  mountSurfaceDecal('telemetry_screen_decal', lockHousing, matTelemetryScreen, [0.115 * S, 0.058 * S], {
    face: '+z',
    offsetUV: [-0.022 * S, 0],
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  const glassGeo = makeRoundedBox(0.122 * S, 0.064 * S, 0.006 * S, 0.002 * S, 1, 2.2);
  const glassPane = makeMesh('telemetry_glass', glassGeo, matGlass, false);
  glassPane.position.set(-0.022 * S, L.lidHingeY - 0.072 * S, L.baseD * 0.5 + 0.032 * S);
  animGroup.add(glassPane);
  glassGeo.dispose();

  const ledGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.052 * S, 0.016 * S, 0.006 * S, 1, 2.4));
  const ledMesh = markNamedPart(makeMesh('status_beacon_led', ledGeo, matLed, false));
  ledMesh.position.set(0.064 * S, L.lidHingeY - 0.072 * S, L.baseD * 0.5 + 0.026 * S);
  animGroup.add(ledMesh);
  ledGeo.dispose();

  // Front & rear tactical stencil decals
  const matFrontStencil = makeCanvasDecal('mat_front_stencil', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = 'rgba(24, 28, 32, 0.84)';
    ctx2d.fillRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E5B23A';
    for (let i = 0; i < 8; i++) {
      ctx2d.beginPath();
      ctx2d.moveTo(16 + i * 36, h - 28);
      ctx2d.lineTo(34 + i * 36, h - 28);
      ctx2d.lineTo(24 + i * 36, h - 14);
      ctx2d.lineTo(6 + i * 36, h - 14);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#F2F5F8';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('SUP-04 // TACTICAL', w * 0.5, 58, w - 44);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 18px monospace';
    ctx2d.fillText('CLASS-V FIELD RESUPPLY', w * 0.5, 86, w - 44);
  }, { width: 320, height: 128, roughness: 0.48, metalness: 0.08 });

  mountSurfaceDecal('front_supply_stencil', baseMesh, matFrontStencil, [L.baseW * 0.44, 0.135 * S], {
    face: '+z',
    offsetUV: [0, -0.088 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const matRearPlate = makeCanvasDecal('mat_rear_spec_plate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#20262E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9BA6B2';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#DCE4EC';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('MIL-STD-810H', w * 0.5, 48, w - 36);
    ctx2d.fillStyle = '#E5B23A';
    for (let b = 0; b < 14; b++) {
      const bw = b % 3 === 0 ? 8 : 4;
      ctx2d.fillRect(36 + b * 14, 68, bw, 36);
    }
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.18 });

  mountSurfaceDecal('rear_spec_plate', baseMesh, matRearPlate, [L.baseW * 0.36, 0.13 * S], {
    face: '-z',
    offsetUV: [0, -0.02 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Rear heavy hinge barrels (back_34 detail)
  const hingeBarrelGeo = new THREE.CylinderGeometry(L.rHinge, L.rHinge, 0.095 * S, 10);
  hingeBarrelGeo.rotateZ(Math.PI / 2);
  const hingeStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.092 * S, 0.020 * S, 0.006 * S, 1, 2.5));
  for (const [hIdx, hx] of [[1, -L.baseW * 0.30], [2, 0], [3, L.baseW * 0.30]]) {
    const barrel = makeMesh(`rear_hinge_barrel_${hIdx}`, hingeBarrelGeo, matMetal);
    barrel.position.set(hx, L.lidHingeY, L.lidHingeZ - 0.010 * S);
    animGroup.add(barrel);

    const strap = makeMesh(`rear_hinge_strap_${hIdx}`, hingeStrapGeo, matBumper);
    strap.position.set(hx, L.lidHingeY - 0.048 * S, L.lidHingeZ - 0.008 * S);
    animGroup.add(strap);
  }
  hingeBarrelGeo.dispose();
  hingeStrapGeo.dispose();

  // Optional interior tactical supply loadout
  if (L.hasSupplyLoadout) {
    const foamH = 0.055 * S;
    const foamGeo = makeRoundedBox(L.innerW, foamH, L.innerD, 0.008 * S, 1, 2.4);
    const foamTray = markNamedPart(makeMesh('interior_foam_tray', foamGeo, matFoam));
    foamTray.position.set(0, L.cavityFloorY + foamH * 0.5, 0);
    animGroup.add(foamTray);
    foamGeo.dispose();

    const itemBaseY = L.cavityFloorY + foamH - 0.006 * S;
    const bayStepX = L.innerW * 0.31;

    // Left bay: Twin ammo magazines / canisters
    const ammoW = Math.min(0.18 * S, L.innerW * 0.26);
    const ammoH = 0.135 * S;
    const ammoD = Math.min(0.145 * S, L.innerD * 0.38);
    const ammoGeo = bakeConvexEdgeHighlight(makeRoundedBox(ammoW, ammoH, ammoD, 0.012 * S, 2, 2.5));
    const ammoClipGeo = bakeConvexEdgeHighlight(makeRoundedBox(ammoW * 0.42, 0.022 * S, ammoD * 0.35, 0.005 * S, 1, 2.4));
    for (const [ai, az] of [[1, -ammoD * 0.58], [2, ammoD * 0.58]]) {
      const ammo = markNamedPart(makeMesh(`supply_ammo_pack_${ai}`, ammoGeo, matMetal));
      ammo.position.set(-bayStepX, itemBaseY + ammoH * 0.5, az);
      animGroup.add(ammo);

      const clip = makeMesh(`supply_ammo_clasp_${ai}`, ammoClipGeo, matBrass);
      clip.position.set(-bayStepX, itemBaseY + ammoH + 0.006 * S, az);
      animGroup.add(clip);
    }
    ammoGeo.dispose();
    ammoClipGeo.dispose();

    // Center bay: High-contrast field medkit pouch
    const medW = Math.min(0.21 * S, L.innerW * 0.28);
    const medH = 0.145 * S;
    const medD = Math.min(0.28 * S, L.innerD * 0.72);
    const medGeo = bakeConvexEdgeHighlight(makeRoundedBox(medW, medH, medD, 0.018 * S, 2, 2.3));
    const medMesh = markNamedPart(makeMesh('supply_field_medkit', medGeo, matMed));
    medMesh.position.set(0, itemBaseY + medH * 0.5, 0);
    animGroup.add(medMesh);
    medGeo.dispose();

    const matMedCross = makeCanvasDecal('mat_medkit_cross', (ctx2d, w, h) => {
      ctx2d.clearRect(0, 0, w, h);
      ctx2d.fillStyle = '#F7FAFC';
      ctx2d.fillRect(w * 0.38, h * 0.14, w * 0.24, h * 0.72);
      ctx2d.fillRect(w * 0.14, h * 0.38, w * 0.72, h * 0.24);
    }, { width: 128, height: 128, roughness: 0.42, metalness: 0.02 });

    mountSurfaceDecal('medkit_cross_decal', medMesh, matMedCross, [medW * 0.62, medW * 0.62], {
      face: '+y',
      surfaceOffset: 0.004 * S,
      parent: animGroup
    });

    // Right bay: Tactical comms radio transceiver with folded antenna & LED
    const radW = Math.min(0.17 * S, L.innerW * 0.25);
    const radH = 0.13 * S;
    const radD = Math.min(0.26 * S, L.innerD * 0.68);
    const radGeo = bakeConvexEdgeHighlight(makeRoundedBox(radW, radH, radD, 0.014 * S, 2, 2.5));
    const radMesh = markNamedPart(makeMesh('supply_comms_radio', radGeo, matRadio));
    radMesh.position.set(bayStepX, itemBaseY + radH * 0.5, 0);
    animGroup.add(radMesh);
    radGeo.dispose();

    const dialGeo = new THREE.CylinderGeometry(0.022 * S, 0.024 * S, 0.022 * S, 10);
    const dial = makeMesh('comms_radio_dial', dialGeo, matBrass);
    dial.position.set(bayStepX - radW * 0.18, itemBaseY + radH + 0.008 * S, radD * 0.24);
    animGroup.add(dial);
    dialGeo.dispose();

    const antGeo = new THREE.CylinderGeometry(0.007 * S, 0.010 * S, radD * 0.85, 8);
    antGeo.rotateX(Math.PI / 2);
    const ant = makeMesh('comms_radio_antenna', antGeo, matBumper);
    ant.position.set(bayStepX + radW * 0.28, itemBaseY + radH + 0.006 * S, -radD * 0.04);
    animGroup.add(ant);
    antGeo.dispose();

    const radLedGeo = new THREE.BoxGeometry(0.022 * S, 0.012 * S, 0.022 * S);
    const radLed = makeMesh('comms_radio_led', radLedGeo, matLed, false);
    radLed.position.set(bayStepX - radW * 0.18, itemBaseY + radH + 0.005 * S, -radD * 0.22);
    animGroup.add(radLed);
    radLedGeo.dispose();
  }

  // Hinged lid assembly (Zeroed Rest Pose + offset sink)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.52, 0, 0] });

  const lidGeo = makeVaultedChestBox(L.baseW, L.baseW * 0.96, L.lidH, L.baseD, L.baseD * 0.94, L.archH, {
    hollow: true, wallThickness: 0.032 * S
  });
  const lidMesh = markNamedPart(makeMesh('supply_box_lid', lidGeo, matBody));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Lid top armor plate + twin stacking ribs (top_down polish)
  const topPlateW = L.baseW * 0.52;
  const topPlateD = L.baseD * 0.62;
  const topPlateY = L.lidH + L.archH - 0.004 * S;
  const topPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(topPlateW, 0.020 * S, topPlateD, 0.008 * S, 2, L.smooth));
  const topPlate = markNamedPart(makeMesh('lid_top_plate', topPlateGeo, matBumper));
  topPlate.position.set(0, topPlateY, L.baseD * 0.5);
  lidOffset.add(topPlate);
  topPlateGeo.dispose();

  const matTopStencil = makeCanvasDecal('mat_lid_top_stencil', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E5B23A';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.fillStyle = '#F2F5F8';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('SUPPLY', w * 0.5, h * 0.44, w - 56);
    ctx2d.fillStyle = '#E5B23A';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.fillText('UNIT // 04-A', w * 0.5, h * 0.72, w - 56);
  }, { width: 320, height: 192, roughness: 0.46, metalness: 0.08 });

  mountSurfaceDecal('lid_top_stencil_decal', topPlate, matTopStencil, [topPlateW * 0.84, topPlateD * 0.80], {
    face: '+y',
    surfaceOffset: 0.004 * S,
    parent: lidOffset
  });

  const lidRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.028 * S, L.baseD * 0.78, 0.009 * S, 2, L.smooth));
  for (const sx of [-1, 1]) {
    const lRib = makeMesh(`lid_top_rib_${sx > 0 ? 'l' : 'r'}`, lidRibGeo, matBumper);
    lRib.position.set(sx * (L.baseW * 0.36), topPlateY - 0.004 * S, L.baseD * 0.5);
    lidOffset.add(lRib);
  }
  lidRibGeo.dispose();

  // Lid front twin heavy draw latches
  const latchBodyGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.036 * S, 0.055 * S], [0.036 * S, 0.055 * S], [0.030 * S, -0.068 * S], [-0.030 * S, -0.068 * S]],
    0.024 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.007 * S, bevelSegments: 1 }
  ));
  const latchPinGeo = new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.086 * S, 8);
  latchPinGeo.rotateZ(Math.PI / 2);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const latch = markNamedPart(makeMesh(`lid_latch_${tag}`, latchBodyGeo, matMetal));
    latch.position.set(sx * (L.baseW * 0.29), 0.006 * S, L.baseD + 0.016 * S);
    lidOffset.add(latch);

    const pin = makeMesh(`lid_latch_pin_${tag}`, latchPinGeo, matBrass);
    pin.position.set(sx * (L.baseW * 0.29), 0.038 * S, L.baseD + 0.024 * S);
    lidOffset.add(pin);
  }
  latchBodyGeo.dispose();
  latchPinGeo.dispose();

  // Sockets & analytical collider
  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + 0.09 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.archH + 0.016 * S, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [-L.innerW * 0.31, L.cavityFloorY + 0.08 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', animGroup, [L.innerW * 0.31, L.cavityFloorY + 0.08 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_supply_box_body',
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