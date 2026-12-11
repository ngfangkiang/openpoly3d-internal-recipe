// Asset: healing_supply_crate | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'healing_supply_crate',
  name: 'Healing Supply Crate',
  pack: 'gameplay_trigger',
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
  affordances: ['placeable_floor', 'openable_container', 'healing_station', 'customizable_colorway'],
  sceneTags: ['healing', 'medical', 'supply', 'crate', 'medkit', 'gameplay', 'rescue', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside recessed supply bay for medkits, healing potions, or relic pickups',
    slot_1: 'Left interior supply slot for healing serum vials or stim packs',
    slot_2: 'Right interior supply slot for field bandages or medkit pouches',
    top_stack: 'Top center of closed lid for stacking small medical kits, beacons, or supplies'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'field_medic',
      options: ['field_medic', 'tactical_olive', 'orbital_clinic']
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
      step: 0.04
    },
    hasMedicalSupplies: {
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
      label: 'Field Medic Crate',
      values: { colorway: 'field_medic', accentColor: '', crateWidth: 0.98, hasMedicalSupplies: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Med-Case',
      values: { colorway: 'tactical_olive', accentColor: '', crateWidth: 0.78, hasMedicalSupplies: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Triage Supply Drop',
      values: { colorway: 'orbital_clinic', accentColor: '', crateWidth: 1.22, hasMedicalSupplies: true, openAmount: 0.65, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Emergency Beacon',
      values: { colorway: 'field_medic', accentColor: '#00E5FF', crateWidth: 1.02, hasMedicalSupplies: true, openAmount: 0.55, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Tactical Empty Crate',
      values: { colorway: 'tactical_olive', accentColor: '#FF9E2C', crateWidth: 1.14, hasMedicalSupplies: false, openAmount: 0.35, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'field_medkit_pouch',
    'healing_serum_vial',
    'emergency_flare_beacon',
    'tactical_ammo_crate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['field_medic', 'tactical_olive', 'orbital_clinic'], 'field_medic');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const crateWidth = clamp(options.crateWidth, 0.78, 1.24, 0.98);
  const hasMedicalSupplies = options.hasMedicalSupplies !== undefined ? Boolean(options.hasMedicalSupplies) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, crateWidth, hasMedicalSupplies, openAmount, nightMode, scale: scaleVal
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
    field_medic:    { shell: '#ECEFF4', trim: '#C93B4B', bumper: '#3A414A', metal: '#B8C4D0', foam: '#2E3540', cloth: '#F4EDE2', glow: '#2EE59D', glass: '#8FD3F4' },
    tactical_olive: { shell: '#5A6B52', trim: '#D4A24C', bumper: '#2E333B', metal: '#8A94A0', foam: '#282E35', cloth: '#E8DEC8', glow: '#39E68F', glass: '#8FD3F4' },
    orbital_clinic: { shell: '#DCE6F2', trim: '#2F6FD6', bumper: '#454F5E', metal: '#C8D4E0', foam: '#273244', cloth: '#F5F8FC', glow: '#00E5FF', glass: '#A2E2FA' }
  };
  const pal = PALETTES[colorway] || PALETTES.field_medic;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const baseW = crateWidth * S;
  const baseH = 0.40 * S;
  const baseD = 0.58 * S;
  const footH = 0.042 * S;
  const wallT = 0.048 * S;
  const recessD = baseH * 0.72;
  const lidH = 0.13 * S;
  const archH = 0.065 * S;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const innerW = baseW - wallT * 2 - 0.018 * S;
  const innerD = baseD - wallT * 2 - 0.018 * S;
  const cavityFloorY = footH + baseH - recessD;
  const L = strictLayout({
    S, baseW, baseH, baseD, footH, wallT, recessD, lidH, archH,
    lidHingeY, lidHingeZ, innerW, innerD, cavityFloorY,
    smoothness: clamp(roleProfile.smoothness, 2.2, 2.65, 2.4)
  });

  const matShell = makeMat('mat_crate_shell', 'primary_surface', {
    color: pal.shell, roughness: 0.52, metalness: 0.04,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matTrim = makeMat('mat_crate_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.42, metalness: 0.06
  });
  const matBumper = makeMat('mat_crate_bumper', 'secondary_trim', {
    color: pal.bumper, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matMetal = makeMat('mat_crate_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
  });
  const matFoam = makeMat('mat_crate_foam', 'cloth_accent', {
    color: pal.foam, roughness: 0.88, metalness: 0.0,
    microTexture: true, microKind: 'rubber'
  });
  const matCloth = makeMat('mat_bandage_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.84, metalness: 0.0,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matGlass = makeMat('mat_vial_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.38, depthWrite: false
  });
  const matGlow = makeMat('mat_heal_core', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.40 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.field_medic;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_crate_shell) matByName.mat_crate_shell.color.set(p.shell);
    if (matByName.mat_crate_trim) matByName.mat_crate_trim.color.set(p.trim);
    if (matByName.mat_crate_bumper) matByName.mat_crate_bumper.color.set(p.bumper);
    if (matByName.mat_crate_metal) matByName.mat_crate_metal.color.set(p.metal);
    if (matByName.mat_crate_foam) matByName.mat_crate_foam.color.set(p.foam);
    if (matByName.mat_bandage_cloth) matByName.mat_bandage_cloth.color.set(p.cloth);
    if (matByName.mat_vial_glass) matByName.mat_vial_glass.color.set(p.glass);
    if (matByName.mat_heal_core) {
      matByName.mat_heal_core.color.set(gHex);
      setDayEmissive(matByName.mat_heal_core, gHex, 0.22);
      setNightEmissive(matByName.mat_heal_core, gHex, 1.40);
    }
  });

  const makeCrossPoints = (arm, halfT) => [
    [-halfT, arm], [-halfT, halfT], [-arm, halfT], [-arm, -halfT],
    [-halfT, -halfT], [-halfT, -arm], [halfT, -arm], [halfT, -halfT],
    [arm, -halfT], [arm, halfT], [halfT, halfT], [halfT, arm]
  ];

  // Primary hollow crate base
  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallT, L.recessD, 0.016 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('crate_base', baseGeo, matShell));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  // Four shock feet, corner armor bumpers, and oversized rivets
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.125 * S, L.footH, 0.125 * S, 0.014 * S, 1, L.smoothness));
  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, L.baseH * 0.94, 0.064 * S, 0.014 * S, 1, L.smoothness));
  const rRivet = 0.012 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`crate_foot_${tag}`, footGeo, matBumper);
      foot.position.set(sx * (L.baseW * 0.5 - 0.062 * S), L.footH * 0.5, sz * (L.baseD * 0.5 - 0.062 * S));
      animGroup.add(foot);

      const corner = makeMesh(`crate_corner_${tag}`, cornerGeo, matBumper);
      corner.position.set(sx * (L.baseW * 0.5 - 0.018 * S), L.footH + L.baseH * 0.5, sz * (L.baseD * 0.5 - 0.018 * S));
      animGroup.add(corner);

      for (const [ri, ry] of [[1, 0.18], [2, 0.82]]) {
        const rivet = makeMesh(`crate_rivet_${tag}_${ri}`, rivetGeo, matMetal);
        rivet.position.set(sx * (L.baseW * 0.5 - 0.014 * S), L.footH + L.baseH * ry, sz * (L.baseD * 0.5 + 0.016 * S));
        animGroup.add(rivet);
      }
    }
  }
  footGeo.dispose();
  cornerGeo.dispose();
  rivetGeo.dispose();

  // Lower perimeter skid rail (keeps center fascia clear for front/back decals)
  const skidFrontGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW - 0.12 * S, 0.036 * S, 0.022 * S, 0.008 * S, 1, 2.5));
  for (const [si, sz] of [[1, 1], [2, -1]]) {
    const skid = makeMesh(`crate_skid_rail_${si}`, skidFrontGeo, matTrim);
    skid.position.set(0, L.footH + 0.032 * S, sz * (L.baseD * 0.5 + 0.008 * S));
    animGroup.add(skid);
  }
  skidFrontGeo.dispose();

  // Front center telemetry housing, glowing status bar, and 3D medical cross
  const bezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.15 * S, 0.024 * S, 0.010 * S, 1, 2.6));
  const frontBezel = markNamedPart(makeMesh('crate_front_bezel', bezelGeo, matBumper));
  frontBezel.position.set(0, L.footH + L.baseH * 0.68, L.baseD * 0.5 + 0.010 * S);
  animGroup.add(frontBezel);
  bezelGeo.dispose();

  const statusBarGeo = makeRoundedBox(0.16 * S, 0.022 * S, 0.014 * S, 0.006 * S, 1, 2.4);
  const statusBar = markNamedPart(makeMesh('crate_status_bar', statusBarGeo, matGlow, false));
  statusBar.position.set(0, L.footH + L.baseH * 0.55, L.baseD * 0.5 + 0.022 * S);
  animGroup.add(statusBar);
  statusBarGeo.dispose();

  const frontCrossGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeCrossPoints(0.044 * S, 0.015 * S),
    0.016 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 1 }
  ));
  const frontCross = markNamedPart(makeMesh('crate_front_cross', frontCrossGeo, matTrim));
  frontCross.position.set(0, L.footH + L.baseH * 0.74, L.baseD * 0.5 + 0.024 * S);
  animGroup.add(frontCross);
  frontCrossGeo.dispose();

  // Dual front compression latches
  const latchBodyGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.034 * S, 0.056 * S], [0.034 * S, 0.056 * S], [0.028 * S, -0.056 * S], [-0.028 * S, -0.056 * S]],
    0.022 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const latchBailGeo = makeRoundedBox(0.046 * S, 0.018 * S, 0.018 * S, 0.005 * S, 1, 2.4);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const lx = sx * (L.baseW * 0.28);
    const latch = markNamedPart(makeMesh(`crate_latch_${tag}`, latchBodyGeo, matMetal));
    latch.position.set(lx, L.lidHingeY - 0.068 * S, L.baseD * 0.5 + 0.010 * S);
    animGroup.add(latch);

    const bail = makeMesh(`crate_latch_bail_${tag}`, latchBailGeo, matTrim);
    bail.position.set(lx, L.lidHingeY - 0.118 * S, L.baseD * 0.5 + 0.022 * S);
    animGroup.add(bail);
  }
  latchBodyGeo.dispose();
  latchBailGeo.dispose();

  // Front and rear stenciled decals (unobstructed outer faces)
  const matFrontDecal = makeCanvasDecal('mat_crate_front_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#262C36';
    ctx2d.fillRect(6, 6, w - 12, h - 12);
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#ECEFF4';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('MED-SUPPLY // MK-IV', w * 0.5, h * 0.5, w - 36);
  }, { width: 256, height: 64, roughness: 0.42, metalness: 0.08 });
  mountSurfaceDecal('crate_front_stencil', baseMesh, matFrontDecal, [0.34 * S, 0.075 * S], {
    face: '+z',
    offsetUV: [0, -0.095 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const matRearDecal = makeCanvasDecal('mat_crate_rear_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#2B313C';
    ctx2d.fillRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.fillRect(16, 16, 18, h - 32);
    ctx2d.fillStyle = '#E6ECF2';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('UNIT 04 // SEALED', 46, h * 0.38, w - 62);
    ctx2d.fillStyle = '#9AA6B5';
    ctx2d.font = 'bold 16px monospace';
    ctx2d.fillText('KEEP DRY +4C..+25C', 46, h * 0.68, w - 62);
  }, { width: 256, height: 96, roughness: 0.48, metalness: 0.05 });
  mountSurfaceDecal('crate_rear_stencil', baseMesh, matRearDecal, [0.32 * S, 0.11 * S], {
    face: '-z',
    offsetUV: [-0.04 * S, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Back-3/4 hardware: twin barrel hinges and pressure-equalization valve
  const rKnuckle = 0.020 * S;
  const hingeGeo = makeLatheProfile([
    [0, -0.052 * S], [rKnuckle, -0.052 * S], [rKnuckle, -0.022 * S],
    [rKnuckle * 1.18, -0.018 * S], [rKnuckle * 1.18, 0.018 * S],
    [rKnuckle, 0.022 * S], [rKnuckle, 0.052 * S], [0, 0.052 * S]
  ], lodSeg(12, 8));
  for (const sx of [-1, 1]) {
    const knuckle = makeMesh(`crate_rear_hinge_${sx > 0 ? 'l' : 'r'}`, hingeGeo, matMetal);
    knuckle.rotation.z = Math.PI * 0.5;
    knuckle.position.set(sx * L.baseW * 0.28, L.lidHingeY, L.lidHingeZ - 0.012 * S);
    animGroup.add(knuckle);
  }
  hingeGeo.dispose();

  const rValve = 0.036 * S;
  const valveGeo = makeLatheProfile([
    [0, 0], [rValve, 0], [rValve, 0.014 * S],
    [rValve * 0.72, 0.018 * S], [rValve * 0.72, 0.028 * S], [0, 0.028 * S]
  ], lodSeg(12, 8));
  const rearValve = makeMesh('crate_rear_valve', valveGeo, matMetal);
  rearValve.rotation.x = -Math.PI * 0.5;
  rearValve.position.set(L.baseW * 0.28, L.footH + L.baseH * 0.56, L.lidHingeZ - 0.004 * S);
  animGroup.add(rearValve);
  valveGeo.dispose();

  // Side recessed grab handles (left & right)
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.052 * S, 0.044 * S, 0.006 * S, 1, 2.5));
  const rGrip = 0.013 * S;
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const hx = sx * (L.baseW * 0.5 + 0.008 * S);
    const hy = L.footH + L.baseH * 0.58;
    for (const sz of [-1, 1]) {
      const brk = makeMesh(`crate_handle_brk_${tag}_${sz > 0 ? 'f' : 'b'}`, bracketGeo, matMetal);
      brk.position.set(hx, hy, sz * 0.11 * S);
      animGroup.add(brk);
    }
    const barPts = [
      [hx, hy, -0.11 * S],
      [hx + sx * 0.036 * S, hy - 0.018 * S, -0.095 * S],
      [hx + sx * 0.042 * S, hy - 0.024 * S, 0],
      [hx + sx * 0.036 * S, hy - 0.018 * S, 0.095 * S],
      [hx, hy, 0.11 * S]
    ];
    const barGeo = makeTaperedTube(barPts, rGrip, lodSeg(14, 10), lodSeg(8, 6));
    const bar = markNamedPart(makeMesh(`crate_side_handle_${tag}`, barGeo, matBumper));
    animGroup.add(bar);
    barGeo.dispose();
  }
  bracketGeo.dispose();

  // Interior medical supplies (structure toggle)
  if (hasMedicalSupplies) {
    const foamH = 0.075 * S;
    const foamGeo = makeRecessedPanel(L.innerW, foamH, L.innerD, 0.028 * S, foamH * 0.64, 0.008 * S, { upAxis: '+y' });
    const foamTray = markNamedPart(makeMesh('crate_foam_tray', foamGeo, matFoam));
    foamTray.position.set(0, L.cavityFloorY + foamH * 0.5, 0);
    animGroup.add(foamTray);
    foamGeo.dispose();

    // Left bay: 3 healing serum vials with watertight glass shells, inner glowing serum, and steel caps
    const rVial = 0.038 * S;
    const vialH = 0.21 * S;
    const vialGlassGeo = makeLatheProfile([
      [0, 0], [rVial, 0], [rVial, vialH * 0.76],
      [rVial * 0.68, vialH * 0.88], [rVial * 0.68, vialH], [0, vialH]
    ], lodSeg(14, 10));
    const vialCoreGeo = makeLatheProfile([
      [0, 0.014 * S], [rVial * 0.78, 0.014 * S], [rVial * 0.78, vialH * 0.68], [0, vialH * 0.68]
    ], lodSeg(12, 8));
    const vialCapGeo = makeLatheProfile([
      [0, 0], [rVial * 0.76, 0], [rVial * 0.76, 0.034 * S], [0, 0.034 * S]
    ], lodSeg(12, 8));

    const vialBaseY = L.cavityFloorY + foamH * 0.38;
    const vialSpacingZ = 2 * rVial + 0.026 * S;
    const vialPositions = [
      [-L.innerW * 0.30, -vialSpacingZ * 0.55],
      [-L.innerW * 0.30, vialSpacingZ * 0.55],
      [-L.innerW * 0.14, 0]
    ];
    for (let i = 0; i < vialPositions.length; i++) {
      const [vx, vz] = vialPositions[i];
      const core = makeMesh(`heal_vial_core_${i + 1}`, vialCoreGeo, matGlow, false);
      core.position.set(vx, vialBaseY, vz);
      animGroup.add(core);

      const glass = makeMesh(`heal_vial_glass_${i + 1}`, vialGlassGeo, matGlass, false);
      glass.position.set(vx, vialBaseY, vz);
      animGroup.add(glass);

      const cap = makeMesh(`heal_vial_cap_${i + 1}`, vialCapGeo, matMetal);
      cap.position.set(vx, vialBaseY + vialH - 0.008 * S, vz);
      animGroup.add(cap);
    }
    vialGlassGeo.dispose();
    vialCoreGeo.dispose();
    vialCapGeo.dispose();

    // Right bay: compact hard-shell field medkit pouch
    const kitW = Math.min(0.28 * S, L.innerW * 0.36);
    const kitH = 0.16 * S;
    const kitD = Math.min(0.20 * S, L.innerD * 0.44);
    const kitX = L.innerW * 0.21;
    const kitZ = -L.innerD * 0.16;
    const kitY = L.cavityFloorY + foamH * 0.38 + kitH * 0.5;
    const kitGeo = bakeConvexEdgeHighlight(makeRoundedBox(kitW, kitH, kitD, 0.018 * S, 1, 2.4));
    const medkit = markNamedPart(makeMesh('interior_medkit_case', kitGeo, matTrim));
    medkit.position.set(kitX, kitY, kitZ);
    animGroup.add(medkit);
    kitGeo.dispose();

    const kitCrossGeo = makeBeveledExtrude(
      makeCrossPoints(0.036 * S, 0.012 * S),
      0.010 * S, 0.003 * S, { axis: 'y', cornerRadius: 0.002 * S, bevelSegments: 1 }
    );
    const kitCross = makeMesh('interior_medkit_cross', kitCrossGeo, matShell);
    kitCross.position.set(kitX, kitY + kitH * 0.5 + 0.002 * S, kitZ);
    animGroup.add(kitCross);
    kitCrossGeo.dispose();

    // Front-right bay: twin rolled field bandages with securing bands
    const rBandage = 0.036 * S;
    const bandageLen = Math.min(0.18 * S, L.innerW * 0.28);
    const bandageGeo = makeLatheProfile([
      [0, -bandageLen * 0.5], [rBandage, -bandageLen * 0.5],
      [rBandage, bandageLen * 0.5], [0, bandageLen * 0.5]
    ], lodSeg(12, 8));
    const bandWrapGeo = makeLatheProfile([
      [0, -0.016 * S], [rBandage + 0.005 * S, -0.016 * S],
      [rBandage + 0.005 * S, 0.016 * S], [0, 0.016 * S]
    ], lodSeg(12, 8));

    for (const [bi, dz] of [[1, 0.13 * S], [2, 0.13 * S + rBandage * 2.15]]) {
      const bz = Math.min(L.innerD * 0.32, dz - 0.04 * S);
      const roll = makeMesh(`interior_bandage_${bi}`, bandageGeo, matCloth);
      roll.rotation.z = Math.PI * 0.5;
      roll.position.set(kitX, L.cavityFloorY + foamH * 0.42 + rBandage, bz);
      animGroup.add(roll);

      const wrap = makeMesh(`interior_bandage_strap_${bi}`, bandWrapGeo, matTrim);
      wrap.rotation.z = Math.PI * 0.5;
      wrap.position.set(kitX, L.cavityFloorY + foamH * 0.42 + rBandage, bz);
      animGroup.add(wrap);
    }
    bandageGeo.dispose();
    bandWrapGeo.dispose();
  }

  // Hinged hollow vaulted lid assembly (Zeroed Rest Pose on lid_pivot)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

  const lidGeo = makeVaultedChestBox(L.baseW, L.baseW * 0.96, L.lidH, L.baseD, L.baseD * 0.94, L.archH, {
    hollow: true, wallThickness: 0.036 * S
  });
  const lidMesh = markNamedPart(makeMesh('crate_lid', lidGeo, matShell));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Twin hollow structural over-lid rib bands
  const lidBandGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.068 * S, 0.066 * S, L.lidH + 0.016 * S,
    L.baseD + 0.020 * S, L.baseD * 0.94 + 0.020 * S, L.archH + 0.014 * S,
    { hollow: true, wallThickness: 0.024 * S }
  ));
  for (const [bi, bx] of [[1, -L.baseW * 0.28], [2, L.baseW * 0.28]]) {
    const band = makeMesh(`crate_lid_band_${bi}`, lidBandGeo, matBumper);
    band.position.set(bx, L.lidH * 0.5, L.baseD * 0.5);
    lidOffset.add(band);
  }
  lidBandGeo.dispose();

  // Top-down focal details: raised 3D medical cross, stacking pads, and night beacon strip
  const topCrossGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeCrossPoints(0.115 * S, 0.038 * S),
    0.020 * S, 0.005 * S, { axis: 'y', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const topCross = markNamedPart(makeMesh('crate_lid_top_cross', topCrossGeo, matTrim));
  topCross.position.set(0, L.lidH + L.archH - 0.006 * S, L.baseD * 0.5);
  lidOffset.add(topCross);
  topCrossGeo.dispose();

  const beaconGeo = makeRoundedBox(0.18 * S, 0.016 * S, 0.024 * S, 0.005 * S, 1, 2.4);
  const topBeacon = markNamedPart(makeMesh('crate_lid_beacon', beaconGeo, matGlow, false));
  topBeacon.position.set(0, L.lidH + L.archH * 0.72, L.baseD * 0.86);
  lidOffset.add(topBeacon);
  beaconGeo.dispose();

  const padGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.020 * S, 0.082 * S, 0.008 * S, 1, 2.4));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const pad = makeMesh(`crate_stack_pad_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, padGeo, matBumper);
      pad.position.set(sx * (L.baseW * 0.39), L.lidH + L.archH * 0.44, L.baseD * 0.5 + sz * (L.baseD * 0.34));
      lidOffset.add(pad);
    }
  }
  padGeo.dispose();

  // Front lid latch keepers
  const keeperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.042 * S, 0.024 * S, 0.006 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    const keeper = makeMesh(`crate_lid_keeper_${sx > 0 ? 'l' : 'r'}`, keeperGeo, matMetal);
    keeper.position.set(sx * (L.baseW * 0.28), 0.020 * S, L.baseD + 0.012 * S);
    lidOffset.add(keeper);
  }
  keeperGeo.dispose();

  // Standard sockets & analytical physics collider
  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + 0.09 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-L.innerW * 0.24, L.cavityFloorY + 0.08 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', animGroup, [L.innerW * 0.22, L.cavityFloorY + 0.08 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.archH + 0.016 * S, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_crate_body',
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