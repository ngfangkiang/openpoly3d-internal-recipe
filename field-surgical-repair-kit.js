// Asset: field_surgical_repair_kit | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'field_surgical_repair_kit',
  name: 'Field Surgical Repair Kit',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.58,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'loot_source', 'customizable_colorway'],
  sceneTags: ['medical', 'surgical', 'field_kit', 'repair', 'emergency', 'prop', 'container'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center surgical tray bay for extra med-vials, tools, or field pickups',
    top_stack: 'Top center of closed surgical case for stacking small field gear',
    slot_1: 'Right exterior rail mount for clip-on diagnostic modules or trauma pouches'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'trauma_white',
      options: ['trauma_white', 'tactical_olive', 'rescue_amber']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    caseWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.74,
      min: 0.58,
      max: 0.96,
      step: 0.04
    },
    hasSurgicalTray: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.55,
      min: 0.0,
      max: 1.0,
      step: 0.05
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
      label: 'Trauma White Field Kit',
      values: { colorway: 'trauma_white', accentColor: '', caseWidth: 0.74, hasSurgicalTray: true, openAmount: 0.55, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Sealed Tactical Case',
      values: { colorway: 'tactical_olive', accentColor: '', caseWidth: 0.58, hasSurgicalTray: false, openAmount: 0.0, nightMode: false, scale: 0.78 }
    },
    grand_max: {
      label: 'Grand Rescue Surgical Rig',
      values: { colorway: 'rescue_amber', accentColor: '', caseWidth: 0.96, hasSurgicalTray: true, openAmount: 0.85, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Triage Active Kit',
      values: { colorway: 'tactical_olive', accentColor: '#00E5FF', caseWidth: 0.78, hasSurgicalTray: true, openAmount: 0.75, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Empty Supply Shell',
      values: { colorway: 'rescue_amber', accentColor: '#FF3B6B', caseWidth: 0.88, hasSurgicalTray: false, openAmount: 0.35, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'portable_defibrillator_pack',
    'sterile_bio_vial_rack',
    'folding_field_stretcher',
    'tactical_med_supply_crate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeDiamondBlade,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['trauma_white', 'tactical_olive', 'rescue_amber'], 'trauma_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const caseWidth = clamp(options.caseWidth, 0.58, 0.96, 0.74);
  const hasSurgicalTray = options.hasSurgicalTray !== undefined ? Boolean(options.hasSurgicalTray) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.55);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, caseWidth, hasSurgicalTray, openAmount, nightMode, scale: scaleVal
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
    trauma_white:   { shell: '#E6ECF2', bumper: '#343C47', steel: '#C2CEDB', brass: '#D4A24C', cloth: '#C93B4B', foam: '#2A313C', emissive: '#00E5FF' },
    tactical_olive: { shell: '#4E6349', bumper: '#2B3036', steel: '#B4C0CC', brass: '#C89B42', cloth: '#8C4430', foam: '#23282E', emissive: '#3FB950' },
    rescue_amber:   { shell: '#D9822B', bumper: '#2E343F', steel: '#C4D0DC', brass: '#E6B84C', cloth: '#B8323C', foam: '#2B313B', emissive: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.trauma_white;
  const glowHex = resolveHex(accentColor, pal.emissive);

  const S = scaleVal;
  const baseW = caseWidth * S;
  const baseH = 0.24 * S;
  const baseD = 0.48 * S;
  const footH = 0.028 * S;
  const wallThick = 0.036 * S;
  const lidH = 0.105 * S;
  const archH = 0.032 * S;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const innerW = baseW - wallThick * 2.25;
  const innerD = baseD - wallThick * 2.25;
  const cavityFloorY = footH + baseH * 0.28;
  const trayTopY = footH + baseH * 0.68;
  const rVial = 0.020 * S;
  const rSpool = 0.024 * S;
  const rValve = 0.028 * S;
  const rBeacon = 0.022 * S;
  const rRivet = 0.008 * S;
  const rRoll = 0.042 * S;

  const L = strictLayout({
    S, baseW, baseH, baseD, footH, wallThick, lidH, archH,
    lidHingeY, lidHingeZ, innerW, innerD, cavityFloorY, trayTopY,
    rVial, rSpool, rValve, rBeacon, rRivet, rRoll
  });

  const smooth = roleProfile.smoothness || 2.35;

  const matShell = makeMat('mat_kit_shell', 'primary_surface', {
    color: pal.shell, roughness: 0.42, metalness: 0.06,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matBumper = makeMat('mat_kit_bumper', 'secondary_trim', {
    color: pal.bumper, roughness: 0.86, metalness: 0.04,
    microTexture: true, microKind: 'rubber', weathering: 'subtle'
  });
  const matSteel = makeMat('mat_kit_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matBrass = makeMat('mat_kit_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
  });
  const matCloth = makeMat('mat_kit_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.82, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matFoam = makeMat('mat_kit_foam', 'secondary_trim', {
    color: pal.foam, roughness: 0.90, metalness: 0.0
  });
  const matGauze = makeMat('mat_kit_gauze', 'cloth_accent', {
    color: '#F4F1EA', roughness: 0.88, metalness: 0.0,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matGlass = makeMat('mat_kit_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.42, side: THREE.FrontSide, depthWrite: false
  });
  const matEmissive = makeMat('mat_kit_emissive', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.40 : 0.24,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });

  const matEmblemDecal = makeCanvasDecal('mat_kit_emblem_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#242B34';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.fillRect(24, h * 0.5 - 10, 44, 20);
    ctx2d.fillRect(36, h * 0.5 - 22, 20, 44);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SURGICAL MK-IV', 82, h * 0.36, w - 96);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 14px sans-serif';
    ctx2d.fillText('FIELD REPAIR UNIT', 82, h * 0.68, w - 96);
  }, { width: 256, height: 96, roughness: 0.36, metalness: 0.18 });

  const matGaugeDecal = makeCanvasDecal('mat_kit_gauge_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.44;
    ctx2d.fillStyle = '#182028';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#C2CEDB';
    ctx2d.lineWidth = 6;
    ctx2d.stroke();
    ctx2d.strokeStyle = '#3FB950';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.72, Math.PI * 0.85, Math.PI * 1.65);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.72, Math.PI * 1.68, Math.PI * 2.15);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#FFF6E5';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + r * 0.52, cy - r * 0.36);
    ctx2d.stroke();
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 8, 0, Math.PI * 2);
    ctx2d.fill();
  }, { size: 128, clipCircle: true, roughness: 0.18, metalness: 0.12 });

  const matScreenDecal = makeCanvasDecal('mat_kit_screen_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D1821';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1E3A4C';
    ctx2d.lineWidth = 2;
    for (let gx = 32; gx < w; gx += 32) {
      ctx2d.beginPath(); ctx2d.moveTo(gx, 0); ctx2d.lineTo(gx, h); ctx2d.stroke();
    }
    for (let gy = 32; gy < h; gy += 32) {
      ctx2d.beginPath(); ctx2d.moveTo(0, gy); ctx2d.lineTo(w, gy); ctx2d.stroke();
    }
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.moveTo(14, h * 0.55);
    ctx2d.lineTo(w * 0.28, h * 0.55);
    ctx2d.lineTo(w * 0.36, h * 0.22);
    ctx2d.lineTo(w * 0.44, h * 0.80);
    ctx2d.lineTo(w * 0.52, h * 0.45);
    ctx2d.lineTo(w * 0.62, h * 0.55);
    ctx2d.lineTo(w - 14, h * 0.55);
    ctx2d.stroke();
    ctx2d.fillStyle = '#8FD3F4';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('VITALS SYNC // 98%', 16, 26, w - 32);
    ctx2d.fillStyle = '#3FB950';
    ctx2d.font = 'bold 15px sans-serif';
    ctx2d.fillText('STERILE FIELD READY', 16, h - 16, w - 32);
  }, {
    width: 256, height: 128, transparent: false, roughness: 0.16, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 0.85 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.85,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.trauma_white;
    const gHex = rHex(applied.accentColor, p.emissive);
    if (matByName.mat_kit_shell) matByName.mat_kit_shell.color.set(p.shell);
    if (matByName.mat_kit_bumper) matByName.mat_kit_bumper.color.set(p.bumper);
    if (matByName.mat_kit_steel) matByName.mat_kit_steel.color.set(p.steel);
    if (matByName.mat_kit_brass) matByName.mat_kit_brass.color.set(p.brass);
    if (matByName.mat_kit_cloth) matByName.mat_kit_cloth.color.set(p.cloth);
    if (matByName.mat_kit_foam) matByName.mat_kit_foam.color.set(p.foam);
    if (matByName.mat_kit_emissive) {
      matByName.mat_kit_emissive.color.set(gHex);
      setDayEmissive(matByName.mat_kit_emissive, gHex, 0.24);
      setNightEmissive(matByName.mat_kit_emissive, gHex, 1.40);
    }
    if (matByName.mat_kit_screen_decal) {
      setDayEmissive(matByName.mat_kit_screen_decal, gHex, 0.22);
      setNightEmissive(matByName.mat_kit_screen_decal, gHex, 0.85);
    }
  });

  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallThick, L.baseH * 0.72, 0.014 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('kit_case_base', baseGeo, matShell));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, L.footH + 0.008 * S, 0.095 * S, 0.012 * S, 2, smooth));
  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.baseH + 0.014 * S, 0.056 * S, 0.014 * S, 2, smooth));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`kit_foot_${tag}`, footGeo, matBumper);
      foot.position.set(sx * (L.baseW * 0.5 - 0.062 * S), L.footH * 0.5, sz * (L.baseD * 0.5 - 0.062 * S));
      animGroup.add(foot);

      const corner = makeMesh(`kit_corner_${tag}`, cornerGeo, matBumper);
      corner.position.set(sx * (L.baseW * 0.5 - 0.016 * S), L.footH + L.baseH * 0.5, sz * (L.baseD * 0.5 - 0.016 * S));
      animGroup.add(corner);

      const rivet = makeMesh(`kit_rivet_${tag}`, rivetGeo, matSteel);
      rivet.position.set(sx * (L.baseW * 0.5 - 0.016 * S), L.footH + L.baseH * 0.80, sz * (L.baseD * 0.5 + 0.012 * S));
      animGroup.add(rivet);
    }
  }
  footGeo.dispose(); cornerGeo.dispose(); rivetGeo.dispose();

  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, L.baseH * 0.72, 0.018 * S, 0.006 * S, 1, smooth));
  for (const sx of [-1, 1]) {
    const fRib = makeMesh(`kit_front_rib_${sx > 0 ? 'l' : 'r'}`, ribGeo, matBumper);
    fRib.position.set(sx * L.baseW * 0.24, L.footH + L.baseH * 0.46, L.baseD * 0.5 + 0.005 * S);
    animGroup.add(fRib);

    const bRib = makeMesh(`kit_rear_rib_${sx > 0 ? 'l' : 'r'}`, ribGeo, matBumper);
    bRib.position.set(sx * L.baseW * 0.24, L.footH + L.baseH * 0.46, -L.baseD * 0.5 - 0.005 * S);
    animGroup.add(bRib);
  }
  ribGeo.dispose();

  const rearPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.075 * S, 0.014 * S, 0.005 * S, 1, smooth));
  const rearPlate = makeMesh('kit_rear_spec_plate', rearPlateGeo, matSteel);
  rearPlate.position.set(0, L.footH + L.baseH * 0.46, -L.baseD * 0.5 - 0.004 * S);
  animGroup.add(rearPlate);
  rearPlateGeo.dispose();

  const hingeKnuckleGeo = new THREE.CylinderGeometry(0.016 * S, 0.016 * S, 0.085 * S, 8);
  hingeKnuckleGeo.rotateZ(Math.PI * 0.5);
  for (const [hi, hx] of [[-L.baseW * 0.28, -L.baseW * 0.28], [L.baseW * 0.28, L.baseW * 0.28]].entries()) {
    const kn = makeMesh(`kit_rear_hinge_${hi + 1}`, hingeKnuckleGeo, matSteel);
    kn.position.set(hx[1], L.lidHingeY, L.lidHingeZ - 0.008 * S);
    animGroup.add(kn);
  }
  hingeKnuckleGeo.dispose();

  const handleBarGeo = makeTaperedTube([
    [-0.105 * S, L.footH + L.baseH * 0.46, L.baseD * 0.5 - 0.006 * S],
    [-0.105 * S, L.footH + L.baseH * 0.46, L.baseD * 0.5 + 0.068 * S],
    [0.105 * S, L.footH + L.baseH * 0.46, L.baseD * 0.5 + 0.068 * S],
    [0.105 * S, L.footH + L.baseH * 0.46, L.baseD * 0.5 - 0.006 * S]
  ], 0.011 * S, 18, 8, { profile: 'round' });
  const handleBar = markNamedPart(makeMesh('kit_carry_handle', handleBarGeo, matSteel));
  animGroup.add(handleBar);
  handleBarGeo.dispose();

  const gripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.145 * S, 0.032 * S, 0.032 * S, 0.012 * S, 2, smooth));
  const gripMesh = makeMesh('kit_handle_grip', gripGeo, matBumper);
  gripMesh.position.set(0, L.footH + L.baseH * 0.46, L.baseD * 0.5 + 0.068 * S);
  animGroup.add(gripMesh);
  gripGeo.dispose();

  const strikerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.058 * S, 0.020 * S, 0.006 * S, 1, smooth));
  for (const sx of [-1, 1]) {
    const striker = makeMesh(`kit_latch_striker_${sx > 0 ? 'l' : 'r'}`, strikerGeo, matBrass);
    striker.position.set(sx * L.baseW * 0.24, L.lidHingeY - 0.034 * S, L.baseD * 0.5 + 0.012 * S);
    animGroup.add(striker);
  }
  strikerGeo.dispose();

  mountSurfaceDecal('kit_front_emblem', baseMesh, matEmblemDecal, [0.22 * S, 0.072 * S], {
    face: '+z',
    offsetUV: [0, 0.058 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const valveGeo = new THREE.CylinderGeometry(L.rValve, L.rValve * 1.12, 0.022 * S, 12);
  valveGeo.rotateZ(-Math.PI * 0.5);
  const valveMesh = markNamedPart(makeMesh('kit_pressure_valve', valveGeo, matSteel));
  valveMesh.position.set(L.baseW * 0.5 + 0.006 * S, L.footH + L.baseH * 0.52, -0.04 * S);
  animGroup.add(valveMesh);
  valveGeo.dispose();

  mountSurfaceDecal('kit_pressure_gauge_face', valveMesh, matGaugeDecal, [L.rValve * 1.72, L.rValve * 1.72], {
    face: '+x',
    shape: 'circle',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  const rollGeo = makeLatheProfile([
    [0, -0.10 * S],
    [L.rRoll * 0.92, -0.10 * S],
    [L.rRoll, -0.08 * S],
    [L.rRoll, 0.08 * S],
    [L.rRoll * 0.92, 0.10 * S],
    [0, 0.10 * S]
  ], 14);
  rollGeo.rotateX(Math.PI * 0.5);
  const rollMesh = markNamedPart(makeMesh('kit_side_tourniquet_roll', rollGeo, matCloth));
  rollMesh.position.set(-L.baseW * 0.5 - L.rRoll * 0.85, L.footH + L.baseH * 0.54, 0.01 * S);
  animGroup.add(rollMesh);
  rollGeo.dispose();

  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rRoll * 2.1, 0.022 * S, 0.026 * S, 0.005 * S, 1, smooth));
  for (const [si, sz] of [[-0.055 * S], [0.055 * S]].entries()) {
    const strap = makeMesh(`kit_roll_strap_${si + 1}`, strapGeo, matBumper);
    strap.position.set(-L.baseW * 0.5 - L.rRoll * 0.82, L.footH + L.baseH * 0.54, 0.01 * S + sz[0]);
    animGroup.add(strap);
  }
  strapGeo.dispose();

  if (hasSurgicalTray) {
    const foamH = L.trayTopY - L.cavityFloorY;
    const foamGeo = makeRoundedBox(L.innerW, foamH, L.innerD, 0.010 * S, 1, smooth);
    const foamMesh = markNamedPart(makeMesh('kit_foam_tray', foamGeo, matFoam));
    foamMesh.position.set(0, L.cavityFloorY + foamH * 0.5, 0);
    animGroup.add(foamMesh);
    foamGeo.dispose();

    const divGeo = makeRoundedBox(0.012 * S, 0.026 * S, L.innerD * 0.92, 0.003 * S, 1, smooth);
    for (const dx of [-L.innerW * 0.17, L.innerW * 0.18]) {
      const div = makeMesh(`kit_tray_divider_${dx < 0 ? 'r' : 'l'}`, divGeo, matBumper);
      div.position.set(dx, L.trayTopY + 0.006 * S, 0);
      animGroup.add(div);
    }
    divGeo.dispose();

    const scalpelHandleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.008 * S, 0.115 * S, 0.003 * S, 1, smooth));
    const scalpelBladeGeo = makeDiamondBlade(0.052 * S, 0.012 * S, 0.014 * S, 0.003 * S, 0.35);
    scalpelBladeGeo.rotateX(Math.PI * 0.5);
    for (let i = 0; i < 2; i++) {
      const sx = -L.innerW * 0.38 + i * 0.042 * S;
      const sh = makeMesh(`kit_scalpel_handle_${i + 1}`, scalpelHandleGeo, matSteel);
      sh.position.set(sx, L.trayTopY + 0.006 * S, -0.025 * S);
      animGroup.add(sh);

      const sb = makeMesh(`kit_scalpel_blade_${i + 1}`, scalpelBladeGeo, matSteel);
      sb.position.set(sx, L.trayTopY + 0.006 * S, 0.032 * S);
      animGroup.add(sb);
    }
    scalpelHandleGeo.dispose(); scalpelBladeGeo.dispose();

    const clampShankGeo = makeRoundedBox(0.009 * S, 0.007 * S, 0.155 * S, 0.002 * S, 1, smooth);
    const clampRingGeo = new THREE.TorusGeometry(0.014 * S, 0.0035 * S, 6, 12);
    clampRingGeo.rotateX(Math.PI * 0.5);
    for (const [ci, ang] of [-0.12, 0.12].entries()) {
      const shank = makeMesh(`kit_hemostat_shank_${ci + 1}`, clampShankGeo, matSteel);
      shank.position.set(-L.innerW * 0.25, L.trayTopY + 0.007 * S, 0.005 * S);
      shank.rotation.y = ang;
      animGroup.add(shank);

      const ring = makeMesh(`kit_hemostat_ring_${ci + 1}`, clampRingGeo, matBrass);
      ring.position.set(-L.innerW * 0.25 + (ci === 0 ? -0.016 : 0.016) * S, L.trayTopY + 0.007 * S, -0.082 * S);
      animGroup.add(ring);
    }
    clampShankGeo.dispose(); clampRingGeo.dispose();

    const spoolGeo = makeLatheProfile([
      [0, -0.026 * S],
      [L.rSpool, -0.026 * S],
      [L.rSpool, -0.020 * S],
      [L.rSpool * 0.62, -0.018 * S],
      [L.rSpool * 0.62, 0.018 * S],
      [L.rSpool, 0.020 * S],
      [L.rSpool, 0.026 * S],
      [0, 0.026 * S]
    ], 14);
    const spool = markNamedPart(makeMesh('kit_suture_spool', spoolGeo, matBrass));
    spool.position.set(-L.innerW * 0.34, L.trayTopY + 0.024 * S, 0.115 * S);
    animGroup.add(spool);
    spoolGeo.dispose();

    const rackGeo = makeRoundedBox(L.innerW * 0.29, 0.026 * S, 0.14 * S, 0.006 * S, 1, smooth);
    const rack = makeMesh('kit_vial_rack', rackGeo, matBumper);
    rack.position.set(0, L.trayTopY + 0.012 * S, -0.03 * S);
    animGroup.add(rack);
    rackGeo.dispose();

    const vialCoreGeo = new THREE.CylinderGeometry(L.rVial * 0.68, L.rVial * 0.68, 0.056 * S, 10);
    const vialGlassGeo = new THREE.CylinderGeometry(L.rVial, L.rVial, 0.072 * S, 12);
    const vialCapGeo = new THREE.CylinderGeometry(L.rVial * 0.85, L.rVial * 0.92, 0.018 * S, 10);
    for (let vi = 0; vi < 3; vi++) {
      const vx = (vi - 1) * (L.rVial * 2.55);
      const vz = -0.03 * S;
      const core = makeMesh(`kit_serum_core_${vi + 1}`, vialCoreGeo, matEmissive, false);
      core.position.set(vx, L.trayTopY + 0.044 * S, vz);
      animGroup.add(core);

      const glass = makeMesh(`kit_serum_glass_${vi + 1}`, vialGlassGeo, matGlass, false);
      glass.position.set(vx, L.trayTopY + 0.046 * S, vz);
      animGroup.add(glass);

      const cap = makeMesh(`kit_serum_cap_${vi + 1}`, vialCapGeo, matSteel);
      cap.position.set(vx, L.trayTopY + 0.088 * S, vz);
      animGroup.add(cap);
    }
    vialCoreGeo.dispose(); vialGlassGeo.dispose(); vialCapGeo.dispose();

    const cauteryGeo = makeLatheProfile([
      [0, -0.085 * S],
      [0.014 * S, -0.082 * S],
      [0.015 * S, 0.045 * S],
      [0.008 * S, 0.075 * S],
      [0.004 * S, 0.090 * S],
      [0, 0.092 * S]
    ], 12);
    cauteryGeo.rotateZ(Math.PI * 0.5);
    const cautery = markNamedPart(makeMesh('kit_cautery_pen', cauteryGeo, matSteel));
    cautery.position.set(0, L.trayTopY + 0.016 * S, 0.105 * S);
    animGroup.add(cautery);
    cauteryGeo.dispose();

    const cauteryTip = makeMesh('kit_cautery_tip', new THREE.SphereGeometry(0.008 * S, 8, 6), matEmissive, false);
    cauteryTip.position.set(-0.092 * S, L.trayTopY + 0.016 * S, 0.105 * S);
    animGroup.add(cauteryTip);

    const gauzeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.022 * S, 0.095 * S, 0.008 * S, 2, smooth));
    const gauzeBandGeo = makeRoundedBox(0.114 * S, 0.024 * S, 0.022 * S, 0.004 * S, 1, smooth);
    for (let gi = 0; gi < 2; gi++) {
      const gx = L.innerW * 0.34;
      const gy = L.trayTopY + 0.011 * S + gi * 0.023 * S;
      const gz = -0.04 * S + (gi * 0.008 * S);
      const yaw = (rand() - 0.5) * 0.08;
      const gMesh = makeMesh(`kit_gauze_pack_${gi + 1}`, gauzeGeo, matGauze);
      gMesh.position.set(gx, gy, gz);
      gMesh.rotation.y = yaw;
      animGroup.add(gMesh);

      const gBand = makeMesh(`kit_gauze_band_${gi + 1}`, gauzeBandGeo, matCloth);
      gBand.position.set(gx, gy, gz);
      gBand.rotation.y = yaw;
      animGroup.add(gBand);
    }
    gauzeGeo.dispose(); gauzeBandGeo.dispose();

    const bottleGeo = makeLatheProfile([
      [0, 0],
      [0.028 * S, 0],
      [0.030 * S, 0.055 * S],
      [0.014 * S, 0.070 * S],
      [0.014 * S, 0.088 * S],
      [0, 0.088 * S]
    ], 12);
    const bottle = makeMesh('kit_antiseptic_bottle', bottleGeo, matCloth);
    bottle.position.set(L.innerW * 0.34, L.trayTopY - 0.004 * S, 0.095 * S);
    animGroup.add(bottle);
    bottleGeo.dispose();
  }

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-110, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.62, 0, 0] });

  const lidGeo = makeVaultedChestBox(L.baseW, L.baseW * 0.96, L.lidH, L.baseD, L.baseD * 0.94, L.archH, {
    hollow: true, wallThickness: 0.032 * S
  });
  const lidMesh = markNamedPart(makeMesh('kit_case_lid', lidGeo, matShell));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const strapLidGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.058 * S, 0.062 * S, L.lidH + 0.012 * S, L.baseD + 0.018 * S, L.baseD * 0.96 + 0.018 * S, L.archH + 0.012 * S,
    { hollow: true, wallThickness: 0.022 * S }
  ));
  for (const [bi, bx] of [[-L.baseW * 0.24], [L.baseW * 0.24]].entries()) {
    const band = makeMesh(`kit_lid_strap_${bi + 1}`, strapLidGeo, matBumper);
    band.position.set(bx[0], L.lidH * 0.5, L.baseD * 0.5);
    lidOffset.add(band);
  }
  strapLidGeo.dispose();

  const crossPts = [
    [-0.022 * S, 0.064 * S], [0.022 * S, 0.064 * S], [0.022 * S, 0.022 * S],
    [0.064 * S, 0.022 * S], [0.064 * S, -0.022 * S], [0.022 * S, -0.022 * S],
    [0.022 * S, -0.064 * S], [-0.022 * S, -0.064 * S], [-0.022 * S, -0.022 * S],
    [-0.064 * S, -0.022 * S], [-0.064 * S, 0.022 * S], [-0.022 * S, 0.022 * S]
  ];
  const crossGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(crossPts, 0.016 * S, 0.004 * S, {
    axis: 'y', cornerRadius: 0.005 * S, bevelSegments: 1
  }));
  const crossMesh = markNamedPart(makeMesh('kit_lid_med_cross', crossGeo, matCloth));
  crossMesh.position.set(0, L.lidH + L.archH + 0.002 * S, L.baseD * 0.5);
  lidOffset.add(crossMesh);
  crossGeo.dispose();

  const beaconBaseGeo = new THREE.CylinderGeometry(L.rBeacon * 1.15, L.rBeacon * 1.30, 0.016 * S, 12);
  const beaconBase = makeMesh('kit_beacon_base', beaconBaseGeo, matSteel);
  beaconBase.position.set(L.baseW * 0.36, L.lidH + L.archH * 0.65, L.baseD * 0.24);
  lidOffset.add(beaconBase);
  beaconBaseGeo.dispose();

  const beaconDome = markNamedPart(makeMesh('kit_beacon_dome', new THREE.SphereGeometry(L.rBeacon, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.55), matEmissive, false));
  beaconDome.position.set(L.baseW * 0.36, L.lidH + L.archH * 0.65 + 0.006 * S, L.baseD * 0.24);
  lidOffset.add(beaconDome);

  const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.066 * S, 0.022 * S, 0.006 * S, 1, smooth));
  for (const sx of [-1, 1]) {
    const clasp = makeMesh(`kit_lid_clasp_${sx > 0 ? 'l' : 'r'}`, claspGeo, matBrass);
    clasp.position.set(sx * L.baseW * 0.24, 0.008 * S, L.baseD + 0.012 * S);
    lidOffset.add(clasp);
  }
  claspGeo.dispose();

  const screenW = L.innerW * 0.54;
  const screenD = L.innerD * 0.52;
  const screenHousingGeo = makeRecessedPanel(screenW, 0.028 * S, screenD, 0.016 * S, 0.012 * S, 0.004 * S, { upAxis: '-y' });
  const screenHousing = markNamedPart(makeMesh('kit_lid_monitor_bezel', screenHousingGeo, matBumper));
  screenHousing.position.set(0, L.lidH - 0.014 * S, L.baseD * 0.5);
  lidOffset.add(screenHousing);
  screenHousingGeo.dispose();

  mountSurfaceDecal('kit_lid_telemetry_screen', screenHousing, matScreenDecal, [screenW - 0.036 * S, screenD - 0.036 * S], {
    face: '-y',
    insideRecess: true,
    recessDepth: 0.010 * S,
    surfaceOffset: 0.003 * S,
    parent: lidOffset
  });

  const lightBarGeo = makeRoundedBox(L.innerW * 0.62, 0.014 * S, 0.020 * S, 0.005 * S, 1, smooth);
  const lightBar = markNamedPart(makeMesh('kit_lid_worklight', lightBarGeo, matEmissive, false));
  lightBar.position.set(0, L.lidH - 0.018 * S, L.baseD * 0.82);
  lidOffset.add(lightBar);
  lightBarGeo.dispose();

  addSocket('interior_socket', animGroup, [0, L.trayTopY + 0.012 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.archH + 0.010 * S, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.baseW * 0.5 + 0.024 * S, L.footH + L.baseH * 0.52, 0.08 * S], [0, Math.PI * 0.5, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_surgical_kit_base',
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