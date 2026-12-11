// Asset: tailor_chalk | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center
// Artisan hinged tailor's chalk case with beveled triangular chalk wedges, wool marking swatch, and brass sharpener

export const meta = {
  id: 'tailor_chalk',
  name: 'Tailor Chalk',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'table',
    clearanceRadius: 0.36,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_table', 'openable_container', 'crafting_tool', 'customizable_colorway'],
  sceneTags: ['tailor', 'chalk', 'sewing', 'crafting', 'atelier', 'workshop', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside felt-lined chalk tray for spare wedges or sewing notions',
    top_stack: 'Top center of closed case lid for stacking pincushions or spools',
    slot_1: 'Front wool marking swatch surface for loose tailor chalk or shears'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'atelier_walnut',
      options: ['atelier_walnut', 'ivory_atelier', 'indigo_denim']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    scale: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.7,
      max: 1.4,
      step: 0.05
    },
    chalkCount: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 2,
      max: 4,
      step: 1
    },
    hasWorkingStation: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.65,
      min: 0.0,
      max: 1.0,
      step: 0.05
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Atelier Walnut Chalk Set',
      values: { colorway: 'atelier_walnut', accentColor: '', scale: 1.0, chalkCount: 3, hasWorkingStation: true, openAmount: 0.65, nightMode: false }
    },
    compact_min: {
      label: 'Closed Travel Tin',
      values: { colorway: 'ivory_atelier', accentColor: '', scale: 0.75, chalkCount: 2, hasWorkingStation: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Master Tailor Full Kit',
      values: { colorway: 'indigo_denim', accentColor: '', scale: 1.30, chalkCount: 4, hasWorkingStation: true, openAmount: 0.85, nightMode: false }
    },
    night_or_state: {
      label: 'Late-Night Atelier Lamp',
      values: { colorway: 'atelier_walnut', accentColor: '#FF9E2C', scale: 1.05, chalkCount: 3, hasWorkingStation: true, openAmount: 0.55, nightMode: true }
    },
    alt_silhouette: {
      label: 'Ivory Display Tray Only',
      values: { colorway: 'ivory_atelier', accentColor: '#FF5C8A', scale: 1.15, chalkCount: 4, hasWorkingStation: false, openAmount: 0.45, nightMode: false }
    }
  },
  relatedAssets: [
    'tailor_shears',
    'wooden_thread_spool_rack',
    'velvet_pincushion',
    'tailor_measuring_tape'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, rand,
    makeOffsetGroup, mountPivotAtLocal, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['atelier_walnut', 'ivory_atelier', 'indigo_denim'], 'atelier_walnut');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);
  const chalkCount = clampInt(options.chalkCount, 2, 4, 3);
  const hasWorkingStation = options.hasWorkingStation !== undefined ? Boolean(options.hasWorkingStation) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.65);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, scale: scaleVal, chalkCount, hasWorkingStation, openAmount, nightMode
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
    atelier_walnut: {
      wood: '#855330',
      trim: '#5C3720',
      felt: '#3E2A3D',
      swatch: '#2E3B4E',
      brass: '#D4A24C',
      iron: '#3A414A',
      gem: '#FF9E2C',
      chalks: ['#F7F2E7', '#7EC8E3', '#F28CA4', '#F0C75E']
    },
    ivory_atelier: {
      wood: '#E8DFD1',
      trim: '#C8B8A2',
      felt: '#7A3548',
      swatch: '#3D354B',
      brass: '#CFA04A',
      iron: '#484D56',
      gem: '#FF5C8A',
      chalks: ['#FFFDF8', '#89C4E1', '#F598B2', '#E8C568']
    },
    indigo_denim: {
      wood: '#3E516B',
      trim: '#2A384D',
      felt: '#4A312C',
      swatch: '#263344',
      brass: '#DFB054',
      iron: '#343B44',
      gem: '#00E5FF',
      chalks: ['#F5F1E6', '#F4C95D', '#F0889B', '#7FD1AE']
    }
  };
  const pal = PALETTES[colorway] || PALETTES.atelier_walnut;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const caseW = 0.42 * S;
  const caseH = 0.135 * S;
  const caseD = 0.26 * S;
  const footH = 0.018 * S;
  const wallT = 0.022 * S;
  const recessDepth = caseH * 0.76;
  const cavityFloorY = footH + caseH - recessDepth;
  const feltH = 0.008 * S;
  const feltTopY = cavityFloorY + feltH;
  const lidH = 0.042 * S;
  const archH = 0.026 * S;
  const caseZ = hasWorkingStation ? -0.085 * S : 0;
  const lidHingeY = footH + caseH;
  const lidHingeZ = caseZ - caseD * 0.5;
  const caseFrontZ = caseZ + caseD * 0.5;
  const innerW = caseW - wallT * 2;
  const innerD = caseD - wallT * 2;
  const chalkW = 0.116 * S;
  const chalkH = 0.106 * S;
  const chalkT = 0.016 * S;
  const swatchW = 0.24 * S;
  const swatchH = 0.014 * S;
  const swatchD = 0.165 * S;
  const swatchX = -0.055 * S;
  const swatchZ = caseFrontZ + 0.115 * S;
  const sharpX = 0.138 * S;
  const sharpZ = caseFrontZ + 0.105 * S;
  const sharpW = 0.082 * S;
  const sharpH = 0.052 * S;
  const sharpD = 0.112 * S;

  const L = strictLayout({
    S, caseW, caseH, caseD, footH, wallT, recessDepth, cavityFloorY,
    feltH, feltTopY, lidH, archH, caseZ, lidHingeY, lidHingeZ, caseFrontZ,
    innerW, innerD, chalkW, chalkH, chalkT,
    swatchW, swatchH, swatchD, swatchX, swatchZ,
    sharpX, sharpZ, sharpW, sharpH, sharpD,
    chalkCount, hasWorkingStation
  });

  const smoothVal = roleProfile.smoothness || 2.35;
  const weatherVal = roleProfile.weatheringPreset || 'subtle';

  const matWood = makeMat('mat_case_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.70, metalness: 0.03, weathering: weatherVal
  });
  const matTrim = makeMat('mat_case_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.48, metalness: 0.06, weathering: weatherVal
  });
  const matFelt = makeMat('mat_felt_lining', 'cloth_accent', {
    color: pal.felt, roughness: 0.86, metalness: 0.0, microTexture: true, microKind: 'cloth_fold'
  });
  const matSwatch = makeMat('mat_wool_swatch', 'cloth_accent', {
    color: pal.swatch, roughness: 0.88, metalness: 0.0, microTexture: true, microKind: 'cloth_fold'
  });
  const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_dark_metal', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84
  });
  const matGem = makeMat('mat_clasp_gem', 'emissive_core', {
    color: gemHex, roughness: 0.12, metalness: 0.18,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.16,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  const chalkMats = [0, 1, 2, 3].map((idx) => makeMat(`mat_chalk_${idx}`, 'stone_mineral', {
    color: pal.chalks[idx], roughness: 0.90, metalness: 0.0, weathering: 'none'
  }));

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.atelier_walnut;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_case_wood) matByName.mat_case_wood.color.set(p.wood);
    if (matByName.mat_case_trim) matByName.mat_case_trim.color.set(p.trim);
    if (matByName.mat_felt_lining) matByName.mat_felt_lining.color.set(p.felt);
    if (matByName.mat_wool_swatch) matByName.mat_wool_swatch.color.set(p.swatch);
    if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
    if (matByName.mat_dark_metal) matByName.mat_dark_metal.color.set(p.iron);
    for (let i = 0; i < 4; i++) {
      if (matByName[`mat_chalk_${i}`]) matByName[`mat_chalk_${i}`].color.set(p.chalks[i]);
    }
    if (matByName.mat_clasp_gem) {
      matByName.mat_clasp_gem.color.set(gHex);
      setDayEmissive(matByName.mat_clasp_gem, gHex, 0.16);
      setNightEmissive(matByName.mat_clasp_gem, gHex, 1.35);
    }
  });

  const makeChalkTrianglePts = (w, h) => [
    [0, h * 0.54],
    [w * 0.30, h * 0.10],
    [w * 0.50, -h * 0.42],
    [0, -h * 0.48],
    [-w * 0.50, -h * 0.42],
    [-w * 0.30, h * 0.10]
  ];

  // Primary hollow chalk case base
  const baseGeo = makeRecessedPanel(L.caseW, L.caseH, L.caseD, L.wallT, L.recessDepth, 0.008 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('chalk_case_base', baseGeo, matWood));
  baseMesh.position.set(0, L.footH + L.caseH * 0.5, L.caseZ);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  // Interior felt lining pad
  const feltGeo = makeRoundedBox(L.innerW - 0.004 * S, L.feltH, L.innerD - 0.004 * S, 0.003 * S, 1, smoothVal);
  const feltMesh = markNamedPart(makeMesh('case_felt_lining', feltGeo, matFelt));
  feltMesh.position.set(0, L.cavityFloorY + L.feltH * 0.5, L.caseZ);
  animGroup.add(feltMesh);
  feltGeo.dispose();

  // Corner feet, brass corner L-brackets, and rivets
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, L.footH, 0.052 * S, 0.006 * S, 1, 2.8));
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, L.caseH + 0.006 * S, 0.024 * S, 0.005 * S, 1, 2.8));
  const rRivet = 0.0055 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`case_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matIron);
      foot.position.set(sx * (L.caseW * 0.5 - 0.032 * S), L.footH * 0.5, L.caseZ + sz * (L.caseD * 0.5 - 0.032 * S));
      animGroup.add(foot);

      const bracket = makeMesh(`case_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bracketGeo, matBrass);
      bracket.position.set(sx * (L.caseW * 0.5 - 0.006 * S), L.footH + L.caseH * 0.5, L.caseZ + sz * (L.caseD * 0.5 - 0.006 * S));
      animGroup.add(bracket);

      const rivet = makeMesh(`case_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      rivet.position.set(sx * (L.caseW * 0.5 - 0.006 * S), L.footH + L.caseH * 0.78, L.caseZ + sz * (L.caseD * 0.5 + 0.005 * S));
      animGroup.add(rivet);
    }

    // Side brass pull bars
    const pullBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.018 * S, 0.095 * S, 0.005 * S, 1, 2.6));
    const pullBar = makeMesh(`case_side_pull_${sx > 0 ? 'l' : 'r'}`, pullBarGeo, matBrass);
    pullBar.position.set(sx * (L.caseW * 0.5 + 0.006 * S), L.footH + L.caseH * 0.54, L.caseZ);
    animGroup.add(pullBar);
    pullBarGeo.dispose();
  }
  footGeo.dispose();
  bracketGeo.dispose();

  // Rear twin brass barrel hinges (back_34 detail)
  const rHinge = 0.009 * S;
  const hingeBarrelGeo = new THREE.CylinderGeometry(rHinge, rHinge, 0.056 * S, 10);
  const hingeLeafGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.032 * S, 0.008 * S, 0.002 * S, 1, 2.6));
  for (const [hIdx, hx] of [[1, -L.caseW * 0.28], [2, L.caseW * 0.28]]) {
    const barrel = makeMesh(`case_hinge_barrel_${hIdx}`, hingeBarrelGeo, matBrass);
    barrel.rotation.z = Math.PI * 0.5;
    barrel.position.set(hx, L.lidHingeY, L.lidHingeZ - 0.006 * S);
    animGroup.add(barrel);

    const leaf = makeMesh(`case_hinge_leaf_${hIdx}`, hingeLeafGeo, matBrass);
    leaf.position.set(hx, L.lidHingeY - 0.018 * S, L.lidHingeZ - 0.004 * S);
    animGroup.add(leaf);
  }
  hingeBarrelGeo.dispose();
  hingeLeafGeo.dispose();

  // Front brass clasp escutcheon & glowing atelier cabochon affordance
  const claspGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.034 * S, 0.024 * S], [0.034 * S, 0.024 * S], [0.028 * S, -0.028 * S], [0, -0.042 * S], [-0.028 * S, -0.028 * S]],
    0.012 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 2 }
  ));
  const claspMesh = markNamedPart(makeMesh('case_clasp_plate', claspGeo, matBrass));
  claspMesh.position.set(0, L.lidHingeY - 0.026 * S, L.caseFrontZ + 0.005 * S);
  animGroup.add(claspMesh);
  claspGeo.dispose();

  const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.013 * S, 0)));
  const claspGem = markNamedPart(makeMesh('case_clasp_gem', gemGeo, matGem, false));
  claspGem.position.set(0, L.lidHingeY - 0.026 * S, L.caseFrontZ + 0.014 * S);
  animGroup.add(claspGem);
  gemGeo.dispose();

  // Front & rear canvas decals
  const matFrontLabel = makeCanvasDecal('mat_case_front_label', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B1F16';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F7E7C4';
    ctx2d.font = 'bold 26px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('TAILOR CHALK', w * 0.5, h * 0.52, w - 36);
  }, { width: 256, height: 80, roughness: 0.36, metalness: 0.18, transparent: false });
  mountSurfaceDecal('case_front_plaque', baseMesh, matFrontLabel, [0.15 * S, 0.046 * S], {
    face: '+z',
    offsetUV: [0, -0.024 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const matRearPlate = makeCanvasDecal('mat_case_rear_plate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2D20';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#E6C888';
    ctx2d.font = 'bold 20px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ATELIER NO. 4', w * 0.5, h * 0.52, w - 28);
  }, { width: 256, height: 64, roughness: 0.38, metalness: 0.25, transparent: false });
  mountSurfaceDecal('case_rear_maker_plate', baseMesh, matRearPlate, [0.13 * S, 0.036 * S], {
    face: '-z',
    offsetUV: [0, -0.012 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Interior wooden slot dividers + standing triangular tailor chalk wedges
  const chalkPts = makeChalkTrianglePts(L.chalkW, L.chalkH);
  const chalkGeo = makeBeveledExtrude(chalkPts, L.chalkT, 0.0036 * S, {
    axis: 'z', cornerRadius: L.chalkW * 0.09, cornerSegments: 3, bevelSegments: 2
  });
  const dividerGeo = makeRoundedBox(0.007 * S, 0.044 * S, L.innerD - 0.014 * S, 0.002 * S, 1, 2.4);

  const slotPitch = L.innerW / L.chalkCount;
  for (let i = 0; i < L.chalkCount; i++) {
    const cx = -L.innerW * 0.5 + slotPitch * (i + 0.5);
    const cz = L.caseZ + (i % 2 === 0 ? -0.008 : 0.008) * S;
    const chalk = markNamedPart(makeMesh(`tray_chalk_wedge_${i + 1}`, chalkGeo, chalkMats[i % 4]));
    chalk.position.set(cx, L.feltTopY + L.chalkH * 0.48, cz);
    chalk.rotation.set(0.06 * (i % 2 === 0 ? 1 : -1), Math.PI * 0.5 + 0.16 * (i % 2 === 0 ? -1 : 1), (rand() - 0.5) * 0.05);
    animGroup.add(chalk);

    if (i < L.chalkCount - 1) {
      const divX = -L.innerW * 0.5 + slotPitch * (i + 1);
      const divider = makeMesh(`case_slot_divider_${i + 1}`, dividerGeo, matTrim);
      divider.position.set(divX, L.feltTopY + 0.022 * S, L.caseZ);
      animGroup.add(divider);
    }
  }
  dividerGeo.dispose();

  // Hinged hollow vaulted lid
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

  const lidGeo = makeVaultedChestBox(L.caseW, L.caseW * 0.98, L.lidH, L.caseD, L.caseD * 0.98, L.archH, {
    hollow: true, wallThickness: 0.018 * S
  });
  const lidMesh = markNamedPart(makeMesh('chalk_case_lid', lidGeo, matWood));
  lidMesh.position.set(0, L.lidH * 0.5, L.caseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const lidBandGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.028 * S, 0.030 * S, L.lidH + 0.008 * S, L.caseD + 0.012 * S, L.caseD + 0.014 * S, L.archH + 0.008 * S,
    { hollow: true, wallThickness: 0.014 * S }
  ));
  for (const [bIdx, bx] of [[1, -L.caseW * 0.30], [2, L.caseW * 0.30]]) {
    const band = makeMesh(`lid_brass_band_${bIdx}`, lidBandGeo, matBrass);
    band.position.set(bx, L.lidH * 0.5, L.caseD * 0.5);
    lidOffset.add(band);
  }
  lidBandGeo.dispose();

  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.044 * S, 0.012 * S, 0.004 * S, 1, 2.8));
  const hasp = makeMesh('lid_front_hasp', haspGeo, matBrass);
  hasp.position.set(0, -0.006 * S, L.caseD + 0.008 * S);
  lidOffset.add(hasp);
  haspGeo.dispose();

  // Lid top brass crest decal (top_down polish)
  const matLidCrest = makeCanvasDecal('mat_lid_crest_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 22);
    ctx2d.lineTo(w - 28, h - 24);
    ctx2d.lineTo(28, h - 24);
    ctx2d.closePath();
    ctx2d.stroke();
    ctx2d.fillStyle = '#F7E7C4';
    ctx2d.font = 'bold 24px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CHALK', w * 0.5, h * 0.64, w - 84);
  }, { width: 192, height: 160, roughness: 0.34, metalness: 0.24 });
  mountSurfaceDecal('lid_top_emblem', lidMesh, matLidCrest, [0.115 * S, 0.095 * S], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: lidOffset
  });

  // Hero working station: wool tailoring swatch + loose triangular chalk + brass edge sharpener
  if (hasWorkingStation) {
    const swatchGeo = makeRoundedBox(L.swatchW, L.swatchH, L.swatchD, 0.005 * S, 2, 2.2);
    const swatchMesh = markNamedPart(makeMesh('wool_marking_swatch', swatchGeo, matSwatch));
    swatchMesh.position.set(L.swatchX, L.swatchH * 0.5, L.swatchZ);
    swatchMesh.rotation.y = 0.08;
    animGroup.add(swatchMesh);
    swatchGeo.dispose();

    const matPatternDecal = makeCanvasDecal('mat_chalk_pattern_decal', (ctx2d, w, h) => {
      ctx2d.clearRect(0, 0, w, h);
      ctx2d.strokeStyle = '#F7F2E7';
      ctx2d.lineWidth = 4;
      ctx2d.setLineDash([12, 8]);
      ctx2d.beginPath();
      ctx2d.moveTo(28, h - 30);
      ctx2d.quadraticCurveTo(w * 0.45, 36, w - 26, h * 0.42);
      ctx2d.stroke();
      ctx2d.strokeStyle = '#7EC8E3';
      ctx2d.lineWidth = 3;
      ctx2d.setLineDash([8, 7]);
      ctx2d.beginPath();
      ctx2d.moveTo(32, 42);
      ctx2d.lineTo(w * 0.58, h - 28);
      ctx2d.stroke();
      ctx2d.setLineDash([]);
      ctx2d.fillStyle = '#F7F2E7';
      ctx2d.font = 'bold 18px sans-serif';
      ctx2d.textAlign = 'left';
      ctx2d.fillText('1.5cm', 24, 34, 96);
    }, { width: 256, height: 192, roughness: 0.88, metalness: 0.0 });
    mountSurfaceDecal('swatch_chalk_lines', swatchMesh, matPatternDecal, [L.swatchW * 0.86, L.swatchD * 0.82], {
      face: '+y',
      surfaceOffset: 0.004 * S,
      parent: animGroup
    });

    // Hero loose working triangular tailor's chalk wedge resting on the wool swatch
    const looseChalk = markNamedPart(makeMesh('hero_loose_tailor_chalk', chalkGeo, chalkMats[0]));
    looseChalk.position.set(L.swatchX + 0.025 * S, L.swatchH + L.chalkT * 0.55, L.swatchZ + 0.012 * S);
    looseChalk.rotation.set(-Math.PI * 0.5, 0, -0.34);
    animGroup.add(looseChalk);

    // Embossed circular medallion on the loose hero tailor's chalk
    const matChalkStamp = makeCanvasDecal('mat_chalk_stamp_decal', (ctx2d, w, h) => {
      ctx2d.clearRect(0, 0, w, h);
      ctx2d.strokeStyle = '#C9BFA8';
      ctx2d.lineWidth = 6;
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.fillStyle = '#A89D86';
      ctx2d.font = 'bold 26px Georgia, serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('NO.1', w * 0.5, h * 0.52, w * 0.65);
    }, { width: 128, height: 128, roughness: 0.90, metalness: 0.0, clipCircle: true });
    mountSurfaceDecal('hero_chalk_stamp', looseChalk, matChalkStamp, [0.044 * S, 0.044 * S], {
      face: '+y',
      shape: 'circle',
      surfaceOffset: 0.004 * S,
      parent: animGroup
    });

    // Compact brass & wood tailor's chalk edge-sharpener docked beside the swatch
    const sharpBaseGeo = makeRecessedPanel(L.sharpW, L.sharpH * 0.58, L.sharpD, 0.010 * S, L.sharpH * 0.36, 0.004 * S, { upAxis: '+y' });
    const sharpBase = markNamedPart(makeMesh('chalk_sharpener_base', sharpBaseGeo, matTrim));
    sharpBase.position.set(L.sharpX, L.sharpH * 0.29, L.sharpZ);
    sharpBase.rotation.y = -0.18;
    animGroup.add(sharpBase);
    sharpBaseGeo.dispose();

    const sharpCheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-L.sharpW * 0.44, 0], [-L.sharpW * 0.14, 0], [-L.sharpW * 0.10, L.sharpH * 0.52], [-L.sharpW * 0.44, L.sharpH * 0.34]],
      L.sharpD * 0.88, 0.003 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 2 }
    ));
    for (const [sIdx, sgn] of [[1, 1], [2, -1]]) {
      const cheek = makeMesh(`chalk_sharpener_cheek_${sIdx}`, sharpCheekGeo, matBrass);
      cheek.position.set(L.sharpX, L.sharpH * 0.50, L.sharpZ);
      cheek.rotation.y = -0.18 + (sgn < 0 ? Math.PI : 0);
      animGroup.add(cheek);
    }
    sharpCheekGeo.dispose();

    const bladeGeo = makeRoundedBox(0.006 * S, 0.018 * S, L.sharpD * 0.78, 0.0015 * S, 1, 2.5);
    const blade = makeMesh('chalk_sharpener_blade', bladeGeo, matIron);
    blade.position.set(L.sharpX, L.sharpH * 0.62, L.sharpZ);
    blade.rotation.y = -0.18;
    animGroup.add(blade);
    bladeGeo.dispose();

    const dustGeo = makeSmoothBlob(0.016 * S, {
      wSeg: 10, hSeg: 8, amp: 0.12, freq: 3.5, scaleX: 1.1, scaleY: 0.45, scaleZ: 1.5, seed: 19
    });
    const dustPile = makeMesh('chalk_shavings_pile', dustGeo, chalkMats[0]);
    dustPile.position.set(L.sharpX, L.sharpH * 0.34, L.sharpZ);
    animGroup.add(dustPile);
    dustGeo.dispose();

    for (const sz of [-1, 1]) {
      const sRivet = makeMesh(`sharpener_rivet_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      sRivet.position.set(L.sharpX + 0.036 * S, L.sharpH * 0.42, L.sharpZ + sz * 0.036 * S);
      animGroup.add(sRivet);
    }
  }

  chalkGeo.dispose();
  rivetGeo.dispose();

  addSocket('interior_socket', animGroup, [0, L.feltTopY + 0.045 * S, L.caseZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.archH, L.caseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.swatchX, L.swatchH, L.swatchZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_tailor_chalk_set',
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