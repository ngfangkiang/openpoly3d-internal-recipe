// Asset: folding_mesh_screen | Pack: interior | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center
// 3-panel articulated folding mesh screen with woven diamond wire-mesh bays, turned feet, and optional brass sconces

export const meta = {
  id: 'folding_mesh_screen',
  name: 'Folding Mesh Screen',
  pack: 'interior',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'room_divider', 'hinged_wings', 'customizable_colorway'],
  sceneTags: ['interior', 'screen', 'mesh', 'divider', 'partition', 'furniture', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Center rail utility ledge for small decorative props or planters',
    top_stack: 'Top center rail crown for clip-on lights or lightweight accents'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'brass_walnut',
      options: ['brass_walnut', 'matte_iron', 'nordic_ash']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    panelHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.70,
      min: 1.40,
      max: 1.95,
      step: 0.05
    },
    hasTopSconces: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    foldAmount: {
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
      min: 0.80,
      max: 1.20,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Brass & Walnut Screen',
      values: { colorway: 'brass_walnut', accentColor: '', panelHeight: 1.70, hasTopSconces: true, foldAmount: 0.35, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Nordic Screen',
      values: { colorway: 'nordic_ash', accentColor: '', panelHeight: 1.40, hasTopSconces: false, foldAmount: 0.15, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Tall Loft Iron Screen',
      values: { colorway: 'matte_iron', accentColor: '', panelHeight: 1.95, hasTopSconces: true, foldAmount: 0.55, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Warm Sconce Evening',
      values: { colorway: 'brass_walnut', accentColor: '#FF9E2C', panelHeight: 1.75, hasTopSconces: true, foldAmount: 0.45, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Folded Minimal Partition',
      values: { colorway: 'matte_iron', accentColor: '#00E5FF', panelHeight: 1.65, hasTopSconces: false, foldAmount: 0.75, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'woven_rattan_lounge_chair',
    'brass_floor_reading_lamp',
    'ceramic_terracotta_planter',
    'walnut_side_console_table'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeSubdividedSheet,
    makeBeveledExtrude, makeStrutBetween, makeCanvasDecal, bakeConvexEdgeHighlight,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['brass_walnut', 'matte_iron', 'nordic_ash'], 'brass_walnut');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const panelHeight = clamp(options.panelHeight, 1.40, 1.95, 1.70);
  const hasTopSconces = options.hasTopSconces !== undefined ? Boolean(options.hasTopSconces) : true;
  const foldAmount = clamp(options.foldAmount, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.20, 1.0);

  setAppliedOptions({
    colorway, accentColor, panelHeight, hasTopSconces, foldAmount, nightMode, scale: scaleVal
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
    brass_walnut: { frame: '#7A4E2D', kick: '#5B4636', wire: '#B89452', hardware: '#D4A24C', glow: '#FF9E2C' },
    matte_iron:   { frame: '#363D47', kick: '#4C5460', wire: '#8A95A5', hardware: '#B8C4D0', glow: '#00E5FF' },
    nordic_ash:   { frame: '#D6B892', kick: '#8A9A86', wire: '#9C8A6E', hardware: '#C9A45A', glow: '#FFF0A8' }
  };
  const pal = PALETTES[colorway] || PALETTES.brass_walnut;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const panelW = 0.56 * S;
  const panelH = panelHeight * S;
  const legH = 0.105 * S;
  const stileW = 0.044 * S;
  const frameD = 0.038 * S;
  const railH = 0.042 * S;
  const kickH = 0.34 * S;
  const hingeGap = 0.022 * S;
  const innerW = panelW - stileW * 2;
  const kickBottomY = legH + railH;
  const midRailY = kickBottomY + kickH + railH * 0.5;
  const topRailY = panelH - railH * 0.5;
  const meshBottomY = midRailY + railH * 0.5;
  const meshTopY = topRailY - railH * 0.5;
  const meshBayH = meshTopY - meshBottomY;
  const foldAngle = foldAmount * (Math.PI * 0.42);
  const shelfY = midRailY + 0.015 * S;
  const shelfZ = frameD * 0.5 + 0.075 * S;

  const L = strictLayout({
    S, panelW, panelH, legH, stileW, frameD, railH, kickH, hingeGap,
    innerW, kickBottomY, midRailY, topRailY, meshBottomY, meshTopY, meshBayH,
    foldAngle, shelfY, shelfZ,
    smooth: roleProfile.smoothness || 2.45
  });

  const matFrame = makeMat('mat_screen_frame', 'wood_natural', {
    color: pal.frame, roughness: 0.74, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matKick = makeMat('mat_screen_kick', 'cloth_accent', {
    color: pal.kick, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matWire = makeMat('mat_screen_wire', 'metal_hardware', {
    color: pal.wire, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.88
  });
  const matHardware = makeMat('mat_screen_hardware', 'metal_hardware', {
    color: pal.hardware, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matGlow = makeMat('mat_screen_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matMeshGrid = makeCanvasDecal('mat_screen_mesh_grid', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#FFFFFF';
    ctx2d.lineWidth = 7;
    const step = 32;
    for (let i = -h; i <= w + h; i += step) {
      ctx2d.beginPath();
      ctx2d.moveTo(i, 0);
      ctx2d.lineTo(i + h, h);
      ctx2d.stroke();
      ctx2d.beginPath();
      ctx2d.moveTo(i, h);
      ctx2d.lineTo(i + h, 0);
      ctx2d.stroke();
    }
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(5, 5, w - 10, h - 10);
  }, {
    width: 256,
    height: 512,
    tint: pal.wire,
    roughness: 0.32,
    metalness: 0.52,
    alphaTest: 0.42,
    transparent: false,
    doubleSide: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.brass_walnut;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_screen_frame) matByName.mat_screen_frame.color.set(p.frame);
    if (matByName.mat_screen_kick) matByName.mat_screen_kick.color.set(p.kick);
    if (matByName.mat_screen_wire) matByName.mat_screen_wire.color.set(p.wire);
    if (matByName.mat_screen_mesh_grid) matByName.mat_screen_mesh_grid.color.set(p.wire);
    if (matByName.mat_screen_hardware) matByName.mat_screen_hardware.color.set(p.hardware);
    if (matByName.mat_screen_glow) {
      matByName.mat_screen_glow.color.set(gHex);
      setDayEmissive(matByName.mat_screen_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_screen_glow, gHex, 1.45);
    }
  });

  const stileH = L.panelH - L.legH;
  const stileGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.stileW, stileH, L.frameD, 0.008 * S, 2, L.smooth));
  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerW + 0.008 * S, L.railH, L.frameD - 0.006 * S, 0.007 * S, 2, L.smooth));
  const crownGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.panelW + 0.016 * S, 0.022 * S, L.frameD + 0.012 * S, 0.007 * S, 2, L.smooth));
  const footGeo = makeLatheProfile([
    [0, 0],
    [0.015 * S, 0],
    [0.017 * S, 0.024 * S],
    [0.023 * S, L.legH + 0.016 * S],
    [0, L.legH + 0.016 * S]
  ], 10);
  const ferruleGeo = makeLatheProfile([
    [0, 0],
    [0.016 * S, 0],
    [0.019 * S, 0.036 * S],
    [0, 0.036 * S]
  ], 10);
  const finialGeo = makeLatheProfile([
    [0, 0],
    [0.017 * S, 0],
    [0.013 * S, 0.014 * S],
    [0.022 * S, 0.036 * S],
    [0.015 * S, 0.056 * S],
    [0.004 * S, 0.068 * S],
    [0, 0.072 * S]
  ], 10);
  const kickFrontGeo = makeRecessedPanel(L.innerW + 0.006 * S, L.kickH + 0.006 * S, L.frameD * 0.36, 0.028 * S, 0.008 * S, 0.005 * S, { upAxis: '+z' });
  const meshSheetGeo = makeSubdividedSheet(L.innerW - 0.012 * S, L.meshBayH - 0.012 * S, 0.003 * S, { segX: 2, segY: 2, centered: true });
  const vWireGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.008 * S, L.meshBayH + 0.008 * S, 0.008 * S, 0.002 * S, 1, 2.8));
  const hWireGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerW + 0.008 * S, 0.008 * S, 0.008 * S, 0.002 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
  const medallionGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0.048 * S], [0.034 * S, 0], [0, -0.048 * S], [-0.034 * S, 0]],
    0.016 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 }
  ));

  const buildScreenPanel = (tag, host, centerX, isCenter) => {
    const panelGroup = new THREE.Group();
    panelGroup.name = `screen_panel_${tag}_group`;
    panelGroup.position.set(centerX, 0, 0);
    host.add(panelGroup);

    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const xPos = sx * (L.panelW * 0.5 - L.stileW * 0.5);

      const stile = markNamedPart(makeMesh(`screen_${tag}_stile_${sideTag}`, stileGeo, matFrame));
      stile.position.set(xPos, L.legH + stileH * 0.5, 0);
      panelGroup.add(stile);

      const foot = makeMesh(`screen_${tag}_foot_${sideTag}`, footGeo, matFrame);
      foot.position.set(xPos, 0, 0);
      const ferrule = makeMesh(`screen_${tag}_ferrule_${sideTag}`, ferruleGeo, matHardware);
      ferrule.position.set(xPos, 0, 0);
      const finial = makeMesh(`screen_${tag}_finial_${sideTag}`, finialGeo, matHardware);
      finial.position.set(xPos, L.panelH + 0.012 * S, 0);
      panelGroup.add(foot, ferrule, finial);

      for (const sz of [-1, 1]) {
        const fTag = sz > 0 ? 'f' : 'b';
        for (const [rIdx, ry] of [[1, L.midRailY], [2, L.topRailY]]) {
          const riv = makeMesh(`screen_${tag}_rivet_${sideTag}_${fTag}_${rIdx}`, rivetGeo, matHardware);
          riv.position.set(xPos, ry, sz * (L.frameD * 0.5 + 0.003 * S));
          panelGroup.add(riv);
        }
      }
    }

    const botRail = makeMesh(`screen_${tag}_rail_bot`, railGeo, matFrame);
    botRail.position.set(0, L.legH + L.railH * 0.5, 0);
    const midRail = markNamedPart(makeMesh(`screen_${tag}_rail_mid`, railGeo, matFrame));
    midRail.position.set(0, L.midRailY, 0);
    const topRail = makeMesh(`screen_${tag}_rail_top`, railGeo, matFrame);
    topRail.position.set(0, L.topRailY, 0);
    const crown = makeMesh(`screen_${tag}_crown`, crownGeo, matHardware);
    crown.position.set(0, L.panelH + 0.006 * S, 0);
    panelGroup.add(botRail, midRail, topRail, crown);

    const kickY = L.kickBottomY + L.kickH * 0.5;
    const kickF = makeMesh(`screen_${tag}_kick_f`, kickFrontGeo, matKick);
    kickF.position.set(0, kickY, L.frameD * 0.20);
    const kickB = makeMesh(`screen_${tag}_kick_b`, kickFrontGeo, matKick);
    kickB.rotation.y = Math.PI;
    kickB.position.set(0, kickY, -L.frameD * 0.20);
    panelGroup.add(kickF, kickB);

    const meshCenterY = L.meshBottomY + L.meshBayH * 0.5;
    const meshSheet = markNamedPart(makeMesh(`screen_${tag}_mesh_sheet`, meshSheetGeo, matMeshGrid, false));
    meshSheet.position.set(0, meshCenterY, 0);
    panelGroup.add(meshSheet);

    for (const [vi, vx] of [[1, -L.innerW * 0.24], [2, 0], [3, L.innerW * 0.24]]) {
      const vBar = makeMesh(`screen_${tag}_wire_v_${vi}`, vWireGeo, matWire);
      vBar.position.set(vx, meshCenterY, 0.0065 * S);
      panelGroup.add(vBar);
    }
    for (const [hi, frac] of [[1, 0.20], [2, 0.40], [3, 0.60], [4, 0.80]]) {
      const hBar = makeMesh(`screen_${tag}_wire_h_${hi}`, hWireGeo, matWire);
      hBar.position.set(0, L.meshBottomY + L.meshBayH * frac, -0.0065 * S);
      panelGroup.add(hBar);
    }

    const medallion = makeMesh(`screen_${tag}_medallion`, medallionGeo, matHardware);
    medallion.position.set(0, meshCenterY, 0);
    panelGroup.add(medallion);

    if (isCenter && hasTopSconces) {
      const ledgeW = L.innerW * 0.84;
      const ledgeD = 0.13 * S;
      const ledge = markNamedPart(makeMesh('screen_center_ledge', bakeConvexEdgeHighlight(makeRoundedBox(ledgeW, 0.022 * S, ledgeD, 0.006 * S, 2, L.smooth)), matFrame));
      ledge.position.set(0, L.shelfY, L.shelfZ);
      panelGroup.add(ledge);

      const guardBar = makeMesh('screen_ledge_guard', bakeConvexEdgeHighlight(makeRoundedBox(ledgeW - 0.016 * S, 0.008 * S, 0.008 * S, 0.002 * S, 1, 2.8)), matHardware);
      guardBar.position.set(0, L.shelfY + 0.028 * S, L.shelfZ + ledgeD * 0.44);
      panelGroup.add(guardBar);

      for (const sx of [-1, 1]) {
        const bTag = sx > 0 ? 'l' : 'r';
        const bx = sx * (ledgeW * 0.36);
        makeStrutBetween(`screen_ledge_brace_${bTag}`, [bx, L.shelfY - 0.075 * S, L.frameD * 0.45], [bx, L.shelfY - 0.006 * S, L.shelfZ + ledgeD * 0.25], 0.007 * S, matHardware, { parent: panelGroup, embed: 0.012 * S });
        makeStrutBetween(`screen_ledge_post_${bTag}`, [bx, L.shelfY + 0.006 * S, L.shelfZ + ledgeD * 0.44], [bx, L.shelfY + 0.032 * S, L.shelfZ + ledgeD * 0.44], 0.005 * S, matHardware, { parent: panelGroup, embed: 0.008 * S });
      }

      const rearBar = makeMesh('screen_rear_hook_bar', bakeConvexEdgeHighlight(makeRoundedBox(ledgeW, 0.024 * S, 0.014 * S, 0.005 * S, 1, 2.8)), matHardware);
      rearBar.position.set(0, L.midRailY, -L.frameD * 0.5 - 0.006 * S);
      panelGroup.add(rearBar);
      for (const [hIdx, hx] of [[1, -ledgeW * 0.30], [2, 0], [3, ledgeW * 0.30]]) {
        makeStrutBetween(`screen_rear_hook_${hIdx}`, [hx, L.midRailY, -L.frameD * 0.5 - 0.008 * S], [hx, L.midRailY + 0.022 * S, -L.frameD * 0.5 - 0.042 * S], 0.005 * S, matHardware, { parent: panelGroup, embed: 0.008 * S });
      }

      const shadeGeo = makeLatheProfile([
        [0, 0.072 * S],
        [0.022 * S, 0.072 * S],
        [0.056 * S, 0],
        [0.048 * S, 0],
        [0.018 * S, 0.064 * S],
        [0, 0.064 * S]
      ], 12);
      const bulbGeo = new THREE.SphereGeometry(0.021 * S, 8, 6);
      for (const sx of [-1, 1]) {
        const sTag = sx > 0 ? 'l' : 'r';
        const sxPos = sx * (L.innerW * 0.32);
        const mountY = L.topRailY + 0.010 * S;
        makeStrutBetween(`screen_sconce_stem_${sTag}`, [sxPos, mountY, 0], [sxPos, mountY + 0.11 * S, 0.055 * S], 0.008 * S, matHardware, { parent: panelGroup, embed: 0.012 * S });
        makeStrutBetween(`screen_sconce_neck_${sTag}`, [sxPos, mountY + 0.11 * S, 0.055 * S], [sxPos, mountY + 0.078 * S, 0.135 * S], 0.007 * S, matHardware, { parent: panelGroup, embed: 0.010 * S });
        const shade = markNamedPart(makeMesh(`screen_sconce_shade_${sTag}`, shadeGeo, matHardware));
        shade.position.set(sxPos, mountY + 0.012 * S, 0.145 * S);
        shade.rotation.x = 0.22;
        const bulb = makeMesh(`screen_sconce_bulb_${sTag}`, bulbGeo, matGlow, false);
        bulb.position.set(sxPos, mountY + 0.024 * S, 0.148 * S);
        panelGroup.add(shade, bulb);
      }
      shadeGeo.dispose();
      bulbGeo.dispose();
    }
  };

  buildScreenPanel('center', animGroup, 0, true);

  const hingeBarrelGeo = makeLatheProfile([
    [0, 0],
    [0.011 * S, 0],
    [0.013 * S, 0.008 * S],
    [0.011 * S, 0.014 * S],
    [0.011 * S, 0.054 * S],
    [0.013 * S, 0.060 * S],
    [0.011 * S, 0.068 * S],
    [0, 0.068 * S]
  ], 10);
  const hingeLeafGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.044 * S, 0.010 * S, 0.003 * S, 1, 2.8));
  const hingeYs = [L.kickBottomY + L.kickH * 0.5, L.meshBottomY + L.meshBayH * 0.36, L.topRailY - 0.11 * S];

  const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.panelW * 0.5 + L.hingeGap * 0.5, 0, 0], {
    role: 'door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-135, 135] },
    defaultOpenRatio: foldAmount
  }));
  const wingLOff = makeOffsetGroup(doorLPivot, 'wing_l_fold_offset', { rot: [0, -L.foldAngle, 0] });
  buildScreenPanel('wing_l', wingLOff, L.panelW * 0.5 + L.hingeGap * 0.5, false);

  const doorRPivot = markNamedPart(mountPivotAtLocal('door_r_pivot', animGroup, [-(L.panelW * 0.5 + L.hingeGap * 0.5), 0, 0], {
    role: 'door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-135, 135] },
    defaultOpenRatio: foldAmount
  }));
  const wingROff = makeOffsetGroup(doorRPivot, 'wing_r_fold_offset', { rot: [0, L.foldAngle, 0] });
  buildScreenPanel('wing_r', wingROff, -(L.panelW * 0.5 + L.hingeGap * 0.5), false);

  for (const sx of [-1, 1]) {
    const hTag = sx > 0 ? 'l' : 'r';
    const hx = sx * (L.panelW * 0.5 + L.hingeGap * 0.5);
    for (const [idx, hy] of hingeYs.entries()) {
      const barrel = makeMesh(`screen_hinge_${hTag}_${idx + 1}`, hingeBarrelGeo, matHardware);
      barrel.position.set(hx, hy - 0.034 * S, 0);
      const leaf = makeMesh(`screen_hinge_leaf_${hTag}_${idx + 1}`, hingeLeafGeo, matHardware);
      leaf.position.set(hx - sx * 0.012 * S, hy, 0);
      animGroup.add(barrel, leaf);
    }
  }

  stileGeo.dispose();
  railGeo.dispose();
  crownGeo.dispose();
  footGeo.dispose();
  ferruleGeo.dispose();
  finialGeo.dispose();
  kickFrontGeo.dispose();
  meshSheetGeo.dispose();
  vWireGeo.dispose();
  hWireGeo.dispose();
  rivetGeo.dispose();
  medallionGeo.dispose();
  hingeBarrelGeo.dispose();
  hingeLeafGeo.dispose();

  addSocket('slot_1', animGroup, [0, L.shelfY + 0.011 * S, L.shelfZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, L.panelH + 0.018 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_mesh_screen_main',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(wingLOff, {
    name: 'col_mesh_screen_wing_l',
    type: 'box',
    parentNode: wingLOff,
    layer: 'prop'
  });
  addAutoCollider(wingROff, {
    name: 'col_mesh_screen_wing_r',
    type: 'box',
    parentNode: wingROff,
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