// Asset: office_copy_machine | Pack: office_tech | OpenPoly3D V1.0 Recipe
// Ergonomic multifunction office photocopier with hinged ADF scanner lid, sliding paper cassette, and optional side finisher.
// Rig: hinge_mechanism (lid_pivot + drawer_paper_pivot) | Align: bottom-only

export const meta = {
  id: 'office_copy_machine',
  name: 'Office Copy Machine',
  pack: 'office_tech',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_lid', 'pullout_paper_tray', 'customizable_colorway'],
  sceneTags: ['office', 'copier', 'printer', 'scanner', 'workstation', 'tech', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Top center of the scanner lid ADF tray for stacking folders or small office props',
    interior_socket: 'Scanner glass platen bed for placing documents or flat pickups',
    slot_1: 'Recessed center output catch tray for printed document stacks'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_ivory',
      options: ['classic_ivory', 'corporate_slate', 'studio_graphite']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    trayTiers: {
      type: 'number',
      group: 'proportion',
      default: 3,
      min: 2,
      max: 4,
      step: 1
    },
    hasSideFinisher: {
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
      step: 0.2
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
      max: 1.20,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Ivory Multifunction',
      values: { colorway: 'classic_ivory', accentColor: '', trayTiers: 3, hasSideFinisher: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Slate Copier',
      values: { colorway: 'corporate_slate', accentColor: '', trayTiers: 2, hasSideFinisher: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Enterprise 4-Tray Open',
      values: { colorway: 'classic_ivory', accentColor: '', trayTiers: 4, hasSideFinisher: true, openAmount: 0.6, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Night Shift Graphite',
      values: { colorway: 'studio_graphite', accentColor: '#00E5FF', trayTiers: 3, hasSideFinisher: true, openAmount: 0.4, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Tall 4-Tray Standalone',
      values: { colorway: 'corporate_slate', accentColor: '#3FB950', trayTiers: 4, hasSideFinisher: false, openAmount: 0.2, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'ergonomic_office_chair',
    'office_paper_shredder',
    'office_filing_cabinet',
    'office_water_cooler'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_ivory', 'corporate_slate', 'studio_graphite'], 'classic_ivory');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const trayTiers = clampInt(options.trayTiers, 2, 4, 3);
  const hasSideFinisher = options.hasSideFinisher !== undefined ? Boolean(options.hasSideFinisher) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.20, 1.0);

  setAppliedOptions({
    colorway, accentColor, trayTiers, hasSideFinisher, openAmount, nightMode, scale: S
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
    classic_ivory:   { body: '#E5E7EB', trim: '#374151', accent: '#2563EB', metal: '#B8C4D0', led: '#22C55E', paper: '#F8FAFC' },
    corporate_slate: { body: '#CBD5E1', trim: '#28313E', accent: '#0284C7', metal: '#B0BCC8', led: '#00E5FF', paper: '#F8FAFC' },
    studio_graphite: { body: '#475569', trim: '#1E242E', accent: '#0EA5E9', metal: '#94A3B8', led: '#00E5FF', paper: '#F1F5F9' }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_ivory;
  const ledHex = resolveHex(accentColor, pal.led);
  const smooth = roleProfile.smoothness || 2.45;

  const casterH = 0.062 * S;
  const plinthH = 0.048 * S;
  const tierH = 0.132 * S;
  const bodyW = 0.64 * S;
  const bodyD = 0.60 * S;
  const pedestalH = trayTiers * tierH + 0.036 * S;
  const pedestalBaseY = casterH + plinthH;
  const pedestalTopY = pedestalBaseY + pedestalH;
  const midH = 0.24 * S;
  const midTopY = pedestalTopY + midH;
  const scanDeckH = 0.088 * S;
  const platenY = midTopY + scanDeckH;
  const lidH = 0.056 * S;
  const adfH = 0.082 * S;
  const lidHingeZ = -bodyD * 0.5 + 0.032 * S;
  const trayW = bodyW - 0.088 * S;
  const trayH = tierH - 0.018 * S;
  const trayD = bodyD - 0.095 * S;
  const trayStroke = 0.25 * S;
  const finW = 0.24 * S;
  const finH = pedestalH + midH * 0.88;
  const finD = bodyD * 0.78;
  const rCaster = 0.024 * S;
  const rRoller = 0.013 * S;
  const rBtn = 0.016 * S;

  const L = strictLayout({
    S, trayTiers, hasSideFinisher,
    casterH, plinthH, tierH, bodyW, bodyD,
    pedestalH, pedestalBaseY, pedestalTopY,
    midH, midTopY, scanDeckH, platenY,
    lidH, adfH, lidHingeZ,
    trayW, trayH, trayD, trayStroke,
    finW, finH, finD, rCaster, rRoller, rBtn
  });

  const matBody = makeMat('mat_copier_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.04, microKind: 'panel_lines'
  });
  const matTrim = makeMat('mat_copier_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.58, metalness: 0.06, microKind: 'panel_lines'
  });
  const matAccent = makeMat('mat_copier_accent', 'secondary_trim', {
    color: pal.accent, roughness: 0.36, metalness: 0.08
  });
  const matRubber = makeMat('mat_copier_rubber', 'secondary_trim', {
    color: '#232830', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matMetal = makeMat('mat_copier_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matPaper = makeMat('mat_copier_paper', 'cloth_accent', {
    color: pal.paper, roughness: 0.86, metalness: 0.0
  });
  const matGlass = makeMat('mat_copier_glass', 'glass_clear', {
    color: '#A7D8F0', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.36, depthWrite: false
  });
  const matStop = makeMat('mat_copier_stop', 'secondary_trim', {
    color: '#D93B48', roughness: 0.24, metalness: 0.05
  });
  const matLed = makeMat('mat_copier_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.08,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.28,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matScreen = makeCanvasDecal('mat_copier_screen', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0F172A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#1E293B';
    ctx2d.fillRect(14, 14, w - 28, 44);
    ctx2d.fillStyle = '#38BDF8';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('READY  A4  100%', 26, 45, w - 120);
    ctx2d.fillStyle = '#22C55E';
    ctx2d.beginPath();
    ctx2d.arc(w - 42, 36, 11, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#1E293B';
    ctx2d.fillRect(14, 72, 230, 110);
    ctx2d.fillRect(258, 72, 240, 110);
    ctx2d.fillStyle = '#F8FAFC';
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.fillText('01', 96, 142, 160);
    ctx2d.fillStyle = '#94A3B8';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('COPIES', 86, 170, 160);
    ctx2d.fillStyle = '#38BDF8';
    ctx2d.fillText('TRAY 1: A4', 276, 112, 200);
    ctx2d.fillStyle = '#CBD5E1';
    ctx2d.fillText('DUPLEX: ON', 276, 146, 200);
    ctx2d.fillStyle = '#22C55E';
    ctx2d.fillRect(276, 160, 180, 10);
    ctx2d.fillStyle = '#334155';
    ctx2d.fillRect(14, 198, w - 28, 42);
    ctx2d.fillStyle = '#E2E8F0';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('COPY   |   SCAN   |   PRINT', 98, 226, w - 60);
  }, {
    width: 512, height: 256, roughness: 0.16, metalness: 0.08,
    transparent: false,
    emissive: '#38BDF8', emissiveIntensity: nightMode ? 0.95 : 0.22,
    dayEmissive: '#38BDF8', dayEmissiveIntensity: 0.22,
    nightEmissive: '#38BDF8', nightEmissiveIntensity: 0.95
  });

  const matBadge = makeCanvasDecal('mat_copier_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E293B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#94A3B8';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
    ctx2d.fillStyle = '#F8FAFC';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('POLYPRINT PRO', 18, 42, w - 36);
  }, { width: 256, height: 64, roughness: 0.34, metalness: 0.18, transparent: false });

  const matRearPlate = makeCanvasDecal('mat_copier_rear_plate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#CBD5E1';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#334155';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#0F172A';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('MODEL OP-4200 MFP', 18, 38, w - 36);
    ctx2d.font = '18px sans-serif';
    ctx2d.fillText('220-240V ~ 50/60Hz 1.5kW', 18, 72, w - 36);
    ctx2d.fillText('LASER CLASS 1 PRODUCT', 18, 102, w - 36);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.25, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_ivory;
    const gHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_copier_body) matByName.mat_copier_body.color.set(p.body);
    if (matByName.mat_copier_trim) matByName.mat_copier_trim.color.set(p.trim);
    if (matByName.mat_copier_accent) matByName.mat_copier_accent.color.set(p.accent);
    if (matByName.mat_copier_metal) matByName.mat_copier_metal.color.set(p.metal);
    if (matByName.mat_copier_paper) matByName.mat_copier_paper.color.set(p.paper);
    if (matByName.mat_copier_led) {
      matByName.mat_copier_led.color.set(gHex);
      setDayEmissive(matByName.mat_copier_led, gHex, 0.28);
      setNightEmissive(matByName.mat_copier_led, gHex, 1.45);
    }
    if (matByName.mat_copier_screen) {
      setDayEmissive(matByName.mat_copier_screen, '#38BDF8', 0.22);
      setNightEmissive(matByName.mat_copier_screen, '#38BDF8', 0.95);
    }
  });

  // 1. Casters & Lower Plinth
  const wheelGeo = makeLatheProfile([
    [0, -0.015 * S], [L.rCaster * 0.85, -0.015 * S], [L.rCaster, -0.010 * S],
    [L.rCaster, 0.010 * S], [L.rCaster * 0.85, 0.015 * S], [0, 0.015 * S]
  ], 12);
  const forkGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, L.casterH * 0.68, 0.044 * S, 0.006 * S, 1, smooth));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const cx = sx * (L.bodyW * 0.5 - 0.085 * S);
      const cz = sz * (L.bodyD * 0.5 - 0.085 * S);
      const wheel = makeMesh(`copier_caster_${tag}`, wheelGeo, matRubber);
      wheel.rotation.z = Math.PI * 0.5;
      wheel.position.set(cx, L.rCaster, cz);
      const fork = makeMesh(`copier_caster_fork_${tag}`, forkGeo, matMetal);
      fork.position.set(cx, L.rCaster + L.casterH * 0.34, cz);
      animGroup.add(wheel, fork);
    }
  }
  wheelGeo.dispose();
  forkGeo.dispose();

  const plinthMesh = markNamedPart(makeMesh(
    'copier_base_plinth',
    makeRoundedBox(L.bodyW - 0.02 * S, L.plinthH + 0.012 * S, L.bodyD - 0.02 * S, 0.012 * S, 2, smooth),
    matTrim
  ));
  plinthMesh.position.set(0, L.casterH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);

  // 2. Paper Cassette Pedestal Housing
  const pedestalGeo = makeRoundedBox(L.bodyW, L.pedestalH, L.bodyD, 0.018 * S, 2, smooth);
  const pedestalMesh = markNamedPart(makeMesh('copier_pedestal_body', pedestalGeo, matBody));
  pedestalMesh.position.set(0, L.pedestalBaseY + L.pedestalH * 0.5, 0);
  animGroup.add(pedestalMesh);
  pedestalGeo.dispose();

  const trayFaceGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.trayW, L.trayH, 0.022 * S, 0.008 * S, 2, smooth));
  const trayHandleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.026 * S, 0.022 * S, 0.007 * S, 1, smooth));
  const trayTagGeo = makeRoundedBox(0.056 * S, 0.022 * S, 0.008 * S, 0.003 * S, 1, 2.6);

  for (let i = 0; i < L.trayTiers - 1; i++) {
    const ty = L.pedestalBaseY + 0.024 * S + (i + 0.5) * L.tierH;
    const face = makeMesh(`copier_tray_face_${i + 1}`, trayFaceGeo, matBody);
    face.position.set(0, ty, L.bodyD * 0.5 + 0.006 * S);
    const handle = makeMesh(`copier_tray_handle_${i + 1}`, trayHandleGeo, matTrim);
    handle.position.set(0, ty + 0.016 * S, L.bodyD * 0.5 + 0.020 * S);
    const tag = makeMesh(`copier_tray_badge_${i + 1}`, trayTagGeo, matAccent);
    tag.position.set(L.trayW * 0.34, ty - 0.014 * S, L.bodyD * 0.5 + 0.017 * S);
    animGroup.add(face, handle, tag);
  }

  // Top Articulated Paper Cassette (prismatic_slide)
  const topTrayY = L.pedestalBaseY + 0.024 * S + (L.trayTiers - 0.5) * L.tierH;
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_paper_pivot', animGroup, [0, topTrayY, L.bodyD * 0.5 - 0.01 * S], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.trayStroke] },
    defaultOpenRatio: openAmount
  }));
  const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.trayStroke] });

  const drawerBoxGeo = makeRecessedPanel(L.trayW - 0.02 * S, L.trayH - 0.012 * S, L.trayD, 0.018 * S, L.trayH * 0.72, 0.005 * S, { upAxis: '+y' });
  const drawerBox = markNamedPart(makeMesh('copier_drawer_box', drawerBoxGeo, matTrim));
  drawerBox.position.set(0, -0.004 * S, -L.trayD * 0.5);
  drawerBoxGeo.dispose();

  const drawerFront = makeMesh('copier_drawer_front', trayFaceGeo, matBody);
  drawerFront.position.set(0, 0, 0.016 * S);
  const drawerHandle = makeMesh('copier_drawer_handle', trayHandleGeo, matTrim);
  drawerHandle.position.set(0, 0.016 * S, 0.030 * S);
  const drawerTag = makeMesh('copier_drawer_badge', trayTagGeo, matAccent);
  drawerTag.position.set(L.trayW * 0.34, -0.014 * S, 0.027 * S);
  const paperReam = makeMesh('copier_drawer_paper_stack', makeRoundedBox(L.trayW - 0.08 * S, L.trayH * 0.42, L.trayD - 0.08 * S, 0.004 * S, 1, 2.8), matPaper);
  paperReam.position.set(0, -L.trayH * 0.10, -L.trayD * 0.48);
  drawerOff.add(drawerBox, drawerFront, drawerHandle, drawerTag, paperReam);

  trayFaceGeo.dispose();
  trayHandleGeo.dispose();
  trayTagGeo.dispose();

  // 3. Center Print Engine Column & Recessed Output Catch Bay
  const colW = 0.20 * S;
  const leftCol = markNamedPart(makeMesh('copier_engine_column', makeRoundedBox(colW, L.midH + 0.02 * S, L.bodyD, 0.016 * S, 2, smooth), matBody));
  leftCol.position.set(L.bodyW * 0.5 - colW * 0.5, L.pedestalTopY + L.midH * 0.5, 0);
  const rearSpine = makeMesh('copier_engine_rear_spine', makeRoundedBox(L.bodyW - colW + 0.03 * S, L.midH + 0.02 * S, 0.16 * S, 0.014 * S, 2, smooth), matBody);
  rearSpine.position.set(-colW * 0.5, L.pedestalTopY + L.midH * 0.5, -L.bodyD * 0.5 + 0.08 * S);
  const bayFloor = makeMesh('copier_output_tray_floor', makeRoundedBox(L.bodyW - colW - 0.02 * S, 0.022 * S, L.bodyD - 0.18 * S, 0.006 * S, 1, smooth), matTrim);
  bayFloor.position.set(-colW * 0.5, L.pedestalTopY + 0.016 * S, 0.07 * S);
  bayFloor.rotation.z = -0.06;
  const outputRoller = makeMesh('copier_output_roller', new THREE.CylinderGeometry(L.rRoller, L.rRoller, L.bodyD * 0.52, 10), matRubber);
  outputRoller.rotation.x = Math.PI * 0.5;
  outputRoller.position.set(L.bodyW * 0.5 - colW - 0.008 * S, L.pedestalTopY + 0.095 * S, 0.04 * S);
  const outputPages = makeMesh('copier_output_pages', makeRoundedBox(0.24 * S, 0.016 * S, 0.30 * S, 0.003 * S, 1, 2.8), matPaper);
  outputPages.position.set(-colW * 0.52, L.pedestalTopY + 0.034 * S, 0.08 * S);
  outputPages.rotation.set(0, 0.04, -0.06);
  animGroup.add(leftCol, rearSpine, bayFloor, outputRoller, outputPages);

  mountSurfaceDecal('copier_front_badge', leftCol, matBadge, [0.15 * S, 0.038 * S], {
    face: '+z',
    offsetUV: [0, 0.03 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 4. Upper Scanner Platen Deck & Control Panel
  const scanDeckGeo = makeRecessedPanel(L.bodyW + 0.012 * S, L.scanDeckH, L.bodyD + 0.012 * S, 0.048 * S, L.scanDeckH * 0.56, 0.014 * S, { upAxis: '+y' });
  const scanDeck = markNamedPart(makeMesh('copier_scanner_deck', scanDeckGeo, matBody));
  scanDeck.position.set(0, L.midTopY + L.scanDeckH * 0.5, 0);
  animGroup.add(scanDeck);
  scanDeckGeo.dispose();

  const scanBedDark = makeMesh('copier_scanner_bed', makeRoundedBox(L.bodyW - 0.11 * S, 0.014 * S, L.bodyD - 0.11 * S, 0.004 * S, 1, 2.8), matTrim);
  scanBedDark.position.set(0, L.platenY - 0.044 * S, 0);
  const scanBar = makeMesh('copier_scanner_light_bar', makeRoundedBox(0.022 * S, 0.012 * S, L.bodyD - 0.15 * S, 0.004 * S, 1, 2.4), matLed, false);
  scanBar.position.set(-0.08 * S, L.platenY - 0.032 * S, 0);
  const platenGlass = markNamedPart(makeMesh('copier_platen_glass', makeRoundedBox(L.bodyW - 0.105 * S, 0.008 * S, L.bodyD - 0.105 * S, 0.002 * S, 1, 2.8), matGlass, false));
  platenGlass.position.set(0, L.platenY - 0.012 * S, 0);
  animGroup.add(scanBedDark, scanBar, platenGlass);

  // Cantilevered Front Control Console
  const ctrlGroup = makeGroup('copier_control_console');
  ctrlGroup.position.set(0.06 * S, L.platenY - 0.014 * S, L.bodyD * 0.5 + 0.068 * S);
  ctrlGroup.rotation.x = 0.42;
  animGroup.add(ctrlGroup);

  const ctrlBody = markNamedPart(makeMesh('copier_console_housing', bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.034 * S, 0.15 * S, 0.012 * S, 2, smooth)), matTrim));
  ctrlGroup.add(ctrlBody);
  const ctrlArm = makeMesh('copier_console_neck', makeRoundedBox(0.18 * S, 0.028 * S, 0.07 * S, 0.008 * S, 1, smooth), matTrim);
  ctrlArm.position.set(0, -0.014 * S, -0.075 * S);
  ctrlGroup.add(ctrlArm);

  mountSurfaceDecal('copier_touchscreen', ctrlBody, matScreen, [0.18 * S, 0.095 * S], {
    face: '+y',
    offsetUV: [-0.065 * S, 0],
    surfaceOffset: 0.0045 * S,
    parent: ctrlGroup
  });

  const btnStart = makeMesh('copier_btn_start', new THREE.CylinderGeometry(L.rBtn, L.rBtn * 1.06, 0.014 * S, 12), matLed, false);
  btnStart.position.set(0.128 * S, 0.020 * S, 0.022 * S);
  const btnStop = makeMesh('copier_btn_stop', new THREE.CylinderGeometry(L.rBtn * 0.72, L.rBtn * 0.76, 0.012 * S, 10), matStop);
  btnStop.position.set(0.128 * S, 0.019 * S, -0.024 * S);
  ctrlGroup.add(btnStart, btnStop);

  const keyGeo = makeRoundedBox(0.016 * S, 0.008 * S, 0.014 * S, 0.003 * S, 1, 2.5);
  for (let kr = 0; kr < 3; kr++) {
    for (let kc = 0; kc < 3; kc++) {
      const key = makeMesh(`copier_key_${kr}_${kc}`, keyGeo, matBody);
      key.position.set((0.052 + kc * 0.022) * S, 0.019 * S, (-0.028 + kr * 0.022) * S);
      ctrlGroup.add(key);
    }
  }
  keyGeo.dispose();

  // 5. Hinged Scanner Lid & ADF Feeder (Zeroed Rest Pose)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.platenY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-78, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.15, 0, 0] });

  const lidCenterZ = L.bodyD * 0.5 - 0.032 * S;
  const lidMain = markNamedPart(makeMesh('copier_scanner_lid', makeRoundedBox(L.bodyW, L.lidH, L.bodyD - 0.016 * S, 0.016 * S, 2, smooth), matBody));
  lidMain.position.set(0, L.lidH * 0.5, lidCenterZ);
  const lidPad = makeMesh('copier_lid_pressure_pad', makeRoundedBox(L.bodyW - 0.12 * S, 0.012 * S, L.bodyD - 0.12 * S, 0.004 * S, 1, 2.6), matPaper);
  lidPad.position.set(0, 0.002 * S, lidCenterZ);
  const lidHandle = makeMesh('copier_lid_handle', bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.020 * S, 0.026 * S, 0.007 * S, 1, smooth)), matTrim);
  lidHandle.position.set(-0.08 * S, L.lidH * 0.45, lidCenterZ + L.bodyD * 0.5 - 0.004 * S);
  lidOffset.add(lidMain, lidPad, lidHandle);

  // ADF Document Feeder Hood & Sloped Input Tray
  const adfProfile = [
    [-L.bodyW * 0.44, 0],
    [L.bodyW * 0.44, 0],
    [L.bodyW * 0.40, L.adfH],
    [L.bodyW * 0.04, L.adfH],
    [-L.bodyW * 0.42, L.adfH * 0.34]
  ];
  const adfHoodGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(adfProfile, L.bodyD * 0.72, 0.010 * S, {
    axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2
  }));
  const adfHood = markNamedPart(makeMesh('copier_adf_hood', adfHoodGeo, matBody));
  adfHood.position.set(0, L.lidH - 0.008 * S, lidCenterZ - 0.02 * S);
  lidOffset.add(adfHood);
  adfHoodGeo.dispose();

  const adfTray = makeMesh('copier_adf_input_tray', makeRoundedBox(0.28 * S, 0.014 * S, L.bodyD * 0.56, 0.005 * S, 1, smooth), matTrim);
  adfTray.position.set(-0.14 * S, L.lidH + L.adfH * 0.66, lidCenterZ - 0.02 * S);
  adfTray.rotation.z = 0.18;
  const adfGuide = makeMesh('copier_adf_paper_guide', makeRoundedBox(0.22 * S, 0.022 * S, 0.014 * S, 0.004 * S, 1, 2.5), matAccent);
  adfGuide.position.set(-0.14 * S, L.lidH + L.adfH * 0.78, lidCenterZ + 0.11 * S);
  adfGuide.rotation.z = 0.18;
  lidOffset.add(adfTray, adfGuide);

  // Twin Rear Hinge Knuckles
  const hingeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.052 * S, 0.048 * S, 0.008 * S, 1, smooth));
  for (const sx of [-1, 1]) {
    const hinge = makeMesh(`copier_rear_hinge_${sx > 0 ? 'l' : 'r'}`, hingeGeo, matMetal);
    hinge.position.set(sx * (L.bodyW * 0.34), L.platenY, L.lidHingeZ - 0.014 * S);
    animGroup.add(hinge);
  }
  hingeGeo.dispose();

  // 6. Optional Asymmetric Right-Side Staple Finisher OR Bypass Tray
  if (L.hasSideFinisher) {
    const finGroup = makeGroup('copier_finisher_module');
    const finX = -L.bodyW * 0.5 - L.finW * 0.5 + 0.016 * S;
    const finBody = markNamedPart(makeMesh('copier_finisher_body', makeRoundedBox(L.finW, L.finH, L.finD, 0.016 * S, 2, smooth), matBody));
    finBody.position.set(finX, L.pedestalBaseY + L.finH * 0.5, -0.02 * S);
    const finFoot = makeMesh('copier_finisher_plinth', makeRoundedBox(L.finW - 0.03 * S, L.casterH + L.plinthH, L.finD - 0.04 * S, 0.010 * S, 1, smooth), matTrim);
    finFoot.position.set(finX, (L.casterH + L.plinthH) * 0.5, -0.02 * S);
    const finTrayTop = makeMesh('copier_finisher_tray_top', makeRoundedBox(0.22 * S, 0.016 * S, L.finD * 0.76, 0.005 * S, 1, smooth), matTrim);
    finTrayTop.position.set(finX - L.finW * 0.5 - 0.075 * S, L.pedestalBaseY + L.finH * 0.76, -0.02 * S);
    finTrayTop.rotation.z = -0.24;
    const finTrayLow = makeMesh('copier_finisher_tray_low', makeRoundedBox(0.20 * S, 0.016 * S, L.finD * 0.76, 0.005 * S, 1, smooth), matTrim);
    finTrayLow.position.set(finX - L.finW * 0.5 - 0.068 * S, L.pedestalBaseY + L.finH * 0.46, -0.02 * S);
    finTrayLow.rotation.z = -0.24;
    const finLed = makeMesh('copier_finisher_led', makeRoundedBox(0.018 * S, 0.055 * S, 0.014 * S, 0.004 * S, 1, 2.4), matLed, false);
    finLed.position.set(finX, L.pedestalBaseY + L.finH - 0.06 * S, L.finD * 0.5 - 0.016 * S);
    finGroup.add(finBody, finFoot, finTrayTop, finTrayLow, finLed);
    animGroup.add(finGroup);

    addAutoCollider(finGroup, {
      name: 'col_copier_finisher',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
    });
  } else {
    const bypassTray = markNamedPart(makeMesh('copier_bypass_tray', makeRoundedBox(0.16 * S, 0.016 * S, 0.34 * S, 0.006 * S, 1, smooth), matTrim));
    bypassTray.position.set(-L.bodyW * 0.5 - 0.06 * S, L.pedestalTopY - 0.02 * S, 0.02 * S);
    bypassTray.rotation.z = -0.35;
    animGroup.add(bypassTray);
  }

  // 7. Rear Service Panel, Louvered Exhaust Vents & Power Inlet (Back 3/4 Detail)
  const rearPanelGeo = makeRecessedPanel(L.bodyW * 0.68, L.pedestalH * 0.64, 0.028 * S, 0.022 * S, 0.014 * S, 0.006 * S);
  const rearPanel = markNamedPart(makeMesh('copier_rear_service_panel', rearPanelGeo, matTrim));
  rearPanel.rotation.y = Math.PI;
  rearPanel.position.set(0, L.pedestalBaseY + L.pedestalH * 0.48, -L.bodyD * 0.5 - 0.006 * S);
  animGroup.add(rearPanel);
  rearPanelGeo.dispose();

  const louverGeo = makeRoundedBox(L.bodyW * 0.34, 0.012 * S, 0.014 * S, 0.003 * S, 1, 2.4);
  for (let li = 0; li < 5; li++) {
    const louver = makeMesh(`copier_rear_louver_${li + 1}`, louverGeo, matTrim);
    louver.position.set(L.bodyW * 0.14, L.pedestalTopY + 0.065 * S + li * 0.028 * S, -L.bodyD * 0.5 - 0.006 * S);
    animGroup.add(louver);
  }
  louverGeo.dispose();

  const powerBox = makeMesh('copier_rear_power_inlet', makeRoundedBox(0.088 * S, 0.064 * S, 0.026 * S, 0.006 * S, 1, smooth), matRubber);
  powerBox.position.set(-L.bodyW * 0.28, L.pedestalBaseY + 0.12 * S, -L.bodyD * 0.5 - 0.010 * S);
  animGroup.add(powerBox);
  makeStrutBetween('copier_rear_cable_stub',
    [-L.bodyW * 0.28, L.pedestalBaseY + 0.10 * S, -L.bodyD * 0.5 - 0.016 * S],
    [-L.bodyW * 0.28, L.casterH + 0.03 * S, -L.bodyD * 0.5 - 0.042 * S],
    0.009 * S, matRubber, { parent: animGroup, embed: 0.012 * S }
  );

  mountSurfaceDecal('copier_rear_spec_plate', pedestalMesh, matRearPlate, [0.16 * S, 0.08 * S], {
    face: '-z',
    offsetUV: [-0.14 * S, L.pedestalH * 0.34],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  // 8. Sockets & Analytical Colliders
  addSocket('tabletop_center', lidOffset, [0, L.lidH + L.adfH, lidCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, L.platenY, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-colW * 0.52, L.pedestalTopY + 0.045 * S, 0.08 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([plinthMesh, pedestalMesh, leftCol, scanDeck, lidMain], {
    name: 'col_copier_main',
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