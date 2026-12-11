// Asset: wax_seal_stamp_kit | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Hinged Artisan Wax Seal Presentation Kit

export const meta = {
  id: 'wax_seal_stamp_kit',
  name: 'Wax Seal Stamp Kit',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.36,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'crafting_station', 'customizable_colorway'],
  sceneTags: ['wax_seal', 'stamp', 'kit', 'crafting', 'stationery', 'artisan', 'brass', 'vintage', 'box'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center velvet bay for extra sealing wax sticks or custom stamp heads',
    top_stack: 'Top center of the closed presentation lid for envelopes, ribbons, or small props',
    slot_1: 'Right-bay warmer recess for miniature tealight stove or wax bead jar'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'mahogany_crimson',
      options: ['mahogany_crimson', 'walnut_emerald', 'ivory_royal']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boxWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.50,
      min: 0.42,
      max: 0.60,
      step: 0.02
    },
    waxStickCount: {
      type: 'integer',
      group: 'structure',
      default: 3,
      min: 1,
      max: 4,
      step: 1
    },
    hasWarmerSet: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.72,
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
      label: 'Mahogany Artisan Kit',
      values: { colorway: 'mahogany_crimson', accentColor: '', boxWidth: 0.50, waxStickCount: 3, hasWarmerSet: true, openAmount: 0.72, nightMode: false }
    },
    compact_min: {
      label: 'Compact Closed Travel Case',
      values: { colorway: 'walnut_emerald', accentColor: '', boxWidth: 0.42, waxStickCount: 1, hasWarmerSet: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Master Collector Set',
      values: { colorway: 'ivory_royal', accentColor: '', boxWidth: 0.60, waxStickCount: 4, hasWarmerSet: true, openAmount: 0.85, nightMode: false }
    },
    night_or_state: {
      label: 'Candlelit Evening Atelier',
      values: { colorway: 'mahogany_crimson', accentColor: '#FF9E2C', boxWidth: 0.52, waxStickCount: 3, hasWarmerSet: true, openAmount: 0.78, nightMode: true }
    },
    alt_silhouette: {
      label: 'Minimalist Correspondence Box',
      values: { colorway: 'walnut_emerald', accentColor: '#3B8C5A', boxWidth: 0.56, waxStickCount: 2, hasWarmerSet: false, openAmount: 0.48, nightMode: false }
    }
  },
  relatedAssets: [
    'calligraphy_quill_inkwell',
    'vintage_parchment_scroll_rack',
    'brass_desk_magnifying_glass',
    'artisan_letter_opener_stand'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeLatheProfile, makeBeveledExtrude, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['mahogany_crimson', 'walnut_emerald', 'ivory_royal'], 'mahogany_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boxWidth = clamp(options.boxWidth, 0.42, 0.60, 0.50);
  const waxStickCount = clampInt(options.waxStickCount, 1, 4, 3);
  const hasWarmerSet = options.hasWarmerSet !== undefined ? Boolean(options.hasWarmerSet) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.72);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, boxWidth, waxStickCount, hasWarmerSet, openAmount, nightMode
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
    mahogany_crimson: {
      wood: '#6E3724', woodHandle: '#8C462B', velvet: '#5A1A26',
      brass: '#D4A24C', bronze: '#4A3A2E', waxPrimary: '#B8293D',
      waxAlt: '#C98A32', paper: '#F5E8CE', flame: '#FF9E2C', gem: '#FF4D6D'
    },
    walnut_emerald: {
      wood: '#5A402A', woodHandle: '#7A5434', velvet: '#1D4735',
      brass: '#D8AE5A', bronze: '#3B3F46', waxPrimary: '#246E4B',
      waxAlt: '#B6463A', paper: '#F4ECDA', flame: '#FFAE42', gem: '#3FB950'
    },
    ivory_royal: {
      wood: '#C8B496', woodHandle: '#8E4A32', velvet: '#223A66',
      brass: '#E0B454', bronze: '#524942', waxPrimary: '#2F5AA8',
      waxAlt: '#C84B5B', paper: '#FFF8EB', flame: '#FFA93A', gem: '#00B4D8'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.mahogany_crimson;
  const glowHex = resolveHex(accentColor, pal.flame);
  const gemHex = resolveHex(accentColor, pal.gem);

  const baseW = boxWidth;
  const baseD = 0.34;
  const baseH = 0.088;
  const footH = 0.016;
  const wallT = 0.022;
  const cavityDepth = 0.064;
  const cavityFloorY = footH + baseH - cavityDepth;
  const trayH = 0.012;
  const trayTopY = cavityFloorY + trayH;
  const innerW = baseW - wallT * 2 - 0.006;
  const innerD = baseD - wallT * 2 - 0.006;
  const lidH = 0.036;
  const archH = 0.018;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -baseD * 0.5;

  const leftBayW = innerW * 0.31;
  const midBayW = innerW * 0.33;
  const rightBayW = innerW * 0.36;
  const div1X = -innerW * 0.5 + leftBayW;
  const div2X = div1X + midBayW;
  const leftBayX = -innerW * 0.5 + leftBayW * 0.5;
  const midBayX = div1X + midBayW * 0.5;
  const rightBayX = div2X + rightBayW * 0.5;

  const L = strictLayout({
    baseW, baseD, baseH, footH, wallT, cavityDepth, cavityFloorY,
    trayH, trayTopY, innerW, innerD, lidH, archH, lidHingeY, lidHingeZ,
    leftBayW, midBayW, rightBayW, div1X, div2X, leftBayX, midBayX, rightBayX,
    rDie: 0.021, rStick: 0.0082, rWarmer: 0.028, rJar: 0.022, rSpoon: 0.0155
  });

  const matWood = makeMat('mat_box_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.02,
    microTexture: true, microKind: 'wood', weathering: roleProfile.weatheringPreset
  });
  const matHandleWood = makeMat('mat_handle_wood', 'wood_natural', {
    color: pal.woodHandle, roughness: 0.64, metalness: 0.03,
    microTexture: true, microKind: 'wood'
  });
  const matVelvet = makeMat('mat_velvet_tray', 'cloth_accent', {
    color: pal.velvet, roughness: 0.89, metalness: 0.0,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
    color: pal.brass, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBronze = makeMat('mat_dark_bronze', 'metal_hardware', {
    color: pal.bronze, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
  });
  const matWaxPrimary = makeMat('mat_wax_primary', 'primary_surface', {
    color: pal.waxPrimary, roughness: 0.42, metalness: 0.04, surfaceFinish: 'satin'
  });
  const matWaxAlt = makeMat('mat_wax_alt', 'secondary_trim', {
    color: pal.waxAlt, roughness: 0.44, metalness: 0.04, surfaceFinish: 'satin'
  });
  const matPaper = makeMat('mat_parchment_paper', 'cloth_accent', {
    color: pal.paper, roughness: 0.84, metalness: 0.0
  });
  const matCork = makeMat('mat_jar_cork', 'wood_natural', {
    color: '#B5895A', roughness: 0.88, metalness: 0.0,
    microTexture: true, microKind: 'cork'
  });
  const matGlass = makeMat('mat_jar_glass', 'glass_clear', {
    color: '#DCEEF8', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.36, side: THREE.FrontSide, depthWrite: false
  });
  const matFlame = makeMat('mat_candle_flame', 'emissive_core', {
    color: glowHex, roughness: 0.16, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matClaspGem = makeMat('mat_clasp_gem', 'emissive_core', {
    color: gemHex, roughness: 0.12, metalness: 0.14,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.25 : 0.16,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.16,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.mahogany_crimson;
    const fHex = rHex(applied.accentColor, p.flame);
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_box_wood) matByName.mat_box_wood.color.set(p.wood);
    if (matByName.mat_handle_wood) matByName.mat_handle_wood.color.set(p.woodHandle);
    if (matByName.mat_velvet_tray) matByName.mat_velvet_tray.color.set(p.velvet);
    if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
    if (matByName.mat_dark_bronze) matByName.mat_dark_bronze.color.set(p.bronze);
    if (matByName.mat_wax_primary) matByName.mat_wax_primary.color.set(p.waxPrimary);
    if (matByName.mat_wax_alt) matByName.mat_wax_alt.color.set(p.waxAlt);
    if (matByName.mat_parchment_paper) matByName.mat_parchment_paper.color.set(p.paper);
    if (matByName.mat_candle_flame) {
      matByName.mat_candle_flame.color.set(fHex);
      setDayEmissive(matByName.mat_candle_flame, fHex, 0.35);
      setNightEmissive(matByName.mat_candle_flame, fHex, 1.55);
    }
    if (matByName.mat_clasp_gem) {
      matByName.mat_clasp_gem.color.set(gHex);
      setDayEmissive(matByName.mat_clasp_gem, gHex, 0.16);
      setNightEmissive(matByName.mat_clasp_gem, gHex, 1.25);
    }
  });

  // --- 1. Presentation Box Base (Hollow Upward Cavity) ---
  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallT, L.cavityDepth, 0.008, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('kit_box_base', baseGeo, matWood));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0], [0.015, 0], [0.022, 0.006], [0.019, L.footH], [0, L.footH]
  ], 12);
  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028, L.baseH + 0.006, 0.028, 0.006, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.0045, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`box_foot_${tag}`, footGeo, matBronze);
      foot.position.set(sx * (L.baseW * 0.5 - 0.032), 0, sz * (L.baseD * 0.5 - 0.032));
      animGroup.add(foot);

      const corner = makeMesh(`box_corner_${tag}`, cornerGeo, matBrass);
      corner.position.set(sx * (L.baseW * 0.5 - 0.008), L.footH + L.baseH * 0.5, sz * (L.baseD * 0.5 - 0.008));
      animGroup.add(corner);

      const rivet = makeMesh(`box_rivet_${tag}`, rivetGeo, matBrass);
      rivet.position.set(sx * (L.baseW * 0.5 - 0.007), L.footH + L.baseH * 0.78, sz * (L.baseD * 0.5 + 0.006));
      animGroup.add(rivet);
    }
  }
  footGeo.dispose(); cornerGeo.dispose(); rivetGeo.dispose();

  // Rear Brass Barrel Hinges (Back-3/4 Polish)
  const hingeLeafGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044, 0.026, 0.007, 0.002, 1, 2.6));
  const hingeBarrelGeo = new THREE.CylinderGeometry(0.0055, 0.0055, 0.046, 10);
  hingeBarrelGeo.rotateZ(Math.PI * 0.5);
  for (const [hIdx, hx] of [[1, -L.baseW * 0.28], [2, L.baseW * 0.28]]) {
    const hLeaf = makeMesh(`box_hinge_leaf_${hIdx}`, hingeLeafGeo, matBrass);
    hLeaf.position.set(hx, L.lidHingeY - 0.015, L.lidHingeZ - 0.003);
    animGroup.add(hLeaf);

    const hBarrel = makeMesh(`box_hinge_barrel_${hIdx}`, hingeBarrelGeo, matBronze);
    hBarrel.position.set(hx, L.lidHingeY, L.lidHingeZ - 0.005);
    animGroup.add(hBarrel);
  }
  hingeLeafGeo.dispose(); hingeBarrelGeo.dispose();

  // Front Ornate Brass Clasp + Luminous Cabochon Affordance
  const claspGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.032, 0.020], [0.032, 0.020], [0.026, -0.022], [0, -0.034], [-0.026, -0.022]],
    0.010, 0.003, { axis: 'z', cornerRadius: 0.004, bevelSegments: 1 }
  ));
  const claspMesh = markNamedPart(makeMesh('box_front_clasp', claspGeo, matBrass));
  claspMesh.position.set(0, L.lidHingeY - 0.022, L.baseD * 0.5 + 0.004);
  animGroup.add(claspMesh);
  claspGeo.dispose();

  const claspGem = makeMesh('box_clasp_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.0105, 0))), matClaspGem, false);
  claspGem.position.set(0, L.lidHingeY - 0.020, L.baseD * 0.5 + 0.012);
  animGroup.add(claspGem);

  // --- 2. Velvet-Lined Interior Tray & Brass Dividers ---
  const trayGeo = makeRoundedBox(L.innerW, L.trayH, L.innerD, 0.004, 1, 2.4);
  const trayMesh = markNamedPart(makeMesh('kit_velvet_tray', trayGeo, matVelvet));
  trayMesh.position.set(0, L.cavityFloorY + L.trayH * 0.5, 0);
  animGroup.add(trayMesh);
  trayGeo.dispose();

  const divGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.007, 0.024, L.innerD - 0.008, 0.002, 1, 2.6));
  const div1 = makeMesh('tray_divider_left', divGeo, matWood);
  div1.position.set(L.div1X, L.trayTopY + 0.008, 0);
  animGroup.add(div1);

  const div2 = makeMesh('tray_divider_right', divGeo, matWood);
  div2.position.set(L.div2X, L.trayTopY + 0.008, 0);
  animGroup.add(div2);
  divGeo.dispose();

  const trimBarGeo = makeRoundedBox(0.008, 0.0035, L.innerD - 0.010, 0.001, 1, 2.5);
  const divTrim1 = makeMesh('tray_divider_trim_l', trimBarGeo, matBrass);
  divTrim1.position.set(L.div1X, L.trayTopY + 0.021, 0);
  animGroup.add(divTrim1);
  const divTrim2 = makeMesh('tray_divider_trim_r', trimBarGeo, matBrass);
  divTrim2.position.set(L.div2X, L.trayTopY + 0.021, 0);
  animGroup.add(divTrim2);
  trimBarGeo.dispose();

  // --- 3. Left Bay: Hero Wax Seal Stamp & Spare Engraved Brass Die ---
  const stampGroup = markNamedPart(K.makeGroup('hero_wax_stamp'));
  const stampCenterZ = -0.022;
  const stampCenterY = L.trayTopY + L.rDie + 0.002;
  stampGroup.position.set(L.leftBayX, stampCenterY, stampCenterZ);
  stampGroup.rotation.set(0, (rand() - 0.5) * 0.06, 0);
  animGroup.add(stampGroup);

  const handleGeo = makeLatheProfile([
    [0, 0.0], [0.009, 0.0], [0.012, 0.012], [0.0085, 0.032],
    [0.0155, 0.068], [0.0165, 0.088], [0.012, 0.104], [0.006, 0.112], [0, 0.114]
  ], 16);
  handleGeo.rotateX(-Math.PI * 0.5);
  const handleMesh = markNamedPart(makeMesh('stamp_wood_handle', handleGeo, matHandleWood));
  handleMesh.position.set(0, 0, 0.010);
  stampGroup.add(handleMesh);
  handleGeo.dispose();

  const pommelGeo = makeLatheProfile([
    [0, 0], [0.008, 0], [0.011, 0.006], [0.007, 0.012], [0, 0.013]
  ], 12);
  pommelGeo.rotateX(-Math.PI * 0.5);
  const pommelMesh = makeMesh('stamp_brass_pommel', pommelGeo, matBrass);
  pommelMesh.position.set(0, 0, -0.102);
  stampGroup.add(pommelMesh);
  pommelGeo.dispose();

  const dieGeo = makeLatheProfile([
    [0, 0], [L.rDie, 0], [L.rDie, 0.008], [L.rDie * 0.86, 0.013],
    [0.011, 0.020], [0.011, 0.030], [0, 0.030]
  ], 18);
  dieGeo.rotateX(Math.PI * 0.5);
  const dieMesh = markNamedPart(makeMesh('stamp_brass_die', dieGeo, matBrass));
  dieMesh.position.set(0, 0, 0.040);
  stampGroup.add(dieMesh);
  dieGeo.dispose();

  const cradleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036, 0.012, 0.014, 0.004, 1, 2.5));
  const cradleMesh = makeMesh('stamp_rest_cradle', cradleGeo, matBronze);
  cradleMesh.position.set(L.leftBayX, L.trayTopY + 0.006, -0.055);
  animGroup.add(cradleMesh);
  cradleGeo.dispose();

  // Spare Upright Brass Die with Circular Crest Decal
  const spareDieGeo = makeLatheProfile([
    [0, 0], [0.010, 0], [0.010, 0.010], [L.rDie * 0.86, 0.016],
    [L.rDie * 0.96, 0.022], [L.rDie * 0.96, 0.026], [0, 0.026]
  ], 18);
  const spareDie = markNamedPart(makeMesh('stamp_spare_die', spareDieGeo, matBrass));
  spareDie.position.set(L.leftBayX, L.trayTopY, 0.088);
  animGroup.add(spareDie);
  spareDieGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_stamp_crest_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.44;
    ctx2d.fillStyle = '#B88934';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#5C3C10';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.86, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#FFE29A';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.72, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#5C3C10';
    ctx2d.font = 'bold 92px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('R', cx, cy + 4, w * 0.55);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.26, metalness: 0.54 });

  mountSurfaceDecal('spare_die_crest_decal', spareDie, matCrestDecal, [L.rDie * 1.65, L.rDie * 1.65], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0025,
    parent: animGroup
  });

  // --- 4. Center Bay: Sealing Wax Sticks (1..4 via waxStickCount) ---
  const stickLen = 0.195;
  const stickGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rStick * 2, L.rStick * 2, stickLen, 0.0032, 1, 2.5));
  const foilBandGeo = makeRoundedBox(L.rStick * 2 + 0.0018, L.rStick * 2 + 0.0018, 0.026, 0.002, 1, 2.5);
  const stickPitch = L.rStick * 2 + 0.0075;
  const stickStartX = L.midBayX - ((waxStickCount - 1) * stickPitch) * 0.5;

  for (let i = 0; i < waxStickCount; i++) {
    const sx = stickStartX + i * stickPitch;
    const stickMat = i % 2 === 0 ? matWaxPrimary : matWaxAlt;
    const stickMesh = markNamedPart(makeMesh(`wax_stick_${i + 1}`, stickGeo, stickMat));
    stickMesh.position.set(sx, L.trayTopY + L.rStick, (i % 2 === 0 ? -0.006 : 0.006));
    stickMesh.rotation.y = (rand() - 0.5) * 0.025;
    animGroup.add(stickMesh);

    const bandMesh = makeMesh(`wax_stick_band_${i + 1}`, foilBandGeo, matBrass);
    bandMesh.position.set(sx, L.trayTopY + L.rStick, stickMesh.position.z - 0.032);
    bandMesh.rotation.y = stickMesh.rotation.y;
    animGroup.add(bandMesh);
  }
  stickGeo.dispose(); foilBandGeo.dispose();

  // --- 5. Right Bay: Warmer Set (Spoon + Stove + Glass Bead Jar) OR Parchment + Stamped Seal ---
  if (hasWarmerSet) {
    // 5a. Brass Melting Spoon with Molten Wax Pool
    const spoonX = L.rightBayX - L.rightBayW * 0.28;
    const spoonGroup = markNamedPart(K.makeGroup('wax_melting_spoon'));
    spoonGroup.position.set(spoonX, L.trayTopY + 0.011, 0.004);
    animGroup.add(spoonGroup);

    const spoonHandleGeo = makeLatheProfile([
      [0, 0], [0.0055, 0], [0.0075, 0.028], [0.0062, 0.072], [0.0042, 0.082], [0, 0.084]
    ], 12);
    spoonHandleGeo.rotateX(Math.PI * 0.5);
    const spoonHandle = makeMesh('spoon_wood_handle', spoonHandleGeo, matHandleWood);
    spoonHandle.position.set(0, 0, -0.092);
    spoonGroup.add(spoonHandle);
    spoonHandleGeo.dispose();

    const spoonStemGeo = new THREE.CylinderGeometry(0.0028, 0.0032, 0.058, 8);
    spoonStemGeo.rotateX(Math.PI * 0.5);
    const spoonStem = makeMesh('spoon_brass_stem', spoonStemGeo, matBrass);
    spoonStem.position.set(0, 0, 0.014);
    spoonGroup.add(spoonStem);
    spoonStemGeo.dispose();

    const spoonBowlGeo = makeLatheProfile([
      [0, 0], [0.010, 0.002], [L.rSpoon, 0.009], [L.rSpoon, 0.014],
      [L.rSpoon * 0.84, 0.014], [L.rSpoon * 0.78, 0.005], [0, 0.0035]
    ], 16);
    const spoonBowl = makeMesh('spoon_brass_bowl', spoonBowlGeo, matBrass);
    spoonBowl.position.set(0, -0.007, 0.056);
    spoonGroup.add(spoonBowl);
    spoonBowlGeo.dispose();

    const waxPoolGeo = makeLatheProfile([
      [0, 0], [L.rSpoon * 0.74, 0], [L.rSpoon * 0.74, 0.0045], [0, 0.0055]
    ], 14);
    const waxPool = makeMesh('spoon_molten_wax', waxPoolGeo, matWaxPrimary);
    waxPool.position.set(0, -0.002, 0.056);
    spoonGroup.add(waxPool);
    waxPoolGeo.dispose();

    // 5b. Miniature Brass Tealight Warmer Stove (Back-Right)
    const warmerX = L.rightBayX + L.rightBayW * 0.19;
    const warmerZ = -0.056;
    const warmerGeo = makeLatheProfile([
      [0, 0], [L.rWarmer, 0], [L.rWarmer, 0.008], [L.rWarmer * 0.88, 0.012],
      [L.rWarmer * 0.88, 0.036], [L.rWarmer * 0.96, 0.040], [L.rWarmer * 0.96, 0.044],
      [L.rWarmer * 0.72, 0.044], [L.rWarmer * 0.72, 0.010], [0, 0.010]
    ], 18);
    const warmerMesh = markNamedPart(makeMesh('wax_warmer_stove', warmerGeo, matBronze));
    warmerMesh.position.set(warmerX, L.trayTopY, warmerZ);
    animGroup.add(warmerMesh);
    warmerGeo.dispose();

    const candleCupGeo = makeLatheProfile([
      [0, 0], [0.014, 0], [0.014, 0.014], [0, 0.014]
    ], 12);
    const candleCup = makeMesh('warmer_tealight_wax', candleCupGeo, matPaper);
    candleCup.position.set(warmerX, L.trayTopY + 0.010, warmerZ);
    animGroup.add(candleCup);
    candleCupGeo.dispose();

    const flameGeo = makeLatheProfile([
      [0, 0], [0.0045, 0.004], [0.0052, 0.009], [0.0025, 0.015], [0, 0.018]
    ], 10);
    const flameMesh = markNamedPart(makeMesh('warmer_candle_flame', flameGeo, matFlame, false));
    flameMesh.position.set(warmerX, L.trayTopY + 0.024, warmerZ);
    animGroup.add(flameMesh);
    flameGeo.dispose();

    // 5c. Glass Wax Bead Apothecary Jar with Cork Stopper (Front-Right)
    const jarX = warmerX;
    const jarZ = 0.056;
    const jarGeo = makeLatheProfile([
      [0, 0], [L.rJar, 0], [L.rJar, 0.028], [L.rJar * 0.68, 0.034],
      [L.rJar * 0.68, 0.040], [L.rJar * 0.76, 0.042], [0, 0.042]
    ], 16);
    const jarMesh = markNamedPart(makeMesh('wax_bead_jar', jarGeo, matGlass, false));
    jarMesh.position.set(jarX, L.trayTopY, jarZ);
    animGroup.add(jarMesh);
    jarGeo.dispose();

    const corkGeo = makeLatheProfile([
      [0, 0], [L.rJar * 0.56, 0], [L.rJar * 0.64, 0.012], [0, 0.012]
    ], 12);
    const corkMesh = makeMesh('wax_bead_jar_cork', corkGeo, matCork);
    corkMesh.position.set(jarX, L.trayTopY + 0.036, jarZ);
    animGroup.add(corkMesh);
    corkGeo.dispose();

    const beadGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.0062, 0)));
    const beadOffsets = [
      [-0.008, 0.008, -0.006], [0.007, 0.008, -0.005], [0.0, 0.008, 0.008],
      [-0.006, 0.017, 0.004], [0.006, 0.017, 0.003], [0.0, 0.019, -0.006]
    ];
    beadOffsets.forEach(([bx, by, bz], bi) => {
      const bead = makeMesh(`wax_bead_${bi + 1}`, beadGeo, bi % 2 === 0 ? matWaxPrimary : matWaxAlt);
      bead.position.set(jarX + bx, L.trayTopY + by, jarZ + bz);
      bead.rotation.set(0.5 * bi, 0.9 * bi, 0.3 * bi);
      animGroup.add(bead);
    });
    beadGeo.dispose();
  } else {
    // Minimalist Correspondence Envelope + Stamped Wax Seal Medallion
    const envGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rightBayW * 0.78, 0.010, 0.165, 0.003, 1, 2.4));
    const envMesh = markNamedPart(makeMesh('parchment_envelope', envGeo, matPaper));
    envMesh.position.set(L.rightBayX, L.trayTopY + 0.005, 0);
    envMesh.rotation.y = 0.04;
    animGroup.add(envMesh);
    envGeo.dispose();

    const puddleGeo = makeSmoothBlob(0.024, {
      wSeg: 12, hSeg: 8, amp: 0.10, freq: 3.5, scaleX: 1.05, scaleY: 0.24, scaleZ: 1.0, seed: 11
    });
    const sealPuddle = markNamedPart(makeMesh('stamped_wax_seal', puddleGeo, matWaxPrimary));
    sealPuddle.position.set(L.rightBayX, L.trayTopY + 0.013, 0.012);
    animGroup.add(sealPuddle);
    puddleGeo.dispose();

    const sealRimGeo = new THREE.TorusGeometry(0.0155, 0.0035, 8, 16);
    sealRimGeo.rotateX(Math.PI * 0.5);
    const sealRim = makeMesh('stamped_wax_seal_rim', sealRimGeo, matWaxPrimary);
    sealRim.position.set(L.rightBayX, L.trayTopY + 0.0165, 0.012);
    animGroup.add(sealRim);
    sealRimGeo.dispose();
  }

  // --- 6. Hinged Hollow Vaulted Lid (Zeroed Rest Pose) ---
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-102, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.62, 0, 0] });

  const lidGeo = makeVaultedChestBox(L.baseW, L.baseW * 0.97, L.lidH, L.baseD, L.baseD * 0.97, L.archH, {
    hollow: true, wallThickness: 0.018
  });
  const lidMesh = markNamedPart(makeMesh('kit_box_lid', lidGeo, matWood));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const lidBandGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.024, 0.026, L.lidH + 0.006, L.baseD + 0.008, L.baseD + 0.010, L.archH + 0.005,
    { hollow: true, wallThickness: 0.014 }
  ));
  for (const [bIdx, bx] of [[1, -L.baseW * 0.34], [2, L.baseW * 0.34]]) {
    const band = makeMesh(`lid_brass_band_${bIdx}`, lidBandGeo, matBrass);
    band.position.set(bx, L.lidH * 0.5, L.baseD * 0.5);
    lidOffset.add(band);
  }
  lidBandGeo.dispose();

  const lidHaspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026, 0.036, 0.010, 0.003, 1, 2.8));
  const lidHasp = makeMesh('lid_front_hasp', lidHaspGeo, matBrass);
  lidHasp.position.set(0, -0.004, L.baseD + 0.006);
  lidOffset.add(lidHasp);
  lidHaspGeo.dispose();

  // Top Lid Brass Plaque + Outer Atelier Decal (Top-Down & Closed Polish)
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18, 0.007, 0.088, 0.003, 1, 2.6));
  const lidPlaque = markNamedPart(makeMesh('lid_top_plaque', plaqueGeo, matBrass));
  lidPlaque.position.set(0, L.lidH + L.archH + 0.002, L.baseD * 0.5);
  lidOffset.add(lidPlaque);
  plaqueGeo.dispose();

  const matTopDecal = makeCanvasDecal('mat_lid_top_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2314';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E0B454';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = '#A87C2D';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(20, 20, w - 40, h - 40);
    ctx2d.fillStyle = '#F5D688';
    ctx2d.font = 'bold 34px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ROYAL WAX SEAL', w * 0.5, h * 0.42, w - 56);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'italic 20px Georgia, serif';
    ctx2d.fillText('ARTISAN ATELIER', w * 0.5, h * 0.70, w - 64);
  }, { width: 384, height: 192, roughness: 0.34, metalness: 0.30 });

  mountSurfaceDecal('lid_top_atelier_decal', lidPlaque, matTopDecal, [0.155, 0.070], {
    face: '+y',
    surfaceOffset: 0.002,
    parent: lidOffset
  });

  // Interior Lid Satin Liner + Gold-Foil Crest (Visible When Open)
  const linerGeo = makeRoundedBox(L.innerW * 0.90, 0.006, L.innerD * 0.86, 0.002, 1, 2.4);
  const lidLiner = makeMesh('lid_inner_liner', linerGeo, matVelvet);
  lidLiner.position.set(0, L.lidH - 0.006, L.baseD * 0.5);
  lidOffset.add(lidLiner);
  linerGeo.dispose();

  const matInnerDecal = makeCanvasDecal('mat_lid_inner_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3D151D';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D8AE5A';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.fillStyle = '#F2CF7E';
    ctx2d.font = 'bold 30px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('EST. 1894', w * 0.5, h * 0.38, w - 56);
    ctx2d.font = '22px Georgia, serif';
    ctx2d.fillText('FINE SEALING WAX', w * 0.5, h * 0.68, w - 56);
  }, { width: 320, height: 160, roughness: 0.45, metalness: 0.28 });

  mountSurfaceDecal('lid_inner_crest_decal', lidLiner, matInnerDecal, [L.innerW * 0.52, 0.088], {
    face: '-y',
    surfaceOffset: 0.0025,
    parent: lidOffset
  });

  // --- 7. Sockets & Analytical Colliders ---
  addSocket('interior_socket', animGroup, [L.midBayX, L.trayTopY + 0.025, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.rightBayX, L.trayTopY + 0.020, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.archH + 0.008, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(baseMesh, {
    name: 'col_kit_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lidMesh, {
    name: 'col_kit_lid',
    type: 'box',
    parentNode: lidOffset,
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