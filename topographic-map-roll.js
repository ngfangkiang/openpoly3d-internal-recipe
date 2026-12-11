// Asset: topographic_map_roll | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Partially unfurled expedition topographic map roll with 512px contour decal, leather straps, field compass kit, and optional carry tube.

export const meta = {
  id: 'topographic_map_roll',
  name: 'Topographic Map Roll',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'placeable_tabletop', 'inspectable_map', 'customizable_colorway'],
  sceneTags: ['camping', 'outdoor', 'map', 'topographic', 'explorer', 'cartography', 'compass', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 28, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Center of unfurled topographic map sheet for placing lanterns, cups, or small expedition tools',
    slot_1: 'Secondary corner spot on map sheet for notes, compasses, or small field pickups'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'expedition_parchment',
      options: ['expedition_parchment', 'alpine_blueprint', 'ranger_canvas']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    mapWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.74,
      min: 0.56,
      max: 0.96,
      step: 0.04
    },
    unrollAmount: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.30,
      max: 1.00,
      step: 0.05
    },
    kitLevel: {
      type: 'select',
      group: 'structure',
      default: 'full_expedition',
      options: ['scroll_only', 'field_kit', 'full_expedition']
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Expedition Parchment Kit',
      values: { colorway: 'expedition_parchment', accentColor: '', mapWidth: 0.74, unrollAmount: 0.78, kitLevel: 'full_expedition', nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Trail Scroll',
      values: { colorway: 'ranger_canvas', accentColor: '', mapWidth: 0.56, unrollAmount: 0.35, kitLevel: 'scroll_only', nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Surveyor Spread',
      values: { colorway: 'expedition_parchment', accentColor: '', mapWidth: 0.94, unrollAmount: 1.00, kitLevel: 'full_expedition', nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Alpine Blueprint',
      values: { colorway: 'alpine_blueprint', accentColor: '#00E5FF', mapWidth: 0.78, unrollAmount: 0.85, kitLevel: 'field_kit', nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Ranger Field Table Map',
      values: { colorway: 'ranger_canvas', accentColor: '#FF9E2C', mapWidth: 0.86, unrollAmount: 0.60, kitLevel: 'field_kit', nightMode: false, scale: 1.1 }
    }
  },
  relatedAssets: [
    'brass_field_compass',
    'camping_oil_lantern',
    'explorer_leather_backpack',
    'wooden_camp_folding_table'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeBeveledExtrude, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['expedition_parchment', 'alpine_blueprint', 'ranger_canvas'], 'expedition_parchment');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const mapWidth = clamp(options.mapWidth, 0.56, 0.96, 0.74);
  const unrollAmount = clamp(options.unrollAmount, 0.30, 1.00, 0.78);
  const kitLevel = pick(options.kitLevel, ['scroll_only', 'field_kit', 'full_expedition'], 'full_expedition');
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, mapWidth, unrollAmount, kitLevel, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    expedition_parchment: {
      paper: '#F2E5C8', paperInk: '#5C4024', contour: '#8F6A42', river: '#4A8BB5',
      leather: '#6A4125', wood: '#8B5A32', brass: '#D4A24C', iron: '#3E4652',
      matBase: '#4B3A2C', pencil: '#D99B38', accent: '#FF5A36'
    },
    alpine_blueprint: {
      paper: '#1F4B7A', paperInk: '#D8EEFF', contour: '#69B3E7', river: '#8FD3F4',
      leather: '#3B424D', wood: '#5A4A3E', brass: '#B8C4D0', iron: '#2C333D',
      matBase: '#27303C', pencil: '#E2C285', accent: '#00E5FF'
    },
    ranger_canvas: {
      paper: '#E6DEC6', paperInk: '#3D4A35', contour: '#6B7D56', river: '#4B8E8D',
      leather: '#5A3A22', wood: '#70492A', brass: '#CFA049', iron: '#3A414A',
      matBase: '#3A4A3B', pencil: '#C94B3B', accent: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.expedition_parchment;
  const accentHex = resolveHex(accentColor, pal.accent);

  const S = scaleVal;
  const mapW = mapWidth * S;
  const sheetD = (0.24 + 0.36 * unrollAmount) * S;
  const rRearRoll = (0.068 - 0.016 * unrollAmount) * S;
  const rFrontRoll = 0.024 * S;
  const matH = 0.014 * S;
  const sheetThick = 0.010 * S;
  const sheetTopY = matH + sheetThick;
  const rearRollZ = -sheetD * 0.5 - rRearRoll * 0.45;
  const frontRollZ = sheetD * 0.5 + rFrontRoll * 0.45;
  const sheetCenterZ = (rearRollZ + frontRollZ) * 0.5;
  const rTube = 0.056 * S;
  const tubeLen = mapW + 0.06 * S;
  const tubeZ = rearRollZ - (rRearRoll + rTube + 0.022 * S);
  const rCompass = 0.052 * S;
  const compassH = 0.026 * S;
  const hasFieldKit = kitLevel === 'field_kit' || kitLevel === 'full_expedition';
  const hasCarryTube = kitLevel === 'full_expedition';

  const L = strictLayout({
    S, mapW, sheetD, rRearRoll, rFrontRoll, matH, sheetThick, sheetTopY,
    rearRollZ, frontRollZ, sheetCenterZ, rTube, tubeLen, tubeZ,
    rCompass, compassH, hasFieldKit, hasCarryTube
  });

  const matPaper = makeMat('mat_map_paper', 'primary_surface', {
    color: pal.paper, roughness: 0.86, metalness: 0.0, weathering: roleProfile.weatheringPreset
  });
  const matLeather = makeMat('mat_map_leather', 'cloth_accent', {
    color: pal.leather, roughness: 0.72, metalness: 0.03, microTexture: true, microKind: 'leather'
  });
  const matBaseMat = makeMat('mat_field_pad', 'secondary_trim', {
    color: pal.matBase, roughness: 0.84, metalness: 0.02, microTexture: true, microKind: 'cloth_fold'
  });
  const matWood = makeMat('mat_scroll_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02
  });
  const matBrass = makeMat('mat_map_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_map_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.84
  });
  const matPencil = makeMat('mat_pencil_wood', 'wood_natural', {
    color: pal.pencil, roughness: 0.64, metalness: 0.02
  });
  const matEraser = makeMat('mat_pencil_eraser', 'organic_skin', {
    color: '#E07A7A', roughness: 0.82, metalness: 0.0
  });
  const matGlass = makeMat('mat_compass_glass', 'glass_clear', {
    color: '#C8ECFF', roughness: 0.10, metalness: 0.14,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });
  const matAccentGlow = makeMat('mat_waypoint_glow', 'emissive_core', {
    color: accentHex, roughness: 0.14, metalness: 0.12,
    emissive: accentHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: accentHex, dayEmissiveIntensity: 0.22,
    nightEmissive: accentHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.expedition_parchment;
    const aHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_map_paper) matByName.mat_map_paper.color.set(p.paper);
    if (matByName.mat_map_leather) matByName.mat_map_leather.color.set(p.leather);
    if (matByName.mat_field_pad) matByName.mat_field_pad.color.set(p.matBase);
    if (matByName.mat_scroll_wood) matByName.mat_scroll_wood.color.set(p.wood);
    if (matByName.mat_map_brass) matByName.mat_map_brass.color.set(p.brass);
    if (matByName.mat_map_iron) matByName.mat_map_iron.color.set(p.iron);
    if (matByName.mat_pencil_wood) matByName.mat_pencil_wood.color.set(p.pencil);
    if (matByName.mat_waypoint_glow) {
      matByName.mat_waypoint_glow.color.set(aHex);
      setDayEmissive(matByName.mat_waypoint_glow, aHex, 0.22);
      setNightEmissive(matByName.mat_waypoint_glow, aHex, 1.45);
    }
  });

  const padGeo = makeRoundedBox(L.mapW + 0.044 * S, L.matH, L.sheetD + 0.044 * S, 0.006 * S, 2, 2.4);
  const padMesh = markNamedPart(makeMesh('map_base_mat', padGeo, matBaseMat));
  padMesh.position.set(0, L.matH * 0.5, L.sheetCenterZ);
  animGroup.add(padMesh);
  padGeo.dispose();

  const sheetGeo = makeRoundedBox(L.mapW, L.sheetThick, L.sheetD, 0.003 * S, 2, 2.6);
  const sheetMesh = markNamedPart(makeMesh('map_sheet_body', sheetGeo, matPaper));
  sheetMesh.position.set(0, L.matH + L.sheetThick * 0.5 - 0.0015 * S, L.sheetCenterZ);
  animGroup.add(sheetMesh);
  sheetGeo.dispose();

  const matTopoDecal = makeCanvasDecal('mat_topo_map_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.paper;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = pal.paperInk;
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(16, 16, w - 32, h - 32);
    ctx2d.lineWidth = 2;
    ctx2d.strokeRect(24, 24, w - 48, h - 48);

    ctx2d.strokeStyle = pal.contour;
    ctx2d.globalAlpha = 0.28;
    ctx2d.lineWidth = 1.5;
    for (let i = 1; i < 6; i++) {
      const gx = 24 + ((w - 48) * i) / 6;
      ctx2d.beginPath(); ctx2d.moveTo(gx, 24); ctx2d.lineTo(gx, h - 24); ctx2d.stroke();
    }
    for (let j = 1; j < 5; j++) {
      const gy = 24 + ((h - 48) * j) / 5;
      ctx2d.beginPath(); ctx2d.moveTo(24, gy); ctx2d.lineTo(w - 24, gy); ctx2d.stroke();
    }
    ctx2d.globalAlpha = 1.0;

    const peaks = [
      { cx: w * 0.30, cy: h * 0.36, rx: 115, ry: 82, rings: 5, label: '1842m' },
      { cx: w * 0.68, cy: h * 0.58, rx: 105, ry: 74, rings: 5, label: '1490m' },
      { cx: w * 0.54, cy: h * 0.26, rx: 68, ry: 48, rings: 3, label: '1210m' }
    ];
    for (const pk of peaks) {
      for (let r = pk.rings; r >= 1; r--) {
        const f = r / pk.rings;
        ctx2d.strokeStyle = pal.contour;
        ctx2d.lineWidth = r === 1 ? 3.2 : 2.0;
        ctx2d.beginPath();
        for (let k = 0; k <= 36; k++) {
          const ang = (k / 36) * Math.PI * 2;
          const wobble = 1 + 0.14 * Math.sin(ang * 3 + r) + 0.08 * Math.cos(ang * 2 - r);
          const px = pk.cx + Math.cos(ang) * pk.rx * f * wobble;
          const py = pk.cy + Math.sin(ang) * pk.ry * f * wobble;
          if (k === 0) ctx2d.moveTo(px, py); else ctx2d.lineTo(px, py);
        }
        ctx2d.closePath();
        ctx2d.stroke();
      }
      ctx2d.fillStyle = pal.paperInk;
      ctx2d.beginPath();
      ctx2d.moveTo(pk.cx, pk.cy - 9);
      ctx2d.lineTo(pk.cx + 8, pk.cy + 6);
      ctx2d.lineTo(pk.cx - 8, pk.cy + 6);
      ctx2d.closePath();
      ctx2d.fill();
      ctx2d.font = 'bold 16px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText(pk.label, pk.cx, pk.cy + 24, 96);
    }

    ctx2d.strokeStyle = pal.river;
    ctx2d.lineWidth = 8;
    ctx2d.lineCap = 'round';
    ctx2d.beginPath();
    ctx2d.moveTo(32, h * 0.78);
    ctx2d.bezierCurveTo(w * 0.28, h * 0.68, w * 0.44, h * 0.48, w * 0.52, h * 0.52);
    ctx2d.bezierCurveTo(w * 0.64, h * 0.56, w * 0.78, h * 0.32, w - 32, h * 0.24);
    ctx2d.stroke();

    ctx2d.strokeStyle = accentHex;
    ctx2d.lineWidth = 4;
    ctx2d.setLineDash([12, 8]);
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.16, h * 0.66);
    ctx2d.quadraticCurveTo(w * 0.34, h * 0.42, w * 0.54, h * 0.28);
    ctx2d.quadraticCurveTo(w * 0.64, h * 0.44, w * 0.68, h * 0.58);
    ctx2d.stroke();
    ctx2d.setLineDash([]);

    const rx = w * 0.16;
    const ry = h * 0.20;
    ctx2d.strokeStyle = pal.paperInk;
    ctx2d.lineWidth = 2.5;
    ctx2d.beginPath(); ctx2d.arc(rx, ry, 28, 0, Math.PI * 2); ctx2d.stroke();
    ctx2d.fillStyle = accentHex;
    ctx2d.beginPath();
    ctx2d.moveTo(rx, ry - 26); ctx2d.lineTo(rx + 8, ry); ctx2d.lineTo(rx, ry + 6); ctx2d.lineTo(rx - 8, ry);
    ctx2d.closePath(); ctx2d.fill();
    ctx2d.fillStyle = pal.paperInk;
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('N', rx, ry - 32, 32);

    ctx2d.fillStyle = pal.paperInk;
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('SECTOR IV · RIDGE TOPO', 38, h - 38, 260);
  }, { width: 512, height: 512, roughness: 0.84, metalness: 0.0 });

  mountSurfaceDecal('map_topo_decal', sheetMesh, matTopoDecal, [L.mapW * 0.94, L.sheetD * 0.92], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const rearHw = L.mapW * 0.5;
  const rearRollGeo = makeLatheProfile([
    [0, -rearHw],
    [L.rRearRoll * 0.92, -rearHw],
    [L.rRearRoll, -rearHw + 0.008 * S],
    [L.rRearRoll, rearHw - 0.008 * S],
    [L.rRearRoll * 0.92, rearHw],
    [0, rearHw]
  ], 22);
  const rearRollMesh = markNamedPart(makeMesh('rear_scroll_roll', rearRollGeo, matPaper));
  rearRollMesh.rotation.z = -Math.PI * 0.5;
  rearRollMesh.position.set(0, L.rRearRoll, L.rearRollZ);
  animGroup.add(rearRollMesh);
  rearRollGeo.dispose();

  const matSpiralDecal = makeCanvasDecal('mat_scroll_spiral_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.paper;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.paperInk;
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    const cx = w * 0.5;
    const cy = h * 0.5;
    for (let i = 0; i <= 140; i++) {
      const t = i / 140;
      const ang = t * Math.PI * 2 * 4.5;
      const rad = (0.14 + 0.80 * t) * (w * 0.46);
      const px = cx + Math.cos(ang) * rad;
      const py = cy + Math.sin(ang) * rad;
      if (i === 0) ctx2d.moveTo(px, py); else ctx2d.lineTo(px, py);
    }
    ctx2d.stroke();
  }, { width: 128, height: 128, clipCircle: true, roughness: 0.86, metalness: 0.0 });

  mountSurfaceDecal('rear_spiral_end_l', rearRollMesh, matSpiralDecal, [L.rRearRoll * 1.72, L.rRearRoll * 1.72], {
    face: '+x', shape: 'circle', surfaceOffset: 0.004 * S, parent: animGroup
  });
  mountSurfaceDecal('rear_spiral_end_r', rearRollMesh, matSpiralDecal, [L.rRearRoll * 1.72, L.rRearRoll * 1.72], {
    face: '-x', shape: 'circle', surfaceOffset: 0.004 * S, parent: animGroup
  });

  const finialGeo = makeLatheProfile([
    [0, 0],
    [0.015 * S, 0],
    [0.015 * S, 0.016 * S],
    [0.024 * S, 0.022 * S],
    [0.026 * S, 0.036 * S],
    [0.014 * S, 0.048 * S],
    [0, 0.052 * S]
  ], 14);
  const collarGeo = makeLatheProfile([
    [0, 0],
    [0.022 * S, 0],
    [0.024 * S, 0.005 * S],
    [0.024 * S, 0.014 * S],
    [0.022 * S, 0.018 * S],
    [0, 0.018 * S]
  ], 14);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const finial = makeMesh(`rear_rod_finial_${tag}`, finialGeo, matWood);
    finial.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    finial.position.set(sx * (rearHw - 0.006 * S), L.rRearRoll, L.rearRollZ);
    animGroup.add(finial);

    const collar = makeMesh(`rear_finial_collar_${tag}`, collarGeo, matBrass);
    collar.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    collar.position.set(sx * (rearHw - 0.004 * S), L.rRearRoll, L.rearRollZ);
    animGroup.add(collar);
  }
  finialGeo.dispose();
  collarGeo.dispose();

  const frontRollGeo = makeLatheProfile([
    [0, -rearHw],
    [L.rFrontRoll * 0.90, -rearHw],
    [L.rFrontRoll, -rearHw + 0.006 * S],
    [L.rFrontRoll, rearHw - 0.006 * S],
    [L.rFrontRoll * 0.90, rearHw],
    [0, rearHw]
  ], 18);
  const frontRollMesh = markNamedPart(makeMesh('front_scroll_lip', frontRollGeo, matPaper));
  frontRollMesh.rotation.z = -Math.PI * 0.5;
  frontRollMesh.position.set(0, L.rFrontRoll, L.frontRollZ);
  animGroup.add(frontRollMesh);
  frontRollGeo.dispose();

  mountSurfaceDecal('front_spiral_end_l', frontRollMesh, matSpiralDecal, [L.rFrontRoll * 1.65, L.rFrontRoll * 1.65], {
    face: '+x', shape: 'circle', surfaceOffset: 0.0035 * S, parent: animGroup
  });
  mountSurfaceDecal('front_spiral_end_r', frontRollMesh, matSpiralDecal, [L.rFrontRoll * 1.65, L.rFrontRoll * 1.65], {
    face: '-x', shape: 'circle', surfaceOffset: 0.0035 * S, parent: animGroup
  });

  const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.016 * S, 0.032 * S, 0.004 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
  const cornerWeightGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.034 * S, -0.022 * S], [0.034 * S, -0.022 * S], [0.026 * S, 0.022 * S], [-0.026 * S, 0.022 * S]],
    0.014 * S, 0.0035 * S, { axis: 'y', cornerRadius: 0.005 * S, bevelSegments: 1 }
  ));

  const rStrap = L.rRearRoll + 0.004 * S;
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const strapX = sx * L.mapW * 0.28;
    const strapPts = [];
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * Math.PI * 2;
      strapPts.push([strapX, L.rRearRoll + Math.sin(a) * rStrap, L.rearRollZ + Math.cos(a) * rStrap]);
    }
    const strapGeo = makeTaperedTube(strapPts, 0.0065 * S, 20, 8, {
      closed: true, profile: 'strap', aspect: 2.3, normalHint: [1, 0, 0]
    });
    const strap = markNamedPart(makeMesh(`leather_strap_${tag}`, strapGeo, matLeather));
    animGroup.add(strap);
    strapGeo.dispose();

    const buckle = makeMesh(`strap_buckle_${tag}`, buckleGeo, matBrass);
    buckle.position.set(strapX, L.rRearRoll + rStrap * 0.84, L.rearRollZ + rStrap * 0.56);
    buckle.rotation.x = 0.56;
    animGroup.add(buckle);

    const rivet = makeMesh(`strap_rivet_${tag}`, rivetGeo, matBrass);
    rivet.position.set(strapX, L.rRearRoll + rStrap * 0.96, L.rearRollZ - rStrap * 0.22);
    animGroup.add(rivet);

    const weight = makeMesh(`sheet_corner_weight_${tag}`, cornerWeightGeo, matBrass);
    weight.position.set(sx * (L.mapW * 0.5 - 0.052 * S), L.sheetTopY + 0.005 * S, L.frontRollZ - L.rFrontRoll - 0.036 * S);
    weight.rotation.y = sx * 0.16;
    animGroup.add(weight);
  }
  buckleGeo.dispose();
  rivetGeo.dispose();
  cornerWeightGeo.dispose();

  if (L.hasFieldKit) {
    const compassX = -L.mapW * 0.26;
    const compassZ = L.sheetCenterZ + L.sheetD * 0.20;

    const compassBodyGeo = makeLatheProfile([
      [0, 0],
      [L.rCompass * 0.94, 0],
      [L.rCompass, 0.005 * S],
      [L.rCompass, L.compassH * 0.78],
      [L.rCompass * 0.90, L.compassH],
      [0, L.compassH]
    ], 22);
    const compassMesh = markNamedPart(makeMesh('compass_housing', compassBodyGeo, matBrass));
    compassMesh.position.set(compassX, L.sheetTopY - 0.002 * S, compassZ);
    animGroup.add(compassMesh);
    compassBodyGeo.dispose();

    const bezel = makeMesh('compass_bezel', new THREE.TorusGeometry(L.rCompass * 0.88, 0.006 * S, 8, 22), matBrass);
    bezel.rotation.x = Math.PI * 0.5;
    bezel.position.set(compassX, L.sheetTopY + L.compassH - 0.001 * S, compassZ);
    animGroup.add(bezel);

    const matCompassDial = makeCanvasDecal('mat_compass_dial_decal', (ctx2d, w, h) => {
      const cx = w * 0.5;
      const cy = h * 0.5;
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#3A414A';
      ctx2d.lineWidth = 6;
      ctx2d.beginPath(); ctx2d.arc(cx, cy, w * 0.44, 0, Math.PI * 2); ctx2d.stroke();
      for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        const r0 = i % 4 === 0 ? w * 0.30 : w * 0.37;
        ctx2d.lineWidth = i % 4 === 0 ? 4 : 2;
        ctx2d.beginPath();
        ctx2d.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
        ctx2d.lineTo(cx + Math.cos(a) * w * 0.43, cy + Math.sin(a) * w * 0.43);
        ctx2d.stroke();
      }
      ctx2d.fillStyle = '#C93B4B';
      ctx2d.font = 'bold 28px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('N', cx, cy - w * 0.24, 36);
      ctx2d.fillStyle = '#3A414A';
      ctx2d.font = 'bold 22px sans-serif';
      ctx2d.fillText('S', cx, cy + w * 0.24, 32);
      ctx2d.fillText('E', cx + w * 0.24, cy, 32);
      ctx2d.fillText('W', cx - w * 0.24, cy, 32);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.42, metalness: 0.05 });

    mountSurfaceDecal('compass_dial_decal', compassMesh, matCompassDial, [L.rCompass * 1.56, L.rCompass * 1.56], {
      face: '+y', shape: 'circle', surfaceOffset: 0.003 * S, parent: animGroup
    });

    const needleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[0, 0.032 * S], [0.008 * S, 0], [0, -0.026 * S], [-0.008 * S, 0]],
      0.0045 * S, 0.0012 * S, { axis: 'y', bevelSegments: 1 }
    ));
    const needle = makeMesh('compass_needle', needleGeo, matAccentGlow, false);
    needle.position.set(compassX, L.sheetTopY + L.compassH + 0.004 * S, compassZ);
    needle.rotation.y = 0.42;
    animGroup.add(needle);
    needleGeo.dispose();

    const glassGeo = new THREE.SphereGeometry(L.rCompass * 0.84, 16, 10, 0, Math.PI * 2, 0, Math.PI * 0.45);
    glassGeo.scale(1, 0.28, 1);
    const compassGlass = makeMesh('compass_glass', glassGeo, matGlass, false);
    compassGlass.position.set(compassX, L.sheetTopY + L.compassH + 0.001 * S, compassZ);
    animGroup.add(compassGlass);
    glassGeo.dispose();

    const lanyardRing = makeMesh('compass_lanyard_ring', new THREE.TorusGeometry(0.015 * S, 0.0035 * S, 8, 14), matBrass);
    lanyardRing.rotation.x = Math.PI * 0.5;
    lanyardRing.position.set(compassX - L.rCompass - 0.009 * S, L.sheetTopY + L.compassH * 0.52, compassZ);
    animGroup.add(lanyardRing);

    const pinShaftGeo = new THREE.CylinderGeometry(0.003 * S, 0.0018 * S, 0.030 * S, 8);
    const pinHeadGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.013 * S, 0)));
    const pinCoords = [
      [1, -L.mapW * 0.16, L.sheetCenterZ - L.sheetD * 0.14],
      [2, L.mapW * 0.06, L.sheetCenterZ - L.sheetD * 0.22],
      [3, L.mapW * 0.18, L.sheetCenterZ + L.sheetD * 0.08]
    ];
    for (const [pIdx, px, pz] of pinCoords) {
      const tiltX = (rand() - 0.5) * 0.10;
      const tiltZ = (rand() - 0.5) * 0.10;
      const shaft = makeMesh(`waypoint_pin_shaft_${pIdx}`, pinShaftGeo, matIron);
      shaft.position.set(px, L.sheetTopY + 0.010 * S, pz);
      shaft.rotation.set(tiltX, 0, tiltZ);
      animGroup.add(shaft);

      const head = markNamedPart(makeMesh(`waypoint_pin_head_${pIdx}`, pinHeadGeo, matAccentGlow, false));
      head.position.set(px - Math.sin(tiltZ) * 0.018 * S, L.sheetTopY + 0.028 * S, pz + Math.sin(tiltX) * 0.018 * S);
      head.rotation.set(0.2 * pIdx, 0.6 * pIdx, 0.15 * pIdx);
      animGroup.add(head);
    }
    pinShaftGeo.dispose();
    pinHeadGeo.dispose();

    const rPencil = 0.0085 * S;
    const pencilLen = 0.22 * S;
    const pencilX = L.mapW * 0.34;
    const pencilZ = L.sheetCenterZ + L.sheetD * 0.06;
    const pencilYaw = 0.14 + (rand() - 0.5) * 0.08;

    const pencilGeo = makeLatheProfile([
      [0, -pencilLen * 0.5],
      [rPencil, -pencilLen * 0.5],
      [rPencil, pencilLen * 0.34],
      [rPencil * 0.30, pencilLen * 0.45],
      [0, pencilLen * 0.5]
    ], 6, null, 28);
    const pencilBody = markNamedPart(makeMesh('surveyor_pencil', pencilGeo, matPencil));
    pencilBody.position.set(pencilX, L.sheetTopY + rPencil * 0.88, pencilZ);
    pencilBody.rotation.set(0, pencilYaw, -Math.PI * 0.5);
    animGroup.add(pencilBody);
    pencilGeo.dispose();

    const ferruleGeo = makeLatheProfile([
      [0, 0], [rPencil * 1.08, 0], [rPencil * 1.08, 0.020 * S], [0, 0.020 * S]
    ], 10);
    const ferrule = makeMesh('pencil_ferrule', ferruleGeo, matBrass);
    ferrule.position.set(
      pencilX - Math.cos(pencilYaw) * (pencilLen * 0.5 + 0.004 * S),
      L.sheetTopY + rPencil * 0.88,
      pencilZ + Math.sin(pencilYaw) * (pencilLen * 0.5 + 0.004 * S)
    );
    ferrule.rotation.set(0, pencilYaw, Math.PI * 0.5);
    animGroup.add(ferrule);
    ferruleGeo.dispose();

    const eraserGeo = makeLatheProfile([
      [0, 0], [rPencil * 0.96, 0], [rPencil * 0.96, 0.014 * S], [rPencil * 0.72, 0.018 * S], [0, 0.018 * S]
    ], 10);
    const eraser = makeMesh('pencil_eraser', eraserGeo, matEraser);
    eraser.position.set(
      pencilX - Math.cos(pencilYaw) * (pencilLen * 0.5 + 0.022 * S),
      L.sheetTopY + rPencil * 0.88,
      pencilZ + Math.sin(pencilYaw) * (pencilLen * 0.5 + 0.022 * S)
    );
    eraser.rotation.set(0, pencilYaw, Math.PI * 0.5);
    animGroup.add(eraser);
    eraserGeo.dispose();
  }

  if (L.hasCarryTube) {
    const tubeHw = L.tubeLen * 0.5;
    const tubeGeo = makeLatheProfile([
      [0, -tubeHw],
      [L.rTube * 0.94, -tubeHw],
      [L.rTube, -tubeHw + 0.010 * S],
      [L.rTube, tubeHw - 0.010 * S],
      [L.rTube * 0.94, tubeHw],
      [0, tubeHw]
    ], 22);
    const tubeMesh = markNamedPart(makeMesh('carry_tube_body', tubeGeo, matLeather));
    tubeMesh.rotation.z = -Math.PI * 0.5;
    tubeMesh.position.set(0, L.rTube, L.tubeZ);
    animGroup.add(tubeMesh);
    tubeGeo.dispose();

    const capGeo = makeLatheProfile([
      [0, 0],
      [L.rTube * 1.08, 0],
      [L.rTube * 1.10, 0.010 * S],
      [L.rTube * 1.10, 0.046 * S],
      [L.rTube * 1.02, 0.056 * S],
      [0, 0.058 * S]
    ], 20);
    const dRingGeo = new THREE.TorusGeometry(0.016 * S, 0.004 * S, 8, 14);
    const rTubeBand = L.rTube + 0.0045 * S;

    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const cap = markNamedPart(makeMesh(`carry_tube_cap_${tag}`, capGeo, matBrass));
      cap.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
      cap.position.set(sx * (tubeHw - 0.036 * S), L.rTube, L.tubeZ);
      animGroup.add(cap);

      const bandX = sx * L.tubeLen * 0.26;
      const bandPts = [];
      for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        bandPts.push([bandX, L.rTube + Math.sin(a) * rTubeBand, L.tubeZ + Math.cos(a) * rTubeBand]);
      }
      const bandGeo = makeTaperedTube(bandPts, 0.006 * S, 18, 8, {
        closed: true, profile: 'strap', aspect: 2.2, normalHint: [1, 0, 0]
      });
      const band = makeMesh(`carry_tube_band_${tag}`, bandGeo, matBrass);
      animGroup.add(band);
      bandGeo.dispose();

      const dRing = makeMesh(`carry_tube_ring_${tag}`, dRingGeo, matIron);
      dRing.position.set(bandX, L.rTube + rTubeBand + 0.012 * S, L.tubeZ);
      animGroup.add(dRing);
    }
    capGeo.dispose();
    dRingGeo.dispose();

    const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.012 * S, 0.034 * S, 0.003 * S, 1, 2.8));
    const plate = makeMesh('carry_tube_nameplate', plateGeo, matBrass);
    plate.position.set(0, L.rTube + L.rTube * 0.84, L.tubeZ - L.rTube * 0.54);
    plate.rotation.x = -0.56;
    animGroup.add(plate);
    plateGeo.dispose();
  }

  addSocket('top_stack', animGroup, [0, L.sheetTopY + 0.005 * S, L.sheetCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.mapW * 0.24, L.sheetTopY + 0.005 * S, L.sheetCenterZ - L.sheetD * 0.12], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_map_roll_body',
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