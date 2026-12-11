// Asset: tissue_box_cube | Pack: interior | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'tissue_box_cube',
  name: 'Tissue Box Cube',
  pack: 'interior',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.22,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_surface', 'openable_container', 'customizable_colorway', 'night_accent'],
  sceneTags: ['interior', 'tissue_box', 'cube', 'decor', 'tabletop', 'home', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside tissue cube cavity for refill tissue packs',
    top_stack: 'Top lid dispensing surface for stacking lightweight tabletop items'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'warm_walnut',
      options: ['warm_walnut', 'nordic_ceramic', 'botanical_sage']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boxWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.16,
      min: 0.14,
      max: 0.22,
      step: 0.01
    },
    hasTissuePull: {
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
      min: 0.85,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Warm Walnut Cube',
      values: { colorway: 'warm_walnut', accentColor: '', boxWidth: 0.16, hasTissuePull: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Ceramic Cube',
      values: { colorway: 'nordic_ceramic', accentColor: '', boxWidth: 0.14, hasTissuePull: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Open Botanical Cube',
      values: { colorway: 'botanical_sage', accentColor: '', boxWidth: 0.22, hasTissuePull: true, openAmount: 0.6, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Nightstand Amber Glow',
      values: { colorway: 'warm_walnut', accentColor: '#FF9E2C', boxWidth: 0.17, hasTissuePull: true, openAmount: 0.0, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Refill Ceramic',
      values: { colorway: 'nordic_ceramic', accentColor: '#00E5FF', boxWidth: 0.20, hasTissuePull: false, openAmount: 0.4, nightMode: false, scale: 1.15 }
    }
  },
  relatedAssets: [
    'ceramic_desk_coaster_set',
    'wooden_bedside_catchall_tray',
    'minimalist_table_lamp',
    'potted_succulent_planter'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeSubdividedSheet,
    makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['warm_walnut', 'nordic_ceramic', 'botanical_sage'], 'warm_walnut');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boxWidth = clamp(options.boxWidth, 0.14, 0.22, 0.16);
  const hasTissuePull = options.hasTissuePull !== undefined ? Boolean(options.hasTissuePull) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.85, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, boxWidth, hasTissuePull, openAmount, nightMode, scale: scaleVal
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
    warm_walnut:    { body: '#8C5E3C', plinth: '#5A3A22', trim: '#D4A24C', tissue: '#FFF8EC', foot: '#2E333B', glow: '#FF9E2C' },
    nordic_ceramic: { body: '#EDE6DB', plinth: '#C7B6A2', trim: '#B8C4D0', tissue: '#FFFFFF', foot: '#3A414A', glow: '#00E5FF' },
    botanical_sage: { body: '#6D8B74', plinth: '#475D4B', trim: '#D9AE5F', tissue: '#FAF5E8', foot: '#2F3630', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.warm_walnut;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const w = boxWidth * S;
  const d = boxWidth * S;
  const footH = 0.009 * S;
  const plinthH = 0.016 * S;
  const bodyH = boxWidth * 0.78 * S;
  const lidH = 0.016 * S;
  const wallT = Math.max(0.012 * S, w * 0.085);
  const lidHingeY = footH + plinthH + bodyH - 0.002 * S;
  const lidHingeZ = -d * 0.5;
  const slotRx = w * 0.27;
  const slotRz = d * 0.135;
  const rFootBot = 0.010 * S;
  const rFootTop = 0.013 * S;
  const rHinge = 0.0055 * S;
  const rRivet = 0.0032 * S;
  const rBezel = 0.0048 * S;

  const L = strictLayout({
    S, w, d, footH, plinthH, bodyH, lidH, wallT,
    lidHingeY, lidHingeZ, slotRx, slotRz,
    rFootBot, rFootTop, rHinge, rRivet, rBezel
  });

  const matBody = makeMat('mat_cube_body', 'wood_natural', {
    color: pal.body,
    roughness: 0.72,
    metalness: 0.02,
    weathering: roleProfile.weatheringPreset
  });
  const matPlinth = makeMat('mat_cube_plinth', 'secondary_trim', {
    color: pal.plinth,
    roughness: 0.64,
    metalness: 0.04,
    microKind: 'leather'
  });
  const matTrim = makeMat('mat_cube_trim', 'metal_hardware', {
    color: pal.trim,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matTissue = makeMat('mat_cube_tissue', 'cloth_accent', {
    color: pal.tissue,
    roughness: 0.88,
    metalness: 0.0,
    microKind: 'cloth_fold'
  });
  const matFoot = makeMat('mat_cube_foot', 'secondary_trim', {
    color: pal.foot,
    roughness: 0.88,
    metalness: 0.02,
    microKind: 'rubber'
  });
  const matGlow = makeMat('mat_cube_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.12,
    metalness: 0.12,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.40 : 0.16,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.warm_walnut;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_cube_body) matByName.mat_cube_body.color.set(p.body);
    if (matByName.mat_cube_plinth) matByName.mat_cube_plinth.color.set(p.plinth);
    if (matByName.mat_cube_trim) matByName.mat_cube_trim.color.set(p.trim);
    if (matByName.mat_cube_tissue) matByName.mat_cube_tissue.color.set(p.tissue);
    if (matByName.mat_cube_foot) matByName.mat_cube_foot.color.set(p.foot);
    if (matByName.mat_cube_glow) {
      matByName.mat_cube_glow.color.set(gHex);
      setDayEmissive(matByName.mat_cube_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_cube_glow, gHex, 1.40);
    }
  });

  const footGeo = makeLatheProfile([
    [0, 0],
    [L.rFootBot, 0],
    [L.rFootTop, L.footH + 0.003 * S],
    [0, L.footH + 0.003 * S]
  ], 10);
  const footOffX = L.w * 0.5 - 0.024 * S;
  const footOffZ = L.d * 0.5 - 0.024 * S;
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`cube_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matFoot);
      foot.position.set(sx * footOffX, 0, sz * footOffZ);
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const plinthGeo = makeRoundedBox(L.w + 0.010 * S, L.plinthH, L.d + 0.010 * S, 0.006 * S, 2, 2.4);
  const plinthMesh = markNamedPart(makeMesh('cube_plinth', plinthGeo, matPlinth));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const nightStripGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.w * 0.34, 0.0045 * S, 0.006 * S, 0.0018 * S, 1, 2.6));
  const nightStrip = makeMesh('cube_night_strip', nightStripGeo, matGlow, false);
  nightStrip.position.set(0, L.footH + L.plinthH * 0.5, (L.d + 0.010 * S) * 0.5 + 0.001 * S);
  animGroup.add(nightStrip);
  nightStripGeo.dispose();

  const bodyGeo = makeRecessedPanel(L.w, L.bodyH, L.d, L.wallT, L.bodyH * 0.82, 0.008 * S, { upAxis: '+y' });
  const bodyMesh = markNamedPart(makeMesh('cube_body', bodyGeo, matBody));
  bodyMesh.position.set(0, L.footH + L.plinthH + L.bodyH * 0.5 - 0.002 * S, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.015 * S, L.bodyH - 0.008 * S, 0.015 * S, 0.004 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  const cornerX = L.w * 0.5 - 0.004 * S;
  const cornerZ = L.d * 0.5 - 0.004 * S;
  const bodyMidY = L.footH + L.plinthH + L.bodyH * 0.5 - 0.002 * S;

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const corner = makeMesh(`cube_corner_${tag}`, cornerGeo, matTrim);
      corner.position.set(sx * cornerX, bodyMidY, sz * cornerZ);
      animGroup.add(corner);

      for (const [rIdx, ry] of [[1, bodyMidY + L.bodyH * 0.32], [2, bodyMidY - L.bodyH * 0.32]]) {
        const rivet = makeMesh(`cube_rivet_${tag}_${rIdx}`, rivetGeo, matTrim);
        rivet.position.set(sx * (cornerX + 0.003 * S), ry, sz * (cornerZ + 0.006 * S));
        animGroup.add(rivet);
      }
    }
  }
  cornerGeo.dispose();
  rivetGeo.dispose();

  for (const sgn of [-1, 1]) {
    const sideFace = sgn > 0 ? '+x' : '-x';
    const sidePanelGeo = makeRecessedPanel(0.009 * S, L.bodyH * 0.56, L.d * 0.62, 0.009 * S, 0.0045 * S, 0.0025 * S, { upAxis: sideFace });
    const sidePanel = makeMesh(`cube_side_panel_${sgn > 0 ? 'l' : 'r'}`, sidePanelGeo, matPlinth);
    sidePanel.position.set(sgn * (L.w * 0.5 + 0.0015 * S), bodyMidY, 0);
    animGroup.add(sidePanel);
    sidePanelGeo.dispose();
  }

  const claspGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.018 * S, 0.012 * S], [0.018 * S, 0.012 * S], [0.014 * S, -0.014 * S], [0, -0.020 * S], [-0.014 * S, -0.014 * S]],
    0.008 * S, 0.0025 * S, { axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 1 }
  ));
  const claspMesh = markNamedPart(makeMesh('cube_front_clasp', claspGeo, matTrim));
  claspMesh.position.set(0, L.lidHingeY - 0.016 * S, L.d * 0.5 + 0.003 * S);
  animGroup.add(claspMesh);
  claspGeo.dispose();

  const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.0065 * S, 0)));
  const gemMesh = makeMesh('cube_clasp_gem', gemGeo, matGlow, false);
  gemMesh.position.set(0, L.lidHingeY - 0.016 * S, L.d * 0.5 + 0.008 * S);
  animGroup.add(gemMesh);
  gemGeo.dispose();

  const matLabelDecal = makeCanvasDecal('mat_cube_label_decal', (ctx2d, cw, ch) => {
    ctx2d.fillStyle = '#2B221B';
    ctx2d.fillRect(0, 0, cw, ch);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(12, 12, cw - 24, ch - 24);
    ctx2d.fillStyle = '#F7EFE2';
    ctx2d.font = 'bold 44px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PURE SOFT', cw * 0.5, ch * 0.42, cw - 64);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = '600 24px sans-serif';
    ctx2d.fillText('3-PLY CUBE', cw * 0.5, ch * 0.72, cw - 64);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.18 });
  mountSurfaceDecal('cube_front_label', bodyMesh, matLabelDecal, [L.w * 0.46, L.bodyH * 0.30], {
    face: '+z',
    offsetUV: [0, -0.018 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const hingeBarrelGeo = new THREE.CylinderGeometry(L.rHinge, L.rHinge, 0.024 * S, 10);
  hingeBarrelGeo.rotateZ(Math.PI * 0.5);
  const hingeStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, 0.026 * S, 0.006 * S, 0.002 * S, 1, 2.6));
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const hx = sgn * L.w * 0.28;
    const barrel = makeMesh(`cube_hinge_${tag}`, hingeBarrelGeo, matTrim);
    barrel.position.set(hx, L.lidHingeY, L.lidHingeZ - 0.002 * S);
    const strap = makeMesh(`cube_hinge_strap_${tag}`, hingeStrapGeo, matTrim);
    strap.position.set(hx, L.lidHingeY - 0.015 * S, L.lidHingeZ - 0.002 * S);
    animGroup.add(barrel, strap);
  }
  hingeBarrelGeo.dispose();
  hingeStrapGeo.dispose();

  const rearBadgeGeo = makeRecessedPanel(L.w * 0.48, L.bodyH * 0.32, 0.008 * S, 0.007 * S, 0.0035 * S, 0.002 * S, { upAxis: '-z' });
  const rearBadge = makeMesh('cube_rear_badge', rearBadgeGeo, matPlinth);
  rearBadge.position.set(0, bodyMidY - 0.006 * S, -L.d * 0.5 - 0.0015 * S);
  animGroup.add(rearBadge);
  rearBadgeGeo.dispose();

  const innerW = Math.max(0.04 * S, L.w - L.wallT * 2 - 0.010 * S);
  const innerD = Math.max(0.04 * S, L.d - L.wallT * 2 - 0.010 * S);
  const stackH = L.bodyH * 0.62;
  const stackGeo = makeRoundedBox(innerW, stackH, innerD, 0.006 * S, 2, 2.4);
  const stackMesh = markNamedPart(makeMesh('cube_tissue_stack', stackGeo, matTissue));
  stackMesh.position.set(0, L.footH + L.plinthH + L.bodyH * 0.20 + stackH * 0.5, 0);
  animGroup.add(stackMesh);
  stackGeo.dispose();

  const topPadGeo = makeRoundedBox(innerW * 0.94, 0.008 * S, innerD * 0.94, 0.003 * S, 1, 2.6);
  const topPad = makeMesh('cube_tissue_top_pad', topPadGeo, matTissue);
  topPad.position.set(0, L.footH + L.plinthH + L.bodyH * 0.20 + stackH + 0.002 * S, 0);
  animGroup.add(topPad);
  topPadGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

  const lidW = L.w + 0.008 * S;
  const lidD = L.d + 0.008 * S;
  const slotHolePts = [];
  const bezelPts = [];
  const slotSegs = 20;
  for (let i = 0; i < slotSegs; i++) {
    const a = (i / slotSegs) * Math.PI * 2;
    slotHolePts.push([Math.cos(a) * L.slotRx, Math.sin(a) * L.slotRz]);
    bezelPts.push([
      Math.cos(a) * (L.slotRx + 0.004 * S),
      L.lidH + 0.001 * S,
      L.d * 0.5 + Math.sin(a) * (L.slotRz + 0.004 * S)
    ]);
  }

  const lidDeckGeo = makeBeveledExtrude(
    [[-lidW * 0.5, -lidD * 0.5], [lidW * 0.5, -lidD * 0.5], [lidW * 0.5, lidD * 0.5], [-lidW * 0.5, lidD * 0.5]],
    L.lidH, 0.0045 * S,
    { axis: 'y', cornerRadius: 0.014 * S, cornerSegments: 3, bevelSegments: 2, holes: [slotHolePts] }
  );
  const lidDeck = markNamedPart(makeMesh('cube_lid_deck', lidDeckGeo, matBody));
  lidDeck.position.set(0, L.lidH * 0.5, L.d * 0.5);
  lidOffset.add(lidDeck);
  lidDeckGeo.dispose();

  const bezelGeo = bakeConvexEdgeHighlight(makeTaperedTube(bezelPts, L.rBezel, 24, 8, {
    closed: true, profile: 'd_trim', normalHint: [0, 1, 0]
  }));
  const bezelMesh = markNamedPart(makeMesh('cube_slot_bezel', bezelGeo, matTrim));
  lidOffset.add(bezelMesh);
  bezelGeo.dispose();

  const lipGeo = makeRoundedBox(L.slotRx * 1.48, 0.004 * S, L.slotRz * 0.55, 0.0018 * S, 1, 2.4);
  for (const sgn of [-1, 1]) {
    const lip = makeMesh(`cube_slot_lip_${sgn > 0 ? 'f' : 'b'}`, lipGeo, matPlinth);
    lip.position.set(0, L.lidH * 0.62, L.d * 0.5 + sgn * L.slotRz * 0.58);
    lidOffset.add(lip);
  }
  lipGeo.dispose();

  const liftTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.007 * S, 0.016 * S, 0.0025 * S, 1, 2.8));
  const liftTab = makeMesh('cube_lid_tab', liftTabGeo, matTrim);
  liftTab.position.set(0, L.lidH * 0.35, L.d + 0.007 * S);
  lidOffset.add(liftTab);
  liftTabGeo.dispose();

  if (hasTissuePull) {
    const sheet1Geo = makeSubdividedSheet(L.slotRx * 1.45, L.w * 0.52, 0.0026 * S, {
      segX: 10, segY: 10,
      topWidthRatio: 1.55, bottomWidthRatio: 0.55,
      curveZ: 0.022 * S, slopeZ: 0.014 * S, wrapCurvX: 1.4,
      pleatAmp: 0.006 * S, pleatCount: 2, centered: false
    });
    const sheet1 = markNamedPart(makeMesh('cube_tissue_sheet_1', sheet1Geo, matTissue));
    sheet1.position.set(-0.004 * S, L.lidH * 0.25, L.d * 0.5 + 0.003 * S);
    sheet1.rotation.set(0.08, 0.18, 0.12);
    lidOffset.add(sheet1);
    sheet1Geo.dispose();

    const sheet2Geo = makeSubdividedSheet(L.slotRx * 1.25, L.w * 0.40, 0.0024 * S, {
      segX: 8, segY: 8,
      topWidthRatio: 1.40, bottomWidthRatio: 0.50,
      curveZ: -0.018 * S, slopeZ: -0.012 * S, wrapCurvX: 1.1,
      pleatAmp: 0.005 * S, pleatCount: 2, centered: false
    });
    const sheet2 = makeMesh('cube_tissue_sheet_2', sheet2Geo, matTissue);
    sheet2.position.set(0.006 * S, L.lidH * 0.25, L.d * 0.5 - 0.004 * S);
    sheet2.rotation.set(-0.10, -0.24, -0.15);
    lidOffset.add(sheet2);
    sheet2Geo.dispose();
  }

  addSocket('interior_socket', animGroup, [0, L.footH + L.plinthH + L.bodyH * 0.55, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.004 * S, L.d * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_tissue_box_cube',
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