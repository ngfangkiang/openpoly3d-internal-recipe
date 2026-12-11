// Asset: plastic_tissue_box | Pack: interior | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center
// Sculpted vinyl-chibi molded ABS tissue dispenser with hollow refill cavity, hinged oval-slot lid, emerging tissue sheet, and optional side caddy.

export const meta = {
  id: 'plastic_tissue_box',
  name: 'Plastic Tissue Box',
  pack: 'interior',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.22,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_tabletop', 'openable_container', 'customizable_colorway', 'tissue_dispenser'],
  sceneTags: ['interior', 'tissue_box', 'plastic', 'dispenser', 'tabletop', 'home', 'organizer', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside hollow tissue box cavity for paper stack refills',
    top_stack: 'Top lid surface for small trinkets or tabletop accessories',
    caddy_slot: 'Optional side organizer pocket for remote controls or pens'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'nordic_cream',
      options: ['nordic_cream', 'mint_pastel', 'charcoal_matte']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boxWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.24,
      min: 0.18,
      max: 0.30,
      step: 0.02
    },
    hasSideCaddy: {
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
      min: 0.8,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Nordic Cream Dispenser',
      values: { colorway: 'nordic_cream', accentColor: '', boxWidth: 0.24, hasSideCaddy: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Minimal Cube',
      values: { colorway: 'mint_pastel', accentColor: '', boxWidth: 0.18, hasSideCaddy: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Wide Refill Open',
      values: { colorway: 'charcoal_matte', accentColor: '', boxWidth: 0.30, hasSideCaddy: true, openAmount: 0.8, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Bedside Nightlight Box',
      values: { colorway: 'nordic_cream', accentColor: '#FF9E2C', boxWidth: 0.24, hasSideCaddy: true, openAmount: 0.3, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Sleek Caddy-Free Box',
      values: { colorway: 'charcoal_matte', accentColor: '#00E5FF', boxWidth: 0.26, hasSideCaddy: false, openAmount: 0.4, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'ceramic_table_mug',
    'minimalist_desk_organizer',
    'bedside_touch_lamp',
    'small_potted_succulent'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile, makeMat, makeMesh,
    mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeTaperedTube, makeSubdividedSheet, makeLatheProfile,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['nordic_cream', 'mint_pastel', 'charcoal_matte'], 'nordic_cream');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boxWidth = clamp(options.boxWidth, 0.18, 0.30, 0.24);
  const hasSideCaddy = options.hasSideCaddy !== undefined ? Boolean(options.hasSideCaddy) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.8, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, boxWidth, hasSideCaddy, openAmount, nightMode, scale: S
  });

  const PALETTES = {
    nordic_cream:   { body: '#F4EFE6', trim: '#D6A46E', hardware: '#B8C4D0', rubber: '#4E545E', glow: '#FF9E2C' },
    mint_pastel:    { body: '#D9EFE8', trim: '#5B9E8E', hardware: '#C4D0DC', rubber: '#445258', glow: '#3FB950' },
    charcoal_matte: { body: '#3B424D', trim: '#D4A24C', hardware: '#AEB9C6', rubber: '#23272F', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.nordic_cream;
  const trimHex = resolveHex(accentColor, pal.trim);
  const glowHex = resolveHex(accentColor, pal.glow);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const baseW = boxWidth * S;
  const baseD = 0.132 * S;
  const footH = 0.008 * S;
  const plinthH = 0.014 * S;
  const baseH = 0.092 * S;
  const wallT = 0.011 * S;
  const lidThick = 0.015 * S;
  const lidW = baseW + 0.004 * S;
  const lidD = baseD + 0.004 * S;
  const bodyBottomY = footH + plinthH * 0.55;
  const lidHingeY = bodyBottomY + baseH;
  const lidHingeZ = -baseD * 0.5;
  const cavityFloorY = bodyBottomY + baseH * 0.18;
  const innerW = baseW - wallT * 2;
  const innerD = baseD - wallT * 2;
  const slotW = baseW * 0.46;
  const slotD = baseD * 0.24;
  const caddyW = 0.068 * S;
  const caddyH = baseH * 0.86;
  const caddyD = baseD * 0.90;

  const L = strictLayout({
    S, baseW, baseD, footH, plinthH, baseH, wallT, lidThick, lidW, lidD,
    bodyBottomY, lidHingeY, lidHingeZ, cavityFloorY, innerW, innerD,
    slotW, slotD, caddyW, caddyH, caddyD, hasSideCaddy
  });

  const matBody = makeMat('mat_tissue_body', 'primary_surface', {
    color: pal.body, roughness: 0.38, metalness: 0.02,
    hdrClearcoat: 0.36, hdrClearcoatRoughness: 0.28
  });
  const matTrim = makeMat('mat_tissue_trim', 'secondary_trim', {
    color: trimHex, roughness: 0.26, metalness: 0.18,
    hdrClearcoat: 0.55, hdrClearcoatRoughness: 0.22
  });
  const matHardware = makeMat('mat_tissue_hardware', 'metal_hardware', {
    color: pal.hardware, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_tissue_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.01, microKind: 'rubber'
  });
  const matTissue = makeMat('mat_tissue_paper', 'cloth_accent', {
    color: '#FCFBF7', roughness: 0.90, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matGlow = makeMat('mat_tissue_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.12,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.nordic_cream;
    const tHex = rHex(applied.accentColor, p.trim);
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_tissue_body) matByName.mat_tissue_body.color.set(p.body);
    if (matByName.mat_tissue_trim) matByName.mat_tissue_trim.color.set(tHex);
    if (matByName.mat_tissue_hardware) matByName.mat_tissue_hardware.color.set(p.hardware);
    if (matByName.mat_tissue_rubber) matByName.mat_tissue_rubber.color.set(p.rubber);
    if (matByName.mat_tissue_glow) {
      matByName.mat_tissue_glow.color.set(gHex);
      setDayEmissive(matByName.mat_tissue_glow, gHex, 0.12);
      setNightEmissive(matByName.mat_tissue_glow, gHex, 1.35);
    }
  });

  const smooth = roleProfile.smoothness || 2.5;
  const footGeo = makeRoundedBox(0.026 * S, L.footH, 0.026 * S, 0.005 * S, 2, smooth);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`box_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.baseW * 0.5 - 0.028 * S), L.footH * 0.5, sz * (L.baseD * 0.5 - 0.024 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.95, L.plinthH, L.baseD * 0.94, 0.007 * S, 2, smooth));
  const plinthMesh = markNamedPart(makeMesh('box_base_plinth', plinthGeo, matTrim));
  plinthMesh.position.set(0, L.footH * 0.65 + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const bodyGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallT, L.baseH * 0.82, 0.010 * S, { upAxis: '+y' });
  const bodyMesh = markNamedPart(makeMesh('box_body_shell', bodyGeo, matBody));
  bodyMesh.position.set(0, L.bodyBottomY + L.baseH * 0.5, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  const frontTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.84, 0.009 * S, 0.008 * S, 0.003 * S, 2, smooth));
  const frontTrim = makeMesh('box_front_trim_bar', frontTrimGeo, matTrim);
  frontTrim.position.set(0, L.bodyBottomY + L.baseH * 0.20, L.baseD * 0.5 + 0.002 * S);
  animGroup.add(frontTrim);
  frontTrimGeo.dispose();

  const nightStripGeo = makeRoundedBox(L.baseW * 0.42, 0.006 * S, 0.007 * S, 0.003 * S, 1, 2.4);
  const nightStrip = markNamedPart(makeMesh('box_nightlight_strip', nightStripGeo, matGlow, false));
  nightStrip.position.set(0, L.footH + L.plinthH * 0.62, L.baseD * 0.47 + 0.002 * S);
  animGroup.add(nightStrip);
  nightStripGeo.dispose();

  const claspHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.018 * S, 0.010 * S, 0.004 * S, 2, smooth));
  const claspHousing = markNamedPart(makeMesh('box_clasp_housing', claspHousingGeo, matTrim));
  claspHousing.position.set(0, L.lidHingeY - 0.014 * S, L.baseD * 0.5 + 0.003 * S);
  const claspBtnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.009 * S, 0.010 * S, 0.003 * S, 2, smooth));
  const claspBtn = makeMesh('box_clasp_button', claspBtnGeo, matHardware);
  claspBtn.position.set(0, L.lidHingeY - 0.014 * S, L.baseD * 0.5 + 0.006 * S);
  animGroup.add(claspHousing, claspBtn);
  claspHousingGeo.dispose();
  claspBtnGeo.dispose();

  const matBrandDecal = makeCanvasDecal('mat_tissue_brand_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#2B313B';
    ctx2d.beginPath();
    ctx2d.roundRect(6, 6, w - 12, h - 12, 16);
    ctx2d.fill();
    ctx2d.strokeStyle = trimHex;
    ctx2d.lineWidth = 5;
    ctx2d.stroke();
    ctx2d.fillStyle = '#F7F4EE';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SOFT·BOX', w * 0.5, h * 0.52, w - 32);
  }, { width: 256, height: 80, roughness: 0.32, metalness: 0.12 });
  mountSurfaceDecal('box_brand_decal', bodyMesh, matBrandDecal, [0.068 * S, 0.022 * S], {
    face: '+z',
    offsetUV: [0, -0.002 * S],
    surfaceOffset: 0.0035 * S,
    parent: animGroup
  });

  const hingeKnuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.014 * S, 0.014 * S, 0.004 * S, 2, smooth));
  const rPin = 0.0035 * S;
  const hingePinGeo = makeLatheProfile([[0, -0.016 * S], [rPin, -0.015 * S], [rPin, 0.015 * S], [0, 0.016 * S]], 10);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const hx = sx * (L.baseW * 0.28);
    const knuckle = makeMesh(`box_hinge_knuckle_${tag}`, hingeKnuckleGeo, matTrim);
    knuckle.position.set(hx, L.lidHingeY - 0.002 * S, L.lidHingeZ - 0.003 * S);
    const pin = makeMesh(`box_hinge_pin_${tag}`, hingePinGeo, matHardware);
    pin.rotation.z = Math.PI * 0.5;
    pin.position.set(hx, L.lidHingeY - 0.002 * S, L.lidHingeZ - 0.005 * S);
    animGroup.add(knuckle, pin);
  }
  hingeKnuckleGeo.dispose();
  hingePinGeo.dispose();

  const rearRibGeo = makeRoundedBox(L.baseW * 0.72, 0.007 * S, 0.006 * S, 0.003 * S, 1, smooth);
  for (const [ri, ryFrac] of [[1, 0.34], [2, 0.62]]) {
    const rib = makeMesh(`box_rear_rib_${ri}`, rearRibGeo, matTrim);
    rib.position.set(0, L.bodyBottomY + L.baseH * ryFrac, -L.baseD * 0.5 - 0.002 * S);
    animGroup.add(rib);
  }
  rearRibGeo.dispose();

  const liftPlateH = 0.006 * S;
  const liftPlateGeo = makeRoundedBox(L.innerW * 0.92, liftPlateH, L.innerD * 0.90, 0.003 * S, 1, 2.5);
  const liftPlate = makeMesh('interior_spring_plate', liftPlateGeo, matTrim);
  liftPlate.position.set(0, L.cavityFloorY + liftPlateH * 0.5, 0);
  animGroup.add(liftPlate);
  liftPlateGeo.dispose();

  const stackH = L.baseH * 0.50;
  const stackGeo = makeRoundedBox(L.innerW * 0.88, stackH, L.innerD * 0.86, 0.008 * S, 2, 2.3);
  const stackMesh = markNamedPart(makeMesh('tissue_stack_base', stackGeo, matTissue));
  stackMesh.position.set(0, L.cavityFloorY + liftPlateH + stackH * 0.5 - 0.002 * S, 0);
  animGroup.add(stackMesh);
  stackGeo.dispose();

  const foldGeo = makeRoundedBox(L.innerW * 0.84, 0.005 * S, L.innerD * 0.80, 0.002 * S, 1, 2.3);
  for (const [fi, fzOff, fRotY] of [[1, -0.003 * S, 0.02], [2, 0.003 * S, -0.025]]) {
    const fold = makeMesh(`tissue_stack_fold_${fi}`, foldGeo, matTissue);
    fold.position.set(0, L.cavityFloorY + liftPlateH + stackH + (fi - 0.5) * 0.0045 * S, fzOff);
    fold.rotation.y = fRotY;
    animGroup.add(fold);
  }
  foldGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.45, 0, 0] });

  const outerPts = [
    [-L.lidW * 0.5, -L.lidD * 0.5],
    [ L.lidW * 0.5, -L.lidD * 0.5],
    [ L.lidW * 0.5,  L.lidD * 0.5],
    [-L.lidW * 0.5,  L.lidD * 0.5]
  ];
  const rSlotX = L.slotW * 0.5;
  const rSlotZ = L.slotD * 0.5;
  const slotHolePts = [];
  const slotSegs = 20;
  for (let i = 0; i < slotSegs; i++) {
    const ang = -(i / slotSegs) * Math.PI * 2;
    slotHolePts.push([Math.cos(ang) * rSlotX, Math.sin(ang) * rSlotZ]);
  }

  const lidGeo = makeBeveledExtrude(outerPts, L.lidThick, 0.0045 * S, {
    axis: 'y',
    cornerRadius: 0.015 * S,
    cornerSegments: 4,
    bevelSegments: 2,
    holes: [slotHolePts]
  });
  const lidMesh = markNamedPart(makeMesh('box_lid_shell', lidGeo, matBody));
  lidMesh.position.set(0, L.lidThick * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const bezelPts = [];
  for (let i = 0; i < slotSegs; i++) {
    const ang = (i / slotSegs) * Math.PI * 2;
    bezelPts.push([
      Math.cos(ang) * (rSlotX + 0.003 * S),
      L.lidThick + 0.0015 * S,
      L.baseD * 0.5 + Math.sin(ang) * (rSlotZ + 0.003 * S)
    ]);
  }
  const slotBezelGeo = makeTaperedTube(bezelPts, 0.0055 * S, 24, 8, {
    closed: true,
    profile: 'd_trim',
    aspect: 0.72,
    normalHint: [0, 1, 0]
  });
  const slotBezel = markNamedPart(makeMesh('box_slot_bezel', slotBezelGeo, matTrim));
  lidOffset.add(slotBezel);
  slotBezelGeo.dispose();

  const tabGeo = makeRoundedBox(0.022 * S, 0.009 * S, 0.007 * S, 0.002 * S, 1, 2.5);
  for (const sx of [-1, 1]) {
    const tab = makeMesh(`box_lid_tab_${sx > 0 ? 'l' : 'r'}`, tabGeo, matBody);
    tab.position.set(sx * (L.baseW * 0.30), -0.003 * S, L.baseD - L.wallT * 1.1);
    lidOffset.add(tab);
  }
  tabGeo.dispose();

  const pullGeo = makeSubdividedSheet(L.slotW * 0.74, 0.064 * S, 0.0028 * S, {
    segX: 8, segY: 8,
    topWidthRatio: 1.24, bottomWidthRatio: 0.68,
    curveZ: 0.020 * S, slopeZ: 0.012 * S,
    wrapCurvX: 1.4, pleatAmp: 0.0042 * S, pleatCount: 3,
    centered: false
  });
  const pullMesh = markNamedPart(makeMesh('tissue_sheet_pull', pullGeo, matTissue));
  pullMesh.position.set(0, L.lidThick * 0.35, L.baseD * 0.5);
  pullMesh.rotation.set(0.12, 0.08, -0.06);
  lidOffset.add(pullMesh);
  pullGeo.dispose();

  const wingGeo = makeSubdividedSheet(L.slotW * 0.54, 0.044 * S, 0.0024 * S, {
    segX: 6, segY: 6,
    topWidthRatio: 1.15, bottomWidthRatio: 0.65,
    curveZ: -0.014 * S, slopeZ: -0.010 * S,
    wrapCurvX: -1.1, pleatAmp: 0.0032 * S, pleatCount: 2,
    centered: false
  });
  const wingMesh = makeMesh('tissue_sheet_wing', wingGeo, matTissue);
  wingMesh.position.set(-0.006 * S, L.lidThick * 0.35, L.baseD * 0.5 - 0.004 * S);
  wingMesh.rotation.set(-0.14, -0.10, 0.08);
  lidOffset.add(wingMesh);
  wingGeo.dispose();

  if (L.hasSideCaddy) {
    const caddyX = L.baseW * 0.5 + L.caddyW * 0.5 - 0.008 * S;
    const caddyGeo = makeRecessedPanel(L.caddyW, L.caddyH, L.caddyD, 0.009 * S, L.caddyH * 0.78, 0.007 * S, { upAxis: '+y' });
    const caddyMesh = markNamedPart(makeMesh('caddy_pocket_shell', caddyGeo, matBody));
    caddyMesh.position.set(caddyX, L.bodyBottomY + L.caddyH * 0.5, 0);
    animGroup.add(caddyMesh);
    caddyGeo.dispose();

    const caddyRimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.caddyW + 0.006 * S, 0.008 * S, L.caddyD + 0.006 * S, 0.003 * S, 2, smooth));
    const caddyRim = makeMesh('caddy_rim_collar', caddyRimGeo, matTrim);
    caddyRim.position.set(caddyX, L.bodyBottomY + L.caddyH - 0.012 * S, 0);
    animGroup.add(caddyRim);
    caddyRimGeo.dispose();

    const dividerGeo = makeRoundedBox(L.caddyW - 0.016 * S, L.caddyH * 0.62, 0.006 * S, 0.002 * S, 1, 2.5);
    const divider = makeMesh('caddy_divider', dividerGeo, matTrim);
    divider.position.set(caddyX, L.bodyBottomY + L.caddyH * 0.42, 0);
    animGroup.add(divider);
    dividerGeo.dispose();

    const caddyFootGeo = makeRoundedBox(0.022 * S, L.footH, 0.022 * S, 0.004 * S, 2, smooth);
    for (const sz of [-1, 1]) {
      const cFoot = makeMesh(`caddy_foot_${sz > 0 ? 'f' : 'b'}`, caddyFootGeo, matRubber);
      cFoot.position.set(caddyX + 0.008 * S, L.footH * 0.5, sz * (L.caddyD * 0.34));
      animGroup.add(cFoot);
    }
    caddyFootGeo.dispose();

    addSocket('caddy_slot', animGroup, [caddyX, L.bodyBottomY + L.caddyH * 0.45, 0], [0, 0, 0], {
      accepts: ['prop_small', 'pickup']
    });
  }

  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + stackH * 0.6, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidThick + 0.004 * S, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_tissue_box_body',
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