// Asset: pastel_chalk_set | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Hinged artisan pastel chalk box with slotted tray, paper-wrapped pastel sticks, artist tools & swatch decals.

export const meta = {
  id: 'pastel_chalk_set',
  name: 'Pastel Chalk Set',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.44,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_tabletop', 'openable_container', 'crafting_supply', 'customizable_colorway'],
  sceneTags: ['art', 'pastel', 'chalk', 'drawing', 'stationery', 'studio', 'crafting', 'box'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside chalk tray cavity for extra pastel sticks, erasers, or studio pickups',
    top_stack: 'Top center of closed lid for stacking sketchbooks, brushes, or small art props',
    slot_1: 'Front-right tabletop slot beside the box for an active pastel stick or blending stump'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'atelier_maple',
      options: ['atelier_maple', 'walnut_master', 'mint_kraft']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boxWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.56,
      min: 0.42,
      max: 0.72,
      step: 0.02
    },
    chalkCount: {
      type: 'number',
      group: 'structure',
      default: 12,
      min: 6,
      max: 18,
      step: 2
    },
    hasArtistTools: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.68,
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
      label: 'Atelier 12-Color Set',
      values: { colorway: 'atelier_maple', accentColor: '', boxWidth: 0.56, chalkCount: 12, hasArtistTools: true, openAmount: 0.68, nightMode: false }
    },
    compact_min: {
      label: 'Compact Travel Box',
      values: { colorway: 'mint_kraft', accentColor: '', boxWidth: 0.42, chalkCount: 6, hasArtistTools: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Master 18-Color Studio',
      values: { colorway: 'walnut_master', accentColor: '', boxWidth: 0.72, chalkCount: 18, hasArtistTools: true, openAmount: 0.85, nightMode: false }
    },
    night_or_state: {
      label: 'Late-Night Studio Lamp',
      values: { colorway: 'walnut_master', accentColor: '#FF9E2C', boxWidth: 0.58, chalkCount: 14, hasArtistTools: true, openAmount: 0.72, nightMode: true }
    },
    alt_silhouette: {
      label: 'Wide Minimalist Tray',
      values: { colorway: 'mint_kraft', accentColor: '#00E5FF', boxWidth: 0.64, chalkCount: 10, hasArtistTools: false, openAmount: 0.35, nightMode: false }
    }
  },
  relatedAssets: [
    'wooden_tabletop_easel',
    'watercolor_paint_palette',
    'ceramic_brush_jar',
    'spiral_artist_sketchbook'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['atelier_maple', 'walnut_master', 'mint_kraft'], 'atelier_maple');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boxWidth = clamp(options.boxWidth, 0.42, 0.72, 0.56);
  const chalkCount = clampInt(options.chalkCount, 6, 18, 12);
  const hasArtistTools = options.hasArtistTools !== undefined ? Boolean(options.hasArtistTools) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.68);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, boxWidth, chalkCount, hasArtistTools, openAmount, nightMode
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
    atelier_maple: {
      wood: '#B88454',
      woodTrim: '#8E5F36',
      liner: '#3B3F4A',
      brass: '#D4A24C',
      paper: '#F7EFE2',
      eraser: '#E5DDD5',
      badge: '#FF9E2C'
    },
    walnut_master: {
      wood: '#6E4726',
      woodTrim: '#4E3119',
      liner: '#2C313A',
      brass: '#E2B454',
      paper: '#F2E7D3',
      eraser: '#D6D0C8',
      badge: '#FF9E2C'
    },
    mint_kraft: {
      wood: '#76A995',
      woodTrim: '#568473',
      liner: '#EFE9DE',
      brass: '#C9A85B',
      paper: '#FFF8EE',
      eraser: '#F0D5D8',
      badge: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.atelier_maple;
  const badgeHex = resolveHex(accentColor, pal.badge);

  const PASTEL_SWATCHES = [
    '#F497A9', '#F8B195', '#F9D28B', '#F4E89B', '#B8E0B4',
    '#9AD8D3', '#96C9F4', '#B0B8F2', '#CEACEE'
  ];

  const boxW = boxWidth;
  const boxD = 0.36;
  const footH = 0.014;
  const baseH = 0.076;
  const lidH = 0.036;
  const wallT = 0.022;
  const cavityDepth = baseH * 0.76;
  const cavityFloorY = footH + baseH - cavityDepth;
  const trayPadH = 0.012;
  const trayTopY = cavityFloorY + trayPadH;
  const innerW = boxW - wallT * 2 - 0.008;
  const innerD = boxD - wallT * 2 - 0.008;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -boxD * 0.5;
  const rows = chalkCount > 10 ? 2 : 1;
  const cols = Math.ceil(chalkCount / rows);
  const chalkBayW = hasArtistTools ? innerW * 0.73 : innerW - 0.008;
  const toolBayW = hasArtistTools ? innerW * 0.22 : 0;
  const dividerX = -innerW * 0.5 + chalkBayW + 0.008;
  const rRivet = 0.0065;
  const rHinge = 0.0095;
  const rStump = 0.011;
  const rHolder = 0.009;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.65, 2.4);

  const L = strictLayout({
    boxW, boxD, footH, baseH, lidH, wallT, cavityDepth, cavityFloorY,
    trayPadH, trayTopY, innerW, innerD, lidHingeY, lidHingeZ,
    rows, cols, chalkBayW, toolBayW, dividerX,
    rRivet, rHinge, rStump, rHolder, smooth,
    chalkCount, hasArtistTools
  });

  const matWood = makeMat('mat_box_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.02, weathering: 'subtle'
  });
  const matWoodTrim = makeMat('mat_box_trim', 'wood_natural', {
    color: pal.woodTrim, roughness: 0.76, metalness: 0.02
  });
  const matLiner = makeMat('mat_tray_liner', 'cloth_accent', {
    color: pal.liner, roughness: 0.88, metalness: 0.0, microTexture: true, microKind: 'cloth_fold'
  });
  const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matPaper = makeMat('mat_paper_sleeve', 'secondary_trim', {
    color: pal.paper, roughness: 0.84, metalness: 0.0, microTexture: true, microKind: 'cloth'
  });
  const matEraser = makeMat('mat_kneaded_eraser', 'organic_skin', {
    color: pal.eraser, roughness: 0.62, metalness: 0.0, microTexture: true, microKind: 'rubber'
  });
  const matBadge = makeMat('mat_studio_badge', 'emissive_core', {
    color: badgeHex, roughness: 0.14, metalness: 0.18,
    emissive: badgeHex, emissiveIntensity: nightMode ? 1.25 : 0.12,
    dayEmissive: badgeHex, dayEmissiveIntensity: 0.12,
    nightEmissive: badgeHex, nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });

  const chalkMats = PASTEL_SWATCHES.map((hex, idx) =>
    makeMat(`mat_pastel_chalk_${idx + 1}`, 'primary_surface', {
      color: hex, roughness: 0.90, metalness: 0.0, microTexture: true, microKind: 'stone'
    })
  );

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.atelier_maple;
    const bHex = rHex(applied.accentColor, p.badge);
    if (matByName.mat_box_wood) matByName.mat_box_wood.color.set(p.wood);
    if (matByName.mat_box_trim) matByName.mat_box_trim.color.set(p.woodTrim);
    if (matByName.mat_tray_liner) matByName.mat_tray_liner.color.set(p.liner);
    if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
    if (matByName.mat_paper_sleeve) matByName.mat_paper_sleeve.color.set(p.paper);
    if (matByName.mat_kneaded_eraser) matByName.mat_kneaded_eraser.color.set(p.eraser);
    if (matByName.mat_studio_badge) {
      matByName.mat_studio_badge.color.set(bHex);
      setDayEmissive(matByName.mat_studio_badge, bHex, 0.12);
      setNightEmissive(matByName.mat_studio_badge, bHex, 1.25);
    }
  });

  // 1. Hollow Box Base & Corner Feet
  const baseGeo = makeRecessedPanel(L.boxW, L.baseH, L.boxD, L.wallT, L.cavityDepth, 0.008, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('chalk_box_base', baseGeo, matWood));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048, L.footH, 0.048, 0.006, 1, L.smooth));
  const cornerGuardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032, L.baseH + 0.006, 0.032, 0.006, 1, L.smooth));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`box_foot_${tag}`, footGeo, matBrass);
      foot.position.set(sx * (L.boxW * 0.5 - 0.036), L.footH * 0.5, sz * (L.boxD * 0.5 - 0.036));
      animGroup.add(foot);

      const guard = makeMesh(`box_corner_guard_${tag}`, cornerGuardGeo, matBrass);
      guard.position.set(sx * (L.boxW * 0.5 - 0.010), L.footH + L.baseH * 0.5, sz * (L.boxD * 0.5 - 0.010));
      animGroup.add(guard);

      const rivet = makeMesh(`box_corner_rivet_${tag}`, rivetGeo, matBrass);
      rivet.position.set(sx * (L.boxW * 0.5 - 0.008), L.footH + L.baseH * 0.76, sz * (L.boxD * 0.5 + 0.008));
      animGroup.add(rivet);
    }

    const pullBar = makeMesh(`box_side_handle_${sx > 0 ? 'l' : 'r'}`, new THREE.TorusGeometry(0.024, 0.0055, 8, 14, Math.PI), matBrass);
    pullBar.rotation.set(Math.PI, sx > 0 ? Math.PI * 0.5 : -Math.PI * 0.5, 0);
    pullBar.position.set(sx * (L.boxW * 0.5 + 0.006), L.footH + L.baseH * 0.54, 0);
    animGroup.add(pullBar);
  }
  footGeo.dispose();
  cornerGuardGeo.dispose();

  // Front Brass Clasp Plate & Glowing Enamel Studio Emblem
  const claspPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.036, 0.024], [0.036, 0.024], [0.030, -0.026], [0, -0.038], [-0.030, -0.026]],
    0.012, 0.0035, { axis: 'z', cornerRadius: 0.005, bevelSegments: 1 }
  ));
  const claspPlate = markNamedPart(makeMesh('box_clasp_plate', claspPlateGeo, matBrass));
  claspPlate.position.set(0, L.lidHingeY - 0.026, L.boxD * 0.5 + 0.006);
  animGroup.add(claspPlate);
  claspPlateGeo.dispose();

  const badgeGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.012, 0)));
  const badgeGem = markNamedPart(makeMesh('box_studio_emblem', badgeGemGeo, matBadge, false));
  badgeGem.position.set(0, L.lidHingeY - 0.024, L.boxD * 0.5 + 0.016);
  animGroup.add(badgeGem);
  badgeGemGeo.dispose();

  // Rear Twin Brass Barrel Hinges (Back-3/4 Polish)
  const hingePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052, 0.030, 0.010, 0.003, 1, L.smooth));
  const hingeBarrelGeo = new THREE.CylinderGeometry(L.rHinge, L.rHinge, 0.056, 10);
  for (const [hIdx, hx] of [[1, -L.boxW * 0.30], [2, L.boxW * 0.30]]) {
    const plate = makeMesh(`rear_hinge_plate_${hIdx}`, hingePlateGeo, matBrass);
    plate.position.set(hx, L.lidHingeY - 0.016, L.lidHingeZ - 0.005);
    animGroup.add(plate);

    const barrel = markNamedPart(makeMesh(`rear_hinge_barrel_${hIdx}`, hingeBarrelGeo, matBrass));
    barrel.rotation.z = Math.PI * 0.5;
    barrel.position.set(hx, L.lidHingeY, L.lidHingeZ - 0.007);
    animGroup.add(barrel);
  }
  hingePlateGeo.dispose();
  hingeBarrelGeo.dispose();

  // 2. Interior Velvet/Foam Tray Liner, Cradle Rails & Divider
  const linerGeo = makeRoundedBox(L.innerW, L.trayPadH, L.innerD, 0.004, 1, L.smooth);
  const linerMesh = markNamedPart(makeMesh('tray_foam_liner', linerGeo, matLiner));
  linerMesh.position.set(0, L.cavityFloorY + L.trayPadH * 0.5, 0);
  animGroup.add(linerMesh);
  linerGeo.dispose();

  const railGeo = makeRoundedBox(L.chalkBayW - 0.010, 0.008, 0.014, 0.003, 1, L.smooth);
  const railZOffsets = L.rows === 2 ? [-L.innerD * 0.34, -L.innerD * 0.10, L.innerD * 0.10, L.innerD * 0.34] : [-L.innerD * 0.28, L.innerD * 0.28];
  const bayCenterX = L.hasArtistTools ? (-L.innerW * 0.5 + L.chalkBayW * 0.5 + 0.002) : 0;
  for (let ri = 0; ri < railZOffsets.length; ri++) {
    const rail = makeMesh(`tray_cradle_rail_${ri + 1}`, railGeo, matWoodTrim);
    rail.position.set(bayCenterX, L.trayTopY + 0.004, railZOffsets[ri]);
    animGroup.add(rail);
  }
  railGeo.dispose();

  if (L.rows === 2) {
    const midBarGeo = makeRoundedBox(L.chalkBayW - 0.006, 0.020, 0.010, 0.003, 1, L.smooth);
    const midBar = makeMesh('tray_row_divider', midBarGeo, matWoodTrim);
    midBar.position.set(bayCenterX, L.trayTopY + 0.010, 0);
    animGroup.add(midBar);
    midBarGeo.dispose();
  }

  if (L.hasArtistTools) {
    const divGeo = makeRoundedBox(0.010, L.cavityDepth - L.trayPadH - 0.006, L.innerD - 0.004, 0.003, 1, L.smooth);
    const divider = markNamedPart(makeMesh('tray_tool_divider', divGeo, matWoodTrim));
    divider.position.set(L.dividerX, L.trayTopY + (L.cavityDepth - L.trayPadH - 0.006) * 0.5, 0);
    animGroup.add(divider);
    divGeo.dispose();
  }

  // 3. Pastel Chalk Sticks with End-to-End Paper Sleeves (Zero Coplanar Overlap)
  const slotPitch = (L.chalkBayW - 0.014) / L.cols;
  const stickW = Math.min(0.022, slotPitch * 0.66);
  const stickH = stickW;
  const rowSpanD = L.rows === 2 ? (L.innerD * 0.44) : (L.innerD * 0.80);
  const baseStickLen = rowSpanD - 0.014;
  const sleeveLen = baseStickLen * 0.46;
  const sleeveW = stickW + 0.0042;
  const sleeveH = stickH + 0.0042;
  const stickY = L.trayTopY + 0.008 + sleeveH * 0.5;

  const sleeveGeo = makeRoundedBox(sleeveW, sleeveH, sleeveLen, sleeveW * 0.22, 1, L.smooth);
  const chalkTipLenBase = (baseStickLen - sleeveLen) * 0.5;

  let placedCount = 0;
  for (let r = 0; r < L.rows; r++) {
    const rowZ = L.rows === 2 ? (r === 0 ? -L.innerD * 0.24 : L.innerD * 0.24) : 0;
    const sticksInRow = Math.min(L.cols, L.chalkCount - placedCount);
    const rowStartX = bayCenterX - ((sticksInRow - 1) * slotPitch) * 0.5;

    for (let c = 0; c < sticksInRow; c++) {
      const idx = placedCount++;
      const sx = rowStartX + c * slotPitch;
      const matChalk = chalkMats[idx % chalkMats.length];
      const wearTrim = (rand() * 0.008);
      const tipLen = Math.max(0.016, chalkTipLenBase - wearTrim);
      const jitterYaw = (rand() - 0.5) * 0.04;

      const sleeve = makeMesh(`pastel_sleeve_${idx + 1}`, sleeveGeo, matPaper);
      sleeve.position.set(sx, stickY, rowZ);
      sleeve.rotation.y = jitterYaw;
      animGroup.add(sleeve);

      const endGeo = makeRoundedBox(stickW, stickH, tipLen + 0.004, stickW * 0.20, 1, L.smooth);
      const frontTip = makeMesh(`pastel_tip_f_${idx + 1}`, endGeo, matChalk);
      frontTip.position.set(sx + Math.sin(jitterYaw) * (sleeveLen * 0.5 + tipLen * 0.5 - 0.002), stickY, rowZ + Math.cos(jitterYaw) * (sleeveLen * 0.5 + tipLen * 0.5 - 0.002));
      frontTip.rotation.y = jitterYaw;
      animGroup.add(frontTip);

      const rearTip = makeMesh(`pastel_tip_b_${idx + 1}`, endGeo, matChalk);
      rearTip.position.set(sx - Math.sin(jitterYaw) * (sleeveLen * 0.5 + tipLen * 0.5 - 0.002), stickY, rowZ - Math.cos(jitterYaw) * (sleeveLen * 0.5 + tipLen * 0.5 - 0.002));
      rearTip.rotation.y = jitterYaw;
      animGroup.add(rearTip);
      endGeo.dispose();
    }
  }
  sleeveGeo.dispose();

  // 4. Optional Artist Tools Bay (Blending Stump, Kneaded Eraser, Brass Chalk Holder & Active Desk Stick)
  if (L.hasArtistTools) {
    const toolCenterX = L.dividerX + 0.010 + L.toolBayW * 0.48;

    const stumpGeo = makeLatheProfile([
      [0, -0.075], [L.rStump * 0.72, -0.070], [L.rStump, -0.045],
      [L.rStump, 0.042], [L.rStump * 0.52, 0.068], [0, 0.088]
    ], 12);
    const stump = markNamedPart(makeMesh('tool_blending_stump', stumpGeo, matPaper));
    stump.rotation.x = Math.PI * 0.5;
    stump.position.set(toolCenterX - L.toolBayW * 0.16, L.trayTopY + L.rStump + 0.002, -L.innerD * 0.12);
    animGroup.add(stump);
    stumpGeo.dispose();

    const eraserGeo = makeSmoothBlob(0.024, {
      wSeg: 10, hSeg: 8, amp: 0.06, freq: 2.5, scaleX: 1.15, scaleY: 0.56, scaleZ: 1.35, seed: 11
    });
    const eraser = markNamedPart(makeMesh('tool_kneaded_eraser', eraserGeo, matEraser));
    eraser.position.set(toolCenterX + L.toolBayW * 0.04, L.trayTopY + 0.015, L.innerD * 0.28);
    eraser.rotation.y = 0.22;
    animGroup.add(eraser);
    eraserGeo.dispose();

    const holderGeo = makeLatheProfile([
      [0, -0.055], [L.rHolder, -0.052], [L.rHolder, 0.018],
      [L.rHolder * 1.24, 0.022], [L.rHolder * 1.24, 0.036],
      [L.rHolder * 1.05, 0.042], [L.rHolder * 0.92, 0.058], [0, 0.060]
    ], 12);
    const holder = markNamedPart(makeMesh('tool_chalk_holder', holderGeo, matBrass));
    holder.rotation.x = Math.PI * 0.5;
    holder.position.set(toolCenterX + L.toolBayW * 0.22, L.trayTopY + L.rHolder * 1.24 + 0.001, -L.innerD * 0.14);
    animGroup.add(holder);
    holderGeo.dispose();

    // Loose Active Hero Pastel Stick resting flat on tabletop in front-right (zero floor lift)
    const activeW = 0.022;
    const activeSleeveGeo = makeRoundedBox(activeW + 0.0044, activeW + 0.0044, 0.058, 0.005, 1, L.smooth);
    const activeTipGeo = makeRoundedBox(activeW, activeW, 0.032, 0.0045, 1, L.smooth);
    const activeX = L.boxW * 0.26;
    const activeZ = L.boxD * 0.5 + 0.056;
    const activeY = (activeW + 0.0044) * 0.5;
    const activeYaw = -0.34;

    const activeSleeve = markNamedPart(makeMesh('active_pastel_sleeve', activeSleeveGeo, matPaper));
    activeSleeve.position.set(activeX, activeY, activeZ);
    activeSleeve.rotation.y = activeYaw;
    animGroup.add(activeSleeve);

    const activeTipA = makeMesh('active_pastel_tip_a', activeTipGeo, chalkMats[0]);
    activeTipA.position.set(activeX + Math.sin(activeYaw) * 0.042, activeY, activeZ + Math.cos(activeYaw) * 0.042);
    activeTipA.rotation.y = activeYaw;
    animGroup.add(activeTipA);

    const activeTipB = makeMesh('active_pastel_tip_b', activeTipGeo, chalkMats[0]);
    activeTipB.position.set(activeX - Math.sin(activeYaw) * 0.042, activeY, activeZ - Math.cos(activeYaw) * 0.042);
    activeTipB.rotation.y = activeYaw;
    animGroup.add(activeTipB);
    activeSleeveGeo.dispose();
    activeTipGeo.dispose();
  }

  // 5. Hinged Hollow Lid Assembly (Zeroed Rest Pose on lid_pivot)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.65, 0, 0] });

  const lidGeo = makeRecessedPanel(L.boxW, L.lidH, L.boxD, L.wallT, L.lidH * 0.56, 0.008, { upAxis: '-y' });
  const lidMesh = markNamedPart(makeMesh('chalk_box_lid', lidGeo, matWood));
  lidMesh.position.set(0, L.lidH * 0.5, L.boxD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const lidCrownGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boxW - 0.044, 0.010, L.boxD - 0.044, 0.004, 1, L.smooth));
  const lidCrown = markNamedPart(makeMesh('lid_top_crown', lidCrownGeo, matWoodTrim));
  lidCrown.position.set(0, L.lidH + 0.005, L.boxD * 0.5);
  lidOffset.add(lidCrown);
  lidCrownGeo.dispose();

  const lidHaspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036, 0.044, 0.012, 0.004, 1, L.smooth));
  const lidHasp = markNamedPart(makeMesh('lid_front_hasp', lidHaspGeo, matBrass));
  lidHasp.position.set(0, 0.004, L.boxD + 0.008);
  lidOffset.add(lidHasp);
  lidHaspGeo.dispose();

  const lidCornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032, L.lidH + 0.004, 0.032, 0.006, 1, L.smooth));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const lc = makeMesh(`lid_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, lidCornerGeo, matBrass);
      lc.position.set(sx * (L.boxW * 0.5 - 0.010), L.lidH * 0.5, L.boxD * 0.5 + sz * (L.boxD * 0.5 - 0.010));
      lidOffset.add(lc);
    }
    const lr = makeMesh(`lid_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
    lr.position.set(sx * (L.boxW * 0.5 - 0.048), L.lidH + 0.011, L.boxD * 0.5);
    lidOffset.add(lr);
  }
  lidCornerGeo.dispose();
  rivetGeo.dispose();

  // 6. Studio Decals (Top Brand Plaque, Inner Lid Color Swatch Chart, Front Label)
  const matTopBrandDecal = makeCanvasDecal('mat_lid_brand_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    const barW = (w - 84) / PASTEL_SWATCHES.length;
    for (let i = 0; i < PASTEL_SWATCHES.length; i++) {
      ctx2d.fillStyle = PASTEL_SWATCHES[i];
      ctx2d.fillRect(42 + i * barW, h - 54, barW - 4, 24);
    }
    ctx2d.fillStyle = '#3B2B1E';
    ctx2d.font = 'bold 34px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('ATELIER PASTEL', w * 0.5, 68, w - 64);
    ctx2d.fillStyle = '#7A5B3E';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('ARTIST SOFT CHALK COLLECTION', w * 0.5, 102, w - 64);
  }, { width: 512, height: 192, roughness: 0.42, metalness: 0.05 });

  mountSurfaceDecal('lid_top_brand_plaque', lidCrown, matTopBrandDecal, [Math.min(0.32, L.boxW * 0.62), 0.12], {
    face: '+y',
    surfaceOffset: 0.0045,
    parent: lidOffset
  });

  const matSwatchDecal = makeCanvasDecal('mat_inner_swatch_chart', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FAF3E6';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C9A85B';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#3B2B1E';
    ctx2d.font = 'bold 24px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('COLOR SWATCH GUIDE', w * 0.5, 44, w - 48);
    const cellW = (w - 64) / 5;
    for (let i = 0; i < PASTEL_SWATCHES.length; i++) {
      const col = i % 5;
      const row = Math.floor(i / 5);
      const cx = 36 + col * cellW;
      const cy = 62 + row * 78;
      ctx2d.fillStyle = PASTEL_SWATCHES[i];
      ctx2d.fillRect(cx, cy, cellW - 14, 42);
      ctx2d.strokeStyle = '#6E5A47';
      ctx2d.lineWidth = 2;
      ctx2d.strokeRect(cx, cy, cellW - 14, 42);
      ctx2d.fillStyle = '#4A3C31';
      ctx2d.font = 'bold 15px sans-serif';
      ctx2d.fillText(`0${i + 1}`, cx + (cellW - 14) * 0.5, cy + 62, cellW - 14);
    }
  }, { width: 512, height: 240, roughness: 0.55, metalness: 0.0 });

  mountSurfaceDecal('lid_inner_swatch_chart', lidMesh, matSwatchDecal, [L.innerW * 0.84, L.innerD * 0.72], {
    face: '-y',
    insideRecess: true,
    recessDepth: L.lidH * 0.56,
    surfaceOffset: 0.0045,
    parent: lidOffset
  });

  const matFrontLabelDecal = makeCanvasDecal('mat_front_label_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3E2B1C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#F7EFE2';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('FINE ART PASTELS', w * 0.5, 40, w - 28);
  }, { width: 256, height: 64, roughness: 0.36, metalness: 0.18 });

  mountSurfaceDecal('box_front_label', baseMesh, matFrontLabelDecal, [Math.min(0.16, L.boxW * 0.30), 0.036], {
    face: '+z',
    offsetUV: [-L.boxW * 0.24, -0.004],
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  // 7. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [bayCenterX, L.trayTopY + 0.028, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.012, L.boxD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.boxW * 0.26, 0.016, L.boxD * 0.5 + 0.056], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(baseMesh, {
    name: 'col_chalk_box_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lidMesh, {
    name: 'col_chalk_box_lid',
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