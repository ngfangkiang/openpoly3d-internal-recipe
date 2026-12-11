// Asset: pamphlet_rack | Pack: office_tech | OpenPoly3D V1.0 Recipe
// Blueprint: Floor-standing slanted multi-tier brochure & pamphlet display rack with acrylic retainers, populated leaflets, and optional LED header sign.
// Rig: static_diorama | Pivot: bottom-center | Align: bottom-only

export const meta = {
  id: 'pamphlet_rack',
  name: 'Pamphlet Display Rack',
  pack: 'office_tech',
  archetype: 'ergonomic_furniture',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'information_display', 'literature_storage', 'customizable_colorway'],
  sceneTags: ['pamphlet', 'rack', 'brochure', 'display', 'office', 'lobby', 'furniture'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Top tier brochure pocket for custom leaflets or guidebooks',
    slot_2: 'Upper-mid tier brochure pocket for flyers or maps',
    slot_3: 'Side dispenser pocket for business cards or QR standees',
    top_stack: 'Top crown of the rack frame for small signage or status markers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'brushed_aluminum',
      options: ['brushed_aluminum', 'walnut_lobby', 'midnight_matte']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    rackWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.60,
      min: 0.48,
      max: 0.78,
      step: 0.06
    },
    tierCount: {
      type: 'integer',
      group: 'structure',
      default: 4,
      min: 3,
      max: 5,
      step: 1
    },
    hasHeaderSign: {
      type: 'boolean',
      group: 'structure',
      default: true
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
      label: 'Modern Lobby Rack',
      values: { colorway: 'brushed_aluminum', accentColor: '', rackWidth: 0.60, tierCount: 4, hasHeaderSign: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Counter Stand',
      values: { colorway: 'midnight_matte', accentColor: '', rackWidth: 0.48, tierCount: 3, hasHeaderSign: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Exhibition Rack',
      values: { colorway: 'walnut_lobby', accentColor: '', rackWidth: 0.78, tierCount: 5, hasHeaderSign: true, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Illuminated Night Kiosk',
      values: { colorway: 'midnight_matte', accentColor: '#00E5FF', rackWidth: 0.66, tierCount: 4, hasHeaderSign: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Minimalist Open Frame',
      values: { colorway: 'walnut_lobby', accentColor: '#FF9E2C', rackWidth: 0.72, tierCount: 5, hasHeaderSign: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'lobby_reception_desk',
    'standing_info_kiosk',
    'office_waiting_bench',
    'wall_magazine_holder'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, rand, strictLayout,
    makeGroup, makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    inferSpatialPropRoleProfile, registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['brushed_aluminum', 'walnut_lobby', 'midnight_matte'], 'brushed_aluminum');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const rackWidth = clamp(options.rackWidth, 0.48, 0.78, 0.60);
  const tierCount = clampInt(options.tierCount, 3, 5, 4);
  const hasHeaderSign = options.hasHeaderSign !== undefined ? Boolean(options.hasHeaderSign) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.20, 1.0);

  setAppliedOptions({
    colorway, accentColor, rackWidth, tierCount, hasHeaderSign, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    brushed_aluminum: {
      frame: '#B8C4D0', panel: '#E2E7EE', trim: '#D4A24C', rubber: '#2E333B',
      pamphletA: '#2F6FD6', pamphletB: '#C93B4B', pamphletC: '#3B8C5A',
      headerBg: '#243040', led: '#00E5FF'
    },
    walnut_lobby: {
      frame: '#3A414A', panel: '#8E5E36', trim: '#D4A24C', rubber: '#2A2622',
      pamphletA: '#3B8C5A', pamphletB: '#D97B29', pamphletC: '#2F6FD6',
      headerBg: '#3D2718', led: '#FF9E2C'
    },
    midnight_matte: {
      frame: '#323842', panel: '#48515E', trim: '#B8C4D0', rubber: '#1F2329',
      pamphletA: '#00A8C6', pamphletB: '#E04F5F', pamphletC: '#F2B83B',
      headerBg: '#1C222B', led: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.brushed_aluminum;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const rackW = rackWidth * S;
  const baseW = rackW + 0.08 * S;
  const baseD = 0.40 * S;
  const baseH = 0.048 * S;
  const footH = 0.020 * S;
  const rFoot = 0.024 * S;
  const tiltRad = 0.165;
  const uprightW = 0.032 * S;
  const spineThick = 0.026 * S;
  const tierStartY = 0.24 * S;
  const tierStepY = 0.22 * S;
  const pocketD = 0.058 * S;
  const acrylicH = 0.125 * S;
  const headerH = 0.20 * S;
  const spineLen = tierStartY + tierCount * tierStepY + (hasHeaderSign ? 0.12 * S : 0.08 * S);
  const cols = rackWidth >= 0.66 ? 3 : 2;
  const innerW = rackW - uprightW * 1.4;
  const spineBaseY = footH + baseH * 0.72;
  const spineBaseZ = 0.055 * S;

  const L = strictLayout({
    S, rackW, baseW, baseD, baseH, footH, rFoot, tiltRad,
    uprightW, spineThick, tierStartY, tierStepY, pocketD, acrylicH,
    headerH, spineLen, cols, innerW, spineBaseY, spineBaseZ,
    tierCount, hasHeaderSign
  });

  const smooth = roleProfile.smoothness || 2.4;
  const matFrame = makeMat('mat_rack_frame', 'metal_hardware', {
    color: pal.frame, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
  });
  const matPanel = makeMat('mat_rack_panel', colorway === 'walnut_lobby' ? 'wood_natural' : 'primary_surface', {
    color: pal.panel, roughness: 0.72, metalness: 0.04
  });
  const matTrim = makeMat('mat_rack_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matRubber = makeMat('mat_rack_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matAcrylic = makeMat('mat_rack_acrylic', 'glass_clear', {
    color: '#DDF3FF', roughness: 0.10, metalness: 0.08,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });
  const matPamphletA = makeMat('mat_pamphlet_a', 'cloth_accent', { color: pal.pamphletA, roughness: 0.64, metalness: 0.0 });
  const matPamphletB = makeMat('mat_pamphlet_b', 'cloth_accent', { color: pal.pamphletB, roughness: 0.64, metalness: 0.0 });
  const matPamphletC = makeMat('mat_pamphlet_c', 'cloth_accent', { color: pal.pamphletC, roughness: 0.64, metalness: 0.0 });
  const matPaper = makeMat('mat_pamphlet_paper', 'primary_surface', { color: '#F6F2EA', roughness: 0.78, metalness: 0.0 });
  const matHeaderLed = makeMat('mat_header_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.05,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.20,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.brushed_aluminum;
    const g = rHex(applied.accentColor, p.led);
    if (matByName.mat_rack_frame) matByName.mat_rack_frame.color.set(p.frame);
    if (matByName.mat_rack_panel) matByName.mat_rack_panel.color.set(p.panel);
    if (matByName.mat_rack_trim) matByName.mat_rack_trim.color.set(p.trim);
    if (matByName.mat_rack_rubber) matByName.mat_rack_rubber.color.set(p.rubber);
    if (matByName.mat_pamphlet_a) matByName.mat_pamphlet_a.color.set(p.pamphletA);
    if (matByName.mat_pamphlet_b) matByName.mat_pamphlet_b.color.set(p.pamphletB);
    if (matByName.mat_pamphlet_c) matByName.mat_pamphlet_c.color.set(p.pamphletC);
    if (matByName.mat_header_led) {
      matByName.mat_header_led.color.set(g);
      setDayEmissive(matByName.mat_header_led, g, 0.20);
      setNightEmissive(matByName.mat_header_led, g, 1.45);
    }
  });

  // 1. Weighted plinth base & leveling feet
  const footGeo = makeLatheProfile([[0, 0], [L.rFoot, 0], [L.rFoot * 0.90, L.footH], [0, L.footH]], 10);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`rack_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.baseW * 0.5 - 0.055 * S), 0, sz * (L.baseD * 0.5 - 0.055 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.014 * S, 2, smooth, 0.94));
  const plinthMesh = markNamedPart(makeMesh('rack_base_plinth', plinthGeo, matFrame));
  plinthMesh.position.set(0, L.footH + L.baseH * 0.5 - 0.004 * S, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const baseTopPad = makeMesh(
    'rack_base_inlay',
    makeRoundedBox(L.baseW - 0.05 * S, 0.012 * S, L.baseD - 0.05 * S, 0.005 * S, 1, smooth),
    matPanel
  );
  baseTopPad.position.set(0, L.footH + L.baseH + 0.002 * S, 0);
  animGroup.add(baseTopPad);

  // 2. Tilted spine assembly
  const tiltFrame = makeGroup('rack_tilt_frame');
  tiltFrame.position.set(0, L.spineBaseY, L.spineBaseZ);
  tiltFrame.rotation.x = -L.tiltRad;
  animGroup.add(tiltFrame);

  const uprightPts = [
    [-0.044 * S, -0.018 * S],
    [0.044 * S, -0.018 * S],
    [0.032 * S, L.spineLen],
    [-0.026 * S, L.spineLen]
  ];
  const uprightGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(uprightPts, L.uprightW, 0.005 * S, {
    axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 1
  }));
  const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.uprightW + 0.008 * S, 0.020 * S, 0.066 * S, 0.005 * S, 1, smooth));
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const ux = sgn * (L.rackW * 0.5 - L.uprightW * 0.35);
    const upright = markNamedPart(makeMesh(`rack_upright_${tag}`, uprightGeo, matFrame));
    upright.position.set(ux, 0, 0);
    tiltFrame.add(upright);

    const cap = makeMesh(`rack_upright_cap_${tag}`, capGeo, matTrim);
    cap.position.set(ux, L.spineLen + 0.006 * S, 0.003 * S);
    tiltFrame.add(cap);
  }
  uprightGeo.dispose();
  capGeo.dispose();

  const backPanelH = L.spineLen - 0.08 * S;
  const backPanelGeo = makeRecessedPanel(L.innerW + 0.016 * S, backPanelH, L.spineThick, 0.024 * S, 0.012 * S, 0.005 * S, { face: '-z' });
  const backPanel = markNamedPart(makeMesh('rack_spine_panel', backPanelGeo, matPanel));
  backPanel.position.set(0, 0.04 * S + backPanelH * 0.5, 0);
  tiltFrame.add(backPanel);
  backPanelGeo.dispose();

  // Rear louver bars & lower reserve tray for back-3/4 visual interest
  const ribGeo = makeRoundedBox(L.innerW - 0.04 * S, 0.016 * S, 0.010 * S, 0.003 * S, 1, smooth);
  for (let r = 0; r < 3; r++) {
    const rib = makeMesh(`rack_rear_rib_${r + 1}`, ribGeo, matFrame);
    rib.position.set(0, 0.22 * S + r * (backPanelH * 0.26), -L.spineThick * 0.5 - 0.004 * S);
    tiltFrame.add(rib);
  }
  ribGeo.dispose();

  const rearStrutH = 0.44 * S;
  const strutTopY = L.spineBaseY + rearStrutH * Math.cos(L.tiltRad);
  const strutTopZ = L.spineBaseZ - rearStrutH * Math.sin(L.tiltRad) - L.spineThick * 0.4;
  for (const sgn of [-1, 1]) {
    const sx = sgn * (L.rackW * 0.44);
    makeStrutBetween(
      `rack_rear_strut_${sgn > 0 ? 'l' : 'r'}`,
      [sx, L.footH + L.baseH * 0.65, -L.baseD * 0.36],
      [sx, strutTopY, strutTopZ],
      0.013 * S,
      matFrame,
      { parent: animGroup, embed: 0.014 * S }
    );
  }

  // 3. Pamphlet cover decals
  const matCoverA = makeCanvasDecal('mat_pamphlet_cover_a', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = pal.pamphletA;
    ctx2d.fillRect(0, 0, w, h * 0.44);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('GUIDE', w * 0.5, h * 0.28, w - 24);
    ctx2d.fillStyle = '#334155';
    ctx2d.fillRect(18, h * 0.56, w - 36, 10);
    ctx2d.fillRect(18, h * 0.68, w * 0.62, 10);
    ctx2d.fillStyle = pal.trim;
    ctx2d.fillRect(18, h * 0.82, w * 0.42, 12);
  }, { width: 128, height: 192, roughness: 0.56, metalness: 0.0, transparent: false });

  const matCoverB = makeCanvasDecal('mat_pamphlet_cover_b', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFFDF8';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = pal.pamphletB;
    ctx2d.fillRect(0, 0, w, h * 0.36);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('EVENTS', w * 0.5, h * 0.24, w - 24);
    ctx2d.strokeStyle = pal.pamphletB;
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.62, 26, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#475569';
    ctx2d.fillRect(22, h * 0.84, w - 44, 10);
  }, { width: 128, height: 192, roughness: 0.56, metalness: 0.0, transparent: false });

  // 4. Multi-tier cascading brochure pockets & populated pamphlets
  const ledgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerW + 0.008 * S, 0.014 * S, L.pocketD, 0.004 * S, 1, smooth));
  const cheekGeo = makeRoundedBox(0.012 * S, L.acrylicH, L.pocketD, 0.003 * S, 1, smooth);
  const acrylicGeo = makeRoundedBox(L.innerW - 0.006 * S, L.acrylicH, 0.006 * S, 0.002 * S, 1, 2.2);
  const lipTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerW - 0.004 * S, 0.010 * S, 0.010 * S, 0.003 * S, 1, smooth));
  const divGeo = makeRoundedBox(0.008 * S, L.acrylicH * 0.88, L.pocketD - 0.010 * S, 0.002 * S, 1, smooth);
  const rivetGeo = new THREE.SphereGeometry(0.007 * S, 8, 6);

  const slotW = (L.innerW - 0.024 * S) / L.cols;
  const pamphW = slotW * 0.82;
  const pamphH = 0.215 * S;
  const pamphGeo = makeRoundedBox(pamphW, pamphH, 0.007 * S, 0.002 * S, 1, 2.2);
  const pamphBackGeo = makeRoundedBox(pamphW * 0.96, pamphH * 0.96, 0.012 * S, 0.002 * S, 1, 2.2);
  const pamphMats = [matPamphletA, matPamphletB, matPamphletC];

  for (let t = 0; t < L.tierCount; t++) {
    const ty = L.tierStartY + t * L.tierStepY;
    const pz = L.spineThick * 0.5;

    const ledge = markNamedPart(makeMesh(`rack_tier_${t + 1}_ledge`, ledgeGeo, matFrame));
    ledge.position.set(0, ty, pz + L.pocketD * 0.5 - 0.004 * S);
    tiltFrame.add(ledge);

    for (const sgn of [-1, 1]) {
      const cheek = makeMesh(`rack_tier_${t + 1}_cheek_${sgn > 0 ? 'l' : 'r'}`, cheekGeo, matFrame);
      cheek.position.set(sgn * (L.innerW * 0.5 - 0.004 * S), ty + L.acrylicH * 0.5, pz + L.pocketD * 0.5 - 0.004 * S);
      tiltFrame.add(cheek);

      const rivet = makeMesh(`rack_tier_${t + 1}_rivet_${sgn > 0 ? 'l' : 'r'}`, rivetGeo, matTrim);
      rivet.position.set(sgn * (L.innerW * 0.5 - 0.016 * S), ty + L.acrylicH * 0.72, pz + L.pocketD + 0.002 * S);
      tiltFrame.add(rivet);
    }

    const lip = markNamedPart(makeMesh(`rack_tier_${t + 1}_acrylic`, acrylicGeo, matAcrylic, false));
    lip.position.set(0, ty + L.acrylicH * 0.5, pz + L.pocketD - 0.004 * S);
    tiltFrame.add(lip);

    const lipTrim = makeMesh(`rack_tier_${t + 1}_trim`, lipTrimGeo, matTrim);
    lipTrim.position.set(0, ty + L.acrylicH + 0.002 * S, pz + L.pocketD - 0.004 * S);
    tiltFrame.add(lipTrim);

    for (let d = 1; d < L.cols; d++) {
      const dx = -L.innerW * 0.5 + 0.012 * S + d * slotW;
      const divider = makeMesh(`rack_tier_${t + 1}_div_${d}`, divGeo, matFrame);
      divider.position.set(dx, ty + L.acrylicH * 0.45, pz + L.pocketD * 0.48);
      tiltFrame.add(divider);
    }

    for (let c = 0; c < L.cols; c++) {
      const cx = -L.innerW * 0.5 + 0.012 * S + (c + 0.5) * slotW;
      const microTilt = (rand() - 0.5) * 0.04;
      const pMat = pamphMats[(t + c) % pamphMats.length];

      const backStack = makeMesh(`pamphlet_t${t + 1}_c${c + 1}_stack`, pamphBackGeo, matPaper);
      backStack.position.set(cx, ty + 0.008 * S + pamphH * 0.48, pz + 0.014 * S);
      backStack.rotation.z = microTilt * 0.5;
      tiltFrame.add(backStack);

      const frontLeaf = markNamedPart(makeMesh(`pamphlet_t${t + 1}_c${c + 1}_front`, pamphGeo, pMat));
      frontLeaf.position.set(cx, ty + 0.008 * S + pamphH * 0.50, pz + 0.028 * S);
      frontLeaf.rotation.z = microTilt;
      tiltFrame.add(frontLeaf);

      if (t >= L.tierCount - 2 && c < 2) {
        mountSurfaceDecal(
          `pamphlet_t${t + 1}_c${c + 1}_decal`,
          frontLeaf,
          (t + c) % 2 === 0 ? matCoverA : matCoverB,
          [pamphW * 0.88, pamphH * 0.88],
          { face: '+z', surfaceOffset: 0.0025 * S, parent: tiltFrame }
        );
      }
    }
  }
  ledgeGeo.dispose(); cheekGeo.dispose(); acrylicGeo.dispose();
  lipTrimGeo.dispose(); divGeo.dispose(); rivetGeo.dispose();
  pamphGeo.dispose(); pamphBackGeo.dispose();

  // 5. Optional illuminated header signboard
  if (L.hasHeaderSign) {
    const headerW = L.rackW + 0.02 * S;
    const headerY = L.spineLen + L.headerH * 0.5 + 0.032 * S;

    const riserGeo = makeRoundedBox(0.022 * S, 0.056 * S, 0.024 * S, 0.004 * S, 1, smooth);
    for (const sgn of [-1, 1]) {
      const riser = makeMesh(`rack_header_riser_${sgn > 0 ? 'l' : 'r'}`, riserGeo, matTrim);
      riser.position.set(sgn * (L.rackW * 0.36), L.spineLen + 0.022 * S, 0);
      tiltFrame.add(riser);
    }
    riserGeo.dispose();

    const headerFrameGeo = makeRecessedPanel(headerW, L.headerH, 0.038 * S, 0.020 * S, 0.014 * S, 0.006 * S, { face: '+z' });
    const headerFrame = markNamedPart(makeMesh('rack_header_frame', headerFrameGeo, matFrame));
    headerFrame.position.set(0, headerY, 0.004 * S);
    tiltFrame.add(headerFrame);
    headerFrameGeo.dispose();

    const plaqueW = headerW - 0.044 * S;
    const plaqueH = L.headerH - 0.044 * S;
    const plaquePlate = makeMesh(
      'rack_header_plaque_plate',
      makeRoundedBox(plaqueW, plaqueH, 0.008 * S, 0.002 * S, 1, 2.2),
      matPanel
    );
    plaquePlate.position.set(0, headerY, 0.012 * S);
    tiltFrame.add(plaquePlate);

    const matHeaderDecal = makeCanvasDecal('mat_header_sign_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = pal.headerBg;
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = pal.trim;
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = pal.trim;
      ctx2d.beginPath();
      ctx2d.arc(62, h * 0.5, 24, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.fillStyle = pal.headerBg;
      ctx2d.font = 'bold 30px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('i', 62, h * 0.5 + 2, 36);
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.font = 'bold 42px sans-serif';
      ctx2d.textAlign = 'left';
      ctx2d.fillText('INFORMATION', 106, h * 0.44, w - 130);
      ctx2d.fillStyle = '#CBD5E1';
      ctx2d.font = '600 22px sans-serif';
      ctx2d.fillText('BROCHURES & GUIDES', 108, h * 0.72, w - 130);
    }, { width: 512, height: 192, roughness: 0.42, metalness: 0.05, transparent: false });

    mountSurfaceDecal('rack_header_sign_decal', plaquePlate, matHeaderDecal, [plaqueW * 0.96, plaqueH * 0.94], {
      face: '+z', surfaceOffset: 0.003 * S, parent: tiltFrame
    });

    const ledHood = makeMesh(
      'rack_header_led_hood',
      bakeConvexEdgeHighlight(makeRoundedBox(plaqueW * 0.88, 0.014 * S, 0.026 * S, 0.004 * S, 1, smooth)),
      matTrim
    );
    ledHood.position.set(0, headerY + L.headerH * 0.5 + 0.006 * S, 0.018 * S);
    tiltFrame.add(ledHood);

    const ledBar = markNamedPart(makeMesh(
      'rack_header_led_bar',
      makeRoundedBox(plaqueW * 0.82, 0.008 * S, 0.010 * S, 0.003 * S, 1, 2.2),
      matHeaderLed,
      false
    ));
    ledBar.position.set(0, headerY + L.headerH * 0.5 - 0.004 * S, 0.024 * S);
    tiltFrame.add(ledBar);
  }

  // 6. Side business-card holder (functional asymmetry)
  const cardHolderY = L.tierStartY + L.tierStepY * 1.45;
  const cardHolderX = -(L.rackW * 0.5 + 0.026 * S);
  const cardPocket = markNamedPart(makeMesh(
    'rack_side_card_holder',
    makeRecessedPanel(0.044 * S, 0.072 * S, 0.096 * S, 0.007 * S, 0.056 * S, 0.003 * S, { upAxis: '+y' }),
    matAcrylic,
    false
  ));
  cardPocket.position.set(cardHolderX, cardHolderY, 0.016 * S);
  tiltFrame.add(cardPocket);

  const cardStack = makeMesh(
    'rack_side_card_stack',
    makeRoundedBox(0.018 * S, 0.056 * S, 0.076 * S, 0.002 * S, 1, 2.2),
    matPaper
  );
  cardStack.position.set(cardHolderX, cardHolderY + 0.006 * S, 0.016 * S);
  tiltFrame.add(cardStack);

  // 7. Sockets & collider
  const topTierY = L.tierStartY + (L.tierCount - 1) * L.tierStepY + 0.02 * S;
  const midTierY = L.tierStartY + Math.max(0, L.tierCount - 2) * L.tierStepY + 0.02 * S;
  const crownY = L.hasHeaderSign ? (L.spineLen + L.headerH + 0.048 * S) : (L.spineLen + 0.018 * S);

  addSocket('slot_1', tiltFrame, [0, topTierY, L.spineThick * 0.5 + L.pocketD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'tome']
  });
  addSocket('slot_2', tiltFrame, [0, midTierY, L.spineThick * 0.5 + L.pocketD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'tome']
  });
  addSocket('slot_3', tiltFrame, [cardHolderX, cardHolderY + 0.036 * S, 0.016 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', tiltFrame, [0, crownY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_pamphlet_rack',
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