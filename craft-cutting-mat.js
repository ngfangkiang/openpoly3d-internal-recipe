// Asset: craft_cutting_mat | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Self-healing studio cutting mat with 512px metric grid, corner bumpers, magnetic LED rail, and craft tool kit.

export const meta = {
  id: 'craft_cutting_mat',
  name: 'Self-Healing Cutting Mat',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'table',
    clearanceRadius: 0.44,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_table', 'crafting_surface', 'workstation_mat', 'customizable_colorway'],
  sceneTags: ['crafting', 'cutting_mat', 'hobby', 'workshop', 'studio', 'desk', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Center cutting grid surface for placing craft projects, parts, or small props',
    slot_1: 'Front-left work zone for resting rulers, stencils, or hand tools',
    slot_2: 'Right-side tool zone for utility knives, glue bottles, or spare parts'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_emerald',
      options: ['classic_emerald', 'studio_slate', 'pastel_mint', 'drafting_navy']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    matWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.62,
      min: 0.45,
      max: 0.85,
      step: 0.05
    },
    hasToolKit: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasMagneticRail: {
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Emerald A3 Mat',
      values: { colorway: 'classic_emerald', accentColor: '', matWidth: 0.62, hasToolKit: true, hasMagneticRail: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Bare Desk Mat',
      values: { colorway: 'studio_slate', accentColor: '', matWidth: 0.45, hasToolKit: false, hasMagneticRail: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Drafting A2 Station',
      values: { colorway: 'drafting_navy', accentColor: '', matWidth: 0.85, hasToolKit: true, hasMagneticRail: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Late-Night LED Studio Mat',
      values: { colorway: 'studio_slate', accentColor: '#00E5FF', matWidth: 0.65, hasToolKit: true, hasMagneticRail: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Pastel Mint Craft Setup',
      values: { colorway: 'pastel_mint', accentColor: '#FF9E2C', matWidth: 0.72, hasToolKit: true, hasMagneticRail: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'precision_hobby_knife',
    'steel_drafting_ruler',
    'desktop_parts_organizer',
    'rotary_fabric_cutter'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_emerald', 'studio_slate', 'pastel_mint', 'drafting_navy'], 'classic_emerald');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const matWidth = clamp(options.matWidth, 0.45, 0.85, 0.62);
  const hasToolKit = options.hasToolKit !== undefined ? Boolean(options.hasToolKit) : true;
  const hasMagneticRail = options.hasMagneticRail !== undefined ? Boolean(options.hasMagneticRail) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, matWidth, hasToolKit, hasMagneticRail, nightMode, scale: scaleVal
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
    classic_emerald: {
      mat: '#2A7B5F', gridBg: '#267258', gridLine: '#E8F7EE', trim: '#2E363E',
      rail: '#3D4752', accent: '#FF9E2C', brass: '#D4A24C', steel: '#B8C4D0', stencil: '#8FD3F4'
    },
    studio_slate: {
      mat: '#46505C', gridBg: '#3E4854', gridLine: '#E2ECF5', trim: '#262C33',
      rail: '#323A44', accent: '#00E5FF', brass: '#D0A256', steel: '#C2CDD8', stencil: '#A6D8F5'
    },
    pastel_mint: {
      mat: '#5CA997', gridBg: '#539E8C', gridLine: '#FFF8EE', trim: '#47545E',
      rail: '#5C6B75', accent: '#FF6B7B', brass: '#DFB062', steel: '#C4CFD9', stencil: '#FFD39E'
    },
    drafting_navy: {
      mat: '#2E4C73', gridBg: '#274366', gridLine: '#E6F1FC', trim: '#222A36',
      rail: '#303C4E', accent: '#FFB830', brass: '#D8A64E', steel: '#BDC8D4', stencil: '#8CE2F4'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_emerald;
  const accentHex = resolveHex(accentColor, pal.accent);

  const S = scaleVal;
  const matW = matWidth * S;
  const matD = matWidth * 0.68 * S;
  const underlayH = 0.006 * S;
  const matH = 0.015 * S;
  const matTopY = underlayH + matH;
  const cornerArm = 0.068 * S;
  const cornerThick = 0.016 * S;
  const cornerH = matH + 0.007 * S;
  const railW = matW * 0.78;
  const railH = 0.032 * S;
  const railD = 0.064 * S;
  const railZ = -matD * 0.5 + railD * 0.5 + 0.014 * S;
  const rRivet = 0.0055 * S;
  const rScrew = 0.0045 * S;
  const rPuck = 0.019 * S;
  const rWeight = 0.022 * S;

  const L = strictLayout({
    S, matW, matD, underlayH, matH, matTopY,
    cornerArm, cornerThick, cornerH,
    railW, railH, railD, railZ,
    rRivet, rScrew, rPuck, rWeight,
    hasToolKit, hasMagneticRail
  });

  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.55, 2.35);

  const matSurface = makeMat('mat_cutting_surface', 'primary_surface', {
    color: pal.mat, roughness: 0.78, metalness: 0.02,
    microTexture: true, microKind: 'rubber', normalScale: 0.18,
    weathering: 'subtle'
  });
  const matRubberBase = makeMat('mat_rubber_base', 'secondary_trim', {
    color: '#252A30', roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'rubber', normalScale: 0.35
  });
  const matTrim = makeMat('mat_corner_guard', 'secondary_trim', {
    color: pal.trim, roughness: 0.54, metalness: 0.14
  });
  const matRail = makeMat('mat_rail_body', 'metal_hardware', {
    color: pal.rail, roughness: 0.36, metalness: 0.48, hdrMetalness: 0.82,
    microTexture: true, microKind: 'metal', normalScale: 0.18
  });
  const matSteel = makeMat('mat_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90,
    microTexture: true, microKind: 'metal', normalScale: 0.14
  });
  const matBrass = makeMat('mat_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
  });
  const matKnifeGrip = makeMat('mat_knife_grip', 'cloth_accent', {
    color: accentHex, roughness: 0.62, metalness: 0.04,
    microTexture: true, microKind: 'knurled_grip', normalScale: 0.32
  });
  const matStencil = makeMat('mat_acrylic_stencil', 'glass_clear', {
    color: pal.stencil, roughness: 0.14, metalness: 0.08,
    transparent: true, opacity: 0.72, depthWrite: false, side: THREE.FrontSide
  });
  const matCaseBody = makeMat('mat_case_body', 'secondary_trim', {
    color: '#3A424C', roughness: 0.46, metalness: 0.12
  });
  const matLed = makeMat('mat_led_accent', 'emissive_core', {
    color: accentHex, roughness: 0.16, metalness: 0.10,
    emissive: accentHex, emissiveIntensity: nightMode ? 1.45 : 0.14,
    dayEmissive: accentHex, dayEmissiveIntensity: 0.14,
    nightEmissive: accentHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_emerald;
    const aHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_cutting_surface) matByName.mat_cutting_surface.color.set(p.mat);
    if (matByName.mat_corner_guard) matByName.mat_corner_guard.color.set(p.trim);
    if (matByName.mat_rail_body) matByName.mat_rail_body.color.set(p.rail);
    if (matByName.mat_steel) matByName.mat_steel.color.set(p.steel);
    if (matByName.mat_brass) matByName.mat_brass.color.set(p.brass);
    if (matByName.mat_knife_grip) matByName.mat_knife_grip.color.set(aHex);
    if (matByName.mat_acrylic_stencil) matByName.mat_acrylic_stencil.color.set(p.stencil);
    if (matByName.mat_led_accent) {
      matByName.mat_led_accent.color.set(aHex);
      setDayEmissive(matByName.mat_led_accent, aHex, 0.14);
      setNightEmissive(matByName.mat_led_accent, aHex, 1.45);
    }
  });

  // 1. Primary Mat Assembly (Rubber Underlay + Self-Healing PVC Slab + 512px Metric Grid Decal)
  const underlayGeo = makeRoundedBox(L.matW - 0.028 * S, L.underlayH, L.matD - 0.028 * S, 0.0025 * S, 1, 2.4);
  const underlayMesh = markNamedPart(makeMesh('mat_rubber_base', underlayGeo, matRubberBase));
  underlayMesh.position.set(0, L.underlayH * 0.5, 0);
  animGroup.add(underlayMesh);
  underlayGeo.dispose();

  const matGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.matW, L.matH, L.matD, 0.0045 * S, 2, smoothVal));
  const matMesh = markNamedPart(makeMesh('mat_body', matGeo, matSurface));
  matMesh.position.set(0, L.underlayH + L.matH * 0.5, 0);
  animGroup.add(matMesh);
  matGeo.dispose();

  const matGridDecal = makeCanvasDecal('mat_grid_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.gridBg;
    ctx2d.fillRect(0, 0, w, h);

    const padX = 36;
    const padY = 34;
    const innerW = w - padX * 2;
    const innerH = h - padY * 2;
    const cols = 18;
    const rows = 12;
    const cellW = innerW / cols;
    const cellH = innerH / rows;

    ctx2d.strokeStyle = 'rgba(255,255,255,0.22)';
    ctx2d.lineWidth = 1;
    for (let i = 0; i <= cols * 2; i++) {
      const x = padX + i * (cellW * 0.5);
      ctx2d.beginPath();
      ctx2d.moveTo(x, padY);
      ctx2d.lineTo(x, padY + innerH);
      ctx2d.stroke();
    }
    for (let j = 0; j <= rows * 2; j++) {
      const y = padY + j * (cellH * 0.5);
      ctx2d.beginPath();
      ctx2d.moveTo(padX, y);
      ctx2d.lineTo(padX + innerW, y);
      ctx2d.stroke();
    }

    ctx2d.strokeStyle = pal.gridLine;
    ctx2d.lineWidth = 2;
    for (let i = 0; i <= cols; i++) {
      const x = padX + i * cellW;
      ctx2d.beginPath();
      ctx2d.moveTo(x, padY);
      ctx2d.lineTo(x, padY + innerH);
      ctx2d.stroke();
    }
    for (let j = 0; j <= rows; j++) {
      const y = padY + j * cellH;
      ctx2d.beginPath();
      ctx2d.moveTo(padX, y);
      ctx2d.lineTo(padX + innerW, y);
      ctx2d.stroke();
    }

    ctx2d.lineWidth = 3.2;
    ctx2d.strokeRect(padX, padY, innerW, innerH);

    // Center crosshair, protractor arc & 30/45/60 bias cutting lines
    const cx = w * 0.5;
    const cy = h * 0.52;
    ctx2d.strokeStyle = 'rgba(255,255,255,0.75)';
    ctx2d.lineWidth = 2;
    ctx2d.setLineDash([7, 5]);
    for (const deg of [30, 45, 60, 120, 135, 150]) {
      const rad = (deg * Math.PI) / 180;
      const len = innerH * 0.44;
      ctx2d.beginPath();
      ctx2d.moveTo(cx - Math.cos(rad) * len, cy - Math.sin(rad) * len);
      ctx2d.lineTo(cx + Math.cos(rad) * len, cy + Math.sin(rad) * len);
      ctx2d.stroke();
    }
    ctx2d.setLineDash([]);

    ctx2d.beginPath();
    ctx2d.arc(cx, cy, innerH * 0.24, Math.PI, 0);
    ctx2d.stroke();

    // Standard A5 inner guide box
    ctx2d.strokeStyle = accentHex;
    ctx2d.lineWidth = 2.4;
    ctx2d.strokeRect(padX + cellW * 4, padY + cellH * 2, cellW * 10, cellH * 8);

    // Border metric ticks and labels
    ctx2d.fillStyle = pal.gridLine;
    ctx2d.font = 'bold 14px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    for (let i = 0; i <= cols; i += 2) {
      const x = padX + i * cellW;
      ctx2d.fillText(`${i * 2}`, x, padY - 15, 28);
      ctx2d.fillText(`${i * 2}`, x, padY + innerH + 16, 28);
    }
    for (let j = 0; j <= rows; j += 2) {
      const y = padY + j * cellH;
      ctx2d.fillText(`${j * 2}`, padX - 18, y, 26);
      ctx2d.fillText(`${j * 2}`, padX + innerW + 18, y, 26);
    }

    ctx2d.font = 'bold 13px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('A3 SELF-HEALING 5-PLY', padX + 8, padY + innerH - 12, 190);
    ctx2d.textAlign = 'right';
    ctx2d.fillText('30° / 45° / 60° METRIC', padX + innerW - 8, padY + innerH - 12, 180);
  }, { width: 512, height: 384, roughness: 0.72, metalness: 0.02, transparent: false });

  mountSurfaceDecal('mat_grid_surface_decal', matMesh, matGridDecal, [L.matW - 0.044 * S, L.matD - 0.044 * S], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 2. Four Sculpted L-Shaped Corner Bumpers + 8 Brass Rivets + Side Lift Tabs + Brand Plate + Rear Hanging Tab
  const cornerPts = [
    [0, 0],
    [L.cornerArm, 0],
    [L.cornerArm, L.cornerThick],
    [L.cornerThick, L.cornerThick],
    [L.cornerThick, L.cornerArm],
    [0, L.cornerArm]
  ];
  const cornerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cornerPts, L.cornerH, 0.003 * S, {
    axis: 'y', cornerRadius: 0.004 * S, bevelSegments: 1
  }));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  const corners = [
    { tag: 'fl', x: -L.matW * 0.5 - 0.006 * S, z: L.matD * 0.5 + 0.006 * S, rotY: 0 },
    { tag: 'fr', x: L.matW * 0.5 + 0.006 * S, z: L.matD * 0.5 + 0.006 * S, rotY: Math.PI * 0.5 },
    { tag: 'br', x: L.matW * 0.5 + 0.006 * S, z: -L.matD * 0.5 - 0.006 * S, rotY: Math.PI },
    { tag: 'bl', x: -L.matW * 0.5 - 0.006 * S, z: -L.matD * 0.5 - 0.006 * S, rotY: -Math.PI * 0.5 }
  ];
  for (const c of corners) {
    const cg = makeGroup(`mat_corner_grp_${c.tag}`);
    cg.position.set(c.x, L.underlayH + L.cornerH * 0.5 - 0.001 * S, c.z);
    cg.rotation.y = c.rotY;

    const bumper = markNamedPart(makeMesh(`mat_corner_${c.tag}`, cornerGeo, matTrim));
    cg.add(bumper);

    const rivA = makeMesh(`mat_corner_rivet_${c.tag}_a`, rivetGeo, matBrass);
    rivA.position.set(L.cornerArm * 0.72, L.cornerH * 0.5 + 0.001 * S, -L.cornerThick * 0.5);
    cg.add(rivA);

    const rivB = makeMesh(`mat_corner_rivet_${c.tag}_b`, rivetGeo, matBrass);
    rivB.position.set(L.cornerThick * 0.5, L.cornerH * 0.5 + 0.001 * S, -L.cornerArm * 0.72);
    cg.add(rivB);

    animGroup.add(cg);
  }
  cornerGeo.dispose();
  rivetGeo.dispose();

  const liftTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.012 * S, 0.072 * S, 0.003 * S, 1, 2.4));
  for (const [sideTag, sx] of [['l', -1], ['r', 1]]) {
    const tab = markNamedPart(makeMesh(`mat_lift_tab_${sideTag}`, liftTabGeo, matTrim));
    tab.position.set(sx * (L.matW * 0.5 + 0.004 * S), L.underlayH + L.matH * 0.5, 0);
    animGroup.add(tab);
  }
  liftTabGeo.dispose();

  const brandPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.011 * S, 0.016 * S, 0.0025 * S, 1, 2.4));
  const brandPlate = markNamedPart(makeMesh('mat_brand_plate', brandPlateGeo, matBrass));
  brandPlate.position.set(0, L.underlayH + L.matH * 0.5, L.matD * 0.5 + 0.005 * S);
  animGroup.add(brandPlate);
  brandPlateGeo.dispose();

  const hangTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.010 * S, 0.022 * S, 0.003 * S, 1, 2.4));
  const hangTab = markNamedPart(makeMesh('mat_hang_tab', hangTabGeo, matTrim));
  hangTab.position.set(0, L.underlayH + L.matH * 0.5, -L.matD * 0.5 - 0.007 * S);
  animGroup.add(hangTab);
  hangTabGeo.dispose();

  // 3. Optional Rear Anodized Magnetic Tool Rail + Recessed Tray + Localized LED Task Bar
  if (L.hasMagneticRail) {
    const railGroup = markNamedPart(makeGroup('magnetic_tool_rail'));
    railGroup.position.set(0, L.matTopY - 0.003 * S, L.railZ);
    animGroup.add(railGroup);

    const railBodyGeo = makeRecessedPanel(L.railW, L.railH, L.railD, 0.011 * S, L.railH * 0.48, 0.004 * S, { upAxis: '+y' });
    const railBody = markNamedPart(makeMesh('rail_housing', railBodyGeo, matRail));
    railBody.position.set(0, L.railH * 0.5, 0);
    railGroup.add(railBody);
    railBodyGeo.dispose();

    const dividerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.009 * S, L.railH * 0.44, L.railD - 0.024 * S, 0.002 * S, 1, 2.4));
    for (const [dTag, dx] of [['l', -L.railW * 0.18], ['r', L.railW * 0.18]]) {
      const div = makeMesh(`rail_divider_${dTag}`, dividerGeo, matTrim);
      div.position.set(dx, L.railH * 0.68, 0);
      railGroup.add(div);
    }
    dividerGeo.dispose();

    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, L.railH + 0.006 * S, L.railD + 0.008 * S, 0.004 * S, 1, 2.4));
    const screwGeo = new THREE.CylinderGeometry(L.rScrew, L.rScrew, 0.006 * S, 6);
    for (const [eTag, sx] of [['l', -1], ['r', 1]]) {
      const cap = makeMesh(`rail_endcap_${eTag}`, capGeo, matTrim);
      cap.position.set(sx * (L.railW * 0.5 + 0.006 * S), L.railH * 0.5 + 0.002 * S, 0);
      railGroup.add(cap);

      const screw = makeMesh(`rail_screw_${eTag}`, screwGeo, matBrass);
      screw.rotation.z = Math.PI * 0.5;
      screw.position.set(sx * (L.railW * 0.5 + 0.015 * S), L.railH * 0.55, 0);
      railGroup.add(screw);
    }
    capGeo.dispose();
    screwGeo.dispose();

    const ledHoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railW * 0.74, 0.009 * S, 0.018 * S, 0.0025 * S, 1, 2.4));
    const ledHood = makeMesh('rail_led_hood', ledHoodGeo, matTrim);
    ledHood.position.set(0, L.railH - 0.002 * S, L.railD * 0.5 + 0.005 * S);
    railGroup.add(ledHood);
    ledHoodGeo.dispose();

    const ledStripGeo = makeRoundedBox(L.railW * 0.68, 0.007 * S, 0.009 * S, 0.002 * S, 1, 2.2);
    const ledStrip = markNamedPart(makeMesh('rail_led_strip', ledStripGeo, matLed, false));
    ledStrip.position.set(0, L.railH - 0.010 * S, L.railD * 0.5 + 0.004 * S);
    railGroup.add(ledStrip);
    ledStripGeo.dispose();

    const powerBtnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.012 * S, 0.010 * S, 0.003 * S, 1, 2.3));
    const powerBtn = makeMesh('rail_power_btn', powerBtnGeo, matLed, false);
    powerBtn.position.set(L.railW * 0.34, L.railH * 0.52, -L.railD * 0.5 - 0.003 * S);
    railGroup.add(powerBtn);
    powerBtnGeo.dispose();

    const puckGeo = makeLatheProfile([
      [0, 0], [L.rPuck, 0], [L.rPuck, 0.009 * S],
      [L.rPuck * 0.86, 0.012 * S], [L.rPuck * 0.42, 0.012 * S],
      [L.rPuck * 0.42, 0.018 * S], [0, 0.018 * S]
    ], 14);
    const magPuck = markNamedPart(makeMesh('rail_mag_puck', puckGeo, matBrass));
    magPuck.position.set(-L.railW * 0.32, L.railH * 0.52, 0);
    railGroup.add(magPuck);
    puckGeo.dispose();

    const matRailBackDecal = makeCanvasDecal('mat_rail_back_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#1E242B';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#D4A24C';
      ctx2d.lineWidth = 4;
      ctx2d.strokeRect(6, 6, w - 12, h - 12);
      ctx2d.fillStyle = '#E8F0F8';
      ctx2d.font = 'bold 18px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('MAG-RAIL 5V STUDIO', w * 0.5, h * 0.5, w - 24);
    }, { width: 256, height: 64, roughness: 0.38, metalness: 0.2, transparent: false });
    mountSurfaceDecal('rail_back_spec_plate', railBody, matRailBackDecal, [L.railW * 0.36, L.railH * 0.56], {
      face: '-z',
      surfaceOffset: 0.004 * S,
      parent: railGroup
    });
  }

  // 4. Optional Craft Tool Kit (Steel Safety Ruler, Utility Knife, Spare Blade Case, Acrylic Stencil + Brass Weights)
  if (L.hasToolKit) {
    // 4a. Steel Safety Ruler (Front-Left)
    const rulerLen = L.matW * 0.56;
    const rulerW = 0.044 * S;
    const rulerH = 0.008 * S;
    const rulerGroup = markNamedPart(makeGroup('craft_steel_ruler'));
    rulerGroup.position.set(-L.matW * 0.14, L.matTopY + 0.002 * S, L.matD * 0.25);
    rulerGroup.rotation.y = 0.07;
    animGroup.add(rulerGroup);

    const rulerGeo = bakeConvexEdgeHighlight(makeRoundedBox(rulerLen, rulerH, rulerW, 0.002 * S, 1, 2.4));
    const rulerBody = markNamedPart(makeMesh('ruler_body', rulerGeo, matSteel));
    rulerBody.position.set(0, rulerH * 0.5, 0);
    rulerGroup.add(rulerBody);
    rulerGeo.dispose();

    const guardGeo = bakeConvexEdgeHighlight(makeRoundedBox(rulerLen * 0.84, 0.015 * S, 0.011 * S, 0.003 * S, 1, 2.3));
    const fingerGuard = makeMesh('ruler_finger_guard', guardGeo, matTrim);
    fingerGuard.position.set(0.012 * S, rulerH + 0.006 * S, -rulerW * 0.18);
    rulerGroup.add(fingerGuard);
    guardGeo.dispose();

    const eyeletGeo = new THREE.TorusGeometry(0.0085 * S, 0.0028 * S, 8, 12);
    const hangRing = makeMesh('ruler_hang_ring', eyeletGeo, matBrass);
    hangRing.rotation.x = Math.PI * 0.5;
    hangRing.position.set(-rulerLen * 0.5 - 0.004 * S, rulerH * 0.5, 0);
    rulerGroup.add(hangRing);
    eyeletGeo.dispose();

    const matRulerDecal = makeCanvasDecal('mat_ruler_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#C4CED8';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#1E242B';
      ctx2d.fillStyle = '#1E242B';
      ctx2d.lineWidth = 2;
      const ticks = 30;
      for (let i = 0; i <= ticks; i++) {
        const x = 14 + (i / ticks) * (w - 28);
        const major = i % 5 === 0;
        ctx2d.beginPath();
        ctx2d.moveTo(x, h);
        ctx2d.lineTo(x, h - (major ? 22 : 12));
        ctx2d.stroke();
        if (major) {
          ctx2d.font = 'bold 12px sans-serif';
          ctx2d.textAlign = 'center';
          ctx2d.fillText(`${i}`, x, h - 26, 20);
        }
      }
    }, { width: 256, height: 64, roughness: 0.28, metalness: 0.45, transparent: false });
    mountSurfaceDecal('ruler_scale_decal', rulerBody, matRulerDecal, [rulerLen * 0.90, rulerW * 0.56], {
      face: '+y',
      offsetUV: [0, -rulerW * 0.16],
      surfaceOffset: 0.003 * S,
      parent: rulerGroup
    });

    // 4b. Sculpted Hobby Utility Knife (Right Zone, Asymmetric Hero Accent)
    const knifeGroup = markNamedPart(makeGroup('craft_utility_knife'));
    knifeGroup.position.set(L.matW * 0.25, L.matTopY + 0.002 * S, L.matD * 0.07);
    knifeGroup.rotation.y = -0.34;
    animGroup.add(knifeGroup);

    const handleLen = 0.138 * S;
    const handleH = 0.018 * S;
    const handleW = 0.028 * S;
    const handleGeo = bakeConvexEdgeHighlight(makeRoundedBox(handleLen, handleH, handleW, 0.006 * S, 2, 2.3));
    const knifeHandle = markNamedPart(makeMesh('knife_handle', handleGeo, matTrim));
    knifeHandle.position.set(0, handleH * 0.5, 0);
    knifeGroup.add(knifeHandle);
    handleGeo.dispose();

    const inlayGeo = makeRoundedBox(handleLen * 0.62, handleH + 0.003 * S, handleW * 0.72, 0.004 * S, 1, 2.3);
    const gripInlay = makeMesh('knife_grip_inlay', inlayGeo, matKnifeGrip);
    gripInlay.position.set(-0.012 * S, handleH * 0.5 + 0.001 * S, 0);
    knifeGroup.add(gripInlay);
    inlayGeo.dispose();

    const trackGeo = makeRoundedBox(handleLen * 0.56, 0.005 * S, 0.009 * S, 0.0015 * S, 1, 2.4);
    const sliderTrack = makeMesh('knife_slider_track', trackGeo, matSteel);
    sliderTrack.position.set(0.014 * S, handleH + 0.001 * S, 0);
    knifeGroup.add(sliderTrack);
    trackGeo.dispose();

    const thumbGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.010 * S, 0.016 * S, 0.003 * S, 1, 2.2));
    const thumbSlider = makeMesh('knife_thumb_slider', thumbGeo, matBrass);
    thumbSlider.position.set(0.026 * S, handleH + 0.005 * S, 0);
    knifeGroup.add(thumbSlider);
    thumbGeo.dispose();

    const bladePts = [
      [0, -0.008 * S],
      [0.044 * S, -0.008 * S],
      [0.056 * S, 0.008 * S],
      [0, 0.008 * S]
    ];
    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladePts, 0.0035 * S, 0.0008 * S, {
      axis: 'y', cornerRadius: 0.001 * S, bevelSegments: 1
    }));
    const knifeBlade = markNamedPart(makeMesh('knife_blade', bladeGeo, matSteel));
    knifeBlade.position.set(handleLen * 0.44, handleH * 0.48, 0);
    knifeGroup.add(knifeBlade);
    bladeGeo.dispose();

    const endCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, handleH * 0.88, handleW * 0.86, 0.004 * S, 1, 2.3));
    const endCap = makeMesh('knife_end_cap', endCapGeo, matBrass);
    endCap.position.set(-handleLen * 0.5 - 0.004 * S, handleH * 0.5, 0);
    knifeGroup.add(endCap);
    endCapGeo.dispose();

    // 4c. Spare Blade Dispenser Case (Back-Right, Clear of Rail)
    const caseGroup = markNamedPart(makeGroup('spare_blade_case'));
    caseGroup.position.set(L.matW * 0.27, L.matTopY + 0.002 * S, -L.matD * 0.15);
    caseGroup.rotation.y = 0.16;
    animGroup.add(caseGroup);

    const caseW = 0.096 * S;
    const caseH = 0.018 * S;
    const caseD = 0.036 * S;
    const caseGeo = bakeConvexEdgeHighlight(makeRoundedBox(caseW, caseH, caseD, 0.004 * S, 1, 2.35));
    const caseBody = markNamedPart(makeMesh('blade_case_body', caseGeo, matCaseBody));
    caseBody.position.set(0, caseH * 0.5, 0);
    caseGroup.add(caseBody);
    caseGeo.dispose();

    const lidGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, caseH + 0.004 * S, caseD + 0.004 * S, 0.004 * S, 1, 2.3));
    const caseLid = makeMesh('blade_case_lid', lidGeo, matKnifeGrip);
    caseLid.position.set(-caseW * 0.42, caseH * 0.5, 0);
    caseGroup.add(caseLid);
    lidGeo.dispose();

    const matCaseDecal = makeCanvasDecal('mat_case_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#F2C14E';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#222830';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(5, 5, w - 10, h - 10);
      ctx2d.fillStyle = '#222830';
      ctx2d.font = 'bold 20px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('10x BLADES', w * 0.5, h * 0.5, w - 20);
    }, { width: 128, height: 64, roughness: 0.42, metalness: 0.05, transparent: false });
    mountSurfaceDecal('blade_case_label', caseBody, matCaseDecal, [caseW * 0.58, caseD * 0.68], {
      face: '+y',
      offsetUV: [0.008 * S, 0],
      surfaceOffset: 0.003 * S,
      parent: caseGroup
    });

    // 4d. Translucent Acrylic Cutting Stencil + Twin Knurled Brass Pattern Weights (Center-Left)
    const stencilW = L.matW * 0.28;
    const stencilD = L.matD * 0.34;
    const stencilH = 0.009 * S;
    const stencilOuter = [
      [-stencilW * 0.5, -stencilD * 0.5],
      [stencilW * 0.5, -stencilD * 0.5],
      [stencilW * 0.5, stencilD * 0.5],
      [-stencilW * 0.5, stencilD * 0.5]
    ];
    const stencilHole = [
      [-stencilW * 0.22, -stencilD * 0.22],
      [stencilW * 0.22, -stencilD * 0.22],
      [stencilW * 0.22, stencilD * 0.22],
      [-stencilW * 0.22, stencilD * 0.22]
    ];
    const stencilGeo = makeBeveledExtrude(stencilOuter, stencilH, 0.0018 * S, {
      axis: 'y', cornerRadius: 0.008 * S, bevelSegments: 1, holes: [stencilHole]
    });
    const stencilMesh = markNamedPart(makeMesh('acrylic_stencil_plate', stencilGeo, matStencil, false));
    stencilMesh.position.set(-L.matW * 0.13, L.matTopY + stencilH * 0.5 - 0.001 * S, -L.matD * 0.06);
    stencilMesh.rotation.y = -0.06;
    animGroup.add(stencilMesh);
    stencilGeo.dispose();

    const weightGeo = makeLatheProfile([
      [0, 0], [L.rWeight, 0], [L.rWeight, 0.011 * S],
      [L.rWeight * 0.88, 0.014 * S], [L.rWeight * 0.52, 0.014 * S],
      [L.rWeight * 0.46, 0.020 * S], [0, 0.020 * S]
    ], 14);
    for (const [wIdx, wx, wz] of [
      [1, -L.matW * 0.13 - stencilW * 0.34, -L.matD * 0.06 - stencilD * 0.32],
      [2, -L.matW * 0.13 + stencilW * 0.34, -L.matD * 0.06 + stencilD * 0.32]
    ]) {
      const weight = markNamedPart(makeMesh(`brass_pattern_weight_${wIdx}`, weightGeo, matBrass));
      weight.position.set(wx, L.matTopY + stencilH - 0.001 * S, wz);
      animGroup.add(weight);
    }
    weightGeo.dispose();
  }

  // 5. Standard Sockets & Analytical Collider
  addSocket('top_stack', animGroup, [0, L.matTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'tool', 'pickup']
  });
  addSocket('slot_1', animGroup, [-L.matW * 0.22, L.matTopY, L.matD * 0.12], [0, 0, 0], {
    accepts: ['tool', 'prop_small']
  });
  addSocket('slot_2', animGroup, [L.matW * 0.22, L.matTopY, -L.matD * 0.08], [0, 0, 0], {
    accepts: ['tool', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_cutting_mat',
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