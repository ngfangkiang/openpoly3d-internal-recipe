// Asset: tactical_mag_box | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center
// Industrial heavy-hazard tactical magazine box with hollow cavity, racked curved mags, and hinged lid.

export const meta = {
  id: 'tactical_mag_box',
  name: 'Tactical Mag Box',
  pack: 'destructible_debris',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.48,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'loot_source', 'customizable_colorway'],
  sceneTags: ['tactical', 'ammo', 'magazine', 'mag_box', 'crate', 'military', 'industrial', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of interior foam tray for spare magazines or tactical pickups',
    top_stack: 'Top center of lid for stacking ammo boxes or small field gear',
    slot_1: 'Left interior bay slot for an individual magazine or pickup',
    slot_2: 'Center interior bay slot for an individual magazine or pickup',
    slot_3: 'Right interior bay slot for an individual magazine or pickup'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'olive_drab',
      options: ['olive_drab', 'desert_tan', 'spec_ops_slate']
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
      max: 0.74,
      step: 0.04
    },
    magCount: {
      type: 'integer',
      group: 'structure',
      default: 6,
      min: 0,
      max: 8,
      step: 2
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
      min: 0.75,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Standard Olive Mag Box',
      values: { colorway: 'olive_drab', accentColor: '', boxWidth: 0.56, magCount: 6, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Ammo Can',
      values: { colorway: 'desert_tan', accentColor: '', boxWidth: 0.42, magCount: 0, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Heavy Squad Mag Crate',
      values: { colorway: 'spec_ops_slate', accentColor: '', boxWidth: 0.74, magCount: 8, openAmount: 0.65, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Ops Armed Box',
      values: { colorway: 'spec_ops_slate', accentColor: '#00E5FF', boxWidth: 0.60, magCount: 6, openAmount: 0.55, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Desert Patrol Box',
      values: { colorway: 'desert_tan', accentColor: '#FF9E2C', boxWidth: 0.68, magCount: 4, openAmount: 0.35, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'rifle_curved_magazine',
    'tactical_grenade_crate',
    'field_medkit_case',
    'heavy_ammo_belt_drum'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['olive_drab', 'desert_tan', 'spec_ops_slate'], 'olive_drab');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boxWidth = clamp(options.boxWidth, 0.42, 0.74, 0.56);
  const magCount = clampInt(options.magCount, 0, 8, 6);
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, boxWidth, magCount, openAmount, nightMode, scale: scaleVal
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
    olive_drab:     { body: '#4D5D42', trim: '#252A30', hardware: '#8F9BA8', mag: '#2E343D', brass: '#DFB04A', led: '#FF9E2C' },
    desert_tan:     { body: '#B5986B', trim: '#3B332A', hardware: '#7A7267', mag: '#38332E', brass: '#E6B84C', led: '#3FB950' },
    spec_ops_slate: { body: '#3A434E', trim: '#1E2329', hardware: '#A4B0BE', mag: '#262B33', brass: '#D8A848', led: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.olive_drab;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const baseW = boxWidth * S;
  const baseH = 0.28 * S;
  const baseD = 0.34 * S;
  const footH = 0.022 * S;
  const wallT = 0.028 * S;
  const recessD = baseH * 0.76;
  const lidH = 0.068 * S;
  const lidOverhang = 0.014 * S;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const innerW = baseW - wallT * 2;
  const innerD = baseD - wallT * 2;
  const cavityFloorY = footH + baseH - recessD;
  const foamH = 0.024 * S;
  const smoothK = roleProfile.smoothness || 2.55;

  const L = strictLayout({
    S, baseW, baseH, baseD, footH, wallT, recessD, lidH, lidOverhang,
    lidHingeY, lidHingeZ, innerW, innerD, cavityFloorY, foamH, smoothK, magCount
  });

  const matBody = makeMat('mat_box_body', 'primary_surface', {
    color: pal.body,
    roughness: 0.56,
    metalness: 0.28,
    hdrMetalness: 0.54,
    microTexture: true,
    microKind: 'panel_lines',
    weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_box_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.78,
    metalness: 0.04,
    microTexture: true,
    microKind: 'rubber'
  });
  const matHardware = makeMat('mat_box_hardware', 'metal_hardware', {
    color: pal.hardware,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.88
  });
  const matFoam = makeMat('mat_box_foam', 'cloth_accent', {
    color: '#1E2228',
    roughness: 0.90,
    metalness: 0.0,
    microTexture: true,
    microKind: 'rubber'
  });
  const matMag = makeMat('mat_mag_shell', 'metal_hardware', {
    color: pal.mag,
    roughness: 0.38,
    metalness: 0.48,
    hdrMetalness: 0.78,
    microTexture: true,
    microKind: 'knurled_grip'
  });
  const matBrass = makeMat('mat_ammo_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.22,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matLed = makeMat('mat_status_led', 'emissive_core', {
    color: ledHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: ledHex,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: ledHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.olive_drab;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_box_body) matByName.mat_box_body.color.set(p.body);
    if (matByName.mat_box_trim) matByName.mat_box_trim.color.set(p.trim);
    if (matByName.mat_box_hardware) matByName.mat_box_hardware.color.set(p.hardware);
    if (matByName.mat_mag_shell) matByName.mat_mag_shell.color.set(p.mag);
    if (matByName.mat_ammo_brass) matByName.mat_ammo_brass.color.set(p.brass);
    if (matByName.mat_status_led) {
      matByName.mat_status_led.color.set(lHex);
      setDayEmissive(matByName.mat_status_led, lHex, 0.22);
      setNightEmissive(matByName.mat_status_led, lHex, 1.45);
    }
  });

  // 1. Primary Hollow Box Base
  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallT, L.recessD, 0.011 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('magbox_base', baseGeo, matBody));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  // Rubber corner feet, vertical corner bumpers, and domed rivets
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, L.footH, 0.072 * S, 0.008 * S, 2, L.smoothK));
  const cornerGuardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.baseH - 0.012 * S, 0.036 * S, 0.008 * S, 2, L.smoothK));
  const rRivet = 0.0075 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`magbox_foot_${tag}`, footGeo, matTrim);
      foot.position.set(sx * (L.baseW * 0.5 - 0.044 * S), L.footH * 0.5, sz * (L.baseD * 0.5 - 0.044 * S));
      animGroup.add(foot);

      const guard = makeMesh(`magbox_corner_${tag}`, cornerGuardGeo, matTrim);
      guard.position.set(sx * (L.baseW * 0.5 - 0.008 * S), L.footH + L.baseH * 0.5, sz * (L.baseD * 0.5 - 0.008 * S));
      animGroup.add(guard);

      for (const ry of [0.22, 0.78]) {
        const rivet = makeMesh(`magbox_rivet_${tag}_${ry > 0.5 ? 't' : 'b'}`, rivetGeo, matHardware);
        rivet.position.set(
          sx * (L.baseW * 0.5 - 0.008 * S),
          L.footH + L.baseH * ry,
          sz * (L.baseD * 0.5 + 0.009 * S)
        );
        animGroup.add(rivet);
      }
    }
  }
  footGeo.dispose();
  cornerGuardGeo.dispose();
  rivetGeo.dispose();

  // Horizontal stamped steel reinforcement ribs (clear of front stencil center)
  const frontRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW - 0.068 * S, 0.018 * S, 0.014 * S, 0.004 * S, 1, 2.8));
  for (const [rIdx, yFrac] of [[1, 0.14], [2, 0.88]]) {
    const fRib = makeMesh(`magbox_front_rib_${rIdx}`, frontRibGeo, matBody);
    fRib.position.set(0, L.footH + L.baseH * yFrac, L.baseD * 0.5 + 0.004 * S);
    animGroup.add(fRib);

    const bRib = makeMesh(`magbox_back_rib_${rIdx}`, frontRibGeo, matBody);
    bRib.position.set(0, L.footH + L.baseH * yFrac, -L.baseD * 0.5 - 0.004 * S);
    animGroup.add(bRib);
  }
  const backMidRib = makeMesh('magbox_back_rib_mid', frontRibGeo, matBody);
  backMidRib.position.set(0, L.footH + L.baseH * 0.50, -L.baseD * 0.5 - 0.004 * S);
  animGroup.add(backMidRib);
  frontRibGeo.dispose();

  // Side reinforcement ribs + folding wire carry handles
  const sideRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.018 * S, L.baseD - 0.068 * S, 0.004 * S, 1, 2.8));
  const handleBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.032 * S, 0.024 * S, 0.005 * S, 1, 2.8));
  const rBail = 0.007 * S;
  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const sRib = makeMesh(`magbox_side_rib_${sideTag}`, sideRibGeo, matBody);
    sRib.position.set(sx * (L.baseW * 0.5 + 0.004 * S), L.footH + L.baseH * 0.22, 0);
    animGroup.add(sRib);

    const hY = L.footH + L.baseH * 0.62;
    const hZSpan = 0.068 * S;
    for (const sz of [-1, 1]) {
      const brk = makeMesh(`magbox_handle_brk_${sideTag}_${sz > 0 ? 'f' : 'b'}`, handleBracketGeo, matHardware);
      brk.position.set(sx * (L.baseW * 0.5 + 0.006 * S), hY, sz * hZSpan);
      animGroup.add(brk);
    }

    const bailPts = [
      [sx * (L.baseW * 0.5 + 0.010 * S), hY, -hZSpan],
      [sx * (L.baseW * 0.5 + 0.028 * S), hY - 0.018 * S, -hZSpan * 0.92],
      [sx * (L.baseW * 0.5 + 0.032 * S), hY - 0.048 * S, -hZSpan * 0.65],
      [sx * (L.baseW * 0.5 + 0.032 * S), hY - 0.048 * S, hZSpan * 0.65],
      [sx * (L.baseW * 0.5 + 0.028 * S), hY - 0.018 * S, hZSpan * 0.92],
      [sx * (L.baseW * 0.5 + 0.010 * S), hY, hZSpan]
    ];
    const bailGeo = makeTaperedTube(bailPts, rBail, 14, 8, { capEnds: true });
    const bail = markNamedPart(makeMesh(`magbox_side_handle_${sideTag}`, bailGeo, matTrim));
    animGroup.add(bail);
    bailGeo.dispose();
  }
  sideRibGeo.dispose();
  handleBracketGeo.dispose();

  // Rear heavy-duty knuckle hinges (back_34 detail)
  const hingeLeafGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.048 * S, 0.014 * S, 0.004 * S, 1, 2.8));
  const rHingePin = 0.011 * S;
  const hingePinGeo = new THREE.CylinderGeometry(rHingePin, rHingePin, 0.064 * S, 8);
  hingePinGeo.rotateZ(Math.PI * 0.5);
  for (const [hIdx, hx] of [[1, -L.baseW * 0.28], [2, L.baseW * 0.28]]) {
    const leaf = makeMesh(`magbox_rear_hinge_leaf_${hIdx}`, hingeLeafGeo, matHardware);
    leaf.position.set(hx, L.lidHingeY - 0.026 * S, L.lidHingeZ - 0.005 * S);
    animGroup.add(leaf);

    const pin = makeMesh(`magbox_rear_hinge_pin_${hIdx}`, hingePinGeo, matTrim);
    pin.position.set(hx, L.lidHingeY, L.lidHingeZ - 0.008 * S);
    animGroup.add(pin);
  }
  hingeLeafGeo.dispose();
  hingePinGeo.dispose();

  // Front twin latch strike-plates + central status LED indicator bezel
  const strikeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.036 * S, 0.016 * S, 0.005 * S, 1, 2.8));
  for (const [lIdx, lx] of [[1, -L.baseW * 0.28], [2, L.baseW * 0.28]]) {
    const strike = makeMesh(`magbox_latch_strike_${lIdx}`, strikeGeo, matHardware);
    strike.position.set(lx, L.lidHingeY - 0.026 * S, L.baseD * 0.5 + 0.008 * S);
    animGroup.add(strike);
  }
  strikeGeo.dispose();

  const ledBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.024 * S, 0.016 * S, 0.005 * S, 1, 2.6));
  const ledBezel = markNamedPart(makeMesh('magbox_status_bezel', ledBezelGeo, matTrim));
  ledBezel.position.set(0, L.lidHingeY - 0.026 * S, L.baseD * 0.5 + 0.008 * S);
  animGroup.add(ledBezel);
  ledBezelGeo.dispose();

  const ledLensGeo = makeRoundedBox(0.034 * S, 0.010 * S, 0.012 * S, 0.003 * S, 1, 2.4);
  const ledLens = markNamedPart(makeMesh('magbox_status_led', ledLensGeo, matLed, false));
  ledLens.position.set(0, L.lidHingeY - 0.026 * S, L.baseD * 0.5 + 0.014 * S);
  animGroup.add(ledLens);
  ledLensGeo.dispose();

  // Front military stencil decal (unobstructed between front ribs)
  const matFrontStencil = makeCanvasDecal('mat_magbox_front_stencil', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = 'rgba(242, 224, 154, 0.85)';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);

    // Hazard stripe bar at bottom
    ctx2d.save();
    ctx2d.beginPath();
    ctx2d.rect(16, h - 42, w - 32, 24);
    ctx2d.clip();
    ctx2d.fillStyle = '#E5B238';
    ctx2d.fillRect(16, h - 42, w - 32, 24);
    ctx2d.fillStyle = '#1E2228';
    for (let sx = -40; sx < w + 40; sx += 36) {
      ctx2d.beginPath();
      ctx2d.moveTo(sx, h - 18);
      ctx2d.lineTo(sx + 18, h - 18);
      ctx2d.lineTo(sx + 32, h - 42);
      ctx2d.lineTo(sx + 14, h - 42);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.restore();

    ctx2d.fillStyle = '#F5E7B8';
    ctx2d.font = 'bold 52px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('5.56 MAG BOX', w * 0.5, h * 0.36, w - 48);

    ctx2d.font = 'bold 26px monospace';
    ctx2d.fillStyle = 'rgba(245, 231, 184, 0.88)';
    ctx2d.fillText('LOT 04 // TACTICAL SUPPLY', w * 0.5, h * 0.64, w - 48);
  }, { width: 512, height: 256, roughness: 0.62, metalness: 0.08 });

  mountSurfaceDecal('magbox_front_stencil', baseMesh, matFrontStencil, [L.baseW * 0.68, L.baseH * 0.48], {
    face: '+z',
    offsetUV: [0, -0.008 * S],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  // 2. Interior EVA Foam Tray & Racked Curved Rifle Magazines
  const foamGeo = makeRoundedBox(L.innerW - 0.008 * S, L.foamH, L.innerD - 0.008 * S, 0.005 * S, 1, 2.8);
  const foamMesh = markNamedPart(makeMesh('magbox_foam_tray', foamGeo, matFoam));
  foamMesh.position.set(0, L.cavityFloorY + L.foamH * 0.5 + 0.002 * S, 0);
  animGroup.add(foamMesh);
  foamGeo.dispose();

  if (L.magCount > 0) {
    const dividerGeo = makeRoundedBox(L.innerW - 0.012 * S, 0.085 * S, 0.012 * S, 0.003 * S, 1, 2.8);
    const divider = markNamedPart(makeMesh('magbox_center_divider', dividerGeo, matFoam));
    divider.position.set(0, L.cavityFloorY + L.foamH + 0.042 * S, 0);
    animGroup.add(divider);
    dividerGeo.dispose();

    const rows = L.magCount >= 4 ? 2 : 1;
    const cols = Math.ceil(L.magCount / rows);
    const magThickX = Math.min(0.030 * S, (L.innerW - 0.036 * S) / Math.max(cols, 1) * 0.52);
    const magDepthZ = Math.min(0.082 * S, (L.innerD * 0.5 - 0.024 * S) * 0.86);
    const magHeightY = L.recessD - L.foamH - 0.020 * S;

    // Stylized curved banana magazine profile in YZ plane (extruded along X)
    const halfD = magDepthZ * 0.5;
    const magPts = [
      [-halfD * 0.92, 0],
      [halfD * 0.92, 0],
      [halfD * 1.05, magHeightY * 0.48],
      [halfD * 0.84, magHeightY],
      [-halfD * 0.86, magHeightY],
      [-halfD * 0.72, magHeightY * 0.48]
    ];
    const magBodyGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(magPts, magThickX, 0.0035 * S, {
      axis: 'x',
      cornerRadius: 0.004 * S,
      bevelSegments: 1
    }));
    const magPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(magThickX + 0.008 * S, 0.016 * S, magDepthZ + 0.010 * S, 0.004 * S, 1, 2.6));
    const rRound = Math.min(0.0055 * S, magThickX * 0.28);
    const roundGeo = new THREE.CylinderGeometry(rRound * 0.72, rRound, magDepthZ * 0.68, 8);
    roundGeo.rotateX(Math.PI * 0.5);

    const usableW = L.innerW - 0.044 * S;
    const colStep = cols > 1 ? usableW / cols : 0;
    const startX = cols > 1 ? -usableW * 0.5 + colStep * 0.5 : 0;
    const rowOffsetsZ = rows === 2 ? [-L.innerD * 0.25, L.innerD * 0.25] : [0];

    let placed = 0;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        if (placed >= L.magCount) break;
        placed += 1;
        const mx = startX + c * colStep;
        const mz = rowOffsetsZ[r];
        const my = L.cavityFloorY + L.foamH;
        const microTilt = (rand() - 0.5) * 0.035;

        const magBody = makeMesh(`mag_unit_${placed}`, magBodyGeo, matMag);
        magBody.position.set(mx, my, mz);
        magBody.rotation.z = microTilt;
        animGroup.add(magBody);

        const magPlate = makeMesh(`mag_floorplate_${placed}`, magPlateGeo, matTrim);
        magPlate.position.set(mx, my + 0.008 * S, mz);
        magPlate.rotation.z = microTilt;
        animGroup.add(magPlate);

        const brassRound = makeMesh(`mag_top_round_${placed}`, roundGeo, matBrass);
        brassRound.position.set(mx, my + magHeightY + rRound * 0.35, mz);
        animGroup.add(brassRound);
      }
    }
    magBodyGeo.dispose();
    magPlateGeo.dispose();
    roundGeo.dispose();
  }

  // 3. Hinged Hollow Lid Assembly (Zeroed Rest Pose)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-108, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.55, 0, 0] });

  const lidW = L.baseW + L.lidOverhang;
  const lidD = L.baseD + L.lidOverhang;
  const lidGeo = makeRecessedPanel(lidW, L.lidH, lidD, 0.026 * S, L.lidH * 0.58, 0.011 * S, { upAxis: '-y' });
  const lidMesh = markNamedPart(makeMesh('magbox_lid', lidGeo, matBody));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Lid stacking rails (left & right on top deck)
  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.014 * S, lidD * 0.72, 0.005 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const rail = makeMesh(`magbox_lid_rail_${sx > 0 ? 'l' : 'r'}`, railGeo, matTrim);
    rail.position.set(sx * (lidW * 0.38), L.lidH + 0.005 * S, L.baseD * 0.5);
    lidOffset.add(rail);
  }
  railGeo.dispose();

  // Lid top carry handle (offset slightly aft so front deck is clear for top stencil)
  const topHandleZ = L.baseD * 0.34;
  const topHandleHalfW = 0.088 * S;
  const saddleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.016 * S, 0.028 * S, 0.004 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const saddle = makeMesh(`magbox_top_handle_saddle_${sx > 0 ? 'l' : 'r'}`, saddleGeo, matHardware);
    saddle.position.set(sx * topHandleHalfW, L.lidH + 0.006 * S, topHandleZ);
    lidOffset.add(saddle);
  }
  saddleGeo.dispose();

  const topBailPts = [
    [-topHandleHalfW, L.lidH + 0.010 * S, topHandleZ],
    [-topHandleHalfW * 0.92, L.lidH + 0.032 * S, topHandleZ],
    [-topHandleHalfW * 0.60, L.lidH + 0.040 * S, topHandleZ],
    [topHandleHalfW * 0.60, L.lidH + 0.040 * S, topHandleZ],
    [topHandleHalfW * 0.92, L.lidH + 0.032 * S, topHandleZ],
    [topHandleHalfW, L.lidH + 0.010 * S, topHandleZ]
  ];
  const topBailGeo = makeTaperedTube(topBailPts, 0.0085 * S, 14, 8, { capEnds: true });
  const topBail = markNamedPart(makeMesh('magbox_top_handle', topBailGeo, matTrim));
  lidOffset.add(topBail);
  topBailGeo.dispose();

  // Lid front twin cam-over draw latches (swing up with lid)
  const latchBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.072 * S, 0.020 * S, 0.005 * S, 1, 2.8));
  const latchTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.018 * S, 0.024 * S, 0.004 * S, 1, 2.6));
  for (const [lIdx, lx] of [[1, -L.baseW * 0.28], [2, L.baseW * 0.28]]) {
    const latch = markNamedPart(makeMesh(`magbox_lid_latch_${lIdx}`, latchBodyGeo, matHardware));
    latch.position.set(lx, 0.014 * S, L.baseD + L.lidOverhang * 0.5 + 0.006 * S);
    lidOffset.add(latch);

    const tab = makeMesh(`magbox_lid_latch_tab_${lIdx}`, latchTabGeo, matTrim);
    tab.position.set(lx, -0.022 * S, L.baseD + L.lidOverhang * 0.5 + 0.012 * S);
    lidOffset.add(tab);
  }
  latchBodyGeo.dispose();
  latchTabGeo.dispose();

  // Top-lid tactical stencil decal (forward flat deck, unobstructed by handle or rails)
  const matTopStencil = makeCanvasDecal('mat_magbox_top_stencil', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = 'rgba(245, 231, 184, 0.80)';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);

    ctx2d.fillStyle = '#F5E7B8';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('MAGS // THIS SIDE UP', w * 0.5, h * 0.42, w - 32);

    ctx2d.fillStyle = '#E5B238';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillText('>> KEEP DRY <<', w * 0.5, h * 0.74, w - 32);
  }, { width: 256, height: 128, roughness: 0.62, metalness: 0.08 });

  mountSurfaceDecal('magbox_top_stencil', lidMesh, matTopStencil, [lidW * 0.52, lidD * 0.28], {
    face: '+y',
    offsetUV: [0, -lidD * 0.22],
    surfaceOffset: 0.005 * S,
    parent: lidOffset
  });

  // 4. Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + L.foamH + 0.01 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-L.innerW * 0.28, L.cavityFloorY + L.foamH + 0.01 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', animGroup, [0, L.cavityFloorY + L.foamH + 0.01 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_3', animGroup, [L.innerW * 0.28, L.cavityFloorY + L.foamH + 0.01 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.014 * S, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_magbox_body',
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