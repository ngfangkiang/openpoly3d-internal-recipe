// Asset: cafe_napkin_box | Pack: retail_shop | OpenPoly3D V1.0 Recipe
// Artisan café tabletop napkin dispenser with hinged slotted lid, stacked pop-up napkins, and optional condiment caddy.
// Rig: hinge_mechanism (lid_pivot -> lid_open_offset), pivot bottom-center, alignMode bottom-only.

export const meta = {
  id: 'cafe_napkin_box',
  name: 'Cafe Napkin Box',
  pack: 'retail_shop',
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
  affordances: ['placeable_tabletop', 'openable_container', 'customizable_colorway'],
  sceneTags: ['cafe', 'napkin', 'dispenser', 'coffee_shop', 'tabletop', 'retail', 'wood', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside napkin box cavity for refill napkin stacks or small packets',
    top_stack: 'Top center of closed dispenser lid for stacking a mini menu card or coaster'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'walnut_brass',
      options: ['walnut_brass', 'matcha_ceramic', 'espresso_steel']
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
      min: 0.20,
      max: 0.30,
      step: 0.02
    },
    hasCondimentCaddy: {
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
      max: 1.3,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Walnut Artisan Dispenser',
      values: { colorway: 'walnut_brass', accentColor: '', boxWidth: 0.24, hasCondimentCaddy: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Solo Box',
      values: { colorway: 'matcha_ceramic', accentColor: '', boxWidth: 0.20, hasCondimentCaddy: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Barista Station',
      values: { colorway: 'espresso_steel', accentColor: '', boxWidth: 0.30, hasCondimentCaddy: true, openAmount: 0.5, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Evening Espresso Counter',
      values: { colorway: 'walnut_brass', accentColor: '#FF9E2C', boxWidth: 0.26, hasCondimentCaddy: true, openAmount: 0.4, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Open Refill Box',
      values: { colorway: 'matcha_ceramic', accentColor: '#00E5FF', boxWidth: 0.28, hasCondimentCaddy: false, openAmount: 0.7, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'cafe_ceramic_mug',
    'cafe_menu_stand',
    'cafe_sugar_jar',
    'cafe_espresso_tray'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeSubdividedSheet, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['walnut_brass', 'matcha_ceramic', 'espresso_steel'], 'walnut_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boxWidth = clamp(options.boxWidth, 0.20, 0.30, 0.24);
  const hasCondimentCaddy = options.hasCondimentCaddy !== undefined ? Boolean(options.hasCondimentCaddy) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.3, 1.0);

  setAppliedOptions({
    colorway, accentColor, boxWidth, hasCondimentCaddy, openAmount, nightMode, scale: scaleVal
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
    walnut_brass:   { body: '#8B5A32', trim: '#D4A24C', dark: '#3E2B1E', paper: '#F7EFE0', sachet: '#C96A42', bamboo: '#D8B979', glow: '#FF9E2C' },
    matcha_ceramic: { body: '#6D8C6E', trim: '#E0C078', dark: '#37423A', paper: '#FFF8EC', sachet: '#E8A85A', bamboo: '#DFC58E', glow: '#FFF0A8' },
    espresso_steel: { body: '#3C2F28', trim: '#B8C4D0', dark: '#23272E', paper: '#F2ECE1', sachet: '#C93B4B', bamboo: '#CFAF72', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.walnut_brass;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.65, 2.4);
  const boxW = boxWidth * S;
  const boxH = 0.115 * S;
  const boxD = 0.16 * S;
  const wallT = 0.015 * S;
  const footH = 0.014 * S;
  const lidThick = 0.020 * S;
  const lidOverhang = 0.005 * S;
  const lidHingeY = footH + boxH;
  const lidHingeZ = -boxD * 0.5;
  const innerW = boxW - wallT * 2;
  const innerD = boxD - wallT * 2;
  const slotW = boxW * 0.56;
  const slotD = 0.028 * S;
  const plaqueW = boxW * 0.46;
  const plaqueH = boxH * 0.46;
  const caddyW = 0.068 * S;
  const caddyH = boxH * 0.86;
  const caddyD = boxD * 0.86;
  const L = strictLayout({
    S, smooth, boxW, boxH, boxD, wallT, footH, lidThick, lidOverhang,
    lidHingeY, lidHingeZ, innerW, innerD, slotW, slotD, plaqueW, plaqueH,
    caddyW, caddyH, caddyD
  });

  const matBody = makeMat('mat_box_body', 'wood_natural', {
    color: pal.body, roughness: 0.72, metalness: 0.03, weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_box_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDark = makeMat('mat_box_dark', 'secondary_trim', {
    color: pal.dark, roughness: 0.84, metalness: 0.02, microKind: 'rubber'
  });
  const matPaper = makeMat('mat_napkin_paper', 'cloth_accent', {
    color: pal.paper, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matSachet = makeMat('mat_caddy_sachet', 'primary_surface', {
    color: pal.sachet, roughness: 0.48, metalness: 0.02
  });
  const matBamboo = makeMat('mat_caddy_bamboo', 'wood_natural', {
    color: pal.bamboo, roughness: 0.68, metalness: 0.02
  });
  const matGlow = makeMat('mat_cafe_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.15,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.15,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.walnut_brass;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_box_body) matByName.mat_box_body.color.set(p.body);
    if (matByName.mat_box_trim) matByName.mat_box_trim.color.set(p.trim);
    if (matByName.mat_box_dark) matByName.mat_box_dark.color.set(p.dark);
    if (matByName.mat_napkin_paper) matByName.mat_napkin_paper.color.set(p.paper);
    if (matByName.mat_caddy_sachet) matByName.mat_caddy_sachet.color.set(p.sachet);
    if (matByName.mat_caddy_bamboo) matByName.mat_caddy_bamboo.color.set(p.bamboo);
    if (matByName.mat_cafe_glow) {
      matByName.mat_cafe_glow.color.set(gHex);
      setDayEmissive(matByName.mat_cafe_glow, gHex, 0.15);
      setNightEmissive(matByName.mat_cafe_glow, gHex, 1.35);
    }
  });

  // 1. Primary hollow dispenser body & stepped base plinth
  const bodyGeo = makeRecessedPanel(L.boxW, L.boxH, L.boxD, L.wallT, L.boxH * 0.80, 0.007 * S, { upAxis: '+y' });
  const bodyMesh = markNamedPart(makeMesh('napkin_box_body', bodyGeo, matBody));
  bodyMesh.position.set(0, L.footH + L.boxH * 0.5, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boxW + 0.008 * S, 0.012 * S, L.boxD + 0.008 * S, 0.004 * S, 2, L.smooth));
  const plinthMesh = markNamedPart(makeMesh('box_base_plinth', plinthGeo, matTrim));
  plinthMesh.position.set(0, L.footH + 0.006 * S, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  // 2. Turned feet, corner brass guards & domed rivets
  const rFootTop = 0.014 * S;
  const rFootBot = 0.010 * S;
  const footGeo = makeLatheProfile([
    [0, 0], [rFootBot, 0], [rFootBot * 1.15, L.footH * 0.35],
    [rFootTop, L.footH], [rFootTop, L.footH + 0.005 * S], [0, L.footH + 0.005 * S]
  ], 10);
  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, L.boxH - 0.012 * S, 0.018 * S, 0.005 * S, 2, L.smooth));
  const rRivet = 0.0038 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`box_foot_${tag}`, footGeo, matDark);
      foot.position.set(sx * (L.boxW * 0.5 - 0.024 * S), 0, sz * (L.boxD * 0.5 - 0.024 * S));
      animGroup.add(foot);

      const corner = makeMesh(`box_corner_${tag}`, cornerGeo, matTrim);
      corner.position.set(sx * (L.boxW * 0.5 - 0.004 * S), L.footH + L.boxH * 0.5 + 0.003 * S, sz * (L.boxD * 0.5 - 0.004 * S));
      animGroup.add(corner);

      for (const [ri, ry] of [[1, 0.28], [2, 0.78]]) {
        const rivet = makeMesh(`box_rivet_${tag}_${ri}`, rivetGeo, matTrim);
        rivet.position.set(sx * (L.boxW * 0.5 - 0.004 * S), L.footH + L.boxH * ry, sz * (L.boxD * 0.5 + 0.005 * S));
        animGroup.add(rivet);
      }
    }
  }
  footGeo.dispose(); cornerGeo.dispose(); rivetGeo.dispose();

  // 3. Front artisan brass plaque, logo decal & localized night LED pip
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plaqueW, L.plaqueH, 0.009 * S, 0.003 * S, 2, L.smooth));
  const frontPlaque = markNamedPart(makeMesh('box_front_plaque', plaqueGeo, matTrim));
  frontPlaque.position.set(0, L.footH + L.boxH * 0.52, L.boxD * 0.5 + 0.0045 * S);
  animGroup.add(frontPlaque);
  plaqueGeo.dispose();

  const statusPipGeo = new THREE.SphereGeometry(0.0042 * S, 8, 6);
  const statusPip = markNamedPart(makeMesh('box_status_pip', statusPipGeo, matGlow, false));
  statusPip.position.set(L.plaqueW * 0.42, L.footH + L.boxH * 0.52 + L.plaqueH * 0.30, L.boxD * 0.5 + 0.009 * S);
  animGroup.add(statusPip);
  statusPipGeo.dispose();

  const matCafeLogo = makeCanvasDecal('mat_cafe_logo_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B1D14';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F7EFE0';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.22, h * 0.52, 18, 0, Math.PI, false);
    ctx2d.fill();
    ctx2d.strokeStyle = '#F7EFE0';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.22 + 16, h * 0.54, 7, -Math.PI * 0.5, Math.PI * 0.5, false);
    ctx2d.stroke();
    ctx2d.fillStyle = '#F7EFE0';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CAFE ROAST', w * 0.62, h * 0.44, w * 0.58);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 15px sans-serif';
    ctx2d.fillText('EST. 2026', w * 0.62, h * 0.72, w * 0.50);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.18 });
  mountSurfaceDecal('box_front_logo', frontPlaque, matCafeLogo, [L.plaqueW * 0.88, L.plaqueH * 0.82], {
    face: '+z',
    surfaceOffset: 0.0022 * S,
    parent: animGroup
  });

  // 4. Back (-Z) hinge knuckles, rear refill plate & left (-X) brass handle
  const rHinge = 0.007 * S;
  const hingeKnuckleGeo = makeLatheProfile([
    [0, -0.016 * S], [rHinge, -0.016 * S], [rHinge, 0.016 * S], [0, 0.016 * S]
  ], 10);
  for (const [hi, hx] of [['l', L.boxW * 0.28], ['r', -L.boxW * 0.28]]) {
    const knuckle = makeMesh(`box_hinge_knuckle_${hi}`, hingeKnuckleGeo, matTrim);
    knuckle.rotation.z = Math.PI * 0.5;
    knuckle.position.set(hx, L.lidHingeY, L.lidHingeZ - 0.004 * S);
    animGroup.add(knuckle);
  }
  hingeKnuckleGeo.dispose();

  const rearPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boxW * 0.44, L.boxH * 0.34, 0.008 * S, 0.003 * S, 1, L.smooth));
  const rearPlate = markNamedPart(makeMesh('box_rear_plate', rearPlateGeo, matDark));
  rearPlate.position.set(0, L.footH + L.boxH * 0.50, -L.boxD * 0.5 - 0.003 * S);
  animGroup.add(rearPlate);
  rearPlateGeo.dispose();

  const rHandle = 0.0048 * S;
  const handlePts = [
    [-L.boxW * 0.5 + 0.005 * S, L.footH + L.boxH * 0.54, -0.032 * S],
    [-L.boxW * 0.5 - 0.014 * S, L.footH + L.boxH * 0.54, -0.026 * S],
    [-L.boxW * 0.5 - 0.016 * S, L.footH + L.boxH * 0.54, 0],
    [-L.boxW * 0.5 - 0.014 * S, L.footH + L.boxH * 0.54, 0.026 * S],
    [-L.boxW * 0.5 + 0.005 * S, L.footH + L.boxH * 0.54, 0.032 * S]
  ];
  const handleGeo = makeTaperedTube(handlePts, rHandle, 12, 8);
  const sideHandle = markNamedPart(makeMesh('box_side_handle_r', handleGeo, matTrim));
  animGroup.add(sideHandle);
  handleGeo.dispose();

  // 5. Interior stacked napkins + sculpted pop-up napkin sheet
  const stackW = L.innerW - 0.012 * S;
  const stackD = L.innerD - 0.012 * S;
  const tierH = 0.024 * S;
  const tierGeo = makeRoundedBox(stackW, tierH, stackD, 0.005 * S, 2, 2.2);
  for (let ti = 0; ti < 3; ti++) {
    const slab = makeMesh(`napkin_stack_tier_${ti + 1}`, tierGeo, matPaper);
    const yawTilt = (rand() - 0.5) * 0.04;
    slab.position.set(0, L.footH + L.boxH * 0.24 + tierH * (ti + 0.5) + ti * 0.0015 * S, 0);
    slab.rotation.y = yawTilt;
    animGroup.add(slab);
  }
  tierGeo.dispose();

  const popupGeo = makeSubdividedSheet(L.slotW * 0.72, 0.068 * S, 0.004 * S, {
    segX: 8, segY: 8, topWidthRatio: 1.08, bottomWidthRatio: 0.92,
    curveZ: 0.018 * S, slopeZ: 0.006 * S, wrapCurvX: 1.4, pleatAmp: 0.003 * S, pleatCount: 2, centered: false
  });
  const popupNapkin = markNamedPart(makeMesh('napkin_popup_sheet', popupGeo, matPaper));
  popupNapkin.position.set(0, L.footH + L.boxH * 0.84, -0.002 * S);
  animGroup.add(popupNapkin);
  popupGeo.dispose();

  // 6. Hinged slotted lid assembly (Zeroed Rest Pose on lid_pivot)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-100, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

  const hw = L.boxW * 0.5 + L.lidOverhang;
  const hd = L.boxD * 0.5 + L.lidOverhang;
  const shw = L.slotW * 0.5;
  const shd = L.slotD * 0.5;
  const lidOuterPts = [[-hw, -hd], [hw, -hd], [hw, hd], [-hw, hd]];
  const lidHolePts = [[-shw, -shd], [-shw, shd], [shw, shd], [shw, -shd]];
  const lidGeo = makeBeveledExtrude(lidOuterPts, L.lidThick, 0.005 * S, {
    axis: 'y', cornerRadius: 0.012 * S, cornerSegments: 3, bevelSegments: 2, holes: [lidHolePts]
  });
  const lidMesh = markNamedPart(makeMesh('napkin_box_lid', lidGeo, matBody));
  lidMesh.position.set(0, L.lidThick * 0.5, L.boxD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const bhw = shw + 0.009 * S;
  const bhd = shd + 0.009 * S;
  const bezelOuterPts = [[-bhw, -bhd], [bhw, -bhd], [bhw, bhd], [-bhw, bhd]];
  const bezelHolePts = [[-shw + 0.001 * S, -shd + 0.001 * S], [-shw + 0.001 * S, shd - 0.001 * S], [shw - 0.001 * S, shd - 0.001 * S], [shw - 0.001 * S, -shd + 0.001 * S]];
  const bezelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bezelOuterPts, 0.006 * S, 0.002 * S, {
    axis: 'y', cornerRadius: 0.008 * S, cornerSegments: 3, bevelSegments: 1, holes: [bezelHolePts]
  }));
  const slotBezel = markNamedPart(makeMesh('lid_slot_bezel', bezelGeo, matTrim));
  slotBezel.position.set(0, L.lidThick + 0.002 * S, L.boxD * 0.5);
  lidOffset.add(slotBezel);
  bezelGeo.dispose();

  const tabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.012 * S, 0.018 * S, 0.004 * S, 2, L.smooth));
  const lidTab = markNamedPart(makeMesh('lid_front_tab', tabGeo, matTrim));
  lidTab.position.set(0, L.lidThick * 0.45, L.boxD + L.lidOverhang + 0.007 * S);
  lidOffset.add(lidTab);
  tabGeo.dispose();

  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.006 * S, 0.028 * S, 0.002 * S, 1, L.smooth));
  for (const [si, sx] of [['l', L.boxW * 0.28], ['r', -L.boxW * 0.28]]) {
    const strap = makeMesh(`lid_hinge_strap_${si}`, strapGeo, matTrim);
    strap.position.set(sx, L.lidThick + 0.002 * S, 0.014 * S);
    lidOffset.add(strap);
  }
  strapGeo.dispose();

  // 7. Optional side condiment & stirrer caddy (+X)
  if (hasCondimentCaddy) {
    const caddyX = L.boxW * 0.5 + L.caddyW * 0.5 - 0.004 * S;
    const caddyGeo = makeRecessedPanel(L.caddyW, L.caddyH, L.caddyD, 0.008 * S, L.caddyH * 0.80, 0.005 * S, { upAxis: '+y' });
    const caddyBin = markNamedPart(makeMesh('caddy_bin', caddyGeo, matBody));
    caddyBin.position.set(caddyX, L.footH + L.caddyH * 0.5, 0);
    animGroup.add(caddyBin);
    caddyGeo.dispose();

    const brkGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.018 * S, 0.016 * S, 0.003 * S, 1, L.smooth));
    for (const [bi, bz] of [['f', L.caddyD * 0.30], ['b', -L.caddyD * 0.30]]) {
      const brk = makeMesh(`caddy_bracket_${bi}`, brkGeo, matTrim);
      brk.position.set(L.boxW * 0.5 + 0.002 * S, L.footH + L.caddyH * 0.62, bz);
      animGroup.add(brk);
    }
    brkGeo.dispose();

    const divGeo = makeRoundedBox(L.caddyW - 0.016 * S, L.caddyH * 0.68, 0.005 * S, 0.002 * S, 1, L.smooth);
    const divider = makeMesh('caddy_divider', divGeo, matTrim);
    divider.position.set(caddyX, L.footH + L.caddyH * 0.50, 0);
    animGroup.add(divider);
    divGeo.dispose();

    const sachetGeo = makeRoundedBox(0.042 * S, 0.062 * S, 0.008 * S, 0.003 * S, 1, 2.2);
    for (let si = 0; si < 3; si++) {
      const sachet = makeMesh(`caddy_sugar_sachet_${si + 1}`, sachetGeo, si === 1 ? matPaper : matSachet);
      sachet.position.set(caddyX + (si - 1) * 0.002 * S, L.footH + L.caddyH * 0.58 + si * 0.003 * S, 0.018 * S + si * 0.013 * S);
      sachet.rotation.set(0.08 + (rand() - 0.5) * 0.04, (rand() - 0.5) * 0.05, (rand() - 0.5) * 0.06);
      animGroup.add(sachet);
    }
    sachetGeo.dispose();

    const stirrerGeo = makeRoundedBox(0.006 * S, 0.135 * S, 0.0025 * S, 0.001 * S, 1, 2.4);
    for (let sti = 0; sti < 4; sti++) {
      const stirrer = makeMesh(`caddy_bamboo_stirrer_${sti + 1}`, stirrerGeo, matBamboo);
      const ox = (sti - 1.5) * 0.009 * S;
      const oz = -0.022 * S - (sti % 2) * 0.014 * S;
      stirrer.position.set(caddyX + ox, L.footH + L.caddyH * 0.72, oz);
      stirrer.rotation.set(-0.07 + (rand() - 0.5) * 0.05, (rand() - 0.5) * 0.12, (sti - 1.5) * 0.05);
      animGroup.add(stirrer);
    }
    stirrerGeo.dispose();
  }

  // 8. Sockets & Collider
  addSocket('interior_socket', animGroup, [0, L.footH + L.boxH * 0.55, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', lidOffset, [0, L.lidThick + 0.006 * S, L.boxD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_cafe_napkin_box',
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