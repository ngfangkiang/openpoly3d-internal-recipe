// Asset: tailor_form | Pack: retail_shop | OpenPoly3D V1.0 Recipe
// Atelier Tailor Form — sculpted linen/velvet dressmaker mannequin on turned tripod stand
// Features telescoping brass pole, twill seam tapes, rear sizing dial, draped sash, measuring tape & base shelf

export const meta = {
  id: 'tailor_form',
  name: 'Atelier Tailor Form',
  pack: 'retail_shop',
  archetype: 'ergonomic_furniture',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.42,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'display_mannequin', 'customizable_colorway'],
  sceneTags: ['tailor', 'dress_form', 'mannequin', 'atelier', 'boutique', 'retail', 'sewing', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    hat_mount: 'Top of turned neck finial for displaying hats or millinery',
    cape_mount: 'Upper-back torso mount for draping capes, coats, or garments',
    tabletop_center: 'Center of lower tripod accessory shelf for spools, shears, or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'linen_walnut',
      options: ['linen_walnut', 'velvet_brass', 'atelier_noir']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    standHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.56,
      min: 1.38,
      max: 1.74,
      step: 0.06
    },
    hasAtelierDrape: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasBaseShelf: {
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
      min: 0.85,
      max: 1.20,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Linen Atelier',
      values: { colorway: 'linen_walnut', accentColor: '', standHeight: 1.56, hasAtelierDrape: true, hasBaseShelf: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Minimal Noir Form',
      values: { colorway: 'atelier_noir', accentColor: '', standHeight: 1.38, hasAtelierDrape: false, hasBaseShelf: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Velvet Couture',
      values: { colorway: 'velvet_brass', accentColor: '', standHeight: 1.74, hasAtelierDrape: true, hasBaseShelf: true, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Evening Boutique Showcase',
      values: { colorway: 'velvet_brass', accentColor: '#FF9E2C', standHeight: 1.50, hasAtelierDrape: false, hasBaseShelf: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tall Draped Studio Form',
      values: { colorway: 'linen_walnut', accentColor: '#C93B4B', standHeight: 1.62, hasAtelierDrape: true, hasBaseShelf: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'atelier_sewing_table',
    'boutique_fabric_rack',
    'vintage_tailor_shears',
    'velvet_fitting_stool'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, rand, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, makeStrutBetween,
    createHumanoidTorsoSpec, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['linen_walnut', 'velvet_brass', 'atelier_noir'], 'linen_walnut');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const standHeight = clamp(options.standHeight, 1.38, 1.74, 1.56);
  const hasAtelierDrape = options.hasAtelierDrape !== undefined ? Boolean(options.hasAtelierDrape) : true;
  const hasBaseShelf = options.hasBaseShelf !== undefined ? Boolean(options.hasBaseShelf) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.20, 1.0);

  setAppliedOptions({
    colorway, accentColor, standHeight, hasAtelierDrape, hasBaseShelf, nightMode, scale: S
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    linen_walnut: {
      linen: '#EADEC9', wood: '#6E4726', brass: '#D4A24C', iron: '#343A44',
      drape: '#C93B4B', tape: '#F2C94C', velvet: '#8E2938', spoolA: '#2F6FD6', spoolB: '#3B8C5A', glow: '#FF9E2C'
    },
    velvet_brass: {
      linen: '#6E2639', wood: '#4E2E1E', brass: '#E2B454', iron: '#2B2F38',
      drape: '#F3E5C8', tape: '#D9A74A', velvet: '#2F5E4E', spoolA: '#C93B4B', spoolB: '#D4A24C', glow: '#FF9E2C'
    },
    atelier_noir: {
      linen: '#343840', wood: '#23262C', brass: '#C2CDD8', iron: '#1C2026',
      drape: '#2F6FD6', tape: '#E6D6B8', velvet: '#C93B4B', spoolA: '#D4A24C', spoolB: '#00B8D9', glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.linen_walnut;
  const drapeHex = resolveHex(accentColor, pal.drape);
  const glowHex = resolveHex(accentColor, pal.glow);

  const totalH = standHeight * S;
  const torsoH = 0.68 * S;
  const finialH = 0.13 * S;
  const torsoBotY = totalH - torsoH - finialH;
  const hubY = 0.24 * S;
  const shelfY = 0.20 * S;
  const clampY = hubY + (torsoBotY - hubY) * 0.56;
  const rFootSpan = 0.27 * S;
  const rPoleOuter = 0.024 * S;
  const rPoleInner = 0.014 * S;
  const rShelf = 0.175 * S;
  const chestRx = 0.175 * S;
  const chestRz = 0.118 * S;

  const L = strictLayout({
    S, totalH, torsoH, finialH, torsoBotY, hubY, shelfY, clampY,
    rFootSpan, rPoleOuter, rPoleInner, rShelf, chestRx, chestRz,
    smoothness: roleProfile.smoothness || 2.35
  });

  const matLinen = makeMat('mat_form_linen', 'primary_surface', {
    color: pal.linen, roughness: 0.86, metalness: 0.01, microKind: 'cloth_fold'
  });
  const matWood = makeMat('mat_form_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.68, metalness: 0.02, microKind: 'wood'
  });
  const matBrass = makeMat('mat_form_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_form_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
  });
  const matDrape = makeMat('mat_form_drape', 'cloth_accent', {
    color: drapeHex, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matTape = makeMat('mat_form_tape', 'secondary_trim', {
    color: pal.tape, roughness: 0.70, metalness: 0.02, microKind: 'leather'
  });
  const matVelvet = makeMat('mat_form_velvet', 'secondary_trim', {
    color: pal.velvet, roughness: 0.84, metalness: 0.01, microKind: 'cloth'
  });
  const matSpoolA = makeMat('mat_form_spool_a', 'cloth_accent', {
    color: pal.spoolA, roughness: 0.76, metalness: 0.02, microKind: 'cloth'
  });
  const matSpoolB = makeMat('mat_form_spool_b', 'cloth_accent', {
    color: pal.spoolB, roughness: 0.76, metalness: 0.02, microKind: 'cloth'
  });
  const matGlow = makeMat('mat_form_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.15,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.linen_walnut;
    const dHex = rHex(applied.accentColor, p.drape);
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_form_linen) matByName.mat_form_linen.color.set(p.linen);
    if (matByName.mat_form_wood) matByName.mat_form_wood.color.set(p.wood);
    if (matByName.mat_form_brass) matByName.mat_form_brass.color.set(p.brass);
    if (matByName.mat_form_iron) matByName.mat_form_iron.color.set(p.iron);
    if (matByName.mat_form_drape) matByName.mat_form_drape.color.set(dHex);
    if (matByName.mat_form_tape) matByName.mat_form_tape.color.set(p.tape);
    if (matByName.mat_form_velvet) matByName.mat_form_velvet.color.set(p.velvet);
    if (matByName.mat_form_spool_a) matByName.mat_form_spool_a.color.set(p.spoolA);
    if (matByName.mat_form_spool_b) matByName.mat_form_spool_b.color.set(p.spoolB);
    if (matByName.mat_form_glow) {
      matByName.mat_form_glow.color.set(gHex);
      setDayEmissive(matByName.mat_form_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_form_glow, gHex, 1.35);
    }
  });

  const baseGroup = animGroup;

  // --- 1. Turned Tripod Hub, Cabriole Legs & Brass Ferrules ---
  const hubGeo = makeLatheProfile([
    [0, 0], [0.022 * S, 0.008 * S], [0.046 * S, 0.032 * S],
    [0.052 * S, 0.075 * S], [0.038 * S, 0.115 * S], [0.030 * S, 0.135 * S], [0, 0.135 * S]
  ], 16);
  const hubMesh = markNamedPart(makeMesh('tailor_tripod_hub', hubGeo, matWood));
  hubMesh.position.set(0, L.hubY - 0.055 * S, 0);
  baseGroup.add(hubMesh);
  hubGeo.dispose();

  const ferruleGeo = makeLatheProfile([
    [0, 0], [0.022 * S, 0], [0.025 * S, 0.016 * S], [0.020 * S, 0.042 * S], [0, 0.042 * S]
  ], 12);
  const legAngles = [Math.PI / 6, Math.PI * 5 / 6, -Math.PI / 2];
  for (let i = 0; i < 3; i++) {
    const ang = legAngles[i];
    const ca = Math.cos(ang), sa = Math.sin(ang);
    const legPts = [
      [ca * 0.028 * S, L.hubY + 0.015 * S, sa * 0.028 * S],
      [ca * (L.rFootSpan * 0.42), L.hubY - 0.018 * S, sa * (L.rFootSpan * 0.42)],
      [ca * (L.rFootSpan * 0.78), L.hubY * 0.48, sa * (L.rFootSpan * 0.78)],
      [ca * L.rFootSpan, 0.028 * S, sa * L.rFootSpan]
    ];
    const legGeo = makeTaperedTube(legPts, [0.024 * S, 0.022 * S, 0.018 * S, 0.016 * S], 14, 10, { capEnds: true });
    const legMesh = markNamedPart(makeMesh(`tailor_tripod_leg_${i + 1}`, legGeo, matWood));
    baseGroup.add(legMesh);
    legGeo.dispose();

    const ferrule = makeMesh(`tailor_leg_ferrule_${i + 1}`, ferruleGeo, matBrass);
    ferrule.position.set(ca * L.rFootSpan, 0, sa * L.rFootSpan);
    baseGroup.add(ferrule);
  }
  ferruleGeo.dispose();

  // --- 2. Telescoping Column, Brass Clamp & Hem Marker Ring ---
  const lowerColH = Math.max(0.14 * S, L.clampY - (L.hubY + 0.06 * S));
  const lowerColGeo = makeLatheProfile([
    [0, 0], [L.rPoleOuter * 1.18, 0], [L.rPoleOuter, 0.025 * S],
    [L.rPoleOuter * 0.92, lowerColH - 0.02 * S], [L.rPoleOuter * 1.05, lowerColH], [0, lowerColH]
  ], 14);
  const lowerCol = markNamedPart(makeMesh('tailor_lower_column', lowerColGeo, matWood));
  lowerCol.position.set(0, L.hubY + 0.06 * S, 0);
  baseGroup.add(lowerCol);
  lowerColGeo.dispose();

  const collarGeo = makeLatheProfile([
    [0, 0], [L.rPoleOuter * 1.32, 0.005 * S], [L.rPoleOuter * 1.38, 0.026 * S],
    [L.rPoleOuter * 1.15, 0.052 * S], [L.rPoleInner * 1.25, 0.058 * S], [0, 0.058 * S]
  ], 14);
  const clampCollar = markNamedPart(makeMesh('tailor_height_collar', collarGeo, matBrass));
  clampCollar.position.set(0, L.clampY - 0.012 * S, 0);
  baseGroup.add(clampCollar);
  collarGeo.dispose();

  const wingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.022 * S, 0.010 * S, 0.004 * S, 1, 2.5));
  const wingL = makeMesh('tailor_clamp_wing_l', wingGeo, matIron);
  wingL.position.set(L.rPoleOuter * 1.65, L.clampY + 0.016 * S, 0);
  const wingR = makeMesh('tailor_clamp_wing_r', wingGeo, matIron);
  wingR.position.set(-L.rPoleOuter * 1.65, L.clampY + 0.016 * S, 0);
  baseGroup.add(wingL, wingR);
  wingGeo.dispose();

  const upperPoleLen = (L.torsoBotY + 0.08 * S) - (L.clampY + 0.02 * S);
  const upperPoleGeo = makeLatheProfile([
    [0, 0], [L.rPoleInner, 0], [L.rPoleInner, upperPoleLen], [0, upperPoleLen]
  ], 12);
  const upperPole = markNamedPart(makeMesh('tailor_upper_pole', upperPoleGeo, matBrass));
  upperPole.position.set(0, L.clampY + 0.02 * S, 0);
  baseGroup.add(upperPole);
  upperPoleGeo.dispose();

  const hemRing = makeMesh('tailor_hem_gauge_ring', new THREE.TorusGeometry(L.rPoleInner * 1.45, 0.0045 * S, 8, 16), matIron);
  hemRing.rotation.x = Math.PI / 2;
  hemRing.position.set(0, L.clampY + upperPoleLen * 0.42, 0);
  baseGroup.add(hemRing);

  // --- 3. Optional Lower Accessory Shelf & Atelier Supplies ---
  if (hasBaseShelf) {
    const shelfGeo = makeLatheProfile([
      [0, 0], [L.rShelf * 0.94, 0], [L.rShelf, 0.010 * S],
      [L.rShelf, 0.022 * S], [L.rShelf * 0.94, 0.024 * S], [0, 0.024 * S]
    ], 18);
    const shelfMesh = markNamedPart(makeMesh('tailor_base_shelf', shelfGeo, matWood));
    shelfMesh.position.set(0, L.shelfY, 0);
    baseGroup.add(shelfMesh);
    shelfGeo.dispose();

    const galleryRim = makeMesh('tailor_shelf_gallery', new THREE.TorusGeometry(L.rShelf * 0.96, 0.005 * S, 8, 24), matBrass);
    galleryRim.rotation.x = Math.PI / 2;
    galleryRim.position.set(0, L.shelfY + 0.032 * S, 0);
    baseGroup.add(galleryRim);

    for (let i = 0; i < 3; i++) {
      const ang = legAngles[i];
      const ca = Math.cos(ang), sa = Math.sin(ang);
      makeStrutBetween(
        `tailor_shelf_bracket_${i + 1}`,
        [ca * (L.rShelf * 0.78), L.shelfY + 0.006 * S, sa * (L.rShelf * 0.78)],
        [ca * (L.rFootSpan * 0.62), L.shelfY - 0.035 * S, sa * (L.rFootSpan * 0.62)],
        0.0065 * S, matBrass, { parent: baseGroup, embed: 0.010 * S }
      );
      makeStrutBetween(
        `tailor_gallery_post_${i + 1}`,
        [ca * (L.rShelf * 0.96), L.shelfY + 0.018 * S, sa * (L.rShelf * 0.96)],
        [ca * (L.rShelf * 0.96), L.shelfY + 0.034 * S, sa * (L.rShelf * 0.96)],
        0.004 * S, matBrass, { parent: baseGroup, embed: 0.004 * S }
      );
    }

    const spoolGeo = makeLatheProfile([
      [0, 0], [0.022 * S, 0], [0.022 * S, 0.008 * S], [0.016 * S, 0.010 * S],
      [0.016 * S, 0.044 * S], [0.022 * S, 0.046 * S], [0.022 * S, 0.054 * S], [0, 0.054 * S]
    ], 12);
    const spoolSpecs = [
      { id: 1, x: 0.088 * S, z: 0.052 * S, mat: matSpoolA },
      { id: 2, x: 0.042 * S, z: 0.098 * S, mat: matSpoolB },
      { id: 3, x: -0.095 * S, z: 0.042 * S, mat: matDrape }
    ];
    for (const sp of spoolSpecs) {
      const spool = makeMesh(`tailor_thread_spool_${sp.id}`, spoolGeo, sp.mat);
      spool.position.set(sp.x, L.shelfY + 0.023 * S, sp.z);
      spool.rotation.y = (rand() - 0.5) * 0.6;
      baseGroup.add(spool);
    }
    spoolGeo.dispose();

    const swatchGeo = makeRoundedBox(0.095 * S, 0.018 * S, 0.072 * S, 0.005 * S, 2, 2.4);
    const swatch = makeMesh('tailor_fabric_swatch', swatchGeo, matVelvet);
    swatch.position.set(-0.048 * S, L.shelfY + 0.032 * S, -0.078 * S);
    swatch.rotation.y = 0.35 + (rand() - 0.5) * 0.1;
    baseGroup.add(swatch);
    swatchGeo.dispose();

    const chalkGeo = makeRoundedBox(0.048 * S, 0.010 * S, 0.036 * S, 0.003 * S, 1, 2.5);
    const chalk = makeMesh('tailor_chalk_bar', chalkGeo, matLinen);
    chalk.position.set(-0.042 * S, L.shelfY + 0.045 * S, -0.072 * S);
    chalk.rotation.y = -0.22;
    baseGroup.add(chalk);
    chalkGeo.dispose();
  }

  // --- 4. Swiveling Sculpted Dress Form Torso ---
  const torsoSwivelPivot = markNamedPart(mountPivotAtLocal('torso_swivel_pivot', baseGroup, [0, L.torsoBotY, 0], {
    role: 'display_swivel',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['y'],
    limitsDeg: { y: [-180, 180] }
  }));

  const torsoSpec = createHumanoidTorsoSpec({
    torsoH: L.torsoH,
    chestRx: L.chestRx,
    chestRz: L.chestRz,
    waistTuck: 0.72,
    hipFlare: 1.06,
    lordosisArch: 0.016 * S
  });
  const torsoGeo = torsoSpec.makeTorsoGeo({ tubularSeg: 18, radialSeg: 24, smoothCapNormals: true });
  const torsoMesh = markNamedPart(makeMesh('tailor_torso_body', torsoGeo, matLinen));
  torsoSwivelPivot.add(torsoMesh);
  torsoGeo.dispose();

  const botSlice = torsoSpec.evalAtY(0.01 * L.torsoH);
  const hemCapGeo = makeLatheProfile([
    [0, -0.022 * S], [0.032 * S, -0.022 * S], [0.042 * S, -0.006 * S],
    [1.0, -0.004 * S], [1.02, 0.016 * S], [0, 0.016 * S]
  ], 20, [botSlice.rx * 0.98, 1.0, botSlice.rz * 0.98]);
  const hemCap = markNamedPart(makeMesh('tailor_hem_wood_cap', hemCapGeo, matWood));
  hemCap.position.set(0, 0, botSlice.cz);
  torsoSwivelPivot.add(hemCap);
  hemCapGeo.dispose();

  // Sculpted shoulder armhole caps (Left +X, Right -X)
  const shoulderY = L.torsoH * 0.78;
  const shSlice = torsoSpec.evalAtY(shoulderY);
  const armCapGeo = makeLatheProfile([
    [0, 0], [0.056 * S, 0], [0.060 * S, 0.010 * S], [0.046 * S, 0.016 * S], [0, 0.016 * S]
  ], 16, [1.0, 1.0, 0.78]);
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const cap = markNamedPart(makeMesh(`tailor_armhole_cap_${tag}`, armCapGeo, matWood));
    cap.position.set(sgn * (shSlice.rx - 0.008 * S), shoulderY, shSlice.cz);
    cap.rotation.z = sgn * (-Math.PI * 0.44);
    torsoSwivelPivot.add(cap);
  }
  armCapGeo.dispose();

  // Turned wooden neck collar & Victorian finial
  const neckSlice = torsoSpec.evalAtY(L.torsoH * 0.96);
  const neckCollarGeo = makeLatheProfile([
    [0, 0], [neckSlice.rx * 0.62, 0], [neckSlice.rx * 0.66, 0.022 * S],
    [neckSlice.rx * 0.50, 0.044 * S], [0, 0.044 * S]
  ], 16);
  const neckCollar = markNamedPart(makeMesh('tailor_neck_collar', neckCollarGeo, matBrass));
  neckCollar.position.set(0, L.torsoH - 0.012 * S, neckSlice.cz);
  torsoSwivelPivot.add(neckCollar);
  neckCollarGeo.dispose();

  const finialGeo = makeLatheProfile([
    [0, 0], [0.036 * S, 0], [0.042 * S, 0.018 * S], [0.022 * S, 0.042 * S],
    [0.038 * S, 0.072 * S], [0.030 * S, 0.098 * S], [0.012 * S, L.finialH - 0.012 * S],
    [0, L.finialH]
  ], 16);
  const neckFinial = markNamedPart(makeMesh('tailor_neck_finial', finialGeo, matWood));
  neckFinial.position.set(0, L.torsoH + 0.024 * S, neckSlice.cz);
  torsoSwivelPivot.add(neckFinial);
  finialGeo.dispose();

  // --- 5. Tailor's Twill Seam Tapes & Back Sizing Dial (4-View Detail) ---
  const makeRingPts = (yVal, off) => {
    const sl = torsoSpec.evalAtY(yVal);
    const pts = [];
    for (let k = 0; k < 20; k++) {
      const a = (k / 20) * Math.PI * 2;
      pts.push([(sl.rx + off) * Math.sin(a), yVal, sl.cz + (sl.rz + off) * Math.cos(a)]);
    }
    return pts;
  };
  const waistTapeGeo = makeTaperedTube(makeRingPts(L.torsoH * 0.42, 0.004 * S), 0.005 * S, 24, 6, { closed: true, profile: 'strap' });
  const waistTape = markNamedPart(makeMesh('tailor_waist_tape', waistTapeGeo, matIron));
  torsoSwivelPivot.add(waistTape);
  waistTapeGeo.dispose();

  const bustTapeGeo = makeTaperedTube(makeRingPts(L.torsoH * 0.68, 0.004 * S), 0.0042 * S, 24, 6, { closed: true, profile: 'strap' });
  const bustTape = makeMesh('tailor_bust_tape', bustTapeGeo, matIron);
  torsoSwivelPivot.add(bustTape);
  bustTapeGeo.dispose();

  const makeSeamPts = (zSign) => {
    const pts = [];
    for (let k = 0; k <= 10; k++) {
      const yv = L.torsoH * (0.04 + (k / 10) * 0.90);
      const sl = torsoSpec.evalAtY(yv);
      pts.push([0, yv, sl.cz + zSign * (sl.rz + 0.0035 * S)]);
    }
    return pts;
  };
  const frontSeamGeo = makeTaperedTube(makeSeamPts(1), 0.0038 * S, 14, 6, { capEnds: true });
  const frontSeam = makeMesh('tailor_front_seam', frontSeamGeo, matIron);
  const backSeamGeo = makeTaperedTube(makeSeamPts(-1), 0.0038 * S, 14, 6, { capEnds: true });
  const backSeam = makeMesh('tailor_back_seam', backSeamGeo, matIron);
  torsoSwivelPivot.add(frontSeam, backSeam);
  frontSeamGeo.dispose();
  backSeamGeo.dispose();

  // Rear brass sizing adjustment dial & spine escutcheon (-Z detail)
  const backWaistSlice = torsoSpec.evalAtY(L.torsoH * 0.46);
  const backPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.14 * S, 0.016 * S, 0.006 * S, 2, 2.5));
  const backPlate = markNamedPart(makeMesh('tailor_back_sizing_plate', backPlateGeo, matBrass));
  backPlate.position.set(0, L.torsoH * 0.46, backWaistSlice.cz - backWaistSlice.rz - 0.004 * S);
  torsoSwivelPivot.add(backPlate);
  backPlateGeo.dispose();

  const backDialGeo = makeLatheProfile([
    [0, 0], [0.022 * S, 0], [0.024 * S, 0.012 * S], [0.018 * S, 0.018 * S], [0, 0.018 * S]
  ], 14);
  const backDial = makeMesh('tailor_back_sizing_dial', backDialGeo, matIron);
  backDial.rotation.x = -Math.PI / 2;
  backDial.position.set(0, L.torsoH * 0.46, backWaistSlice.cz - backWaistSlice.rz - 0.010 * S);
  torsoSwivelPivot.add(backDial);
  backDialGeo.dispose();

  // Front Brass Atelier Size Plaque + Crisp Canvas Decal
  const plaqueY = L.torsoH * 0.16;
  const plSlice = torsoSpec.evalAtY(plaqueY);
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.044 * S, 0.014 * S, 0.005 * S, 2, 2.5));
  const plaqueMesh = markNamedPart(makeMesh('tailor_size_plaque', plaqueGeo, matBrass));
  plaqueMesh.position.set(0, plaqueY, plSlice.cz + plSlice.rz + 0.003 * S);
  torsoSwivelPivot.add(plaqueMesh);
  plaqueGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_tailor_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2816';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E2B454';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F7E7C4';
    ctx2d.font = 'bold 34px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ATELIER 38', w * 0.5, h * 0.52, w - 32);
  }, { width: 256, height: 128, roughness: 0.30, metalness: 0.25 });
  mountSurfaceDecal('tailor_plaque_label', plaqueMesh, matPlaqueDecal, [0.082 * S, 0.036 * S], {
    face: '+z',
    surfaceOffset: 0.004 * S,
    parent: torsoSwivelPivot
  });

  // --- 6. Localized Brass Atelier Clip-Lamp (Night Accent <= 10%) ---
  const lampMountY = L.torsoH + 0.008 * S;
  const lampPts = [
    [-0.036 * S, lampMountY, neckSlice.cz - 0.012 * S],
    [-0.12 * S, lampMountY + 0.075 * S, neckSlice.cz + 0.02 * S],
    [-0.08 * S, lampMountY + 0.135 * S, neckSlice.cz + 0.095 * S]
  ];
  const lampArmGeo = makeTaperedTube(lampPts, [0.006 * S, 0.005 * S, 0.005 * S], 12, 8, { capEnds: true });
  const lampArm = makeMesh('tailor_clip_lamp_arm', lampArmGeo, matBrass);
  torsoSwivelPivot.add(lampArm);
  lampArmGeo.dispose();

  const lampShadeGeo = makeLatheProfile([
    [0, 0.048 * S], [0.014 * S, 0.046 * S], [0.036 * S, 0], [0.030 * S, 0], [0.010 * S, 0.040 * S], [0, 0.040 * S]
  ], 12);
  const lampShade = makeMesh('tailor_clip_lamp_shade', lampShadeGeo, matBrass);
  lampShade.position.set(-0.075 * S, lampMountY + 0.105 * S, neckSlice.cz + 0.108 * S);
  lampShade.rotation.set(0.45, 0, 0.35);
  torsoSwivelPivot.add(lampShade);
  lampShadeGeo.dispose();

  const lampBulb = makeMesh('tailor_clip_lamp_bulb', new THREE.SphereGeometry(0.016 * S, 8, 6), matGlow, false);
  lampBulb.position.set(-0.070 * S, lampMountY + 0.112 * S, neckSlice.cz + 0.105 * S);
  torsoSwivelPivot.add(lampBulb);

  // --- 7. Optional Asymmetric Atelier Drape, Measuring Tape & Pincushion ---
  if (hasAtelierDrape) {
    // Diagonal couture sash draped from left shoulder (+X) across chest to right hip (-X)
    const sashPts = [];
    const sashSamples = [
      { y: 0.90, a: 1.25 },
      { y: 0.80, a: 0.72 },
      { y: 0.64, a: 0.25 },
      { y: 0.46, a: -0.32 },
      { y: 0.32, a: -1.05 },
      { y: 0.22, a: -1.65 }
    ];
    for (const s of sashSamples) {
      const yv = L.torsoH * s.y;
      const sl = torsoSpec.evalAtY(yv);
      const off = 0.010 * S;
      sashPts.push([(sl.rx + off) * Math.sin(s.a), yv, sl.cz + (sl.rz + off) * Math.cos(s.a)]);
    }
    const sashGeo = makeTaperedTube(sashPts, [0.026 * S, 0.034 * S, 0.038 * S, 0.034 * S, 0.028 * S, 0.022 * S], 18, 8, {
      profile: 'ribbon', aspect: 0.34, capEnds: true
    });
    const sashMesh = markNamedPart(makeMesh('tailor_couture_sash', sashGeo, matDrape));
    torsoSwivelPivot.add(sashMesh);
    sashGeo.dispose();

    // Brass atelier brooch pinning the sash at upper-left chest
    const brY = L.torsoH * 0.78;
    const brSl = torsoSpec.evalAtY(brY);
    const brooch = makeMesh('tailor_sash_brooch', new THREE.TorusGeometry(0.018 * S, 0.005 * S, 8, 14), matBrass);
    brooch.position.set((brSl.rx + 0.016 * S) * Math.sin(0.66), brY, brSl.cz + (brSl.rz + 0.016 * S) * Math.cos(0.66));
    brooch.rotation.y = 0.66;
    torsoSwivelPivot.add(brooch);

    // Tailor's yellow measuring tape draped around neck collar & hanging down front right
    const mtPts = [
      [0.058 * S, L.torsoH * 0.56, torsoSpec.evalAtY(L.torsoH * 0.56).cz + torsoSpec.evalAtY(L.torsoH * 0.56).rz + 0.016 * S],
      [0.068 * S, L.torsoH * 0.80, torsoSpec.evalAtY(L.torsoH * 0.80).cz + torsoSpec.evalAtY(L.torsoH * 0.80).rz + 0.012 * S],
      [0.056 * S, L.torsoH * 0.96, neckSlice.cz + 0.015 * S],
      [0, L.torsoH * 0.98, neckSlice.cz - 0.062 * S],
      [-0.056 * S, L.torsoH * 0.96, neckSlice.cz + 0.015 * S],
      [-0.072 * S, L.torsoH * 0.78, torsoSpec.evalAtY(L.torsoH * 0.78).cz + torsoSpec.evalAtY(L.torsoH * 0.78).rz + 0.012 * S],
      [-0.064 * S, L.torsoH * 0.48, torsoSpec.evalAtY(L.torsoH * 0.48).cz + torsoSpec.evalAtY(L.torsoH * 0.48).rz + 0.016 * S]
    ];
    const mtGeo = makeTaperedTube(mtPts, 0.0095 * S, 24, 6, { profile: 'strap', aspect: 0.28, capEnds: true });
    const measureTape = markNamedPart(makeMesh('tailor_measuring_tape', mtGeo, matTape));
    torsoSwivelPivot.add(measureTape);
    mtGeo.dispose();

    const tipGeo = makeRoundedBox(0.016 * S, 0.016 * S, 0.006 * S, 0.002 * S, 1, 2.5);
    const tipL = makeMesh('tailor_tape_tip_l', tipGeo, matBrass);
    tipL.position.set(mtPts[0][0], mtPts[0][1] - 0.006 * S, mtPts[0][2]);
    const tipR = makeMesh('tailor_tape_tip_r', tipGeo, matBrass);
    tipR.position.set(mtPts[6][0], mtPts[6][1] - 0.006 * S, mtPts[6][2]);
    torsoSwivelPivot.add(tipL, tipR);
    tipGeo.dispose();

    // Velvet tomato pincushion tucked at right hip with pearl-headed sewing pins
    const hipY = L.torsoH * 0.30;
    const hipSl = torsoSpec.evalAtY(hipY);
    const pcX = -(hipSl.rx + 0.018 * S);
    const pcZ = hipSl.cz + 0.02 * S;
    const pcGeo = makeLatheProfile([
      [0, -0.022 * S], [0.024 * S, -0.020 * S], [0.036 * S, 0],
      [0.026 * S, 0.022 * S], [0, 0.024 * S]
    ], 12);
    const pincushion = markNamedPart(makeMesh('tailor_hip_pincushion', pcGeo, matVelvet));
    pincushion.position.set(pcX, hipY, pcZ);
    torsoSwivelPivot.add(pincushion);
    pcGeo.dispose();

    const pinHeadGeo = new THREE.SphereGeometry(0.0055 * S, 6, 5);
    const pinDirs = [
      [-0.024, 0.022, 0.012],
      [-0.028, 0.010, -0.014],
      [-0.018, 0.026, -0.006]
    ];
    for (let pi = 0; pi < pinDirs.length; pi++) {
      const [dx, dy, dz] = pinDirs[pi];
      makeStrutBetween(
        `tailor_pin_shaft_${pi + 1}`,
        [pcX, hipY, pcZ],
        [pcX + dx * S, hipY + dy * S, pcZ + dz * S],
        0.0014 * S, matBrass, { parent: torsoSwivelPivot, embed: 0.002 * S }
      );
      const pinHead = makeMesh(`tailor_pin_head_${pi + 1}`, pinHeadGeo, matGlow, false);
      pinHead.position.set(pcX + dx * S, hipY + dy * S, pcZ + dz * S);
      torsoSwivelPivot.add(pinHead);
    }
    pinHeadGeo.dispose();
  }

  // --- 8. Standard Sockets & Analytical Colliders ---
  addSocket('hat_mount', torsoSwivelPivot, [0, L.torsoH + L.finialH + 0.024 * S, neckSlice.cz], [0, 0, 0], {
    accepts: ['hat', 'helmet']
  });
  addSocket('cape_mount', torsoSwivelPivot, [0, L.torsoH * 0.88, shSlice.cz - shSlice.rz - 0.015 * S], [0, Math.PI, 0], {
    accepts: ['cape_gear', 'backpack']
  });
  addSocket('tabletop_center', baseGroup, [0, L.shelfY + 0.024 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([hubMesh, lowerCol], {
    name: 'col_tailor_stand_base',
    type: 'box',
    parentNode: baseGroup,
    pad: 0.08 * S,
    layer: 'prop'
  });
  addAutoCollider([torsoMesh, neckFinial], {
    name: 'col_tailor_torso',
    type: 'capsule',
    parentNode: torsoSwivelPivot,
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