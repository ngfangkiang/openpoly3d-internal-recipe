// Asset: wire_hanging_file_rack | Pack: office_tech | OpenPoly3D V1.0 Recipe
// Sculpted bent-wire hanging file organizer with staggered cardstock folders, articulated hero file, and optional clip-on caddy.

export const meta = {
  id: 'wire_hanging_file_rack',
  name: 'Wire Hanging File Rack',
  pack: 'office_tech',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.32,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['desktop_organizer', 'openable_drawer', 'surface_placement', 'customizable_colorway'],
  sceneTags: ['office', 'desk', 'file', 'rack', 'wire', 'organizer', 'folder', 'storage'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top rail plane above hanging files for placing small desk clips or notes',
    interior_socket: 'Inside the articulated hero hanging folder for document pickups or cards'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'matte_graphite',
      options: ['matte_graphite', 'brushed_brass', 'nordic_white']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    rackDepth: {
      type: 'number',
      group: 'proportion',
      default: 0.34,
      min: 0.26,
      max: 0.48,
      step: 0.02
    },
    folderCount: {
      type: 'integer',
      group: 'structure',
      default: 6,
      min: 3,
      max: 9,
      step: 1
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
      label: 'Graphite Desktop Rack',
      values: { colorway: 'matte_graphite', accentColor: '', rackDepth: 0.34, folderCount: 6, hasSideCaddy: true, openAmount: 0.0, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact White Tray',
      values: { colorway: 'nordic_white', accentColor: '', rackDepth: 0.26, folderCount: 3, hasSideCaddy: false, openAmount: 0.0, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Brass Archive',
      values: { colorway: 'brushed_brass', accentColor: '', rackDepth: 0.48, folderCount: 9, hasSideCaddy: true, openAmount: 0.5, scale: 1.25 }
    },
    night_or_state: {
      label: 'Active File Inspection',
      values: { colorway: 'matte_graphite', accentColor: '#00E5FF', rackDepth: 0.38, folderCount: 7, hasSideCaddy: true, openAmount: 0.85, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Minimal Brass Organizer',
      values: { colorway: 'brushed_brass', accentColor: '#FF9E2C', rackDepth: 0.42, folderCount: 5, hasSideCaddy: false, openAmount: 0.25, scale: 1.1 }
    }
  },
  relatedAssets: [
    'desktop_mesh_pen_cup',
    'stacked_letter_tray',
    'modern_desk_lamp',
    'ergonomic_office_desk'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['matte_graphite', 'brushed_brass', 'nordic_white'], 'matte_graphite');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const rackDepth = clamp(options.rackDepth, 0.26, 0.48, 0.34);
  const folderCount = clampInt(options.folderCount, 3, 9, 6);
  const hasSideCaddy = options.hasSideCaddy !== undefined ? Boolean(options.hasSideCaddy) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const S = clamp(options.scale, 0.8, 1.3, 1.0);

  setAppliedOptions({
    colorway, accentColor, rackDepth, folderCount, hasSideCaddy, openAmount, scale: S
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
    matte_graphite: {
      wire: '#343A44',
      trim: '#B8C4D0',
      rubber: '#23272E',
      folderA: '#3B6E8C',
      folderB: '#4E8268',
      folderC: '#C87D4B',
      accent: '#FF6B4A'
    },
    brushed_brass: {
      wire: '#C89B4B',
      trim: '#E4C178',
      rubber: '#3C322A',
      folderA: '#2F5D50',
      folderB: '#8C4A3B',
      folderC: '#495D7A',
      accent: '#FF9E2C'
    },
    nordic_white: {
      wire: '#DDE4EC',
      trim: '#A6B4C4',
      rubber: '#4A525E',
      folderA: '#5E8AB4',
      folderB: '#6BA38A',
      folderC: '#D49A6A',
      accent: '#2F6FD6'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.matte_graphite;
  const accentHex = resolveHex(accentColor, pal.accent);

  const rackW = 0.36 * S;
  const rackH = 0.265 * S;
  const rackD = rackDepth * S;
  const footH = 0.018 * S;
  const rWire = 0.0052 * S;
  const rGrid = 0.0033 * S;
  const rRod = 0.0030 * S;
  const halfW = rackW * 0.5;
  const halfD = rackD * 0.5;
  const baseY = footH + rWire;
  const railY = footH + rackH;
  const folderW = rackW - 0.028 * S;
  const folderH = rackH * 0.77;
  const folderThick = 0.011 * S;
  const folderLiftMax = 0.135 * S;
  const caddyW = 0.072 * S;
  const caddyH = 0.125 * S;
  const caddyD = 0.125 * S;

  const L = strictLayout({
    S, rackW, rackH, rackD, footH, rWire, rGrid, rRod,
    halfW, halfD, baseY, railY,
    folderW, folderH, folderThick, folderLiftMax,
    caddyW, caddyH, caddyD,
    folderCount, hasSideCaddy
  });

  const wireRough = colorway === 'nordic_white' ? 0.36 : (roleProfile.roughnessLadder?.metal ?? 0.28);
  const wireMetal = colorway === 'nordic_white' ? 0.24 : 0.54;

  const matWire = makeMat('mat_rack_wire', 'primary_surface', {
    color: pal.wire, roughness: wireRough, metalness: wireMetal, hdrMetalness: colorway === 'nordic_white' ? 0.35 : 0.88, microKind: 'metal'
  });
  const matTrim = makeMat('mat_rack_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92, microKind: 'metal'
  });
  const matRubber = makeMat('mat_rack_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matFolderA = makeMat('mat_folder_a', 'cloth_accent', {
    color: pal.folderA, roughness: 0.80, metalness: 0.01, microKind: 'cloth'
  });
  const matFolderB = makeMat('mat_folder_b', 'cloth_accent', {
    color: pal.folderB, roughness: 0.80, metalness: 0.01, microKind: 'cloth'
  });
  const matFolderC = makeMat('mat_folder_c', 'cloth_accent', {
    color: pal.folderC, roughness: 0.80, metalness: 0.01, microKind: 'cloth'
  });
  const matPaper = makeMat('mat_folder_paper', 'secondary_trim', {
    color: '#FAF4E8', roughness: 0.88, metalness: 0.0
  });
  const matTabClear = makeMat('mat_index_tab', 'glass_clear', {
    color: '#D8ECF8', roughness: 0.14, metalness: 0.08, transparent: true, opacity: 0.72, depthWrite: false
  });
  const matAccent = makeMat('mat_accent_tab', 'emissive_core', {
    color: accentHex, roughness: 0.16, metalness: 0.10,
    emissive: accentHex, emissiveIntensity: 0.22,
    dayEmissive: accentHex, dayEmissiveIntensity: 0.22,
    nightEmissive: accentHex, nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });
  const matSticky = makeMat('mat_sticky_notes', 'secondary_trim', {
    color: '#F5D76E', roughness: 0.84, metalness: 0.0
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.matte_graphite;
    const aHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_rack_wire) matByName.mat_rack_wire.color.set(p.wire);
    if (matByName.mat_rack_trim) matByName.mat_rack_trim.color.set(p.trim);
    if (matByName.mat_rack_rubber) matByName.mat_rack_rubber.color.set(p.rubber);
    if (matByName.mat_folder_a) matByName.mat_folder_a.color.set(p.folderA);
    if (matByName.mat_folder_b) matByName.mat_folder_b.color.set(p.folderB);
    if (matByName.mat_folder_c) matByName.mat_folder_c.color.set(p.folderC);
    if (matByName.mat_accent_tab) {
      matByName.mat_accent_tab.color.set(aHex);
      setDayEmissive(matByName.mat_accent_tab, aHex, 0.22);
      setNightEmissive(matByName.mat_accent_tab, aHex, 1.15);
    }
  });

  // 1. Non-slip rubber feet + brushed collar ferrules
  const footGeo = makeLatheProfile([
    [0, 0], [0.014 * S, 0], [0.013 * S, 0.008 * S], [0.010 * S, L.footH], [0, L.footH]
  ], 10);
  const ferruleGeo = makeLatheProfile([
    [0, L.footH * 0.55], [0.0115 * S, L.footH * 0.55], [0.0115 * S, L.footH + 0.005 * S], [0, L.footH + 0.005 * S]
  ], 10);
  const footInsetZ = L.halfD - 0.028 * S;
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const fx = sx * L.halfW;
      const fz = sz * footInsetZ;
      const foot = markNamedPart(makeMesh(`rack_foot_${tag}`, footGeo, matRubber));
      foot.position.set(fx, 0, fz);
      const fer = makeMesh(`rack_ferrule_${tag}`, ferruleGeo, matTrim);
      fer.position.set(fx, 0, fz);
      animGroup.add(foot, fer);
    }
  }
  footGeo.dispose();
  ferruleGeo.dispose();

  // 2. Continuous bent-wire left & right closed-loop side frames + rail caps + carry handles
  const cornerR = 0.022 * S;
  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.016 * S, 0.018 * S, 0.004 * S, 1, 2.6));
  const gripGeo = makeLatheProfile([
    [0, -0.042 * S], [0.0085 * S, -0.042 * S], [0.0095 * S, -0.028 * S],
    [0.0095 * S, 0.028 * S], [0.0085 * S, 0.042 * S], [0, 0.042 * S]
  ], 10);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const xSide = sx * L.halfW;
    const loopPts = [
      [xSide, L.baseY, -L.halfD + cornerR],
      [xSide, L.baseY, L.halfD - cornerR],
      [xSide, L.baseY + cornerR * 0.45, L.halfD - cornerR * 0.25],
      [xSide, L.baseY + cornerR, L.halfD],
      [xSide, L.railY - cornerR, L.halfD],
      [xSide, L.railY - cornerR * 0.35, L.halfD - cornerR * 0.30],
      [xSide, L.railY, L.halfD - cornerR],
      [xSide, L.railY, -L.halfD + cornerR],
      [xSide, L.railY - cornerR * 0.35, -L.halfD + cornerR * 0.30],
      [xSide, L.railY - cornerR, -L.halfD],
      [xSide, L.baseY + cornerR, -L.halfD],
      [xSide, L.baseY + cornerR * 0.45, -L.halfD + cornerR * 0.25]
    ];
    const sideLoopGeo = makeTaperedTube(loopPts, L.rWire, 36, 8, { closed: true });
    const sideLoop = markNamedPart(makeMesh(`wire_side_frame_${tag}`, sideLoopGeo, matWire));
    animGroup.add(sideLoop);
    sideLoopGeo.dispose();

    // Brushed metallic slide sleeve along top hanging rail
    makeStrutBetween(
      `rail_glide_sleeve_${tag}`,
      [xSide, L.railY + 0.0005 * S, -L.halfD + cornerR * 1.15],
      [xSide, L.railY + 0.0005 * S, L.halfD - cornerR * 1.15],
      L.rWire * 1.14,
      matTrim,
      { parent: animGroup, embed: 0.002 * S, radialSeg: 8 }
    );

    // Side horizontal tie wires (slightly inset to avoid coplanar overlap with vertical ribs)
    for (const [ti, tyFrac] of [0.34, 0.67].entries()) {
      const ty = L.baseY + L.rackH * tyFrac;
      makeStrutBetween(
        `wire_side_h_${tag}_${ti + 1}`,
        [xSide, ty, -L.halfD],
        [xSide, ty, L.halfD],
        L.rGrid,
        matWire,
        { parent: animGroup, embed: 0.004 * S, radialSeg: 6 }
      );
    }

    // Side vertical wire ribs (offset inward by 0.006 * S for clean welded overlap)
    const xRib = xSide - sx * 0.006 * S;
    const sideRibCount = L.rackD > 0.38 * S ? 4 : 3;
    for (let ri = 0; ri < sideRibCount; ri++) {
      const zFrac = (ri + 1) / (sideRibCount + 1) - 0.5;
      const rz = zFrac * (L.rackD - 0.05 * S);
      makeStrutBetween(
        `wire_side_v_${tag}_${ri + 1}`,
        [xRib, L.baseY, rz],
        [xRib, L.railY, rz],
        L.rGrid * 0.92,
        matWire,
        { parent: animGroup, embed: 0.004 * S, radialSeg: 6 }
      );
    }

    // Corner weld clamps at upper & lower front/rear corners
    for (const sz of [-1, 1]) {
      const cTop = makeMesh(`weld_clamp_top_${tag}_${sz > 0 ? 'f' : 'b'}`, clampGeo, matTrim);
      cTop.position.set(xSide, L.railY - cornerR * 1.15, sz * L.halfD);
      const cBot = makeMesh(`weld_clamp_bot_${tag}_${sz > 0 ? 'f' : 'b'}`, clampGeo, matTrim);
      cBot.position.set(xSide, L.baseY + cornerR * 1.15, sz * L.halfD);
      animGroup.add(cTop, cBot);
    }

    // Sculpted arched side carry handle + rubber grip sleeve
    const hY0 = L.railY - 0.018 * S;
    const hY1 = L.railY + 0.030 * S;
    const hOut = xSide + sx * 0.016 * S;
    const handlePts = [
      [xSide, hY0, -0.068 * S],
      [hOut, hY0 + 0.018 * S, -0.062 * S],
      [hOut, hY1, -0.044 * S],
      [hOut, hY1, 0.044 * S],
      [hOut, hY0 + 0.018 * S, 0.062 * S],
      [xSide, hY0, 0.068 * S]
    ];
    const handleGeo = makeTaperedTube(handlePts, L.rWire * 0.92, 18, 8);
    const handleMesh = markNamedPart(makeMesh(`wire_handle_${tag}`, handleGeo, matWire));
    animGroup.add(handleMesh);
    handleGeo.dispose();

    const gripMesh = makeMesh(`handle_grip_${tag}`, gripGeo, matRubber);
    gripMesh.rotation.x = Math.PI * 0.5;
    gripMesh.position.set(hOut, hY1, 0);
    animGroup.add(gripMesh);
  }
  clampGeo.dispose();
  gripGeo.dispose();

  // 3. Front & Rear U-arch top crossbars, bottom crossbars, and vertical wire ribs
  for (const sz of [-1, 1]) {
    const faceTag = sz > 0 ? 'front' : 'rear';
    const zFace = sz * L.halfD;
    const dipY = L.railY - 0.042 * S;
    const archPts = [
      [-L.halfW, L.railY - cornerR, zFace],
      [-L.halfW * 0.72, L.railY - cornerR * 0.8, zFace],
      [-L.halfW * 0.48, dipY, zFace],
      [L.halfW * 0.48, dipY, zFace],
      [L.halfW * 0.72, L.railY - cornerR * 0.8, zFace],
      [L.halfW, L.railY - cornerR, zFace]
    ];
    const archGeo = makeTaperedTube(archPts, L.rWire, 22, 8);
    const archMesh = markNamedPart(makeMesh(`wire_top_arch_${faceTag}`, archGeo, matWire));
    animGroup.add(archMesh);
    archGeo.dispose();

    makeStrutBetween(
      `wire_bot_bar_${faceTag}`,
      [-L.halfW, L.baseY + cornerR * 0.85, zFace],
      [L.halfW, L.baseY + cornerR * 0.85, zFace],
      L.rWire,
      matWire,
      { parent: animGroup, embed: 0.005 * S, radialSeg: 8 }
    );

    // Mid horizontal bar on front/rear face
    const midBarY = L.baseY + L.rackH * 0.42;
    makeStrutBetween(
      `wire_mid_bar_${faceTag}`,
      [-L.halfW, midBarY, zFace],
      [L.halfW, midBarY, zFace],
      L.rGrid,
      matWire,
      { parent: animGroup, embed: 0.005 * S, radialSeg: 6 }
    );

    // Vertical ribs on front/rear face (offset inward by 0.006 * S to prevent Z-fighting)
    const zRib = zFace - sz * 0.006 * S;
    for (const [vi, rxFrac] of [-0.36, -0.12, 0.12, 0.36].entries()) {
      const rx = rxFrac * L.rackW;
      const topY = Math.abs(rxFrac) > 0.3 ? L.railY - cornerR * 0.9 : dipY;
      makeStrutBetween(
        `wire_end_v_${faceTag}_${vi + 1}`,
        [rx, L.baseY + cornerR * 0.85, zRib],
        [rx, topY, zRib],
        L.rGrid * 0.92,
        matWire,
        { parent: animGroup, embed: 0.004 * S, radialSeg: 6 }
      );
    }
  }

  // 4. Bottom Wire Support Grid (longitudinal at baseY, transverse offset +0.006 * S in Y)
  for (const [li, lxFrac] of [-0.32, 0, 0.32].entries()) {
    const lx = lxFrac * L.rackW;
    makeStrutBetween(
      `wire_base_long_${li + 1}`,
      [lx, L.baseY, -L.halfD + cornerR * 0.9],
      [lx, L.baseY, L.halfD - cornerR * 0.9],
      L.rGrid,
      matWire,
      { parent: animGroup, embed: 0.004 * S, radialSeg: 6 }
    );
  }
  const botCrossCount = L.rackD > 0.38 * S ? 4 : 3;
  for (let ci = 0; ci < botCrossCount; ci++) {
    const cz = ((ci + 1) / (botCrossCount + 1) - 0.5) * (L.rackD - 0.05 * S);
    makeStrutBetween(
      `wire_base_cross_${ci + 1}`,
      [-L.halfW, L.baseY + 0.006 * S, cz],
      [L.halfW, L.baseY + 0.006 * S, cz],
      L.rGrid,
      matWire,
      { parent: animGroup, embed: 0.004 * S, radialSeg: 6 }
    );
  }

  // 5. Front & Rear Riveted Index Label Plates + Canvas Decals (4-view front/back polish)
  const labelPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.054 * S, 0.008 * S, 0.003 * S, 2, 2.5));
  const frontLabelHolder = markNamedPart(makeMesh('front_label_holder', labelPlateGeo, matTrim));
  frontLabelHolder.position.set(0, L.baseY + L.rackH * 0.42, L.halfD + 0.0065 * S);
  animGroup.add(frontLabelHolder);

  const rearLabelHolder = markNamedPart(makeMesh('rear_label_holder', labelPlateGeo, matTrim));
  rearLabelHolder.position.set(0, L.baseY + L.rackH * 0.42, -L.halfD - 0.0065 * S);
  animGroup.add(rearLabelHolder);
  labelPlateGeo.dispose();

  const matFrontDecal = makeCanvasDecal('mat_rack_front_label', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FAF6EE';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#343A44';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#242930';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('ACTIVE FILES', w * 0.5, h * 0.46, w - 32);
    ctx2d.strokeStyle = '#9BA4B0';
    ctx2d.lineWidth = 2;
    ctx2d.beginPath();
    ctx2d.moveTo(28, h * 0.60);
    ctx2d.lineTo(w - 28, h * 0.60);
    ctx2d.stroke();
    ctx2d.fillStyle = '#5B6470';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('ARCHIVE · A - Z', w * 0.5, h * 0.80, w - 32);
  }, { width: 256, height: 128, roughness: 0.72, metalness: 0.02, transparent: false });

  mountSurfaceDecal('front_index_card', frontLabelHolder, matFrontDecal, [0.098 * S, 0.040 * S], {
    face: '+z', surfaceOffset: 0.0042 * S, parent: animGroup
  });

  const matRearDecal = makeCanvasDecal('mat_rack_rear_label', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F2EFE8';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#525A66';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#2E343D';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('UNIT #04-B', w * 0.5, h * 0.48, w - 32);
    ctx2d.fillStyle = '#6C7582';
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.fillText('DESK ARCHIVE', w * 0.5, h * 0.76, w - 32);
  }, { width: 256, height: 128, roughness: 0.74, metalness: 0.02, transparent: false });

  mountSurfaceDecal('rear_index_card', rearLabelHolder, matRearDecal, [0.098 * S, 0.040 * S], {
    face: '-z', surfaceOffset: 0.0042 * S, parent: animGroup
  });

  // 6. Hanging File Folders + Articulated Hero Folder (prismatic_slide along +Y)
  const folderMats = [matFolderA, matFolderB, matFolderC];
  const heroIdx = Math.min(1, folderCount - 1);
  const usableZ = L.rackD - 0.088 * S;
  const folderStepZ = folderCount > 1 ? usableZ / (folderCount - 1) : 0;

  // Reusable hanging rod with bent end hooks resting cleanly on top side rails
  const rodY = L.railY + L.rWire + L.rRod * 0.8;
  const hookOutX = L.halfW + 0.011 * S;
  const hookDropY = L.railY - 0.008 * S;
  const rodGeo = makeTaperedTube([
    [-hookOutX, hookDropY, 0],
    [-hookOutX, rodY, 0],
    [-L.halfW + 0.006 * S, rodY, 0],
    [L.halfW - 0.006 * S, rodY, 0],
    [hookOutX, rodY, 0],
    [hookOutX, hookDropY, 0]
  ], L.rRod, 18, 6);

  const folderBodyGeo = makeRoundedBox(L.folderW, L.folderH, L.folderThick, 0.003 * S, 1, 2.6);
  const paperPackGeo = makeRoundedBox(L.folderW - 0.024 * S, L.folderH * 0.96, L.folderThick * 0.52, 0.0018 * S, 1, 2.8);
  const tabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.024 * S, 0.004 * S, 0.002 * S, 1, 2.5));
  const tabInsertGeo = makeRoundedBox(0.046 * S, 0.014 * S, 0.002 * S, 0.001 * S, 1, 2.8);

  const heroZ = folderCount > 1 ? usableZ * 0.5 - heroIdx * folderStepZ : 0;
  const folderHeroPivot = markNamedPart(mountPivotAtLocal('folder_hero_pivot', animGroup, [0, 0, heroZ], {
    role: 'file_pull',
    kind: 'prismatic_slide',
    axes: ['y'],
    limitsMeters: { y: [0, L.folderLiftMax] },
    defaultOpenRatio: openAmount
  }));
  const folderHeroOff = makeOffsetGroup(folderHeroPivot, 'folder_hero_offset', { pos: [0, openAmount * L.folderLiftMax, 0] });

  const matHeroSheetDecal = makeCanvasDecal('mat_hero_doc_header', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFFBF2';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#2E3A48';
    ctx2d.fillRect(16, 16, w - 32, 18);
    ctx2d.fillStyle = '#8A96A6';
    for (let li = 0; li < 4; li++) {
      ctx2d.fillRect(16, 48 + li * 16, (w - 32) * (li === 3 ? 0.6 : 0.92), 7);
    }
  }, { width: 128, height: 128, roughness: 0.85, metalness: 0.0, transparent: false });

  for (let i = 0; i < folderCount; i++) {
    const isHero = i === heroIdx;
    const fz = folderCount > 1 ? usableZ * 0.5 - i * folderStepZ : 0;
    const host = isHero ? folderHeroOff : animGroup;
    const localZ = isHero ? 0 : fz;
    const fMat = folderMats[i % folderMats.length];
    const microTiltZ = isHero ? 0 : (rand() - 0.5) * 0.028;

    const rod = makeMesh(`folder_rod_${i + 1}`, rodGeo, matTrim);
    rod.position.set(0, 0, localZ);
    host.add(rod);

    const bodyY = L.railY - L.folderH * 0.5 - 0.002 * S;
    const body = markNamedPart(makeMesh(`folder_body_${i + 1}`, folderBodyGeo, fMat));
    body.position.set(0, bodyY, localZ);
    host.add(body);

    const sheetY = bodyY + 0.011 * S;
    const sheet = makeMesh(`folder_sheets_${i + 1}`, paperPackGeo, matPaper);
    sheet.position.set((rand() - 0.5) * 0.008 * S, sheetY, localZ + 0.0012 * S);
    sheet.rotation.z = microTiltZ;
    host.add(sheet);

    if (isHero) {
      mountSurfaceDecal('hero_doc_preview', sheet, matHeroSheetDecal, [0.16 * S, 0.14 * S], {
        face: '+z', offsetUV: [0, 0.02 * S], surfaceOffset: 0.0038 * S, parent: host
      });
    }

    // Staggered index tabs across 5 horizontal lanes
    const lane = i % 5;
    const tabX = ((lane / 4) - 0.5) * (L.folderW - 0.075 * S);
    const tabY = L.railY + 0.011 * S;
    const tab = makeMesh(`folder_tab_${i + 1}`, tabGeo, isHero ? matAccent : matTabClear, false);
    tab.position.set(tabX, tabY, localZ);
    host.add(tab);

    if (!isHero) {
      const insert = makeMesh(`folder_tab_label_${i + 1}`, tabInsertGeo, matPaper, false);
      insert.position.set(tabX, tabY, localZ + 0.0002 * S);
      host.add(insert);
    }
  }
  rodGeo.dispose();
  folderBodyGeo.dispose();
  paperPackGeo.dispose();
  tabGeo.dispose();
  tabInsertGeo.dispose();

  // 7. Optional Clip-On Side Utility Caddy (-X side for asymmetrical desktop character)
  if (hasSideCaddy) {
    const cx = -(L.halfW + 0.014 * S + L.caddyW * 0.5);
    const cTopY = L.railY - 0.022 * S;
    const cBotY = cTopY - L.caddyH;
    const cHalfW = L.caddyW * 0.5;
    const cHalfD = L.caddyD * 0.5;

    // Twin wire J-hooks wrapping over the right side rail (-X)
    for (const [hi, hz] of [-0.036 * S, 0.036 * S].entries()) {
      const hookPts = [
        [-(L.halfW - 0.008 * S), L.railY - 0.012 * S, hz],
        [-(L.halfW - 0.006 * S), L.railY + L.rWire + 0.004 * S, hz],
        [-(L.halfW + 0.014 * S), L.railY + L.rWire + 0.004 * S, hz],
        [-(L.halfW + 0.014 * S), cTopY, hz]
      ];
      const hookGeo = makeTaperedTube(hookPts, L.rGrid, 14, 6);
      const hookMesh = makeMesh(`caddy_hook_${hi + 1}`, hookGeo, matTrim);
      animGroup.add(hookMesh);
      hookGeo.dispose();
    }

    // Caddy wire basket rings (top, mid, bottom) + corner vertical struts
    for (const [ri, ry] of [cTopY, (cTopY + cBotY) * 0.5, cBotY].entries()) {
      const ringGeo = makeTaperedTube([
        [cx - cHalfW, ry, -cHalfD],
        [cx + cHalfW, ry, -cHalfD],
        [cx + cHalfW, ry, cHalfD],
        [cx - cHalfW, ry, cHalfD]
      ], L.rGrid, 20, 6, { closed: true });
      const ringMesh = markNamedPart(makeMesh(`caddy_ring_${ri + 1}`, ringGeo, matWire));
      animGroup.add(ringMesh);
      ringGeo.dispose();
    }

    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        makeStrutBetween(
          `caddy_post_${sx > 0 ? 'i' : 'o'}_${sz > 0 ? 'f' : 'b'}`,
          [cx + sx * cHalfW, cBotY, sz * cHalfD],
          [cx + sx * cHalfW, cTopY, sz * cHalfD],
          L.rGrid * 0.9,
          matWire,
          { parent: animGroup, embed: 0.003 * S, radialSeg: 6 }
        );
      }
    }

    const caddyFloor = makeMesh('caddy_floor_plate', makeRoundedBox(L.caddyW - 0.004 * S, 0.006 * S, L.caddyD - 0.004 * S, 0.002 * S, 1, 2.6), matRubber);
    caddyFloor.position.set(cx, cBotY + 0.003 * S, 0);
    animGroup.add(caddyFloor);

    // Ballpoint pen angled inside caddy
    const penGeo = makeLatheProfile([
      [0, 0], [0.0018 * S, 0.012 * S], [0.0052 * S, 0.028 * S],
      [0.0055 * S, 0.145 * S], [0.0045 * S, 0.155 * S], [0, 0.155 * S]
    ], 8);
    const penMesh = markNamedPart(makeMesh('caddy_pen', penGeo, matTrim));
    penMesh.position.set(cx - 0.012 * S, cBotY + 0.006 * S, 0.022 * S);
    penMesh.rotation.set(0.10, 0.15, 0.14);
    animGroup.add(penMesh);
    penGeo.dispose();

    // Chunky accent highlighter marker
    const markerBody = markNamedPart(makeMesh('caddy_highlighter_body', makeRoundedBox(0.016 * S, 0.105 * S, 0.012 * S, 0.004 * S, 1, 2.6), matPaper));
    markerBody.position.set(cx + 0.012 * S, cBotY + 0.058 * S, -0.024 * S);
    markerBody.rotation.set(-0.08, 0.22, -0.10);
    const markerCap = makeMesh('caddy_highlighter_cap', bakeConvexEdgeHighlight(makeRoundedBox(0.017 * S, 0.036 * S, 0.013 * S, 0.004 * S, 1, 2.6)), matAccent);
    markerCap.position.set(cx + 0.017 * S, cBotY + 0.122 * S, -0.029 * S);
    markerCap.rotation.set(-0.08, 0.22, -0.10);
    animGroup.add(markerBody, markerCap);

    // Mini sticky-note pad resting in caddy
    const stickyPad = makeMesh('caddy_sticky_pad', makeRoundedBox(0.044 * S, 0.016 * S, 0.044 * S, 0.002 * S, 1, 2.6), matSticky);
    stickyPad.position.set(cx, cBotY + 0.014 * S, 0.004 * S);
    stickyPad.rotation.y = 0.08;
    animGroup.add(stickyPad);
  }

  // 8. Standard Hardware Interface Sockets & Physics Collider
  addSocket('top_stack', animGroup, [0, L.railY + 0.024 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', folderHeroOff, [0, L.railY - L.folderH * 0.22, 0], [0, 0, 0], {
    accepts: ['pickup', 'tome']
  });
  addAutoCollider(animGroup, {
    name: 'col_file_rack_body',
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