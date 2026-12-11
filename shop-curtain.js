// Asset: shop_curtain | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Artisan split-panel storefront curtain (noren) with timber eaves, bamboo rod, hinged cloth panels & lantern.

export const meta = {
  id: 'shop_curtain',
  name: 'Artisan Shop Curtain',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.95,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: [
    'placeable_wall',
    'interactive_curtain',
    'shop_signage',
    'emissive_night_mode',
    'customizable_colorway'
  ],
  sceneTags: ['shop', 'curtain', 'noren', 'signage', 'storefront', 'market', 'artisan', 'wall_prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    wall_mount: 'Rear wall mounting ledger center (+Z outward) for flush storefront attachment',
    slot_1: 'Left eaves hook for hanging shop charms, wind chimes, or seasonal tags',
    slot_2: 'Right eaves hook for hanging lanterns or promotional banners',
    top_stack: 'Top ridge of the carved timber eaves for miniature roof mascots or signs'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'indigo_ramen',
      options: ['indigo_ramen', 'vermilion_tea', 'matcha_bakery']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    curtainWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.56,
      min: 1.10,
      max: 2.10,
      step: 0.06
    },
    panelCount: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 3,
      max: 5,
      step: 1
    },
    hasLantern: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.15,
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
      label: 'Indigo Noodle Noren',
      values: {
        colorway: 'indigo_ramen',
        accentColor: '',
        curtainWidth: 1.56,
        panelCount: 4,
        hasLantern: true,
        openAmount: 0.15,
        nightMode: false
      }
    },
    compact_min: {
      label: 'Compact Tea Doorway',
      values: {
        colorway: 'vermilion_tea',
        accentColor: '',
        curtainWidth: 1.12,
        panelCount: 3,
        hasLantern: false,
        openAmount: 0.0,
        nightMode: false
      }
    },
    grand_max: {
      label: 'Grand Izakaya Banner',
      values: {
        colorway: 'indigo_ramen',
        accentColor: '#FF9E2C',
        curtainWidth: 2.04,
        panelCount: 5,
        hasLantern: true,
        openAmount: 0.45,
        nightMode: false
      }
    },
    night_or_state: {
      label: 'Evening Lantern Stall',
      values: {
        colorway: 'vermilion_tea',
        accentColor: '#FF9E2C',
        curtainWidth: 1.62,
        panelCount: 4,
        hasLantern: true,
        openAmount: 0.30,
        nightMode: true
      }
    },
    alt_silhouette: {
      label: 'Matcha Breeze Curtain',
      values: {
        colorway: 'matcha_bakery',
        accentColor: '#FFE082',
        curtainWidth: 1.38,
        panelCount: 3,
        hasLantern: true,
        openAmount: 0.70,
        nightMode: false
      }
    }
  },
  relatedAssets: [
    'hanging_paper_lantern',
    'wooden_menu_aframe',
    'storefront_awning_canopy',
    'ceramic_lucky_cat_statue'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, rand, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, makeSubdividedSheet,
    makeFlaredRoof, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['indigo_ramen', 'vermilion_tea', 'matcha_bakery'], 'indigo_ramen');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const curtainWidth = clamp(options.curtainWidth, 1.10, 2.10, 1.56);
  const panelCount = clampInt(options.panelCount, 3, 5, 4);
  const hasLantern = options.hasLantern !== undefined ? Boolean(options.hasLantern) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.15);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, curtainWidth, panelCount, hasLantern, openAmount, nightMode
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
    indigo_ramen:  { cloth: '#294473', trim: '#F2E7D3', wood: '#7F5230', bamboo: '#C79B50', iron: '#353C46', brass: '#D6A64C', tile: '#434C59', glow: '#FF9E2C', crest: '#F7EFE0', label: 'NOODLE' },
    vermilion_tea: { cloth: '#B63B3B', trim: '#F5E9D6', wood: '#5B3A24', bamboo: '#CFA45A', iron: '#333842', brass: '#DEB052', tile: '#3D444F', glow: '#FFAE42', crest: '#FFF4E2', label: 'TEA' },
    matcha_bakery: { cloth: '#3B6E4F', trim: '#F4ECDC', wood: '#9E7044', bamboo: '#D3AC62', iron: '#3F4650', brass: '#D4A850', tile: '#4B5560', glow: '#FFD166', crest: '#F9F3E5', label: 'BAKERY' }
  };
  const pal = PALETTES[colorway] || PALETTES.indigo_ramen;
  const glowHex = resolveHex(accentColor, pal.glow);

  const ledgerW = curtainWidth + 0.24;
  const ledgerH = 0.16;
  const ledgerD = 0.044;
  const eaveW = ledgerW + 0.16;
  const eaveD = 0.30;
  const eavePitchH = 0.11;
  const rodY = 0.90;
  const rodZ = 0.145;
  const rRod = 0.022;
  const rodLen = curtainWidth + 0.28;
  const panelGap = 0.028;
  const panelW = (curtainWidth - panelGap * (panelCount - 1)) / panelCount;
  const panelH = 0.78;
  const panelThick = 0.014;
  const ledgerY = rodY + 0.11;
  const roofBaseY = ledgerY + ledgerH * 0.5 + 0.012;
  const rLantern = 0.105;
  const lanternX = curtainWidth * 0.5 + 0.185;
  const lanternY = rodY - 0.19;
  const lanternZ = rodZ + 0.055;
  const plaqueX = -(curtainWidth * 0.5 + 0.135);
  const plaqueY = rodY - 0.16;
  const plaqueZ = rodZ - 0.015;
  const smoothness = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    curtainWidth, panelCount, hasLantern, openAmount,
    ledgerW, ledgerH, ledgerD, eaveW, eaveD, eavePitchH,
    rodY, rodZ, rRod, rodLen, panelGap, panelW, panelH, panelThick,
    ledgerY, roofBaseY, rLantern, lanternX, lanternY, lanternZ,
    plaqueX, plaqueY, plaqueZ, smoothness
  });

  const matCloth = makeMat('mat_curtain_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matTrim = makeMat('mat_curtain_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.82, metalness: 0.02,
    microTexture: true, microKind: 'cloth'
  });
  const matWood = makeMat('mat_lintel_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.03,
    microTexture: true, microKind: 'wood'
  });
  const matBamboo = makeMat('mat_bamboo_rod', 'wood_natural', {
    color: pal.bamboo, roughness: 0.56, metalness: 0.04,
    microTexture: true, microKind: 'wood'
  });
  const matIron = makeMat('mat_iron_bracket', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
  });
  const matTile = makeMat('mat_roof_tile', 'stone_mineral', {
    color: pal.tile, roughness: 0.48, metalness: 0.08,
    microTexture: true, microKind: 'roof_tiles'
  });
  const matLanternPaper = makeMat('mat_lantern_paper', 'emissive_core', {
    color: '#FFF2D8', roughness: 0.62, metalness: 0.02,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  const matCrestDecal = makeCanvasDecal('mat_curtain_crest_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    const cx = w * 0.5;
    const cy = h * 0.46;
    const rOut = Math.min(w, h) * 0.36;
    ctx2d.strokeStyle = pal.crest;
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOut, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOut * 0.78, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.fillStyle = pal.crest;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy - rOut * 0.20, rOut * 0.20, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.beginPath();
    ctx2d.moveTo(cx - rOut * 0.44, cy + rOut * 0.14);
    ctx2d.quadraticCurveTo(cx, cy + rOut * 0.56, cx + rOut * 0.44, cy + rOut * 0.14);
    ctx2d.lineTo(cx + rOut * 0.34, cy + rOut * 0.02);
    ctx2d.quadraticCurveTo(cx, cy + rOut * 0.34, cx - rOut * 0.34, cy + rOut * 0.02);
    ctx2d.closePath();
    ctx2d.fill();

    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(pal.label, cx, h * 0.88, w * 0.82);
  }, { width: 256, height: 256, roughness: 0.76, metalness: 0.02 });

  const matPlaqueDecal = makeCanvasDecal('mat_open_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#4A2E1A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6B85C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FFF3DC';
    ctx2d.font = 'bold 34px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('OPEN', w * 0.5, h * 0.36, w - 32);
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillStyle = '#E6B85C';
    ctx2d.fillText('FRESH', w * 0.5, h * 0.68, w - 32);
  }, { width: 128, height: 256, roughness: 0.68, metalness: 0.04 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.indigo_ramen;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_curtain_cloth) matByName.mat_curtain_cloth.color.set(p.cloth);
    if (matByName.mat_curtain_trim) matByName.mat_curtain_trim.color.set(p.trim);
    if (matByName.mat_lintel_wood) matByName.mat_lintel_wood.color.set(p.wood);
    if (matByName.mat_bamboo_rod) matByName.mat_bamboo_rod.color.set(p.bamboo);
    if (matByName.mat_iron_bracket) matByName.mat_iron_bracket.color.set(p.iron);
    if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
    if (matByName.mat_roof_tile) matByName.mat_roof_tile.color.set(p.tile);
    if (matByName.mat_lantern_paper) {
      setDayEmissive(matByName.mat_lantern_paper, gHex, 0.16);
      setNightEmissive(matByName.mat_lantern_paper, gHex, 1.35);
    }
  });

  // --- Primary Structure: Wall-Back Timber Ledger & Mini Eave Roof ---
  const ledgerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.ledgerW, L.ledgerH, L.ledgerD, 0.010, 2, L.smoothness));
  const ledgerMesh = markNamedPart(makeMesh('curtain_wall_ledger', ledgerGeo, matWood));
  ledgerMesh.position.set(0, L.ledgerY, L.ledgerD * 0.5);
  animGroup.add(ledgerMesh);
  ledgerGeo.dispose();

  const beamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.eaveW - 0.06, 0.062, 0.15, 0.012, 2, L.smoothness));
  const beamMesh = markNamedPart(makeMesh('curtain_eaves_beam', beamGeo, matWood));
  beamMesh.position.set(0, L.ledgerY + 0.048, 0.095);
  animGroup.add(beamMesh);
  beamGeo.dispose();

  const cleatGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085, 0.095, 0.014, 0.004, 1, 2.5));
  for (const sx of [-1, 1]) {
    const cleat = makeMesh(`wall_mount_cleat_${sx > 0 ? 'l' : 'r'}`, cleatGeo, matIron);
    cleat.position.set(sx * (L.ledgerW * 0.38), L.ledgerY, 0.005);
    animGroup.add(cleat);
  }
  cleatGeo.dispose();

  const roofGeo = makeFlaredRoof(L.eaveW, L.eavePitchH, L.eaveD, 0.026, 0.018, { ridgeAxis: 'x' });
  const roofMesh = markNamedPart(makeMesh('curtain_eave_roof', roofGeo, matTile));
  roofMesh.position.set(0, L.roofBaseY, L.eaveD * 0.5 - 0.01);
  animGroup.add(roofMesh);
  roofGeo.dispose();

  const ridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.eaveW + 0.03, 0.034, 0.046, 0.010, 2, 2.4));
  const ridgeMesh = markNamedPart(makeMesh('curtain_roof_ridge', ridgeGeo, matTile));
  ridgeMesh.position.set(0, L.roofBaseY + L.eavePitchH + 0.014, L.eaveD * 0.5 - 0.01);
  animGroup.add(ridgeMesh);
  ridgeGeo.dispose();

  const tileCapGeo = makeLatheProfile(
    [[0, 0], [0.024, 0], [0.026, 0.010], [0.022, 0.032], [0, 0.036]],
    10
  );
  const tileCapCount = Math.max(5, Math.round(L.eaveW / 0.24));
  for (let i = 0; i < tileCapCount; i++) {
    const u = tileCapCount > 1 ? i / (tileCapCount - 1) - 0.5 : 0;
    const cap = makeMesh(`eave_tile_cap_${i + 1}`, tileCapGeo, matBrass);
    cap.rotation.x = Math.PI * 0.5;
    cap.position.set(u * (L.eaveW - 0.14), L.roofBaseY - 0.004, L.eaveD - 0.015);
    animGroup.add(cap);
  }
  tileCapGeo.dispose();

  // --- Secondary Structure: Forged Wall Brackets, Bamboo Rod & Finials ---
  const bracketX = L.curtainWidth * 0.5 + 0.045;
  const backplateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052, 0.135, 0.018, 0.006, 1, 2.6));
  const cradleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038, 0.048, 0.155, 0.008, 1, 2.6));
  const rivetGeo = new THREE.SphereGeometry(0.010, 8, 6);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const bx = sx * bracketX;

    const plate = markNamedPart(makeMesh(`rod_bracket_plate_${tag}`, backplateGeo, matIron));
    plate.position.set(bx, L.rodY + 0.045, L.ledgerD + 0.004);
    animGroup.add(plate);

    const arm = makeMesh(`rod_bracket_arm_${tag}`, cradleGeo, matIron);
    arm.position.set(bx, L.rodY - 0.004, L.ledgerD + 0.072);
    animGroup.add(arm);

    const braceGeo = makeTaperedTube(
      [[bx, L.rodY + 0.095, L.ledgerD + 0.008], [bx, L.rodY + 0.055, L.rodZ * 0.72], [bx, L.rodY - 0.002, L.rodZ - 0.012]],
      [0.010, 0.008, 0.010],
      10, 8
    );
    animGroup.add(makeMesh(`rod_bracket_brace_${tag}`, braceGeo, matIron));
    braceGeo.dispose();

    const rivetTop = makeMesh(`bracket_rivet_top_${tag}`, rivetGeo, matBrass);
    rivetTop.position.set(bx, L.rodY + 0.095, L.ledgerD + 0.015);
    animGroup.add(rivetTop);

    const rivetBot = makeMesh(`bracket_rivet_bot_${tag}`, rivetGeo, matBrass);
    rivetBot.position.set(bx, L.rodY - 0.002, L.ledgerD + 0.015);
    animGroup.add(rivetBot);
  }
  backplateGeo.dispose();
  cradleGeo.dispose();
  rivetGeo.dispose();

  const rodPts = [[0, -L.rodLen * 0.5], [L.rRod, -L.rodLen * 0.5]];
  const nodeCount = 5;
  for (let i = 1; i < nodeCount; i++) {
    const ny = -L.rodLen * 0.5 + (L.rodLen * i) / nodeCount;
    rodPts.push([L.rRod * 0.96, ny - 0.012], [L.rRod * 1.14, ny], [L.rRod * 0.96, ny + 0.012]);
  }
  rodPts.push([L.rRod, L.rodLen * 0.5], [0, L.rodLen * 0.5]);
  const rodGeo = makeLatheProfile(rodPts, 14);
  const rodMesh = markNamedPart(makeMesh('curtain_bamboo_rod', rodGeo, matBamboo));
  rodMesh.rotation.z = -Math.PI * 0.5;
  rodMesh.position.set(0, L.rodY, L.rodZ);
  animGroup.add(rodMesh);
  rodGeo.dispose();

  const finialGeo = makeLatheProfile(
    [[0, 0], [L.rRod * 1.16, 0], [L.rRod * 1.24, 0.014], [L.rRod * 1.05, 0.036], [L.rRod * 0.55, 0.056], [0, 0.064]],
    12
  );
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const finial = markNamedPart(makeMesh(`rod_finial_${tag}`, finialGeo, matBrass));
    finial.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    finial.position.set(sx * (L.rodLen * 0.5 - 0.006), L.rodY, L.rodZ);
    animGroup.add(finial);
  }
  finialGeo.dispose();

  // --- Hinged Split Curtain Panels (Zeroed Rest Pose via makeOffsetGroup) ---
  const hemBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.panelW + 0.004, 0.052, L.panelThick + 0.008, 0.004, 1, 2.4));
  const hemWeightGeo = new THREE.SphereGeometry(0.012, 8, 6);

  for (let idx = 0; idx < L.panelCount; idx++) {
    const xPos = -L.curtainWidth * 0.5 + L.panelW * 0.5 + idx * (L.panelW + L.panelGap);
    const isLeftEdge = idx === L.panelCount - 1;
    const isRightEdge = idx === 0;
    const pivotName = isLeftEdge
      ? 'door_l_pivot'
      : isRightEdge
        ? 'door_r_pivot'
        : `curtain_panel_${idx + 1}_pivot`;
    const roleName = isLeftEdge
      ? 'curtain_flap_left'
      : isRightEdge
        ? 'curtain_flap_right'
        : 'curtain_flap_center';

    const distFromCenter = Math.abs((idx / (L.panelCount - 1)) - 0.5) * 2.0;
    const breezeFactor = 1.0 - distFromCenter * 0.34;
    const panelOpenRad = L.openAmount * 0.92 * breezeFactor + (rand() - 0.5) * 0.03;

    const panelPivot = markNamedPart(mountPivotAtLocal(pivotName, animGroup, [xPos, L.rodY, L.rodZ], {
      role: roleName,
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-68, 6] },
      defaultOpenRatio: L.openAmount
    }));
    const panelOffset = makeOffsetGroup(panelPivot, `${pivotName}_offset`, { rot: [-panelOpenRad, 0, 0] });

    const sheetGeo = makeSubdividedSheet(L.panelW, L.panelH, L.panelThick, {
      segX: 8,
      segY: 10,
      topWidthRatio: 0.98,
      bottomWidthRatio: 1.03,
      curveZ: 0.020,
      pleatAmp: 0.007,
      pleatCount: 2,
      centered: false
    });
    const sheetMesh = markNamedPart(makeMesh(`curtain_cloth_${idx + 1}`, sheetGeo, matCloth));
    sheetMesh.position.set(0, -0.022, 0);
    panelOffset.add(sheetMesh);
    sheetGeo.dispose();

    for (const lx of [-L.panelW * 0.30, L.panelW * 0.30]) {
      const loopGeo = makeTaperedTube(
        [
          [lx, -0.034, -0.008],
          [lx, -0.002, -(L.rRod + 0.009)],
          [lx, L.rRod + 0.010, 0],
          [lx, -0.002, L.rRod + 0.009],
          [lx, -0.034, 0.008]
        ],
        [0.013, 0.012, 0.012, 0.012, 0.013],
        12, 6,
        { profile: 'strap', aspect: 0.45 }
      );
      panelOffset.add(makeMesh(`curtain_loop_${idx + 1}_${lx > 0 ? 'l' : 'r'}`, loopGeo, matTrim));
      loopGeo.dispose();
    }

    const hemBand = makeMesh(`curtain_hem_${idx + 1}`, hemBandGeo, matTrim);
    hemBand.position.set(0, -0.022 - L.panelH + 0.032, 0.020);
    panelOffset.add(hemBand);

    for (const wx of [-L.panelW * 0.44, L.panelW * 0.44]) {
      const bead = makeMesh(`curtain_weight_${idx + 1}_${wx > 0 ? 'l' : 'r'}`, hemWeightGeo, matBrass);
      bead.position.set(wx, -0.022 - L.panelH + 0.004, 0.020);
      panelOffset.add(bead);
    }

    const decalSize = Math.min(L.panelW * 0.72, 0.25);
    mountSurfaceDecal(`curtain_crest_${idx + 1}`, sheetMesh, matCrestDecal, [decalSize, decalSize], {
      face: '+z',
      offsetUV: [0, 0.06],
      surfaceOffset: 0.005,
      conformToSurface: 'auto',
      parent: panelOffset
    });
  }
  hemBandGeo.dispose();
  hemWeightGeo.dispose();

  // --- Asymmetric Accent (-X Side): Hanging Wooden OPEN Plaque ---
  const plaqueArmGeo = makeTaperedTube(
    [[L.plaqueX, L.ledgerY - 0.01, L.ledgerD * 0.6], [L.plaqueX, L.ledgerY - 0.01, L.plaqueZ]],
    [0.010, 0.008],
    8, 6
  );
  animGroup.add(makeMesh('plaque_hanger_arm', plaqueArmGeo, matIron));
  plaqueArmGeo.dispose();

  animGroup.add(makeStrutBetween(
    'plaque_hanger_wire',
    [L.plaqueX, L.ledgerY - 0.01, L.plaqueZ],
    [L.plaqueX, L.plaqueY + 0.12, L.plaqueZ],
    0.005,
    matBrass,
    { embed: 0.008 }
  ));

  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115, 0.24, 0.022, 0.006, 2, 2.4));
  const plaqueMesh = markNamedPart(makeMesh('shop_open_plaque', plaqueGeo, matWood));
  plaqueMesh.position.set(L.plaqueX, L.plaqueY, L.plaqueZ);
  plaqueMesh.rotation.y = 0.06;
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  mountSurfaceDecal('shop_open_plaque_face', plaqueMesh, matPlaqueDecal, [0.095, 0.205], {
    face: '+z',
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  // --- Optional Hero Asymmetric Accent (+X Side): Hanging Chochin Shop Lantern ---
  if (L.hasLantern) {
    const craneGeo = makeTaperedTube(
      [
        [L.lanternX - 0.055, L.ledgerY - 0.01, L.ledgerD * 0.5],
        [L.lanternX - 0.015, L.ledgerY + 0.015, L.lanternZ * 0.55],
        [L.lanternX, L.ledgerY + 0.01, L.lanternZ]
      ],
      [0.012, 0.010, 0.009],
      12, 8
    );
    animGroup.add(makeMesh('lantern_crane_arm', craneGeo, matIron));
    craneGeo.dispose();

    animGroup.add(makeStrutBetween(
      'lantern_hanger_chain',
      [L.lanternX, L.ledgerY + 0.01, L.lanternZ],
      [L.lanternX, L.lanternY + 0.155, L.lanternZ],
      0.006,
      matBrass,
      { embed: 0.010 }
    ));

    const capGeo = makeLatheProfile(
      [[0, 0], [0.056, 0], [0.062, 0.012], [0.052, 0.028], [0, 0.032]],
      14
    );
    const topCap = markNamedPart(makeMesh('lantern_cap_top', capGeo, matIron));
    topCap.position.set(L.lanternX, L.lanternY + 0.132, L.lanternZ);
    animGroup.add(topCap);

    const botCap = makeMesh('lantern_cap_bottom', capGeo, matIron);
    botCap.rotation.x = Math.PI;
    botCap.position.set(L.lanternX, L.lanternY - 0.132, L.lanternZ);
    animGroup.add(botCap);
    capGeo.dispose();

    const bodyPts = [[0, -0.135], [0.052, -0.132]];
    const ribSteps = 9;
    for (let r = 0; r <= ribSteps; r++) {
      const t = r / ribSteps;
      const yy = -0.125 + t * 0.250;
      const arch = Math.sin(t * Math.PI);
      const rib = 1.0 + 0.055 * Math.sin(t * Math.PI * 10);
      bodyPts.push([(0.054 + (L.rLantern - 0.054) * Math.pow(arch, 0.65)) * rib, yy]);
    }
    bodyPts.push([0.052, 0.132], [0, 0.135]);
    const lanternBodyGeo = makeLatheProfile(bodyPts, 18);
    const lanternBody = markNamedPart(makeMesh('shop_lantern_body', lanternBodyGeo, matLanternPaper));
    lanternBody.position.set(L.lanternX, L.lanternY, L.lanternZ);
    animGroup.add(lanternBody);
    lanternBodyGeo.dispose();

    const tasselGeo = makeLatheProfile(
      [[0, -0.095], [0.016, -0.090], [0.012, -0.035], [0.016, -0.015], [0.008, 0], [0, 0.006]],
      10
    );
    const tassel = makeMesh('lantern_silk_tassel', tasselGeo, matCloth);
    tassel.position.set(L.lanternX, L.lanternY - 0.145, L.lanternZ);
    animGroup.add(tassel);
    tasselGeo.dispose();
  }

  // --- Standard Sockets & Colliders ---
  addSocket('wall_mount', animGroup, [0, L.ledgerY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-(L.eaveW * 0.42), L.ledgerY - 0.05, L.rodZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_2', animGroup, [L.eaveW * 0.42, L.ledgerY - 0.05, L.rodZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, L.roofBaseY + L.eavePitchH + 0.032, L.eaveD * 0.5 - 0.01], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([ledgerMesh, beamMesh, roofMesh], {
    name: 'col_curtain_eaves',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(animGroup, {
    name: 'col_shop_curtain_bounds',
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
    alignMode: 'wall-back',
    rigMetrics: {}
  });
}