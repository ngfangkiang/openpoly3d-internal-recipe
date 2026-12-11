// Asset: periodic_table_board | Pack: school_campus | OpenPoly3D V1.0 Recipe
// Freestanding classroom Periodic Table Display Board with sliding element-group cursor,
// under-board pull-out specimen drawer, marker tray, rear lab safety panel, and LED light bar.

export const meta = {
  id: 'periodic_table_board',
  name: 'Periodic Table Board',
  pack: 'school_campus',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.05,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['campus_fixture', 'educational_display', 'openable_drawer', 'customizable_colorway'],
  sceneTags: ['school', 'campus', 'chemistry', 'periodic_table', 'board', 'classroom', 'science', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Front marker tray ledge for chalk, markers, or pointer props',
    interior_socket: 'Inside pull-out specimen drawer for element vials or flash cards',
    top_stack: 'Top center of board frame for classroom clock or status indicator'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_oak',
      options: ['classic_oak', 'lab_aluminum', 'midnight_slate']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boardWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.75,
      min: 1.45,
      max: 2.05,
      step: 0.10
    },
    hasTopLightBar: {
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
      min: 0.85,
      max: 1.15,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Oak Lab Board',
      values: { colorway: 'classic_oak', accentColor: '', boardWidth: 1.75, hasTopLightBar: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Classroom Board',
      values: { colorway: 'lab_aluminum', accentColor: '', boardWidth: 1.45, hasTopLightBar: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Lecture Hall Board',
      values: { colorway: 'midnight_slate', accentColor: '', boardWidth: 2.05, hasTopLightBar: true, openAmount: 0.8, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Evening Study Illumination',
      values: { colorway: 'midnight_slate', accentColor: '#00E5FF', boardWidth: 1.85, hasTopLightBar: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Aluminum Lab Reference',
      values: { colorway: 'lab_aluminum', accentColor: '#FF9E2C', boardWidth: 1.65, hasTopLightBar: false, openAmount: 0.6, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'chemistry_lab_bench',
    'classroom_teacher_lectern',
    'molecular_model_stand',
    'school_glass_display_cabinet'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
    makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_oak', 'lab_aluminum', 'midnight_slate'], 'classic_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boardWidth = clamp(options.boardWidth, 1.45, 2.05, 1.75);
  const hasTopLightBar = options.hasTopLightBar !== undefined ? Boolean(options.hasTopLightBar) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({
    colorway, accentColor, boardWidth, hasTopLightBar, openAmount, nightMode, scale: S
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'ergonomic_furniture',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    classic_oak: {
      frame: '#8F5E34', stand: '#363E48', trim: '#D4A24C',
      backing: '#243540', accent: '#C93B4B', glow: '#FFF2C2'
    },
    lab_aluminum: {
      frame: '#C2CDD8', stand: '#46505E', trim: '#2F6FD6',
      backing: '#1F2C38', accent: '#3B8C5A', glow: '#DDF6FF'
    },
    midnight_slate: {
      frame: '#3A424E', stand: '#242932', trim: '#E0A84B',
      backing: '#1A232E', accent: '#00B8D4', glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_oak;
  const glowHex = resolveHex(accentColor, pal.glow);

  const boardW = boardWidth * S;
  const boardH = 1.02 * S;
  const boardD = 0.072 * S;
  const frameBorder = 0.062 * S;
  const recessDepth = 0.024 * S;
  const rWheel = 0.036 * S;
  const footBeamY = rWheel * 2 + 0.022 * S;
  const footLen = 0.62 * S;
  const colHalfX = boardW * 0.5 + 0.044 * S;
  const boardBottomY = 0.82 * S;
  const boardCenterY = boardBottomY + boardH * 0.5;
  const boardTopY = boardBottomY + boardH;
  const colTopY = boardCenterY + boardH * 0.24;
  const drawerW = Math.min(boardW * 0.44, 0.72 * S);
  const drawerH = 0.115 * S;
  const drawerD = 0.26 * S;
  const drawerY = boardBottomY - 0.145 * S;
  const drawerStroke = 0.18 * S;
  const sliderHalfSpan = (boardW - frameBorder * 2) * 0.42;

  const L = strictLayout({
    S, boardW, boardH, boardD, frameBorder, recessDepth,
    rWheel, footBeamY, footLen, colHalfX,
    boardBottomY, boardCenterY, boardTopY, colTopY,
    drawerW, drawerH, drawerD, drawerY, drawerStroke, sliderHalfSpan
  });

  const smoothVal = roleProfile.smoothness || 2.45;
  const matFrame = makeMat('mat_board_frame', 'wood_natural', {
    color: pal.frame, roughness: colorway === 'lab_aluminum' ? 0.32 : 0.72,
    metalness: colorway === 'lab_aluminum' ? 0.48 : 0.02,
    hdrMetalness: colorway === 'lab_aluminum' ? 0.84 : 0.02
  });
  const matStand = makeMat('mat_board_stand', 'metal_hardware', {
    color: pal.stand, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
  });
  const matTrim = makeMat('mat_board_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_board_rubber', 'secondary_trim', {
    color: '#2A2F36', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matBacking = makeMat('mat_board_backing', 'primary_surface', {
    color: pal.backing, roughness: 0.78, metalness: 0.02
  });
  const matAccent = makeMat('mat_board_accent', 'cloth_accent', {
    color: pal.accent, roughness: 0.64, metalness: 0.04, microKind: 'cloth_fold'
  });
  const matMarkerBlue = makeMat('mat_marker_blue', 'secondary_trim', {
    color: '#2F6FD6', roughness: 0.42, metalness: 0.04
  });
  const matMarkerGreen = makeMat('mat_marker_green', 'secondary_trim', {
    color: '#3B8C5A', roughness: 0.42, metalness: 0.04
  });
  const matCream = makeMat('mat_board_cream', 'primary_surface', {
    color: '#FFF6E5', roughness: 0.70, metalness: 0.02
  });
  const matGlass = makeMat('mat_cursor_glass', 'glass_clear', {
    color: '#AEE4FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.30, depthWrite: false, transparentLayer: 'outer'
  });
  const matGlow = makeMat('mat_board_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_oak;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_board_frame) matByName.mat_board_frame.color.set(p.frame);
    if (matByName.mat_board_stand) matByName.mat_board_stand.color.set(p.stand);
    if (matByName.mat_board_trim) matByName.mat_board_trim.color.set(p.trim);
    if (matByName.mat_board_backing) matByName.mat_board_backing.color.set(p.backing);
    if (matByName.mat_board_accent) matByName.mat_board_accent.color.set(p.accent);
    if (matByName.mat_board_glow) {
      matByName.mat_board_glow.color.set(gHex);
      setDayEmissive(matByName.mat_board_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_board_glow, gHex, 1.55);
    }
  });

  // 1. Mobile H-Frame Stand, Swivel Casters & Structural Bracing
  const wheelGeo = makeLatheProfile([
    [0, -0.015 * S], [L.rWheel * 0.92, -0.015 * S], [L.rWheel, -0.008 * S],
    [L.rWheel, 0.008 * S], [L.rWheel * 0.92, 0.015 * S], [0, 0.015 * S]
  ], 12);
  const hubGeo = makeLatheProfile([
    [0, -0.018 * S], [L.rWheel * 0.42, -0.018 * S], [L.rWheel * 0.42, 0.018 * S], [0, 0.018 * S]
  ], 10);
  const yokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.056 * S, 0.056 * S, 0.008 * S, 1, 2.6));
  const footBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.046 * S, L.footLen, 0.012 * S, 2, smoothVal));
  const footCapGeo = makeRoundedBox(0.072 * S, 0.048 * S, 0.026 * S, 0.008 * S, 1, 2.5);
  const colGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.colTopY - L.footBeamY + 0.02 * S, 0.062 * S, 0.012 * S, 2, smoothVal));
  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.14 * S, 0.095 * S, 0.010 * S, 2, 2.5));
  const knobGeo = makeLatheProfile([
    [0, 0], [0.022 * S, 0], [0.024 * S, 0.014 * S], [0.036 * S, 0.020 * S],
    [0.036 * S, 0.042 * S], [0.026 * S, 0.048 * S], [0, 0.048 * S]
  ], 12);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const cx = sx * L.colHalfX;

    const footBeam = markNamedPart(makeMesh(`stand_foot_${tag}`, footBeamGeo, matStand));
    footBeam.position.set(cx, L.footBeamY, 0);
    animGroup.add(footBeam);

    for (const sz of [-1, 1]) {
      const fz = sz * (L.footLen * 0.5 - 0.055 * S);
      const wTag = `${tag}_${sz > 0 ? 'f' : 'b'}`;
      const wheel = makeMesh(`caster_wheel_${wTag}`, wheelGeo, matRubber);
      wheel.rotation.z = Math.PI * 0.5;
      wheel.position.set(cx, L.rWheel, fz);

      const hub = makeMesh(`caster_hub_${wTag}`, hubGeo, matTrim);
      hub.rotation.z = Math.PI * 0.5;
      hub.position.set(cx, L.rWheel, fz);

      const yoke = makeMesh(`caster_yoke_${wTag}`, yokeGeo, matStand);
      yoke.position.set(cx, L.rWheel + 0.026 * S, fz);

      const cap = makeMesh(`foot_endcap_${wTag}`, footCapGeo, matRubber);
      cap.position.set(cx, L.footBeamY, sz * (L.footLen * 0.5 + 0.004 * S));
      animGroup.add(wheel, hub, yoke, cap);
    }

    const col = markNamedPart(makeMesh(`stand_column_${tag}`, colGeo, matStand));
    col.position.set(cx, L.footBeamY + (L.colTopY - L.footBeamY) * 0.5, 0);
    animGroup.add(col);

    const clampMesh = makeMesh(`stand_trunnion_${tag}`, clampGeo, matTrim);
    clampMesh.position.set(cx - sx * 0.012 * S, L.boardCenterY, 0);
    animGroup.add(clampMesh);

    const knob = makeMesh(`stand_handwheel_${tag}`, knobGeo, matTrim);
    knob.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    knob.position.set(cx + sx * 0.026 * S, L.boardCenterY, 0);
    animGroup.add(knob);

    makeStrutBetween(
      `stand_gusset_f_${tag}`,
      [cx, L.footBeamY + 0.01 * S, L.footLen * 0.30],
      [cx, L.footBeamY + 0.24 * S, 0.015 * S],
      0.014 * S, matStand, { parent: animGroup, embed: 0.014 * S }
    );
    makeStrutBetween(
      `stand_gusset_b_${tag}`,
      [cx, L.footBeamY + 0.01 * S, -L.footLen * 0.30],
      [cx, L.footBeamY + 0.24 * S, -0.015 * S],
      0.014 * S, matStand, { parent: animGroup, embed: 0.014 * S }
    );
  }
  wheelGeo.dispose(); hubGeo.dispose(); yokeGeo.dispose();
  footBeamGeo.dispose(); footCapGeo.dispose(); colGeo.dispose();
  clampGeo.dispose(); knobGeo.dispose();

  // Horizontal lower tie-bar & mid structural beam
  makeStrutBetween(
    'stand_lower_tie_bar',
    [-L.colHalfX, 0.26 * S, 0], [L.colHalfX, 0.26 * S, 0],
    0.022 * S, matStand, { parent: animGroup, embed: 0.02 * S }
  );
  const midCrossBar = markNamedPart(makeMesh(
    'stand_mid_crossbar',
    bakeConvexEdgeHighlight(makeRoundedBox(L.colHalfX * 2 - 0.02 * S, 0.044 * S, 0.052 * S, 0.008 * S, 2, 2.5)),
    matStand
  ));
  midCrossBar.position.set(0, L.drawerY + L.drawerH * 0.5 + 0.032 * S, 0);
  animGroup.add(midCrossBar);

  // 2. Main Recessed Periodic Table Board Frame & Chart Surface
  const boardFrameGeo = makeRecessedPanel(
    L.boardW, L.boardH, L.boardD, L.frameBorder, L.recessDepth, 0.014 * S, { upAxis: '+z' }
  );
  const boardFrame = markNamedPart(makeMesh('periodic_board_frame', boardFrameGeo, matFrame));
  boardFrame.position.set(0, L.boardCenterY, 0);
  animGroup.add(boardFrame);
  boardFrameGeo.dispose();

  const innerChartW = L.boardW - L.frameBorder * 2 - 0.014 * S;
  const innerChartH = L.boardH - L.frameBorder * 2 - 0.014 * S;
  const chartBacking = markNamedPart(makeMesh(
    'periodic_chart_backing',
    makeRoundedBox(innerChartW, innerChartH, 0.012 * S, 0.003 * S, 1, 2.8),
    matBacking
  ));
  chartBacking.position.set(0, L.boardCenterY, L.boardD * 0.5 - L.recessDepth + 0.006 * S);
  animGroup.add(chartBacking);

  // Corner brass reinforcement plates + domed rivets
  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.072 * S, L.boardD + 0.012 * S, 0.008 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const cTag = `${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`;
      const cx = sx * (L.boardW * 0.5 - 0.028 * S);
      const cy = L.boardCenterY + sy * (L.boardH * 0.5 - 0.028 * S);
      const corner = makeMesh(`board_corner_${cTag}`, cornerGeo, matTrim);
      corner.position.set(cx, cy, 0);
      const rivetF = makeMesh(`board_rivet_f_${cTag}`, rivetGeo, matTrim);
      rivetF.position.set(cx, cy, L.boardD * 0.5 + 0.008 * S);
      const rivetB = makeMesh(`board_rivet_b_${cTag}`, rivetGeo, matTrim);
      rivetB.position.set(cx, cy, -L.boardD * 0.5 - 0.008 * S);
      animGroup.add(corner, rivetF, rivetB);
    }
  }
  cornerGeo.dispose(); rivetGeo.dispose();

  // Procedural 512x256 Periodic Table Canvas Decal
  const matPeriodicDecal = makeCanvasDecal('mat_periodic_table_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F7F4EC';
    ctx2d.fillRect(0, 0, w, h);

    // Subtle board inner border
    ctx2d.strokeStyle = '#2B3A48';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);

    // Header Title
    ctx2d.fillStyle = '#1E2D3B';
    ctx2d.font = 'bold 17px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PERIODIC TABLE OF THE ELEMENTS', w * 0.5, 21, w - 80);

    // Grid Geometry: 18 cols x 7 main rows + 2 f-block rows
    const cols = 18;
    const padX = 16;
    const topY = 36;
    const cellW = (w - padX * 2) / cols;
    const cellH = 20.5;
    const gap = 1.6;

    const FAMILY_COLORS = {
      alkali: '#E85D5D',
      alkaline: '#F2994A',
      transition: '#56A8E8',
      post: '#4DB6AC',
      metalloid: '#7BC96F',
      nonmetal: '#48B878',
      halogen: '#B388EB',
      noble: '#8C6FE8',
      lanth: '#F2C94C',
      actin: '#F07DA8'
    };

    const SYMBOLS = {
      '0,0': ['1', 'H', 'nonmetal'], '0,17': ['2', 'He', 'noble'],
      '1,0': ['3', 'Li', 'alkali'], '1,1': ['4', 'Be', 'alkaline'],
      '1,12': ['5', 'B', 'metalloid'], '1,13': ['6', 'C', 'nonmetal'], '1,14': ['7', 'N', 'nonmetal'],
      '1,15': ['8', 'O', 'nonmetal'], '1,16': ['9', 'F', 'halogen'], '1,17': ['10', 'Ne', 'noble'],
      '2,0': ['11', 'Na', 'alkali'], '2,1': ['12', 'Mg', 'alkaline'],
      '2,12': ['13', 'Al', 'post'], '2,13': ['14', 'Si', 'metalloid'], '2,14': ['15', 'P', 'nonmetal'],
      '2,15': ['16', 'S', 'nonmetal'], '2,16': ['17', 'Cl', 'halogen'], '2,17': ['18', 'Ar', 'noble'],
      '3,0': ['19', 'K', 'alkali'], '3,1': ['20', 'Ca', 'alkaline'],
      '3,7': ['26', 'Fe', 'transition'], '3,10': ['29', 'Cu', 'transition'], '3,11': ['30', 'Zn', 'transition'],
      '3,17': ['36', 'Kr', 'noble'],
      '4,10': ['47', 'Ag', 'transition'], '4,17': ['54', 'Xe', 'noble'],
      '5,10': ['79', 'Au', 'transition'], '5,11': ['80', 'Hg', 'transition'], '5,13': ['82', 'Pb', 'post'],
      '5,17': ['86', 'Rn', 'noble'],
      '6,0': ['87', 'Fr', 'alkali'], '6,17': ['118', 'Og', 'noble']
    };

    const pickFamily = (r, c) => {
      if (r === 0 && c === 0) return 'nonmetal';
      if (c === 0) return 'alkali';
      if (c === 1) return 'alkaline';
      if (c >= 2 && c <= 11) return 'transition';
      if (c === 17) return 'noble';
      if (c === 16) return 'halogen';
      if ((r === 1 && c === 12) || (r === 2 && c === 13) || (r === 3 && (c === 13 || c === 14)) || (r === 4 && (c === 14 || c === 15))) return 'metalloid';
      if (c - r >= 12) return 'nonmetal';
      return 'post';
    };

    for (let r = 0; r < 7; r++) {
      for (let c = 0; c < cols; c++) {
        if (r === 0 && c > 0 && c < 17) continue;
        if ((r === 1 || r === 2) && c > 1 && c < 12) continue;
        const key = `${r},${c}`;
        const entry = SYMBOLS[key];
        const fam = entry ? entry[2] : pickFamily(r, c);
        const x = padX + c * cellW + gap * 0.5;
        const y = topY + r * cellH + gap * 0.5;
        const cw = cellW - gap;
        const ch = cellH - gap;

        ctx2d.fillStyle = FAMILY_COLORS[fam] || '#56A8E8';
        ctx2d.fillRect(x, y, cw, ch);
        ctx2d.strokeStyle = 'rgba(20,30,40,0.28)';
        ctx2d.lineWidth = 1;
        ctx2d.strokeRect(x, y, cw, ch);

        if (entry) {
          ctx2d.fillStyle = '#15202B';
          ctx2d.font = 'bold 9.5px sans-serif';
          ctx2d.textAlign = 'center';
          ctx2d.fillText(entry[1], x + cw * 0.5, y + ch * 0.62, cw - 2);
          ctx2d.font = '6px sans-serif';
          ctx2d.textAlign = 'left';
          ctx2d.fillText(entry[0], x + 2, y + 5, cw - 3);
        } else {
          ctx2d.fillStyle = 'rgba(255,255,255,0.45)';
          ctx2d.fillRect(x + 4, y + ch * 0.48, cw - 8, 2.5);
        }
      }
    }

    // Center Callout Card (Carbon Example) & Family Legend in upper gap (cols 3..11, rows 0..2)
    const boxX = padX + 3.2 * cellW;
    const boxY = topY + 2;
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.fillRect(boxX, boxY, 54, 48);
    ctx2d.strokeStyle = '#2B3A48';
    ctx2d.lineWidth = 2;
    ctx2d.strokeRect(boxX, boxY, 54, 48);
    ctx2d.fillStyle = '#48B878';
    ctx2d.fillRect(boxX + 2, boxY + 2, 50, 10);
    ctx2d.fillStyle = '#15202B';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('C', boxX + 27, boxY + 27, 46);
    ctx2d.font = '7px sans-serif';
    ctx2d.fillText('6  Carbon', boxX + 27, boxY + 41, 48);

    const legendItems = [
      ['Alkali', FAMILY_COLORS.alkali],
      ['Transition', FAMILY_COLORS.transition],
      ['Nonmetal', FAMILY_COLORS.nonmetal],
      ['Noble Gas', FAMILY_COLORS.noble]
    ];
    for (let i = 0; i < legendItems.length; i++) {
      const lx = boxX + 66 + (i % 2) * 86;
      const ly = boxY + 8 + Math.floor(i / 2) * 20;
      ctx2d.fillStyle = legendItems[i][1];
      ctx2d.fillRect(lx, ly, 12, 12);
      ctx2d.fillStyle = '#1E2D3B';
      ctx2d.font = 'bold 8.5px sans-serif';
      ctx2d.textAlign = 'left';
      ctx2d.fillText(legendItems[i][0], lx + 16, ly + 7, 66);
    }

    // Lanthanides & Actinides (2 rows below main grid)
    const fTopY = topY + 7 * cellH + 10;
    const fSymbols = [['La', 'Ce', 'Nd', 'Eu', 'Gd', 'Yb'], ['Ac', 'Th', 'U', 'Pu', 'Am', 'Lr']];
    for (let fr = 0; fr < 2; fr++) {
      const colHex = fr === 0 ? FAMILY_COLORS.lanth : FAMILY_COLORS.actin;
      for (let fc = 0; fc < 14; fc++) {
        const x = padX + (fc + 2) * cellW + gap * 0.5;
        const y = fTopY + fr * cellH + gap * 0.5;
        const cw = cellW - gap;
        const ch = cellH - gap;
        ctx2d.fillStyle = colHex;
        ctx2d.fillRect(x, y, cw, ch);
        ctx2d.strokeStyle = 'rgba(20,30,40,0.25)';
        ctx2d.lineWidth = 1;
        ctx2d.strokeRect(x, y, cw, ch);
        if (fc % 2 === 0 && fSymbols[fr][fc / 2]) {
          ctx2d.fillStyle = '#15202B';
          ctx2d.font = 'bold 8.5px sans-serif';
          ctx2d.textAlign = 'center';
          ctx2d.fillText(fSymbols[fr][fc / 2], x + cw * 0.5, y + ch * 0.58, cw - 2);
        }
      }
    }
  }, { width: 512, height: 256, roughness: 0.36, metalness: 0.04, transparent: false });

  mountSurfaceDecal('periodic_table_chart_decal', chartBacking, matPeriodicDecal, [innerChartW * 0.985, innerChartH * 0.985], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 3. Rear Service / Lab Safety Reference Panel (Back 3/4 Polish)
  const rearPanelW = L.boardW * 0.84;
  const rearPanelH = L.boardH * 0.74;
  const rearPanel = markNamedPart(makeMesh(
    'board_rear_service_panel',
    makeRecessedPanel(rearPanelW, rearPanelH, 0.024 * S, 0.036 * S, 0.012 * S, 0.006 * S, { upAxis: '-z' }),
    matStand
  ));
  rearPanel.position.set(0, L.boardCenterY, -L.boardD * 0.5 - 0.008 * S);
  animGroup.add(rearPanel);

  const rearPlaque = makeMesh(
    'board_rear_safety_plaque',
    makeRoundedBox(rearPanelW * 0.62, rearPanelH * 0.52, 0.010 * S, 0.004 * S, 1, 2.6),
    matCream
  );
  rearPlaque.position.set(0, L.boardCenterY + 0.02 * S, -L.boardD * 0.5 - 0.016 * S);
  animGroup.add(rearPlaque);

  const matRearDecal = makeCanvasDecal('mat_rear_safety_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFF8EB';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#2F6FD6';
    ctx2d.fillRect(0, 0, w, 28);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 13px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('LAB SAFETY & CONSTANTS', w * 0.5, 14, w - 16);

    ctx2d.fillStyle = '#1E2D3B';
    ctx2d.font = 'bold 10px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('Avogadro: 6.022 x 10^23 /mol', 14, 48, w - 28);
    ctx2d.fillText('Gas Const R: 8.314 J/(mol K)', 14, 68, w - 28);
    ctx2d.fillText('Planck h: 6.626 x 10^-34 J s', 14, 88, w - 28);
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.fillText('WEAR SAFETY GOGGLES IN LAB', 14, 110, w - 28);
  }, { width: 256, height: 128, roughness: 0.44, metalness: 0.02, transparent: false });

  mountSurfaceDecal('board_rear_safety_decal', rearPlaque, matRearDecal, [rearPanelW * 0.58, rearPanelH * 0.48], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 4. Sliding Element-Group Highlight Cursor (Prismatic X Slide)
  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boardW - L.frameBorder * 1.6, 0.018 * S, 0.016 * S, 0.004 * S, 1, 2.8));
  for (const sy of [-1, 1]) {
    const rail = makeMesh(`cursor_guide_rail_${sy > 0 ? 'top' : 'bot'}`, railGeo, matTrim);
    rail.position.set(0, L.boardCenterY + sy * (L.boardH * 0.5 - L.frameBorder * 0.55), L.boardD * 0.5 + 0.008 * S);
    animGroup.add(rail);
  }
  railGeo.dispose();

  const cursorSlideX = openAmount * L.sliderHalfSpan * 0.85;
  const cursorPivot = markNamedPart(mountPivotAtLocal('slider_cursor_pivot', animGroup, [0, L.boardCenterY, L.boardD * 0.5 + 0.016 * S], {
    role: 'cursor_slide',
    kind: 'prismatic_slide',
    axes: ['x'],
    limitsMeters: { x: [-L.sliderHalfSpan, L.sliderHalfSpan] },
    defaultOpenRatio: openAmount
  }));
  const cursorOff = makeOffsetGroup(cursorPivot, 'slider_cursor_offset', { pos: [cursorSlideX, 0, 0] });

  const cursorW = 0.115 * S;
  const cursorH = L.boardH - L.frameBorder * 1.1;
  const cursorFrame = makeMesh(
    'cursor_lens_frame',
    makeRecessedPanel(cursorW, cursorH, 0.014 * S, 0.014 * S, 0.012 * S, 0.004 * S, { upAxis: '+z', omitBack: true }),
    matTrim
  );
  const cursorGlass = makeMesh(
    'cursor_lens_glass',
    makeRoundedBox(cursorW - 0.024 * S, cursorH - 0.024 * S, 0.006 * S, 0.002 * S, 1, 2.6),
    matGlass, false
  );
  cursorGlass.position.set(0, 0, -0.002 * S);
  const cursorHandle = makeMesh(
    'cursor_grip_knob',
    bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.028 * S, 0.028 * S, 0.006 * S, 1, 2.6)),
    matAccent
  );
  cursorHandle.position.set(0, -cursorH * 0.5 + 0.008 * S, 0.016 * S);
  const cursorLed = makeMesh(
    'cursor_status_led',
    new THREE.SphereGeometry(0.010 * S, 8, 6),
    matGlow, false
  );
  cursorLed.position.set(0, cursorH * 0.5 - 0.008 * S, 0.012 * S);
  cursorOff.add(cursorFrame, cursorGlass, cursorHandle, cursorLed);

  // 5. Front Chalk & Marker Tray + Classroom Props
  const trayW = L.boardW * 0.88;
  const trayMesh = markNamedPart(makeMesh(
    'board_marker_tray',
    makeRecessedPanel(trayW, 0.036 * S, 0.088 * S, 0.012 * S, 0.024 * S, 0.005 * S, { upAxis: '+y' }),
    matTrim
  ));
  trayMesh.position.set(0, L.boardBottomY + 0.014 * S, L.boardD * 0.5 + 0.042 * S);
  animGroup.add(trayMesh);

  const markerGeo = makeLatheProfile([
    [0, -0.068 * S], [0.009 * S, -0.068 * S], [0.009 * S, 0.048 * S],
    [0.006 * S, 0.068 * S], [0, 0.068 * S]
  ], 10);
  const markerSpecs = [
    ['marker_red', -0.26 * S, matAccent],
    ['marker_blue', -0.08 * S, matMarkerBlue],
    ['marker_green', 0.10 * S, matMarkerGreen]
  ];
  for (const [mName, mx, mMat] of markerSpecs) {
    const mk = makeMesh(mName, markerGeo, mMat);
    mk.rotation.z = Math.PI * 0.5;
    mk.position.set(mx, L.boardBottomY + 0.022 * S, L.boardD * 0.5 + 0.044 * S);
    animGroup.add(mk);
  }
  markerGeo.dispose();

  const eraserBody = makeMesh(
    'board_felt_eraser',
    makeRoundedBox(0.13 * S, 0.034 * S, 0.046 * S, 0.007 * S, 2, 2.4),
    matFrame
  );
  eraserBody.position.set(0.32 * S, L.boardBottomY + 0.030 * S, L.boardD * 0.5 + 0.044 * S);
  const eraserFelt = makeMesh(
    'board_eraser_felt_pad',
    makeRoundedBox(0.126 * S, 0.014 * S, 0.042 * S, 0.004 * S, 1, 2.5),
    matRubber
  );
  eraserFelt.position.set(0.32 * S, L.boardBottomY + 0.016 * S, L.boardD * 0.5 + 0.044 * S);
  animGroup.add(eraserBody, eraserFelt);

  // 6. Under-Board Pull-Out Specimen & Flash-Card Drawer (Prismatic Z Slide)
  const drawerHousing = markNamedPart(makeMesh(
    'specimen_drawer_housing',
    makeRecessedPanel(L.drawerW + 0.056 * S, L.drawerH + 0.044 * S, L.drawerD + 0.03 * S, 0.024 * S, L.drawerD + 0.01 * S, 0.008 * S, { upAxis: '+z' }),
    matFrame
  ));
  drawerHousing.position.set(0, L.drawerY, 0);
  animGroup.add(drawerHousing);

  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_main_pivot', animGroup, [0, L.drawerY, L.drawerD * 0.5 + 0.012 * S], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.drawerStroke] },
    defaultOpenRatio: openAmount
  }));
  const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

  const drawerBox = markNamedPart(makeMesh(
    'specimen_drawer_box',
    makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.018 * S, L.drawerH * 0.78, 0.005 * S, { upAxis: '+y' }),
    matFrame
  ));
  drawerBox.position.set(0, 0, -L.drawerD * 0.5);

  const drawerFront = makeMesh(
    'specimen_drawer_front',
    bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.018 * S, L.drawerH + 0.014 * S, 0.022 * S, 0.006 * S, 2, 2.5)),
    matFrame
  );
  drawerFront.position.set(0, 0, 0.006 * S);

  const drawerPull = makeMesh(
    'specimen_drawer_pull',
    bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.020 * S, 0.024 * S, 0.006 * S, 1, 2.6)),
    matTrim
  );
  drawerPull.position.set(0, 0, 0.024 * S);
  drawerOff.add(drawerBox, drawerFront, drawerPull);

  // Sample element vials & flash card deck inside the hollow drawer
  const vialGeo = makeLatheProfile([
    [0, 0], [0.018 * S, 0], [0.018 * S, 0.068 * S], [0.012 * S, 0.074 * S],
    [0.014 * S, 0.084 * S], [0, 0.084 * S]
  ], 10);
  const vialSpecs = [
    ['specimen_vial_cu', -0.14 * S, matMarkerBlue],
    ['specimen_vial_au', -0.07 * S, matTrim],
    ['specimen_vial_ni', 0.0 * S, matMarkerGreen]
  ];
  for (const [vName, vx, vMat] of vialSpecs) {
    const vial = makeMesh(vName, vialGeo, vMat);
    vial.position.set(vx, -L.drawerH * 0.36, -L.drawerD * 0.48);
    drawerOff.add(vial);
  }
  vialGeo.dispose();

  const cardDeck = makeMesh(
    'element_flashcard_deck',
    makeRoundedBox(0.12 * S, 0.042 * S, 0.085 * S, 0.004 * S, 1, 2.6),
    matCream
  );
  cardDeck.position.set(0.14 * S, -L.drawerH * 0.24, -L.drawerD * 0.48);
  cardDeck.rotation.y = 0.08;
  drawerOff.add(cardDeck);

  // 7. Optional Overhead LED Reading Light Bar (Structure Knob)
  if (hasTopLightBar) {
    const barW = L.boardW * 0.68;
    const barY = L.boardTopY + 0.115 * S;
    const barZ = L.boardD * 0.5 + 0.145 * S;

    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const ax = sx * (barW * 0.36);
      makeStrutBetween(
        `lightbar_arm_up_${tag}`,
        [ax, L.boardTopY - 0.012 * S, 0],
        [ax, barY + 0.012 * S, 0.015 * S],
        0.011 * S, matTrim, { parent: animGroup, embed: 0.012 * S }
      );
      makeStrutBetween(
        `lightbar_arm_fwd_${tag}`,
        [ax, barY + 0.012 * S, 0.015 * S],
        [ax, barY, barZ],
        0.010 * S, matTrim, { parent: animGroup, embed: 0.012 * S }
      );
    }

    const lampHood = markNamedPart(makeMesh(
      'lightbar_hood',
      bakeConvexEdgeHighlight(makeRoundedBox(barW, 0.038 * S, 0.068 * S, 0.012 * S, 2, 2.5)),
      matStand
    ));
    lampHood.position.set(0, barY, barZ);
    lampHood.rotation.x = 0.32;

    const lampDiffuser = makeMesh(
      'lightbar_led_diffuser',
      makeRoundedBox(barW - 0.04 * S, 0.014 * S, 0.044 * S, 0.004 * S, 1, 2.6),
      matGlow, false
    );
    lampDiffuser.position.set(0, barY - 0.016 * S, barZ - 0.005 * S);
    lampDiffuser.rotation.x = 0.32;
    animGroup.add(lampHood, lampDiffuser);
  }

  // 8. Standard Sockets & Analytical Collider
  addSocket('tabletop_center', animGroup, [0, L.boardBottomY + 0.032 * S, L.boardD * 0.5 + 0.044 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', drawerOff, [0, -L.drawerH * 0.25, -L.drawerD * 0.48], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.boardTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_periodic_board_main',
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