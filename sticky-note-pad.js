// Asset: sticky_note_pad | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Commercial desktop sticky note pad dispenser with curled handwritten top sheet, layered stack, and optional pen + index flags.

export const meta = {
  id: 'sticky_note_pad',
  name: 'Sticky Note Pad',
  pack: 'ecommerce_product',
  archetype: 'web3d_showcase',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.65,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['web3d_showcase', 'desk_stationery', 'customizable_colorway'],
  sceneTags: ['sticky_note', 'stationery', 'office', 'desk', 'product', 'ecommerce', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Above top sheet for floating UI callout or reminder badge',
    top_stack: 'Top center of note pad for stacking small desk props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'canary_classic',
      options: ['canary_classic', 'pastel_studio', 'midnight_neon']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    padThickness: {
      type: 'number',
      group: 'proportion',
      default: 0.26,
      min: 0.16,
      max: 0.40,
      step: 0.04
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
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Canary Desk Pad',
      values: { colorway: 'canary_classic', accentColor: '', padThickness: 0.26, hasPenAndFlags: true, peelAmount: 0.35, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Slim Minimal Pastel Pad',
      values: { colorway: 'pastel_studio', accentColor: '', padThickness: 0.16, hasPenAndFlags: false, peelAmount: 0.1, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Tall Executive Note Cube',
      values: { colorway: 'canary_classic', accentColor: '', padThickness: 0.40, hasPenAndFlags: true, peelAmount: 0.75, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Midnight Studio Glow',
      values: { colorway: 'midnight_neon', accentColor: '#00E5FF', padThickness: 0.28, hasPenAndFlags: true, peelAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Clean Square Pastel Block',
      values: { colorway: 'pastel_studio', accentColor: '#FF3B6B', padThickness: 0.32, hasPenAndFlags: false, peelAmount: 0.2, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'desktop_tape_dispenser',
    'brass_fountain_pen_stand',
    'mini_desk_calendar',
    'acrylic_paperclip_tray'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeSubdividedSheet,
    makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['canary_classic', 'pastel_studio', 'midnight_neon'], 'canary_classic');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const padThickness = clamp(options.padThickness, 0.16, 0.40, 0.26);
  const hasPenAndFlags = options.hasPenAndFlags !== undefined ? Boolean(options.hasPenAndFlags) : true;
  const peelAmount = clamp(options.peelAmount, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, padThickness, hasPenAndFlags, peelAmount, nightMode, scale: S
  });

  const PALETTES = {
    canary_classic: {
      paper: '#FFE866', paperEdge: '#E8CC42', paperLine: '#D6B838', ink: '#2B3A55',
      tray: '#DCE4EC', rubber: '#2E343E', metal: '#D4A24C', pen: '#2F6FD6',
      glow: '#FF9E2C', flags: ['#FF5C77', '#38BDF8', '#4ADE80']
    },
    pastel_studio: {
      paper: '#FFD6E0', paperEdge: '#E8B4C2', paperLine: '#D9A0B0', ink: '#3B2F4A',
      tray: '#F2ECE4', rubber: '#4A4652', metal: '#C4CDD8', pen: '#3B8C5A',
      glow: '#FF3B6B', flags: ['#FBBF24', '#60A5FA', '#A78BFA']
    },
    midnight_neon: {
      paper: '#B8F752', paperEdge: '#95D638', paperLine: '#7BB828', ink: '#182230',
      tray: '#2A303B', rubber: '#181C24', metal: '#9AA8B8', pen: '#C93B4B',
      glow: '#00E5FF', flags: ['#FF3B6B', '#00E5FF', '#FFB800']
    }
  };
  const pal = PALETTES[colorway] || PALETTES.canary_classic;
  const glowHex = resolveHex(accentColor, pal.glow);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const trayW = (hasPenAndFlags ? 1.06 : 0.84) * S;
  const trayD = 0.84 * S;
  const trayH = 0.14 * S;
  const footH = 0.028 * S;
  const trayCenterY = footH + trayH * 0.5 - 0.006 * S;
  const trayTopY = trayCenterY + trayH * 0.5;
  const cavityFloorY = trayTopY - trayH * 0.58;
  const noteW = 0.66 * S;
  const noteD = 0.66 * S;
  const noteH = padThickness * S;
  const noteX = hasPenAndFlags ? -0.11 * S : 0;
  const backingH = 0.018 * S;
  const noteBaseY = cavityFloorY + backingH - 0.004 * S;
  const noteTopY = noteBaseY + noteH;

  const L = strictLayout({
    S, trayW, trayD, trayH, footH, trayCenterY, trayTopY, cavityFloorY,
    noteW, noteD, noteH, noteX, backingH, noteBaseY, noteTopY,
    penX: 0.29 * S, flagX: 0.40 * S, hasPenAndFlags
  });

  const matPaper = makeMat('mat_note_paper', 'primary_surface', {
    color: pal.paper, roughness: 0.86, metalness: 0.0
  });
  const matPaperEdge = makeMat('mat_note_edge', 'secondary_trim', {
    color: pal.paperEdge, roughness: 0.88, metalness: 0.0
  });
  const matBacking = makeMat('mat_note_backing', 'wood_natural', {
    color: '#A6835C', roughness: 0.84, metalness: 0.0
  });
  const matTray = makeMat('mat_pad_tray', 'secondary_trim', {
    color: pal.tray, roughness: 0.28, metalness: 0.40, hdrMetalness: 0.80, hdrClearcoat: 0.45
  });
  const matRubber = makeMat('mat_pad_rubber', 'stone_mineral', {
    color: pal.rubber, roughness: 0.84, metalness: 0.02, microKind: 'rubber'
  });
  const matMetal = makeMat('mat_pad_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92
  });
  const matPenBody = makeMat('mat_pen_body', 'cloth_accent', {
    color: pal.pen, roughness: 0.34, metalness: 0.12, hdrClearcoat: 0.60
  });
  const matGlow = makeMat('mat_pad_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.25,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matTopSheetDecal = makeCanvasDecal('mat_note_top_sheet', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.paper;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = pal.paperEdge;
    ctx2d.fillRect(0, 0, w, h * 0.13);
    ctx2d.strokeStyle = pal.paperLine;
    ctx2d.lineWidth = 4;
    for (let i = 1; i <= 5; i++) {
      const ly = h * (0.24 + i * 0.13);
      ctx2d.beginPath();
      ctx2d.moveTo(44, ly);
      ctx2d.lineTo(w - 44, ly);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = pal.ink;
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.fillText('TO-DO LIST', 52, h * 0.22, w - 104);
    ctx2d.font = '600 30px sans-serif';
    ctx2d.fillText('[x] Ship 3D Asset', 56, h * 0.35, w - 112);
    ctx2d.fillText('[x] Polish Lighting', 56, h * 0.48, w - 112);
    ctx2d.fillText('[ ] Grab Coffee!', 56, h * 0.61, w - 112);
    ctx2d.strokeStyle = pal.ink;
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.80, h * 0.78, 34, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = pal.ink;
    ctx2d.fillText('*', w * 0.77, h * 0.81, 40);
  }, { width: 512, height: 512, roughness: 0.86, metalness: 0.0, transparent: false, doubleSide: true });

  const matPlaqueDecal = makeCanvasDecal('mat_pad_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#141922';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F8FAFC';
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('MEMO CUBE', w * 0.5, h * 0.5, w - 48);
  }, {
    width: 512, height: 128, roughness: 0.22, metalness: 0.15, transparent: false,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.canary_classic;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_note_paper) matByName.mat_note_paper.color.set(p.paper);
    if (matByName.mat_note_edge) matByName.mat_note_edge.color.set(p.paperEdge);
    if (matByName.mat_pad_tray) matByName.mat_pad_tray.color.set(p.tray);
    if (matByName.mat_pad_rubber) matByName.mat_pad_rubber.color.set(p.rubber);
    if (matByName.mat_pad_metal) matByName.mat_pad_metal.color.set(p.metal);
    if (matByName.mat_pen_body) matByName.mat_pen_body.color.set(p.pen);
    if (matByName.mat_pad_glow) {
      matByName.mat_pad_glow.color.set(g);
      setDayEmissive(matByName.mat_pad_glow, g, 0.25);
      setNightEmissive(matByName.mat_pad_glow, g, 1.45);
    }
    if (matByName.mat_pad_plaque_decal) {
      setDayEmissive(matByName.mat_pad_plaque_decal, g, 0.22);
      setNightEmissive(matByName.mat_pad_plaque_decal, g, 1.25);
    }
  });

  const trayGeo = makeRecessedPanel(L.trayW, L.trayH, L.trayD, 0.055 * S, L.trayH * 0.58, 0.016 * S, { upAxis: '+y' });
  const trayMesh = markNamedPart(makeMesh('pad_tray_body', trayGeo, matTray));
  trayMesh.position.set(0, L.trayCenterY, 0);
  animGroup.add(trayMesh);
  trayGeo.dispose();

  const footGeo = makeRoundedBox(0.11 * S, L.footH, 0.11 * S, 0.012 * S, 2, roleProfile.smoothness);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`pad_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.trayW * 0.5 - 0.095 * S), L.footH * 0.5, sz * (L.trayD * 0.5 - 0.095 * S));
      animGroup.add(foot);
    }
    const sideGrip = makeMesh(`pad_side_grip_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.018 * S, 0.052 * S, L.trayD * 0.46, 0.006 * S, 2, 2.5), matRubber);
    sideGrip.position.set(sx * (L.trayW * 0.5 + 0.004 * S), L.trayCenterY, 0);
    animGroup.add(sideGrip);
  }
  footGeo.dispose();

  const frontTrim = makeMesh('pad_front_lip_trim', bakeConvexEdgeHighlight(makeRoundedBox(L.trayW * 0.86, 0.018 * S, 0.022 * S, 0.006 * S, 2, 2.5)), matMetal);
  frontTrim.position.set(0, L.trayTopY - 0.010 * S, L.trayD * 0.5 - 0.014 * S);
  const ledStrip = makeMesh('pad_led_strip', makeRoundedBox(L.trayW * 0.72, 0.014 * S, 0.016 * S, 0.005 * S, 1, 2.4), matGlow, false);
  ledStrip.position.set(0, L.footH + 0.012 * S, L.trayD * 0.5 + 0.003 * S);
  animGroup.add(frontTrim, ledStrip);

  const plaqueBezel = markNamedPart(makeMesh('pad_front_plaque_bezel', bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.068 * S, 0.026 * S, 0.008 * S, 2, 2.5)), matMetal));
  mountOnBounds(plaqueBezel, trayMesh, '+z', 0.008 * S, [0, 0.004 * S, 0], animGroup);
  mountSurfaceDecal('pad_front_plaque_face', plaqueBezel, matPlaqueDecal, [0.28 * S, 0.048 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const rearPlate = markNamedPart(makeMesh('pad_rear_weight_plate', bakeConvexEdgeHighlight(makeRoundedBox(L.trayW * 0.62, L.trayH * 0.58, 0.018 * S, 0.006 * S, 2, 2.5)), matMetal));
  rearPlate.position.set(0, L.trayCenterY, -L.trayD * 0.5 - 0.005 * S);
  const rearVent = makeMesh('pad_rear_vent_recess', makeRecessedPanel(L.trayW * 0.36, L.trayH * 0.34, 0.022 * S, 0.014 * S, 0.012 * S, 0.004 * S), matRubber);
  rearVent.rotation.y = Math.PI;
  rearVent.position.set(0, L.trayCenterY, -L.trayD * 0.5 - 0.010 * S);
  animGroup.add(rearPlate, rearVent);

  const rivetGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
  for (const sx of [-1, 1]) {
    const rivet = makeMesh(`pad_rear_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matRubber);
    rivet.position.set(sx * (L.trayW * 0.25), L.trayCenterY, -L.trayD * 0.5 - 0.014 * S);
    animGroup.add(rivet);
  }
  rivetGeo.dispose();

  const backingCard = makeMesh('note_backing_card', makeRoundedBox(L.noteW + 0.010 * S, L.backingH, L.noteD + 0.010 * S, 0.005 * S, 1, 2.5), matBacking);
  backingCard.position.set(L.noteX, L.cavityFloorY + L.backingH * 0.5 - 0.004 * S, 0);
  const stackCore = markNamedPart(makeMesh('note_stack_core', makeRoundedBox(L.noteW, L.noteH, L.noteD, 0.010 * S, 2, 2.5), matPaper));
  stackCore.position.set(L.noteX, L.noteBaseY + L.noteH * 0.5, 0);
  animGroup.add(backingCard, stackCore);

  const bandGeo = makeRoundedBox(L.noteW + 0.008 * S, 0.006 * S, L.noteD + 0.008 * S, 0.002 * S, 1, 2.5);
  for (let i = 1; i <= 4; i++) {
    const band = makeMesh(`note_layer_band_${i}`, bandGeo, matPaperEdge);
    band.position.set(L.noteX, L.noteBaseY + L.noteH * (i / 5), 0);
    animGroup.add(band);
  }
  bandGeo.dispose();

  const looseSheet = makeMesh('note_loose_sheet', makeRoundedBox(L.noteW * 0.985, 0.009 * S, L.noteD * 0.985, 0.003 * S, 1, 2.5), matPaper);
  looseSheet.position.set(L.noteX + 0.006 * S, L.noteTopY + 0.004 * S, 0.006 * S);
  looseSheet.rotation.y = 0.055;
  const adhesiveStrip = makeMesh('note_adhesive_strip', makeRoundedBox(L.noteW * 0.94, 0.006 * S, 0.075 * S, 0.002 * S, 1, 2.4), matPaperEdge);
  adhesiveStrip.position.set(L.noteX, L.noteTopY + 0.008 * S, -L.noteD * 0.42);
  animGroup.add(looseSheet, adhesiveStrip);

  const sheetPivot = markNamedPart(mountPivotAtLocal('top_sheet_pivot', animGroup, [L.noteX, L.noteTopY + 0.011 * S, -L.noteD * 0.47], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-55, 0] },
    defaultOpenRatio: peelAmount
  }));
  const sheetOff = makeOffsetGroup(sheetPivot, 'top_sheet_peel_offset', { rot: [-peelAmount * 0.52, 0, 0] });
  const peelSheetGeo = makeSubdividedSheet(L.noteW * 0.98, L.noteD * 0.94, 0.009 * S, {
    segX: 10, segY: 12, curveZ: (0.032 + peelAmount * 0.095) * S, slopeZ: 0.0, centered: false
  });
  const peelSheet = markNamedPart(makeMesh('note_top_peel_sheet', peelSheetGeo, matTopSheetDecal));
  peelSheet.rotation.x = -Math.PI * 0.5;
  sheetOff.add(peelSheet);
  peelSheetGeo.dispose();

  if (L.hasPenAndFlags) {
    const cradleGeo = makeRoundedBox(0.072 * S, 0.044 * S, 0.056 * S, 0.010 * S, 2, 2.5);
    for (const [ci, cz] of [[1, -0.16 * S], [2, 0.16 * S]]) {
      const cradle = makeMesh(`pen_cradle_${ci}`, cradleGeo, matRubber);
      cradle.position.set(L.penX, L.cavityFloorY + 0.018 * S, cz);
      animGroup.add(cradle);
    }
    cradleGeo.dispose();

    const penY = L.cavityFloorY + 0.062 * S;
    const barrelGeo = makeLatheProfile([
      [0, -0.22 * S], [0.025 * S, -0.20 * S], [0.028 * S, 0.14 * S], [0.024 * S, 0.18 * S], [0, 0.18 * S]
    ], 12);
    const penBarrel = markNamedPart(makeMesh('pen_barrel', barrelGeo, matPenBody));
    penBarrel.rotation.x = Math.PI * 0.5;
    penBarrel.position.set(L.penX, penY, 0.02 * S);
    barrelGeo.dispose();

    const gripGeo = makeLatheProfile([
      [0, 0.04 * S], [0.030 * S, 0.04 * S], [0.029 * S, 0.16 * S], [0, 0.16 * S]
    ], 12);
    const penGrip = makeMesh('pen_grip_sleeve', gripGeo, matRubber);
    penGrip.rotation.x = Math.PI * 0.5;
    penGrip.position.set(L.penX, penY, 0.02 * S);
    gripGeo.dispose();

    const tipGeo = makeLatheProfile([
      [0, 0.175 * S], [0.024 * S, 0.175 * S], [0.008 * S, 0.255 * S], [0, 0.265 * S]
    ], 10);
    const penTip = makeMesh('pen_tip_cone', tipGeo, matMetal);
    penTip.rotation.x = Math.PI * 0.5;
    penTip.position.set(L.penX, penY, 0.02 * S);
    tipGeo.dispose();

    const clickGeo = makeLatheProfile([
      [0, -0.26 * S], [0.016 * S, -0.26 * S], [0.018 * S, -0.21 * S], [0, -0.21 * S]
    ], 10);
    const penClick = makeMesh('pen_clicker', clickGeo, matMetal);
    penClick.rotation.x = Math.PI * 0.5;
    penClick.position.set(L.penX, penY, 0.02 * S);
    clickGeo.dispose();

    const penClip = makeMesh('pen_clip', bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.014 * S, 0.15 * S, 0.004 * S, 1, 2.5)), matMetal);
    penClip.position.set(L.penX, penY + 0.031 * S, -0.10 * S);
    animGroup.add(penBarrel, penGrip, penTip, penClick, penClip);

    const flagHousing = markNamedPart(makeMesh('flag_slot_housing', makeRecessedPanel(0.095 * S, 0.072 * S, 0.34 * S, 0.014 * S, 0.048 * S, 0.006 * S, { upAxis: '+y' }), matRubber));
    flagHousing.position.set(L.flagX, L.cavityFloorY + 0.032 * S, -0.02 * S);
    animGroup.add(flagHousing);

    const flagGeo = makeRoundedBox(0.056 * S, 0.012 * S, 0.088 * S, 0.003 * S, 1, 2.4);
    for (let fi = 0; fi < 3; fi++) {
      const matFlag = makeMat(`mat_flag_tab_${fi + 1}`, 'cloth_accent', {
        color: pal.flags[fi], roughness: 0.42, metalness: 0.04
      });
      const flag = makeMesh(`flag_tab_${fi + 1}`, flagGeo, matFlag);
      flag.position.set(L.flagX + 0.012 * S, L.cavityFloorY + 0.074 * S, (-0.11 + fi * 0.095) * S);
      flag.rotation.z = -0.18;
      animGroup.add(flag);
    }
    flagGeo.dispose();
  }

  addSocket('label_anchor', animGroup, [0, L.noteTopY + 0.22 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('top_stack', animGroup, [L.noteX, L.noteTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_sticky_note_pad',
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
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}