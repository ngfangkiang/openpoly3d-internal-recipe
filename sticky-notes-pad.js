// Asset: sticky_notes_pad | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Stylized desktop sticky notes pad in a weighted tray with hinged peeling top sheet, handwritten decals, pen cradle & index flags.
export const meta = {
  id: 'sticky_notes_pad',
  name: 'Sticky Notes Pad',
  pack: 'ecommerce_product',
  archetype: 'web3d_showcase',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.62,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['web3d_showcase', 'placeable_desk', 'peelable_note', 'customizable_colorway'],
  sceneTags: ['stationery', 'sticky_notes', 'office', 'desk', 'product', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Above the sticky notes pad for floating product callouts or UI tags',
    top_stack: 'Center of the hinged top sticky note surface for small desk accents'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'canary_classic',
      options: ['canary_classic', 'pastel_mint', 'coral_studio']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    padThickness: {
      type: 'number',
      group: 'proportion',
      default: 0.24,
      min: 0.14,
      max: 0.36,
      step: 0.02
    },
    hasPenAndFlags: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    peelAmount: {
      type: 'number',
      group: 'state',
      default: 0.35,
      min: 0.0,
      max: 1.0,
      step: 0.05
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
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Canary Classic Desk Pad',
      values: { colorway: 'canary_classic', accentColor: '', padThickness: 0.24, hasPenAndFlags: true, peelAmount: 0.35, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Slim Mint Refill Pad',
      values: { colorway: 'pastel_mint', accentColor: '', padThickness: 0.14, hasPenAndFlags: false, peelAmount: 0.10, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Tall Coral Studio Cube',
      values: { colorway: 'coral_studio', accentColor: '', padThickness: 0.36, hasPenAndFlags: true, peelAmount: 0.75, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Late Night Desk Glow',
      values: { colorway: 'canary_classic', accentColor: '#00E5FF', padThickness: 0.26, hasPenAndFlags: true, peelAmount: 0.45, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Minimalist Mint Block',
      values: { colorway: 'pastel_mint', accentColor: '#FF9E2C', padThickness: 0.30, hasPenAndFlags: false, peelAmount: 0.60, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'desktop_tape_dispenser',
    'stylized_pen_cup_organizer',
    'ceramic_desk_coffee_mug',
    'minimalist_desk_calendar'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['canary_classic', 'pastel_mint', 'coral_studio'], 'canary_classic');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const padThickness = clamp(options.padThickness, 0.14, 0.36, 0.24);
  const hasPenAndFlags = options.hasPenAndFlags !== undefined ? Boolean(options.hasPenAndFlags) : true;
  const peelAmount = clamp(options.peelAmount, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, padThickness, hasPenAndFlags, peelAmount, nightMode, scale: S
  });

  const PALETTES = {
    canary_classic: {
      paper: '#FFE566', paperMid: '#F7D547', paperDeep: '#E8C234',
      tray: '#7D5434', metal: '#D4A24C', rubber: '#2C313A',
      pen: '#2F6FD6', ink: '#2B3548', glow: '#FF9E2C',
      flags: ['#FF5C7A', '#3FD1A5', '#52A8FF', '#FFAE42']
    },
    pastel_mint: {
      paper: '#B8F2D6', paperMid: '#9CE4C2', paperDeep: '#82D1AC',
      tray: '#3A4352', metal: '#C2CDD8', rubber: '#222730',
      pen: '#FF6B7B', ink: '#24343B', glow: '#00E5FF',
      flags: ['#FFE066', '#FF7A90', '#7AB8FF', '#C49BFF']
    },
    coral_studio: {
      paper: '#FFAD9B', paperMid: '#F59682', paperDeep: '#E3816D',
      tray: '#4B362E', metal: '#E0B25A', rubber: '#292526',
      pen: '#2D8A68', ink: '#3B2624', glow: '#FF6B9A',
      flags: ['#FFE259', '#6CE5B1', '#64B5F6', '#D49BFF']
    }
  };
  const pal = PALETTES[colorway] || PALETTES.canary_classic;
  const glowHex = resolveHex(accentColor, pal.glow);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const footH = 0.028 * S;
  const trayW = 0.88 * S;
  const trayH = 0.145 * S;
  const trayD = 0.88 * S;
  const trayWall = 0.056 * S;
  const trayRecess = 0.095 * S;
  const cavityFloorY = footH + trayH - trayRecess;
  const padW = 0.72 * S;
  const padD = 0.72 * S;
  const padH = padThickness * S;
  const tierH = 0.014 * S;
  const sheetThick = 0.009 * S;
  const coreH = Math.max(0.06 * S, padH - tierH * 3 - sheetThick * 2);
  const stackTopY = cavityFloorY + coreH + tierH * 3 + sheetThick;
  const hingeZ = -padD * 0.5 + 0.018 * S;
  const cradleW = 0.15 * S;
  const cradleX = trayW * 0.5 + cradleW * 0.5 - 0.016 * S;

  const L = strictLayout({
    S, footH, trayW, trayH, trayD, trayWall, trayRecess, cavityFloorY,
    padW, padD, padH, tierH, sheetThick, coreH, stackTopY, hingeZ,
    cradleW, cradleX, hasPenAndFlags
  });

  const matPaper = makeMat('mat_note_paper', 'primary_surface', {
    color: pal.paper, roughness: 0.66, metalness: 0.01
  });
  const matPaperMid = makeMat('mat_note_paper_mid', 'primary_surface', {
    color: pal.paperMid, roughness: 0.68, metalness: 0.01
  });
  const matPaperDeep = makeMat('mat_note_paper_deep', 'primary_surface', {
    color: pal.paperDeep, roughness: 0.70, metalness: 0.01
  });
  const matTray = makeMat('mat_note_tray', 'wood_natural', {
    color: pal.tray, roughness: 0.72, metalness: 0.04
  });
  const matMetal = makeMat('mat_note_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_note_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matPen = makeMat('mat_note_pen', 'cloth_accent', {
    color: pal.pen, roughness: 0.34, metalness: 0.08, hdrClearcoat: 0.55
  });
  const matGlue = makeMat('mat_note_glue', 'secondary_trim', {
    color: '#F5EFE2', roughness: 0.36, metalness: 0.04
  });
  const matGlow = makeMat('mat_note_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.40 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });

  const flagMats = pal.flags.map((hex, i) =>
    makeMat(`mat_note_flag_${i + 1}`, 'cloth_accent', {
      color: hex, roughness: 0.42, metalness: 0.02
    })
  );

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.canary_classic;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_note_paper) matByName.mat_note_paper.color.set(p.paper);
    if (matByName.mat_note_paper_mid) matByName.mat_note_paper_mid.color.set(p.paperMid);
    if (matByName.mat_note_paper_deep) matByName.mat_note_paper_deep.color.set(p.paperDeep);
    if (matByName.mat_note_tray) matByName.mat_note_tray.color.set(p.tray);
    if (matByName.mat_note_metal) matByName.mat_note_metal.color.set(p.metal);
    if (matByName.mat_note_rubber) matByName.mat_note_rubber.color.set(p.rubber);
    if (matByName.mat_note_pen) matByName.mat_note_pen.color.set(p.pen);
    for (let i = 0; i < 4; i++) {
      const fm = matByName[`mat_note_flag_${i + 1}`];
      if (fm && p.flags[i]) fm.color.set(p.flags[i]);
    }
    if (matByName.mat_note_glow) {
      matByName.mat_note_glow.color.set(g);
      setDayEmissive(matByName.mat_note_glow, g, 0.16);
      setNightEmissive(matByName.mat_note_glow, g, 1.40);
    }
  });

  // 1. Weighted Desk Tray Base + Silicone Feet + Front/Rear Hardware
  const trayGeo = makeRecessedPanel(L.trayW, L.trayH, L.trayD, L.trayWall, L.trayRecess, 0.016 * S, { upAxis: '+y' });
  const trayMesh = markNamedPart(makeMesh('note_tray_base', trayGeo, matTray));
  trayMesh.position.set(0, L.footH + L.trayH * 0.5, 0);
  animGroup.add(trayMesh);
  trayGeo.dispose();

  const footGeo = makeRoundedBox(0.12 * S, L.footH + 0.010 * S, 0.12 * S, 0.012 * S, 2, roleProfile.smoothness);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`note_tray_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.trayW * 0.5 - 0.10 * S), (L.footH + 0.010 * S) * 0.5, sz * (L.trayD * 0.5 - 0.10 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const frontPlate = markNamedPart(makeMesh('note_tray_front_plate', bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.072 * S, 0.024 * S, 0.008 * S, 2, 2.6)), matMetal));
  mountOnBounds(frontPlate, trayMesh, '+z', 0.008 * S, [0, 0.010 * S, 0], animGroup);

  const matBrandPlaque = makeCanvasDecal('mat_note_brand_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E232B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.metal;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = pal.paper;
    ctx2d.fillRect(28, h * 0.28, 38, 38);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('MEMO PAD', 84, h * 0.52, w - 104);
  }, { width: 384, height: 96, roughness: 0.30, metalness: 0.25 });
  mountSurfaceDecal('note_tray_brand_decal', frontPlate, matBrandPlaque, [0.30 * S, 0.052 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const ledStrip = markNamedPart(makeMesh('note_tray_led_strip', makeRoundedBox(L.trayW * 0.62, 0.014 * S, 0.016 * S, 0.005 * S, 1, 2.5), matGlow, false));
  ledStrip.position.set(0, L.footH + 0.024 * S, L.trayD * 0.5 + 0.004 * S);
  animGroup.add(ledStrip);

  const rearBar = markNamedPart(makeMesh('note_tray_rear_bar', bakeConvexEdgeHighlight(makeRoundedBox(L.trayW * 0.66, 0.054 * S, 0.026 * S, 0.008 * S, 2, 2.6)), matMetal));
  mountOnBounds(rearBar, trayMesh, '-z', 0.008 * S, [0, 0, 0], animGroup);

  const rearBumpGeo = makeRoundedBox(0.058 * S, 0.088 * S, 0.032 * S, 0.010 * S, 2, 2.5);
  for (const sx of [-1, 1]) {
    const bump = makeMesh(`note_tray_rear_bumper_${sx > 0 ? 'l' : 'r'}`, rearBumpGeo, matRubber);
    bump.position.set(sx * (L.trayW * 0.5 - 0.048 * S), L.footH + L.trayH * 0.52, -L.trayD * 0.5 - 0.006 * S);
    animGroup.add(bump);
  }
  rearBumpGeo.dispose();

  // 2. Layered Sticky Note Paper Stack (Core + 3 Staggered Tiers + Under-Sheet + Adhesive Spine)
  const coreMesh = markNamedPart(makeMesh('note_stack_core', makeRoundedBox(L.padW, L.coreH, L.padD, 0.008 * S, 2, 2.5), matPaperDeep));
  coreMesh.position.set(0, L.cavityFloorY + L.coreH * 0.5, 0);
  animGroup.add(coreMesh);

  const tierMats = [matPaperMid, matPaper, matPaperMid];
  for (let i = 0; i < 3; i++) {
    const tW = L.padW - (i === 1 ? 0.004 * S : 0);
    const tD = L.padD - (i === 1 ? 0.004 * S : 0);
    const tierMesh = makeMesh(`note_stack_tier_${i + 1}`, makeRoundedBox(tW, L.tierH, tD, 0.004 * S, 1, 2.5), tierMats[i]);
    const jitterX = (rand() - 0.5) * 0.007 * S;
    const jitterZ = (rand() - 0.5) * 0.007 * S;
    const jitterYaw = (rand() - 0.5) * 0.026;
    tierMesh.position.set(jitterX, L.cavityFloorY + L.coreH + L.tierH * (i + 0.5), jitterZ);
    tierMesh.rotation.y = jitterYaw;
    animGroup.add(tierMesh);
  }

  const underSheet = markNamedPart(makeMesh('note_sheet_under', makeRoundedBox(L.padW, L.sheetThick, L.padD, 0.003 * S, 1, 2.5), matPaper));
  underSheet.position.set(0, L.stackTopY - L.sheetThick * 0.5, 0);
  animGroup.add(underSheet);

  const matUnderDecal = makeCanvasDecal('mat_note_under_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = 'rgba(43, 53, 72, 0.22)';
    ctx2d.lineWidth = 3;
    for (let ly = 110; ly <= h - 70; ly += 68) {
      ctx2d.beginPath();
      ctx2d.moveTo(48, ly);
      ctx2d.lineTo(w - 48, ly);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = pal.ink;
    ctx2d.globalAlpha = 0.72;
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('NEXT UP:', 54, 72, w - 108);
    ctx2d.font = '28px sans-serif';
    ctx2d.fillText('- Prep sprint demo', 54, 152, w - 108);
    ctx2d.fillText('- Send design specs', 54, 220, w - 108);
    ctx2d.globalAlpha = 1.0;
  }, { width: 512, height: 512, roughness: 0.65, metalness: 0.0 });
  mountSurfaceDecal('note_under_writing', underSheet, matUnderDecal, [L.padW * 0.88, L.padD * 0.86], {
    face: '+y', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const spineH = L.padH * 0.92;
  const glueSpine = makeMesh('note_adhesive_spine', makeRoundedBox(L.padW * 0.96, spineH, 0.014 * S, 0.004 * S, 1, 2.5), matGlue);
  glueSpine.position.set(0, L.cavityFloorY + spineH * 0.5, -L.padD * 0.5 - 0.003 * S);
  animGroup.add(glueSpine);

  // 3. Hinged Peeling Top Sticky Note Sheet + Handwritten Checklist Decal + Curled Corner Tab
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.stackTopY + 0.001 * S, L.hingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-80, 0] },
    defaultOpenRatio: peelAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-peelAmount * 0.82, 0, 0] });

  const topSheet = markNamedPart(makeMesh('note_top_sheet', makeRoundedBox(L.padW, L.sheetThick, L.padD, 0.003 * S, 2, 2.6), matPaper));
  topSheet.position.set(0, L.sheetThick * 0.5, L.padD * 0.5 - 0.018 * S);
  lidOffset.add(topSheet);

  const cornerCurlPts = [
    [0, 0], [0.11 * S, 0], [0.11 * S, 0.11 * S]
  ];
  const cornerCurlGeo = makeBeveledExtrude(cornerCurlPts, 0.008 * S, 0.002 * S, { axis: 'y', cornerRadius: 0.006 * S, bevelSegments: 1 });
  const cornerCurl = makeMesh('note_top_corner_fold', cornerCurlGeo, matPaperMid);
  cornerCurl.position.set(L.padW * 0.5 - 0.11 * S, L.sheetThick + 0.004 * S, L.padD - 0.018 * S - 0.11 * S);
  cornerCurl.rotation.set(-0.18, 0, 0.16);
  lidOffset.add(cornerCurl);
  cornerCurlGeo.dispose();

  const matTopDecal = makeCanvasDecal('mat_note_top_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = 'rgba(255, 255, 255, 0.24)';
    ctx2d.fillRect(0, 0, w, 78);
    ctx2d.fillStyle = pal.pen;
    ctx2d.fillRect(46, 56, w * 0.44, 14);
    ctx2d.fillStyle = pal.ink;
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('TO-DO TODAY', 46, 44, w - 92);

    const items = ['Finalize 3D prop', 'Review colorways', 'Ship release v1.0', 'Coffee break!'];
    ctx2d.font = '32px sans-serif';
    for (let idx = 0; idx < items.length; idx++) {
      const y = 148 + idx * 82;
      ctx2d.strokeStyle = pal.ink;
      ctx2d.lineWidth = 5;
      ctx2d.strokeRect(48, y - 18, 34, 34);
      if (idx < 2) {
        ctx2d.strokeStyle = pal.pen;
        ctx2d.lineWidth = 7;
        ctx2d.beginPath();
        ctx2d.moveTo(54, y);
        ctx2d.lineTo(64, y + 10);
        ctx2d.lineTo(80, y - 12);
        ctx2d.stroke();
      }
      ctx2d.fillStyle = pal.ink;
      ctx2d.fillText(items[idx], 102, y, w - 144);
    }
  }, { width: 512, height: 512, roughness: 0.62, metalness: 0.0 });
  mountSurfaceDecal('note_top_handwriting', topSheet, matTopDecal, [L.padW * 0.88, L.padD * 0.86], {
    face: '+y', surfaceOffset: 0.0045 * S, parent: lidOffset
  });

  // 4. Optional Structure: Side Pen Cradle + Chunky Gel Pen + Index Flags + Mini Binder Clip
  if (L.hasPenAndFlags) {
    const cradleGeo = makeRecessedPanel(L.cradleW, L.trayH * 0.84, L.trayD * 0.88, 0.024 * S, L.trayH * 0.48, 0.010 * S, { upAxis: '+y' });
    const cradleMesh = markNamedPart(makeMesh('note_pen_cradle', cradleGeo, matTray));
    cradleMesh.position.set(L.cradleX, L.footH + L.trayH * 0.42, 0);
    animGroup.add(cradleMesh);
    cradleGeo.dispose();

    const penY = L.footH + L.trayH * 0.56;
    const penZ = -0.02 * S;
    const penBarrelGeo = makeLatheProfile([
      [0, -0.34 * S], [0.022 * S, -0.34 * S], [0.028 * S, -0.26 * S],
      [0.032 * S, 0.16 * S], [0.024 * S, 0.24 * S], [0, 0.24 * S]
    ], 14);
    const penBarrel = markNamedPart(makeMesh('desk_pen_barrel', penBarrelGeo, matPen));
    penBarrel.rotation.x = Math.PI * 0.5;
    penBarrel.position.set(L.cradleX, penY, penZ);
    animGroup.add(penBarrel);
    penBarrelGeo.dispose();

    const penGripGeo = makeLatheProfile([
      [0, 0.02 * S], [0.034 * S, 0.02 * S], [0.034 * S, 0.17 * S], [0, 0.17 * S]
    ], 14);
    const penGrip = makeMesh('desk_pen_grip', penGripGeo, matRubber);
    penGrip.rotation.x = Math.PI * 0.5;
    penGrip.position.set(L.cradleX, penY, penZ);
    animGroup.add(penGrip);
    penGripGeo.dispose();

    const penTipGeo = makeLatheProfile([
      [0, 0.22 * S], [0.024 * S, 0.22 * S], [0.008 * S, 0.34 * S], [0, 0.35 * S]
    ], 12);
    const penTip = makeMesh('desk_pen_tip', penTipGeo, matMetal);
    penTip.rotation.x = Math.PI * 0.5;
    penTip.position.set(L.cradleX, penY, penZ);
    animGroup.add(penTip);
    penTipGeo.dispose();

    const penClickGeo = makeLatheProfile([
      [0, -0.39 * S], [0.017 * S, -0.39 * S], [0.019 * S, -0.33 * S], [0, -0.33 * S]
    ], 12);
    const penClicker = makeMesh('desk_pen_clicker', penClickGeo, matMetal);
    penClicker.rotation.x = Math.PI * 0.5;
    penClicker.position.set(L.cradleX, penY, penZ);
    animGroup.add(penClicker);
    penClickGeo.dispose();

    const penClip = makeMesh('desk_pen_clip', bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.018 * S, 0.18 * S, 0.004 * S, 1, 2.5)), matMetal);
    penClip.position.set(L.cradleX, penY + 0.034 * S, penZ - 0.18 * S);
    animGroup.add(penClip);

    const flagPts = [
      [-0.08 * S, -0.042 * S], [0.06 * S, -0.042 * S],
      [0.095 * S, 0], [0.06 * S, 0.042 * S], [-0.08 * S, 0.042 * S]
    ];
    const flagGeo = makeBeveledExtrude(flagPts, 0.006 * S, 0.0015 * S, { axis: 'y', cornerRadius: 0.006 * S, bevelSegments: 1 });
    for (let fi = 0; fi < 4; fi++) {
      const fMesh = makeMesh(`note_index_flag_${fi + 1}`, flagGeo, flagMats[fi]);
      const fz = -L.padD * 0.30 + fi * (L.padD * 0.20);
      const fy = L.cavityFloorY + L.coreH * 0.62 + fi * (L.tierH * 0.95);
      fMesh.position.set(-L.padW * 0.5 - 0.048 * S, Math.min(fy, L.stackTopY - 0.016 * S), fz);
      fMesh.rotation.y = Math.PI + (rand() - 0.5) * 0.06;
      animGroup.add(fMesh);
    }
    flagGeo.dispose();

    const clipX = -L.trayW * 0.34;
    const clipY = L.footH + L.trayH + 0.018 * S;
    const clipZ = -L.trayD * 0.5 + 0.028 * S;
    const clipBody = markNamedPart(makeMesh('note_binder_clip_body', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.056 * S, 0.058 * S, 0.008 * S, 2, 2.4, 0.72)), matRubber));
    clipBody.position.set(clipX, clipY, clipZ);
    animGroup.add(clipBody);

    const wirePtsA = [
      [-0.032 * S, 0.018 * S, 0.012 * S], [-0.042 * S, 0.072 * S, 0.028 * S],
      [0, 0.088 * S, 0.036 * S], [0.042 * S, 0.072 * S, 0.028 * S], [0.032 * S, 0.018 * S, 0.012 * S]
    ];
    const wireGeoA = makeTaperedTube(wirePtsA, 0.0055 * S, 10, 6);
    const clipWireF = makeMesh('note_binder_wire_f', wireGeoA, matMetal);
    clipWireF.position.set(clipX, clipY, clipZ);
    const clipWireB = makeMesh('note_binder_wire_b', wireGeoA, matMetal);
    clipWireB.position.set(clipX, clipY, clipZ);
    clipWireB.rotation.y = Math.PI;
    animGroup.add(clipWireF, clipWireB);
    wireGeoA.dispose();
  }

  addSocket('label_anchor', animGroup, [0, L.stackTopY + 0.24 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.sheetThick + 0.006 * S, L.padD * 0.5 - 0.018 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_sticky_notes_pad',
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