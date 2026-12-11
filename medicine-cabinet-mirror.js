// Asset: medicine_cabinet_mirror | Pack: interior | OpenPoly3D V1.0 Recipe
// Wall-mounted hinged medicine cabinet mirror with hollow shelved interior, apothecary props, lower vanity cubby, and optional overhead light bar.
// Rig: hinge_mechanism (door_l_pivot swings outward around -Y) | Zeroed rest pose | 1:1 physical space.

export const meta = {
  id: 'medicine_cabinet_mirror',
  name: 'Medicine Cabinet Mirror',
  pack: 'interior',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.58,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['openable_cabinet', 'wall_mounted_mirror', 'storage_shelves', 'customizable_colorway'],
  sceneTags: ['bathroom', 'cabinet', 'mirror', 'medicine', 'vanity', 'interior', 'furniture'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Top crown ledge for small decor, reed diffusers, or potted succulents',
    interior_socket: 'Center interior glass shelf for medicine bottles or key items',
    slot_1: 'Lower open vanity cubby ledge for toiletries or folded hand towels'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'warm_oak_brass',
      options: ['warm_oak_brass', 'clinical_white_chrome', 'matte_slate_gold']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cabinetWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.68,
      min: 0.52,
      max: 0.92,
      step: 0.04
    },
    hasVanityLight: {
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
      min: 0.80,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Warm Oak Vanity',
      values: { colorway: 'warm_oak_brass', accentColor: '', cabinetWidth: 0.68, hasVanityLight: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Clinic Box',
      values: { colorway: 'clinical_white_chrome', accentColor: '', cabinetWidth: 0.52, hasVanityLight: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Wide Slate Open',
      values: { colorway: 'matte_slate_gold', accentColor: '', cabinetWidth: 0.92, hasVanityLight: true, openAmount: 0.75, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Evening Vanity Glow',
      values: { colorway: 'warm_oak_brass', accentColor: '#FFE0A3', cabinetWidth: 0.72, hasVanityLight: true, openAmount: 0.55, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Frameless Clinic Wide',
      values: { colorway: 'clinical_white_chrome', accentColor: '#00E5FF', cabinetWidth: 0.80, hasVanityLight: false, openAmount: 0.30, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'bathroom_pedestal_sink',
    'ceramic_soap_dispenser_tray',
    'wall_mounted_towel_warmer',
    'first_aid_wall_kit'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['warm_oak_brass', 'clinical_white_chrome', 'matte_slate_gold'], 'warm_oak_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cabinetWidth = clamp(options.cabinetWidth, 0.52, 0.92, 0.68);
  const hasVanityLight = options.hasVanityLight !== undefined ? Boolean(options.hasVanityLight) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, cabinetWidth, hasVanityLight, openAmount, nightMode, scale: S
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    warm_oak_brass:        { body: '#8E613B', interior: '#F4EDE2', metal: '#D4A24C', dark: '#3E444E', towel: '#E8DFD1', glow: '#FFE5B4' },
    clinical_white_chrome: { body: '#EBF0F4', interior: '#F8FBFE', metal: '#C2CDD8', dark: '#525B66', towel: '#88C4D8', glow: '#D8F5FF' },
    matte_slate_gold:      { body: '#3F4754', interior: '#DCE3E8', metal: '#DFB65C', dark: '#262B33', towel: '#C96B5E', glow: '#FFDC99' }
  };
  const pal = PALETTES[colorway] || PALETTES.warm_oak_brass;
  const glowHex = resolveHex(accentColor, pal.glow);

  const cabW = cabinetWidth * S;
  const lowerH = 0.18 * S;
  const upperH = 0.62 * S;
  const cabH = lowerH + upperH;
  const cabD = 0.175 * S;
  const wallT = 0.024 * S;
  const recessD = cabD - 0.028 * S;
  const innerW = cabW - wallT * 2;
  const innerD = recessD - 0.010 * S;
  const crownH = 0.032 * S;
  const doorW = cabW - 0.008 * S;
  const doorH = upperH - 0.008 * S;
  const doorThick = 0.028 * S;
  const doorHingeX = -doorW * 0.5;
  const doorCenterY = lowerH + upperH * 0.5;
  const doorHingeZ = cabD * 0.5 + 0.004 * S;
  const shelf1Y = lowerH + upperH * 0.34;
  const shelf2Y = lowerH + upperH * 0.67;
  const innerFloorY = lowerH + wallT;
  const backInnerZ = cabD * 0.5 - recessD;

  const L = strictLayout({
    S, cabW, lowerH, upperH, cabH, cabD, wallT, recessD, innerW, innerD,
    crownH, doorW, doorH, doorThick, doorHingeX, doorCenterY, doorHingeZ,
    shelf1Y, shelf2Y, innerFloorY, backInnerZ, hasVanityLight: hasVanityLight ? 1 : 0
  });

  const smoothVal = roleProfile ? roleProfile.smoothness : 2.45;

  const matBody = makeMat('mat_cab_body', 'wood_natural', {
    color: pal.body, roughness: colorway === 'clinical_white_chrome' ? 0.48 : 0.72, metalness: 0.02
  });
  const matInterior = makeMat('mat_cab_interior', 'primary_surface', {
    color: pal.interior, roughness: 0.58, metalness: 0.02
  });
  const matMetal = makeMat('mat_cab_hardware', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDark = makeMat('mat_cab_dark_metal', 'metal_hardware', {
    color: pal.dark, roughness: 0.36, metalness: 0.50, hdrMetalness: 0.82
  });
  const matMirror = makeMat('mat_cab_mirror', 'glass_clear', {
    color: '#D4E8F5', roughness: 0.08, metalness: 0.58, hdrMetalness: 0.94,
    clearcoat: 0.85, clearcoatRoughness: 0.06
  });
  const matGlass = makeMat('mat_cab_glass', 'glass_clear', {
    color: '#A6DCF2', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.44, depthWrite: false
  });
  const matAmber = makeMat('mat_cab_bottle_amber', 'secondary_trim', {
    color: '#B85C22', roughness: 0.18, metalness: 0.08
  });
  const matMint = makeMat('mat_cab_bottle_mint', 'cloth_accent', {
    color: '#3B9E8C', roughness: 0.34, metalness: 0.04
  });
  const matFirstAid = makeMat('mat_cab_firstaid', 'cloth_accent', {
    color: '#D13B47', roughness: 0.42, metalness: 0.04
  });
  const matCeramic = makeMat('mat_cab_ceramic', 'primary_surface', {
    color: '#F5F2EB', roughness: 0.30, metalness: 0.02
  });
  const matTowel = makeMat('mat_cab_towel', 'cloth_accent', {
    color: pal.towel, roughness: 0.88, metalness: 0.01, microKind: 'cloth_fold'
  });
  const matGlow = makeMat('mat_cab_glow', 'emissive_core', {
    color: glowHex, roughness: 0.16, metalness: 0.04,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.warm_oak_brass;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_cab_body) {
      matByName.mat_cab_body.color.set(p.body);
      matByName.mat_cab_body.roughness = applied.colorway === 'clinical_white_chrome' ? 0.48 : 0.72;
    }
    if (matByName.mat_cab_interior) matByName.mat_cab_interior.color.set(p.interior);
    if (matByName.mat_cab_hardware) matByName.mat_cab_hardware.color.set(p.metal);
    if (matByName.mat_cab_dark_metal) matByName.mat_cab_dark_metal.color.set(p.dark);
    if (matByName.mat_cab_towel) matByName.mat_cab_towel.color.set(p.towel);
    if (matByName.mat_cab_glow) {
      matByName.mat_cab_glow.color.set(gHex);
      setDayEmissive(matByName.mat_cab_glow, gHex, 0.18);
      setNightEmissive(matByName.mat_cab_glow, gHex, 1.45);
    }
  });

  // 1. Primary Carcass: Upper Hollow Recessed Cabinet + Lower Open Cubby + Crown Molding
  const upperGeo = makeRecessedPanel(L.cabW, L.upperH, L.cabD, L.wallT, L.recessD, 0.008 * S, { upAxis: '+z' });
  const upperMesh = markNamedPart(makeMesh('cab_upper_carcass', upperGeo, matBody));
  upperMesh.position.set(0, L.lowerH + L.upperH * 0.5, 0);
  animGroup.add(upperMesh);
  upperGeo.dispose();

  const innerBackGeo = makeRoundedBox(L.innerW - 0.008 * S, L.upperH - L.wallT * 2 - 0.008 * S, 0.010 * S, 0.003 * S, 1, 2.6);
  const innerBack = makeMesh('cab_interior_liner', innerBackGeo, matInterior);
  innerBack.position.set(0, L.lowerH + L.upperH * 0.5, L.backInnerZ + 0.006 * S);
  animGroup.add(innerBack);
  innerBackGeo.dispose();

  const lowerGeo = makeRecessedPanel(L.cabW - 0.014 * S, L.lowerH, L.cabD - 0.012 * S, 0.020 * S, L.recessD - 0.014 * S, 0.007 * S, { upAxis: '+z' });
  const lowerMesh = markNamedPart(makeMesh('cab_lower_cubby', lowerGeo, matBody));
  lowerMesh.position.set(0, L.lowerH * 0.5, -0.004 * S);
  animGroup.add(lowerMesh);
  lowerGeo.dispose();

  const crownGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.036 * S, L.crownH, L.cabD + 0.028 * S, 0.009 * S, 2, smoothVal));
  const crownMesh = markNamedPart(makeMesh('cab_crown_molding', crownGeo, matBody));
  crownMesh.position.set(0, L.cabH + L.crownH * 0.5 - 0.004 * S, 0.004 * S);
  animGroup.add(crownMesh);
  crownGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.016 * S, 0.020 * S, L.cabD + 0.010 * S, 0.006 * S, 1, smoothVal));
  const plinthMesh = makeMesh('cab_bottom_plinth', plinthGeo, matBody);
  plinthMesh.position.set(0, 0.010 * S, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  // Rear Wall-Mount Hardware & Inspection Panel (Back-3/4 Polish)
  const rearPanelGeo = makeRecessedPanel(L.cabW * 0.72, L.upperH * 0.70, 0.018 * S, 0.024 * S, 0.010 * S, 0.004 * S, { upAxis: '-z' });
  const rearPanel = markNamedPart(makeMesh('cab_rear_service_panel', rearPanelGeo, matInterior));
  rearPanel.position.set(0, L.lowerH + L.upperH * 0.5, -L.cabD * 0.5 - 0.004 * S);
  animGroup.add(rearPanel);
  rearPanelGeo.dispose();

  const cleatGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW * 0.84, 0.036 * S, 0.016 * S, 0.004 * S, 1, 2.8));
  for (const [ci, cy] of [[1, L.cabH - 0.06 * S], [2, L.lowerH + 0.05 * S]]) {
    const cleat = makeMesh(`cab_rear_cleat_${ci}`, cleatGeo, matDark);
    cleat.position.set(0, cy, -L.cabD * 0.5 - 0.006 * S);
    animGroup.add(cleat);
  }
  cleatGeo.dispose();

  const screwGeo = new THREE.CylinderGeometry(0.007 * S, 0.007 * S, 0.010 * S, 8);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const scr = makeMesh(`cab_rear_screw_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, screwGeo, matMetal);
      scr.rotation.x = Math.PI * 0.5;
      scr.position.set(sx * (L.cabW * 0.34), L.lowerH + L.upperH * 0.5 + sy * (L.upperH * 0.32), -L.cabD * 0.5 - 0.012 * S);
      animGroup.add(scr);
    }
  }
  screwGeo.dispose();

  // 2. Interior Tempered Glass Shelves & Brass Shelf Pegs
  const shelfGeo = makeRoundedBox(L.innerW - 0.010 * S, 0.010 * S, L.innerD - 0.020 * S, 0.003 * S, 1, 2.8);
  const pegGeo = new THREE.CylinderGeometry(0.006 * S, 0.006 * S, 0.022 * S, 8);
  for (const [si, sy] of [[1, L.shelf1Y], [2, L.shelf2Y]]) {
    const shelf = markNamedPart(makeMesh(`cab_glass_shelf_${si}`, shelfGeo, matGlass, false));
    shelf.position.set(0, sy, L.backInnerZ + L.innerD * 0.5 + 0.006 * S);
    animGroup.add(shelf);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const peg = makeMesh(`cab_shelf_peg_${si}_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pegGeo, matMetal);
        peg.rotation.z = Math.PI * 0.5;
        peg.position.set(sx * (L.innerW * 0.5 - 0.006 * S), sy - 0.008 * S, L.backInnerZ + L.innerD * 0.5 + sz * (L.innerD * 0.32));
        animGroup.add(peg);
      }
    }
  }
  shelfGeo.dispose();
  pegGeo.dispose();

  // Magnetic Door Catch Inside Right Wall
  const catchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.036 * S, 0.022 * S, 0.004 * S, 1, 2.6));
  const catchMesh = makeMesh('cab_magnetic_catch', catchGeo, matMetal);
  catchMesh.position.set(L.innerW * 0.5 - 0.006 * S, L.doorCenterY, L.cabD * 0.5 - 0.018 * S);
  animGroup.add(catchMesh);
  catchGeo.dispose();

  // 3. Curated Interior Medicine & Apothecary Diorama Props
  const shelfZ = L.backInnerZ + L.innerD * 0.52;
  const rxSpread = Math.min(L.innerW * 0.30, 0.22 * S);

  // Top Shelf: Amber Apothecary Bottle, First-Aid Tin, Mint Pill Jar
  const amberGeo = makeLatheProfile([
    [0, 0], [0.028 * S, 0], [0.030 * S, 0.008 * S], [0.030 * S, 0.072 * S],
    [0.016 * S, 0.090 * S], [0.015 * S, 0.106 * S], [0, 0.106 * S]
  ], 12);
  const amberBottle = markNamedPart(makeMesh('prop_amber_bottle', amberGeo, matAmber));
  amberBottle.position.set(-rxSpread, L.shelf2Y + 0.005 * S, shelfZ);
  animGroup.add(amberBottle);
  amberGeo.dispose();

  const amberCapGeo = makeLatheProfile([[0, 0], [0.018 * S, 0], [0.018 * S, 0.020 * S], [0, 0.020 * S]], 10);
  const amberCap = makeMesh('prop_amber_cap', amberCapGeo, matMetal);
  amberCap.position.set(-rxSpread, L.shelf2Y + 0.108 * S, shelfZ);
  animGroup.add(amberCap);
  amberCapGeo.dispose();

  const tinW = 0.125 * S, tinH = 0.095 * S, tinD = 0.068 * S;
  const tinGeo = bakeConvexEdgeHighlight(makeRoundedBox(tinW, tinH, tinD, 0.010 * S, 2, 2.5));
  const firstAidTin = markNamedPart(makeMesh('prop_first_aid_tin', tinGeo, matCeramic));
  firstAidTin.position.set(0, L.shelf2Y + 0.005 * S + tinH * 0.5, shelfZ - 0.004 * S);
  firstAidTin.rotation.y = (rand() - 0.5) * 0.08;
  animGroup.add(firstAidTin);
  tinGeo.dispose();

  const matFirstAidDecal = makeCanvasDecal('mat_firstaid_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F7FAFC';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D13B47';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#D13B47';
    ctx2d.fillRect(w * 0.42, h * 0.18, w * 0.16, h * 0.44);
    ctx2d.fillRect(w * 0.28, h * 0.32, w * 0.44, h * 0.16);
    ctx2d.fillStyle = '#2B333E';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('FIRST AID', w * 0.5, h * 0.84, w - 36);
  }, { width: 256, height: 192, roughness: 0.36, metalness: 0.04 });
  mountSurfaceDecal('prop_firstaid_label', firstAidTin, matFirstAidDecal, [tinW * 0.84, tinH * 0.80], {
    face: '+z', surfaceOffset: 0.004 * S, parent: animGroup
  });

  const pillGeo = makeLatheProfile([
    [0, 0], [0.025 * S, 0], [0.026 * S, 0.070 * S], [0.022 * S, 0.074 * S], [0, 0.074 * S]
  ], 12);
  const pillJar = makeMesh('prop_mint_pill_jar', pillGeo, matMint);
  pillJar.position.set(rxSpread, L.shelf2Y + 0.005 * S, shelfZ + 0.004 * S);
  animGroup.add(pillJar);
  pillGeo.dispose();

  const pillCapGeo = makeLatheProfile([[0, 0], [0.027 * S, 0], [0.027 * S, 0.018 * S], [0, 0.018 * S]], 10);
  const pillCap = makeMesh('prop_mint_pill_cap', pillCapGeo, matCeramic);
  pillCap.position.set(rxSpread, L.shelf2Y + 0.076 * S, shelfZ + 0.004 * S);
  animGroup.add(pillCap);
  pillCapGeo.dispose();

  // Middle Shelf: Serum Dropper, Ointment Tube, Cotton Canister
  const serumGeo = makeLatheProfile([
    [0, 0], [0.022 * S, 0], [0.024 * S, 0.068 * S], [0.012 * S, 0.082 * S],
    [0.012 * S, 0.096 * S], [0.008 * S, 0.118 * S], [0, 0.122 * S]
  ], 10);
  const serumBottle = makeMesh('prop_serum_dropper', serumGeo, matAmber);
  serumBottle.position.set(-rxSpread * 0.88, L.shelf1Y + 0.005 * S, shelfZ + 0.005 * S);
  animGroup.add(serumBottle);
  serumGeo.dispose();

  const canisterGeo = makeLatheProfile([
    [0, 0], [0.036 * S, 0], [0.038 * S, 0.086 * S], [0.034 * S, 0.090 * S], [0, 0.090 * S]
  ], 12);
  const canister = markNamedPart(makeMesh('prop_cotton_canister', canisterGeo, matCeramic));
  canister.position.set(rxSpread * 0.85, L.shelf1Y + 0.005 * S, shelfZ - 0.004 * S);
  animGroup.add(canister);
  canisterGeo.dispose();

  const canisterKnob = makeMesh('prop_canister_knob', new THREE.SphereGeometry(0.012 * S, 8, 6), matMetal);
  canisterKnob.position.set(rxSpread * 0.85, L.shelf1Y + 0.102 * S, shelfZ - 0.004 * S);
  animGroup.add(canisterKnob);

  // Bottom Enclosed Shelf: Red Bandage Box + Tall Tonic Bottle
  const tonicGeo = makeLatheProfile([
    [0, 0], [0.030 * S, 0], [0.032 * S, 0.098 * S], [0.016 * S, 0.116 * S], [0.016 * S, 0.132 * S], [0, 0.132 * S]
  ], 12);
  const tonicBottle = makeMesh('prop_tonic_bottle', tonicGeo, matMint);
  tonicBottle.position.set(-rxSpread * 0.78, L.innerFloorY, shelfZ - 0.004 * S);
  animGroup.add(tonicBottle);
  tonicGeo.dispose();

  const bandageBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.065 * S, 0.062 * S, 0.007 * S, 1, 2.6));
  const bandageBox = makeMesh('prop_bandage_box', bandageBoxGeo, matFirstAid);
  bandageBox.position.set(rxSpread * 0.65, L.innerFloorY + 0.0325 * S, shelfZ + 0.004 * S);
  bandageBox.rotation.y = -0.06;
  animGroup.add(bandageBox);
  bandageBoxGeo.dispose();

  // 4. Lower Open Cubby Props (Visible even when door is closed)
  const cubbyFloorY = 0.020 * S;
  const cupGeo = makeLatheProfile([
    [0, 0], [0.026 * S, 0], [0.032 * S, 0.088 * S], [0.026 * S, 0.088 * S],
    [0.021 * S, 0.012 * S], [0, 0.012 * S]
  ], 12);
  const cup = markNamedPart(makeMesh('prop_toothbrush_cup', cupGeo, matCeramic));
  cup.position.set(-rxSpread * 0.92, cubbyFloorY, 0.006 * S);
  animGroup.add(cup);
  cupGeo.dispose();

  makeStrutBetween('prop_toothbrush_1', [-rxSpread * 0.92 - 0.008 * S, cubbyFloorY + 0.018 * S, 0.006 * S], [-rxSpread * 0.92 - 0.024 * S, cubbyFloorY + 0.125 * S, 0.014 * S], 0.0045 * S, matMint, { parent: animGroup });
  makeStrutBetween('prop_toothbrush_2', [-rxSpread * 0.92 + 0.008 * S, cubbyFloorY + 0.018 * S, 0.006 * S], [-rxSpread * 0.92 + 0.022 * S, cubbyFloorY + 0.122 * S, -0.004 * S], 0.0045 * S, matFirstAid, { parent: animGroup });

  const towelW = Math.min(L.innerW * 0.36, 0.18 * S);
  const towelGeo = makeRoundedBox(towelW, 0.034 * S, 0.105 * S, 0.014 * S, 2, 2.2);
  const towelBot = makeMesh('prop_towel_bot', towelGeo, matTowel);
  towelBot.position.set(0.01 * S, cubbyFloorY + 0.017 * S, 0.004 * S);
  const towelTop = makeMesh('prop_towel_top', towelGeo, matTowel);
  towelTop.position.set(0.014 * S, cubbyFloorY + 0.050 * S, 0.008 * S);
  towelTop.rotation.y = 0.05;
  animGroup.add(towelBot, towelTop);
  towelGeo.dispose();

  const soapGeo = makeLatheProfile([
    [0, 0], [0.028 * S, 0], [0.030 * S, 0.082 * S], [0.016 * S, 0.094 * S], [0.016 * S, 0.108 * S], [0, 0.108 * S]
  ], 12);
  const soapBody = markNamedPart(makeMesh('prop_soap_dispenser', soapGeo, matAmber));
  soapBody.position.set(rxSpread * 0.92, cubbyFloorY, 0.006 * S);
  animGroup.add(soapBody);
  soapGeo.dispose();

  makeStrutBetween('prop_soap_pump_neck', [rxSpread * 0.92, cubbyFloorY + 0.106 * S, 0.006 * S], [rxSpread * 0.92, cubbyFloorY + 0.130 * S, 0.006 * S], 0.006 * S, matMetal, { parent: animGroup });
  makeStrutBetween('prop_soap_pump_spout', [rxSpread * 0.92, cubbyFloorY + 0.126 * S, 0.006 * S], [rxSpread * 0.92 - 0.026 * S, cubbyFloorY + 0.122 * S, 0.020 * S], 0.005 * S, matMetal, { parent: animGroup });

  // 5. Articulated Mirror Door (Zeroed Pivot on -X Viewer-Left, Swings Outward Around -Y)
  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.doorHingeX, L.doorCenterY, L.doorHingeZ], {
    role: 'cabinet_door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-110, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorOffset = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openAmount * 1.75, 0] });

  const frameBorder = 0.038 * S;
  const doorFrameGeo = makeRecessedPanel(L.doorW, L.doorH, L.doorThick, frameBorder, 0.012 * S, 0.008 * S, { upAxis: '+z' });
  const doorFrame = markNamedPart(makeMesh('cab_mirror_frame', doorFrameGeo, matBody));
  doorFrame.position.set(L.doorW * 0.5, 0, L.doorThick * 0.5);
  doorOffset.add(doorFrame);
  doorFrameGeo.dispose();

  const mirrorW = L.doorW - frameBorder * 2 + 0.006 * S;
  const mirrorH = L.doorH - frameBorder * 2 + 0.006 * S;
  const mirrorGeo = makeRoundedBox(mirrorW, mirrorH, 0.008 * S, 0.003 * S, 1, 2.6);
  const mirrorPane = markNamedPart(makeMesh('cab_mirror_pane', mirrorGeo, matMirror));
  mirrorPane.position.set(L.doorW * 0.5, 0, L.doorThick - 0.009 * S);
  doorOffset.add(mirrorPane);
  mirrorGeo.dispose();

  // Subtle Stylized Mirror Specular Sheen & Etched Bevel Decal
  const matMirrorSheen = makeCanvasDecal('mat_mirror_sheen_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = 'rgba(255,255,255,0.42)';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.fillStyle = 'rgba(255,255,255,0.28)';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.16, h * 0.08);
    ctx2d.lineTo(w * 0.34, h * 0.08);
    ctx2d.lineTo(w * 0.08, h * 0.44);
    ctx2d.lineTo(w * 0.08, h * 0.24);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = 'rgba(255,255,255,0.16)';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.42, h * 0.08);
    ctx2d.lineTo(w * 0.50, h * 0.08);
    ctx2d.lineTo(w * 0.08, h * 0.64);
    ctx2d.lineTo(w * 0.08, h * 0.54);
    ctx2d.closePath();
    ctx2d.fill();
  }, { width: 256, height: 320, roughness: 0.08, metalness: 0.10 });
  mountSurfaceDecal('cab_mirror_sheen', mirrorPane, matMirrorSheen, [mirrorW * 0.94, mirrorH * 0.94], {
    face: '+z', surfaceOffset: 0.004 * S, parent: doorOffset
  });

  // Subtle Top Accent LED Strip Inside Mirror Bezel
  const ledStripGeo = makeRoundedBox(mirrorW * 0.86, 0.010 * S, 0.006 * S, 0.002 * S, 1, 2.6);
  const ledStrip = makeMesh('cab_mirror_led_strip', ledStripGeo, matGlow, false);
  ledStrip.position.set(L.doorW * 0.5, mirrorH * 0.5 - 0.012 * S, L.doorThick - 0.004 * S);
  doorOffset.add(ledStrip);
  ledStripGeo.dispose();

  // Door Back Liner Plate & Brass Pull Handle
  const doorBackGeo = makeRoundedBox(L.doorW - 0.032 * S, L.doorH - 0.032 * S, 0.006 * S, 0.003 * S, 1, 2.6);
  const doorBack = makeMesh('cab_door_inner_liner', doorBackGeo, matInterior);
  doorBack.position.set(L.doorW * 0.5, 0, -0.001 * S);
  doorOffset.add(doorBack);
  doorBackGeo.dispose();

  const handleX = L.doorW - 0.020 * S;
  const handleZ = L.doorThick + 0.022 * S;
  makeStrutBetween('cab_door_handle_bar', [handleX, -0.085 * S, handleZ], [handleX, 0.085 * S, handleZ], 0.008 * S, matMetal, { parent: doorOffset });
  makeStrutBetween('cab_door_handle_post_t', [handleX, 0.068 * S, L.doorThick - 0.006 * S], [handleX, 0.068 * S, handleZ], 0.006 * S, matMetal, { parent: doorOffset });
  makeStrutBetween('cab_door_handle_post_b', [handleX, -0.068 * S, L.doorThick - 0.006 * S], [handleX, -0.068 * S, handleZ], 0.006 * S, matMetal, { parent: doorOffset });

  // Twin Visible Barrel Hinges Along Hinge Axis
  const hingeGeo = makeLatheProfile([
    [0, -0.028 * S], [0.010 * S, -0.028 * S], [0.011 * S, -0.022 * S],
    [0.009 * S, 0], [0.011 * S, 0.022 * S], [0.010 * S, 0.028 * S], [0, 0.028 * S]
  ], 10);
  for (const [hi, hy] of [[1, L.doorH * 0.34], [2, -L.doorH * 0.34]]) {
    const hinge = markNamedPart(makeMesh(`cab_barrel_hinge_${hi}`, hingeGeo, matMetal));
    hinge.position.set(L.doorHingeX - 0.002 * S, L.doorCenterY + hy, L.doorHingeZ - 0.002 * S);
    animGroup.add(hinge);
  }
  hingeGeo.dispose();

  // 6. Optional Overhead Vanity Light Bar (Structure Knob)
  if (hasVanityLight) {
    const lightY = L.cabH + L.crownH + 0.065 * S;
    const lightZ = L.cabD * 0.5 + 0.055 * S;
    const barHalfW = L.cabW * 0.38;

    const backPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW * 0.78, 0.052 * S, 0.024 * S, 0.006 * S, 1, 2.6));
    const backPlate = markNamedPart(makeMesh('cab_vanity_backplate', backPlateGeo, matMetal));
    backPlate.position.set(0, L.cabH + L.crownH + 0.026 * S, -L.cabD * 0.5 + 0.020 * S);
    animGroup.add(backPlate);
    backPlateGeo.dispose();

    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      const armX = sgn * (barHalfW * 0.72);
      const armGeo = makeTaperedTube([
        [armX, L.cabH + L.crownH + 0.026 * S, -L.cabD * 0.5 + 0.026 * S],
        [armX, lightY + 0.016 * S, 0.01 * S],
        [armX, lightY, lightZ]
      ], 0.009 * S, 10, 8);
      const arm = makeMesh(`cab_vanity_arm_${tag}`, armGeo, matMetal);
      animGroup.add(arm);
      armGeo.dispose();

      const capGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.022 * S, 0.024 * S], [0, 0.024 * S]], 10);
      const cap = makeMesh(`cab_vanity_cap_${tag}`, capGeo, matMetal);
      cap.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
      cap.position.set(sgn * barHalfW, lightY, lightZ);
      animGroup.add(cap);
      capGeo.dispose();
    }

    const diffuserGeo = makeLatheProfile([
      [0, -barHalfW], [0.020 * S, -barHalfW], [0.020 * S, barHalfW], [0, barHalfW]
    ], 12);
    const diffuser = markNamedPart(makeMesh('cab_vanity_diffuser', diffuserGeo, matGlow, false));
    diffuser.rotation.z = -Math.PI * 0.5;
    diffuser.position.set(0, lightY, lightZ);
    animGroup.add(diffuser);
    diffuserGeo.dispose();
  }

  // 7. Standard Sockets & Colliders
  addSocket('tabletop_center', animGroup, [0, L.cabH + L.crownH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, L.shelf1Y + 0.008 * S, shelfZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, cubbyFloorY, 0.006 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_cabinet_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(doorOffset, {
    name: 'col_mirror_door',
    type: 'box',
    parentNode: doorOffset,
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