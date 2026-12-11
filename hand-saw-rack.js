// Asset: hand_saw_rack | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Craftsman's workshop hand saw rack (saw till) with hinged dust/safety lid, sliding sharpening drawer, and serrated multi-saw array.
export const meta = {
  id: 'hand_saw_rack',
  name: 'Workshop Hand Saw Rack',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.56,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'tool_storage', 'crafting_station', 'customizable_colorway'],
  sceneTags: ['workshop', 'carpentry', 'woodworking', 'hand_saw', 'tool_rack', 'crafting', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Left hand saw cradle slot on the upper comb rail',
    slot_2: 'Center hand saw cradle slot on the upper comb rail',
    slot_3: 'Right hand saw cradle slot on the upper comb rail',
    interior_socket: 'Inside lower sliding sharpening drawer for files, oilstones, or small tools',
    top_stack: 'Top center of hinged retaining lid for stacking oil cans, clamps, or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'artisan_oak',
      options: ['artisan_oak', 'walnut_brass', 'industrial_steel']
    },
    rackWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.58,
      max: 1.04,
      step: 0.04
    },
    sawCount: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 0,
      max: 5,
      step: 1
    },
    hasSideTools: {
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
      label: 'Artisan Oak Saw Rack',
      values: { colorway: 'artisan_oak', rackWidth: 0.78, sawCount: 4, hasSideTools: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Bench Till',
      values: { colorway: 'industrial_steel', rackWidth: 0.58, sawCount: 0, hasSideTools: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Master 5-Saw Craftsman Rack',
      values: { colorway: 'walnut_brass', rackWidth: 1.04, sawCount: 5, hasSideTools: true, openAmount: 0.5, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Late-Night Workshop Rack',
      values: { colorway: 'walnut_brass', rackWidth: 0.82, sawCount: 4, hasSideTools: true, openAmount: 0.7, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Industrial 3-Saw Rack',
      values: { colorway: 'industrial_steel', rackWidth: 0.70, sawCount: 3, hasSideTools: false, openAmount: 0.4, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'carpenter_workbench',
    'wood_chisel_rack',
    'workshop_bench_vise',
    'tool_chest_cabinet'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['artisan_oak', 'walnut_brass', 'industrial_steel'], 'artisan_oak');
  const rackWidth = clamp(options.rackWidth, 0.58, 1.04, 0.78);
  const sawCount = clampInt(options.sawCount, 0, 5, 4);
  const hasSideTools = options.hasSideTools !== undefined ? Boolean(options.hasSideTools) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, rackWidth, sawCount, hasSideTools, openAmount, nightMode, scale: scaleVal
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
    artisan_oak: {
      wood: '#9C6B3F',
      woodDark: '#6E4726',
      handle: '#8A4F2B',
      steel: '#B8C4D0',
      iron: '#3A414A',
      brass: '#D4A24C',
      felt: '#2F6F4E',
      lamp: '#FF9E2C'
    },
    walnut_brass: {
      wood: '#6B4226',
      woodDark: '#472B18',
      handle: '#9E5834',
      steel: '#C4CFD9',
      iron: '#30363F',
      brass: '#E2B352',
      felt: '#7A2838',
      lamp: '#FFB347'
    },
    industrial_steel: {
      wood: '#525964',
      woodDark: '#3A414A',
      handle: '#A85C32',
      steel: '#C2CDD8',
      iron: '#2A3038',
      brass: '#C9973E',
      felt: '#2F5A78',
      lamp: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.artisan_oak;

  const S = scaleVal;
  const rackW = rackWidth * S;
  const rackD = 0.32 * S;
  const footH = 0.032 * S;
  const baseH = 0.19 * S;
  const plinthCapH = 0.026 * S;
  const deckY = footH + baseH + plinthCapH;
  const upperH = 0.62 * S;
  const topY = deckY + upperH;
  const backThick = 0.036 * S;
  const backZ = -rackD * 0.5 + backThick * 0.5 + 0.010 * S;
  const cheekThick = 0.032 * S;
  const cheekX = rackW * 0.5 - cheekThick * 0.5 - 0.010 * S;
  const innerW = rackW - 2 * cheekThick - 0.024 * S;
  const combY = deckY + upperH * 0.72;
  const slotZ = backZ + 0.088 * S;
  const lidD = 0.195 * S;
  const lidHingeZ = backZ - backThick * 0.35;
  const drawerW = rackW - 0.080 * S;
  const drawerH = baseH - 0.078 * S;
  const drawerD = rackD * 0.70;
  const drawerMaxSlide = 0.20 * S;

  const L = strictLayout({
    S, rackW, rackD, footH, baseH, plinthCapH, deckY, upperH, topY,
    backThick, backZ, cheekThick, cheekX, innerW, combY, slotZ,
    lidD, lidHingeZ, drawerW, drawerH, drawerD, drawerMaxSlide
  });

  const isMetalBody = colorway === 'industrial_steel';
  const matWood = makeMat('mat_rack_wood', 'wood_natural', {
    color: pal.wood,
    roughness: isMetalBody ? 0.44 : 0.74,
    metalness: isMetalBody ? 0.38 : 0.02,
    hdrMetalness: isMetalBody ? 0.65 : 0.02,
    microTexture: true,
    microKind: isMetalBody ? 'panel_lines' : 'wood',
    weathering: roleProfile.weatheringPreset
  });
  const matWoodDark = makeMat('mat_rack_wood_dark', 'secondary_trim', {
    color: pal.woodDark,
    roughness: isMetalBody ? 0.48 : 0.78,
    metalness: isMetalBody ? 0.34 : 0.03,
    microTexture: true,
    microKind: isMetalBody ? 'metal' : 'wood'
  });
  const matHandle = makeMat('mat_saw_handle', 'wood_natural', {
    color: pal.handle,
    roughness: 0.64,
    metalness: 0.03,
    microTexture: true,
    microKind: 'wood'
  });
  const matSteel = makeMat('mat_saw_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.90,
    microTexture: true,
    microKind: 'metal'
  });
  const matIron = makeMat('mat_rack_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.36,
    metalness: 0.52,
    hdrMetalness: 0.84
  });
  const matBrass = makeMat('mat_rack_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matFelt = makeMat('mat_drawer_felt', 'cloth_accent', {
    color: pal.felt,
    roughness: 0.88,
    metalness: 0.01,
    microTexture: true,
    microKind: 'cloth'
  });
  const matLamp = makeMat('mat_lamp_lens', 'emissive_core', {
    color: pal.lamp,
    roughness: 0.12,
    metalness: 0.14,
    emissive: pal.lamp,
    emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: pal.lamp,
    dayEmissiveIntensity: 0.16,
    nightEmissive: pal.lamp,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: false
  });

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.artisan_oak;
    const metalBody = applied.colorway === 'industrial_steel';
    if (matByName.mat_rack_wood) {
      matByName.mat_rack_wood.color.set(p.wood);
      setBasePbr(matByName.mat_rack_wood, {
        roughness: metalBody ? 0.44 : 0.74,
        metalness: metalBody ? 0.38 : 0.02,
        hdrMetalness: metalBody ? 0.65 : 0.02
      });
    }
    if (matByName.mat_rack_wood_dark) {
      matByName.mat_rack_wood_dark.color.set(p.woodDark);
      setBasePbr(matByName.mat_rack_wood_dark, {
        roughness: metalBody ? 0.48 : 0.78,
        metalness: metalBody ? 0.34 : 0.03
      });
    }
    if (matByName.mat_saw_handle) matByName.mat_saw_handle.color.set(p.handle);
    if (matByName.mat_saw_steel) matByName.mat_saw_steel.color.set(p.steel);
    if (matByName.mat_rack_iron) matByName.mat_rack_iron.color.set(p.iron);
    if (matByName.mat_rack_brass) matByName.mat_rack_brass.color.set(p.brass);
    if (matByName.mat_drawer_felt) matByName.mat_drawer_felt.color.set(p.felt);
    if (matByName.mat_lamp_lens) {
      matByName.mat_lamp_lens.color.set(p.lamp);
      setDayEmissive(matByName.mat_lamp_lens, p.lamp, 0.16);
      setNightEmissive(matByName.mat_lamp_lens, p.lamp, 1.45);
    }
  });

  // 1. Primary Lower Drawer Cabinet & Plinth Base
  const baseGeo = makeRecessedPanel(L.rackW, L.baseH, L.rackD, 0.032 * S, L.rackD * 0.76, 0.010 * S, { upAxis: '+z' });
  const baseCabinet = markNamedPart(makeMesh('rack_base_cabinet', baseGeo, matWood));
  baseCabinet.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseCabinet);
  baseGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rackW + 0.036 * S, L.plinthCapH, L.rackD + 0.028 * S, 0.008 * S, 2, 2.4));
  const plinthCap = markNamedPart(makeMesh('rack_plinth_cap', plinthGeo, matWoodDark));
  plinthCap.position.set(0, L.footH + L.baseH + L.plinthCapH * 0.5, 0);
  animGroup.add(plinthCap);
  plinthGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, L.footH + 0.008 * S, 0.082 * S, 0.010 * S, 1, 2.8));
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.baseH - 0.020 * S, 0.036 * S, 0.006 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const fTag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`rack_foot_${fTag}`, footGeo, matIron);
      foot.position.set(sx * (L.rackW * 0.5 - 0.052 * S), (L.footH + 0.008 * S) * 0.5, sz * (L.rackD * 0.5 - 0.052 * S));
      animGroup.add(foot);

      const brk = makeMesh(`rack_corner_bracket_${fTag}`, bracketGeo, matIron);
      brk.position.set(sx * (L.rackW * 0.5 - 0.010 * S), L.footH + L.baseH * 0.5, sz * (L.rackD * 0.5 - 0.010 * S));
      animGroup.add(brk);

      const riv = makeMesh(`rack_corner_rivet_${fTag}`, rivetGeo, matBrass);
      riv.position.set(sx * (L.rackW * 0.5 - 0.008 * S), L.footH + L.baseH * 0.78, sz * (L.rackD * 0.5 + 0.009 * S));
      animGroup.add(riv);
    }
  }
  footGeo.dispose();
  bracketGeo.dispose();

  // 2. Upper Backboard, Sculpted Corbel Side Cheeks, Slotted Comb & Kerf Rest Rails
  const backGeo = makeRoundedBox(L.rackW - 0.018 * S, L.upperH + 0.012 * S, L.backThick, 0.008 * S, 2, 2.4);
  const backBoard = markNamedPart(makeMesh('rack_backboard', backGeo, matWood));
  backBoard.position.set(0, L.deckY + L.upperH * 0.5 - 0.004 * S, L.backZ);
  animGroup.add(backBoard);
  backGeo.dispose();

  const headerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerW + 0.012 * S, 0.068 * S, 0.020 * S, 0.006 * S, 1, 2.6));
  const headerRail = markNamedPart(makeMesh('rack_header_rail', headerGeo, matWoodDark));
  headerRail.position.set(0, L.topY - 0.052 * S, L.backZ + L.backThick * 0.5 + 0.006 * S);
  animGroup.add(headerRail);
  headerGeo.dispose();

  const cheekPts = [
    [L.backZ - L.backThick * 0.25, L.deckY - 0.008 * S],
    [L.rackD * 0.5 - 0.020 * S, L.deckY - 0.008 * S],
    [L.rackD * 0.5 - 0.020 * S, L.deckY + L.upperH * 0.18],
    [L.backZ + 0.148 * S, L.deckY + L.upperH * 0.52],
    [L.backZ + 0.155 * S, L.deckY + L.upperH * 0.86],
    [L.backZ + 0.132 * S, L.topY - 0.002 * S],
    [L.backZ - L.backThick * 0.25, L.topY - 0.002 * S]
  ];
  const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, L.cheekThick, 0.006 * S, {
    axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2
  }));
  const cheekL = markNamedPart(makeMesh('rack_side_cheek_l', cheekGeo, matWood));
  cheekL.position.set(L.cheekX, 0, 0);
  animGroup.add(cheekL);
  const cheekR = markNamedPart(makeMesh('rack_side_cheek_r', cheekGeo, matWood));
  cheekR.position.set(-L.cheekX, 0, 0);
  animGroup.add(cheekR);
  cheekGeo.dispose();

  const combGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerW + 0.016 * S, 0.032 * S, 0.044 * S, 0.006 * S, 2, 2.5));
  const combRail = markNamedPart(makeMesh('rack_comb_rail', combGeo, matWoodDark));
  combRail.position.set(0, L.combY, L.slotZ - 0.024 * S);
  animGroup.add(combRail);
  combGeo.dispose();

  const restRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerW + 0.016 * S, 0.028 * S, 0.068 * S, 0.006 * S, 2, 2.5));
  const restRail = markNamedPart(makeMesh('rack_lower_rest_rail', restRailGeo, matWoodDark));
  restRail.position.set(0, L.deckY + 0.010 * S, L.slotZ);
  animGroup.add(restRail);
  restRailGeo.dispose();

  const feltStripGeo = makeRoundedBox(L.innerW - 0.016 * S, 0.008 * S, 0.042 * S, 0.002 * S, 1, 2.4);
  const feltStrip = makeMesh('rack_rest_felt_pad', feltStripGeo, matFelt);
  feltStrip.position.set(0, L.deckY + 0.024 * S, L.slotZ);
  animGroup.add(feltStrip);
  feltStripGeo.dispose();

  const slotCountMax = 5;
  const combSpan = L.innerW - 0.072 * S;
  const cleatGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.036 * S, 0.056 * S, 0.004 * S, 1, 2.6));
  const pinGeo = new THREE.CylinderGeometry(0.005 * S, 0.005 * S, 0.022 * S, 8);
  for (let c = 0; c <= slotCountMax; c++) {
    const cx = -combSpan * 0.5 - 0.022 * S + (c / slotCountMax) * (combSpan + 0.044 * S);
    const cleat = makeMesh(`rack_comb_cleat_${c + 1}`, cleatGeo, matWood);
    cleat.position.set(cx, L.combY, L.slotZ + 0.014 * S);
    animGroup.add(cleat);

    const pin = makeMesh(`rack_comb_pin_${c + 1}`, pinGeo, matBrass);
    pin.position.set(cx, L.combY + 0.022 * S, L.slotZ + 0.024 * S);
    animGroup.add(pin);
  }
  cleatGeo.dispose();
  pinGeo.dispose();

  // Rear structural battens & brass keyhole wall-mount plates (Back-3/4 Polish)
  const battenGeo = makeRoundedBox(L.rackW - 0.060 * S, 0.044 * S, 0.018 * S, 0.005 * S, 1, 2.5);
  for (const [bIdx, by] of [[1, L.deckY + L.upperH * 0.22], [2, L.deckY + L.upperH * 0.78]]) {
    const bat = makeMesh(`rack_rear_batten_${bIdx}`, battenGeo, matWoodDark);
    bat.position.set(0, by, L.backZ - L.backThick * 0.5 - 0.006 * S);
    animGroup.add(bat);
  }
  battenGeo.dispose();

  const keyholeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.064 * S, 0.008 * S, 0.003 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const kh = makeMesh(`rack_rear_keyhole_${sx > 0 ? 'l' : 'r'}`, keyholeGeo, matBrass);
    kh.position.set(sx * (L.rackW * 0.34), L.deckY + L.upperH * 0.78, L.backZ - L.backThick * 0.5 - 0.016 * S);
    animGroup.add(kh);
  }
  keyholeGeo.dispose();

  // 3. Front Brass Nameplate & Rear Maker Stamp Decals
  const matNameplate = makeCanvasDecal('mat_rack_nameplate_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2816';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F3D282';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SAW TILL · NO.04', w * 0.5, h * 0.52, w - 34);
  }, { width: 256, height: 64, roughness: 0.32, metalness: 0.38 });
  mountSurfaceDecal('rack_front_nameplate', headerRail, matNameplate, [0.22 * S, 0.050 * S], {
    face: '+z',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  const matMakerStamp = makeCanvasDecal('mat_rack_maker_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#50341E';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 5;
    ctx2d.stroke();
    ctx2d.fillStyle = '#F3D282';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('GUILD', w * 0.5, h * 0.42, w * 0.70);
    ctx2d.font = 'bold 14px sans-serif';
    ctx2d.fillText('CRAFT', w * 0.5, h * 0.62, w * 0.70);
  }, { width: 128, height: 128, clipCircle: true, roughness: 0.42, metalness: 0.28 });
  mountSurfaceDecal('rack_rear_maker_stamp', backBoard, matMakerStamp, [0.095 * S, 0.095 * S], {
    face: '-z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 4. Sliding Lower Sharpening Drawer (Prismatic Slide Joint)
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_tool_pivot', animGroup, [0, L.footH + L.baseH * 0.5, 0], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    order: 'XYZ',
    axes: ['z'],
    limitsMeters: { z: [0, L.drawerMaxSlide] },
    defaultOpenRatio: openAmount * 0.78
  }));
  const drawerOffset = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerMaxSlide * 0.78] });

  const drwBoxGeo = makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.016 * S, L.drawerH * 0.74, 0.005 * S, { upAxis: '+y' });
  const drwBox = markNamedPart(makeMesh('drawer_tray_box', drwBoxGeo, matWood));
  drwBox.position.set(0, 0, L.rackD * 0.5 - L.drawerD * 0.5 - 0.012 * S);
  drawerOffset.add(drwBox);
  drwBoxGeo.dispose();

  const drwFeltGeo = makeRoundedBox(L.drawerW - 0.038 * S, 0.008 * S, L.drawerD - 0.038 * S, 0.002 * S, 1, 2.4);
  const drwFelt = makeMesh('drawer_felt_liner', drwFeltGeo, matFelt);
  drwFelt.position.set(0, -L.drawerH * 0.24, L.rackD * 0.5 - L.drawerD * 0.5 - 0.012 * S);
  drawerOffset.add(drwFelt);
  drwFeltGeo.dispose();

  const drwFrontGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.022 * S, L.drawerH + 0.018 * S, 0.022 * S, 0.006 * S, 2, 2.5));
  const drwFront = markNamedPart(makeMesh('drawer_front_panel', drwFrontGeo, matWoodDark));
  drwFront.position.set(0, 0, L.rackD * 0.5 + 0.006 * S);
  drawerOffset.add(drwFront);
  drwFrontGeo.dispose();

  const pullPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.040 * S, 0.010 * S, 0.004 * S, 1, 2.8));
  const pullPlate = makeMesh('drawer_pull_plate', pullPlateGeo, matBrass);
  pullPlate.position.set(0, 0, L.rackD * 0.5 + 0.020 * S);
  drawerOffset.add(pullPlate);
  pullPlateGeo.dispose();

  const pullArcGeo = new THREE.TorusGeometry(0.028 * S, 0.0065 * S, 8, 14, Math.PI);
  const pullArc = makeMesh('drawer_pull_handle', pullArcGeo, matBrass);
  pullArc.rotation.x = Math.PI * 0.5;
  pullArc.position.set(0, 0.002 * S, L.rackD * 0.5 + 0.022 * S);
  drawerOffset.add(pullArc);
  pullArcGeo.dispose();

  if (hasSideTools) {
    // Sharpening file + oilstone inside the sliding drawer
    const fileBladeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.010 * S, 0.016 * S, 0.002 * S, 1, 2.6));
    const fileBlade = makeMesh('drawer_saw_file_blade', fileBladeGeo, matSteel);
    fileBlade.position.set(-L.drawerW * 0.14, -L.drawerH * 0.16, L.rackD * 0.5 - L.drawerD * 0.42);
    fileBlade.rotation.y = 0.08;
    drawerOffset.add(fileBlade);
    fileBladeGeo.dispose();

    const fileHandleGeo = makeLatheProfile([
      [0, 0], [0.008 * S, 0], [0.013 * S, 0.022 * S], [0.016 * S, 0.056 * S], [0.012 * S, 0.082 * S], [0, 0.088 * S]
    ], 10);
    const fileHandle = makeMesh('drawer_saw_file_handle', fileHandleGeo, matHandle);
    fileHandle.rotation.z = -Math.PI * 0.5;
    fileHandle.position.set(-L.drawerW * 0.14 + 0.075 * S, -L.drawerH * 0.15, L.rackD * 0.5 - L.drawerD * 0.42 - 0.006 * S);
    drawerOffset.add(fileHandle);
    fileHandleGeo.dispose();

    const stoneGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.12 * S, 0.024 * S, 0.048 * S, 0.004 * S, 1, 2.8));
    const oilStone = makeMesh('drawer_honing_stone', stoneGeo, matIron);
    oilStone.position.set(L.drawerW * 0.20, -L.drawerH * 0.12, L.rackD * 0.5 - L.drawerD * 0.55);
    drawerOffset.add(oilStone);
    stoneGeo.dispose();
  }

  // 5. Hinged Top Retaining Lid / Dust Canopy (lid_pivot at upper-rear rim)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.topY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.35, 0, 0] });

  const lidTopGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rackW + 0.024 * S, 0.028 * S, L.lidD, 0.008 * S, 2, 2.4));
  const lidTop = markNamedPart(makeMesh('rack_lid_canopy', lidTopGeo, matWoodDark));
  lidTop.position.set(0, 0.014 * S, L.lidD * 0.5 - 0.006 * S);
  lidOffset.add(lidTop);
  lidTopGeo.dispose();

  const lidLipGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rackW + 0.020 * S, 0.040 * S, 0.020 * S, 0.006 * S, 1, 2.6));
  const lidLip = makeMesh('rack_lid_front_lip', lidLipGeo, matWood);
  lidLip.position.set(0, -0.012 * S, L.lidD - 0.016 * S);
  lidOffset.add(lidLip);
  lidLipGeo.dispose();

  const hingeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.016 * S, 0.056 * S, 0.004 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const hStrap = makeMesh(`rack_lid_hinge_${sx > 0 ? 'l' : 'r'}`, hingeGeo, matBrass);
    hStrap.position.set(sx * (L.rackW * 0.30), 0.028 * S, 0.020 * S);
    lidOffset.add(hStrap);
  }
  hingeGeo.dispose();

  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.054 * S, 0.014 * S, 0.004 * S, 1, 2.8));
  const lidHasp = makeMesh('rack_lid_brass_hasp', haspGeo, matBrass);
  lidHasp.position.set(0, -0.016 * S, L.lidD - 0.002 * S);
  lidOffset.add(lidHasp);
  haspGeo.dispose();

  // 6. Hero Hand Saws Mounted in Kerf Slots (sawCount: 0..5)
  const SAW_SPECS = [
    { name: 'crosscut', bladeH: 0.43, topW: 0.092, botW: 0.052, hasBrassBack: false, teeth: 10 },
    { name: 'tenon',    bladeH: 0.34, topW: 0.078, botW: 0.074, hasBrassBack: true,  teeth: 9  },
    { name: 'rip',      bladeH: 0.45, topW: 0.096, botW: 0.050, hasBrassBack: false, teeth: 11 },
    { name: 'dovetail', bladeH: 0.31, topW: 0.070, botW: 0.066, hasBrassBack: true,  teeth: 8  },
    { name: 'panel',    bladeH: 0.39, topW: 0.086, botW: 0.054, hasBrassBack: false, teeth: 9  }
  ];

  const boltGeo = new THREE.CylinderGeometry(0.0075 * S, 0.0075 * S, 0.028 * S, 8);
  for (let i = 0; i < sawCount; i++) {
    const spec = SAW_SPECS[i % SAW_SPECS.length];
    const sx = sawCount === 1
      ? 0
      : -combSpan * 0.5 + (i / (sawCount - 1)) * combSpan;
    const microTilt = (rand() - 0.5) * 0.032;

    const sawGroup = makeOffsetGroup(animGroup, `hand_saw_${i + 1}_group`, {
      pos: [sx, L.deckY + 0.028 * S, L.slotZ],
      rot: [0, 0, microTilt]
    });

    const bH = spec.bladeH * S;
    const topW = spec.topW * S;
    const botW = spec.botW * S;
    const rearU = -0.026 * S;
    const bladePts = [
      [rearU, 0],
      [rearU, bH],
      [rearU + topW, bH]
    ];
    for (let t = 0; t < spec.teeth; t++) {
      const f0 = 1 - t / spec.teeth;
      const f1 = 1 - (t + 0.5) / spec.teeth;
      const f2 = 1 - (t + 1) / spec.teeth;
      const edge0 = rearU + botW + (topW - botW) * f0;
      const edgeMid = rearU + botW + (topW - botW) * f1 - 0.009 * S;
      const edge2 = rearU + botW + (topW - botW) * f2;
      if (t === 0) bladePts.push([edge0, bH * f0 - 0.004 * S]);
      bladePts.push([edgeMid, bH * f1]);
      bladePts.push([edge2, Math.max(0.004 * S, bH * f2)]);
    }
    bladePts.push([rearU + botW * 0.65, 0]);

    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladePts, 0.0055 * S, 0.0012 * S, {
      axis: 'x', cornerRadius: 0.0008 * S, bevelSegments: 1
    }));
    const bladeMesh = markNamedPart(makeMesh(`hand_saw_${i + 1}_blade`, bladeGeo, matSteel));
    sawGroup.add(bladeMesh);
    bladeGeo.dispose();

    if (spec.hasBrassBack) {
      const spineGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.013 * S, bH - 0.010 * S, 0.016 * S, 0.003 * S, 1, 2.8));
      const spineMesh = makeMesh(`hand_saw_${i + 1}_brass_spine`, spineGeo, matBrass);
      spineMesh.position.set(0, bH * 0.5, rearU + 0.004 * S);
      sawGroup.add(spineMesh);
      spineGeo.dispose();
    }

    // Ergonomic sculpted D-handle with finger cutout hole
    const hBaseY = bH - 0.032 * S;
    const hTopY = Math.min(L.topY - L.deckY - 0.062 * S, bH + 0.115 * S);
    const hMidY = (hBaseY + hTopY) * 0.5;
    const handlePts = [
      [rearU - 0.006 * S, hBaseY],
      [rearU - 0.006 * S, hTopY],
      [rearU + topW + 0.048 * S, hTopY + 0.008 * S],
      [rearU + topW + 0.068 * S, hMidY + 0.018 * S],
      [rearU + topW + 0.062 * S, hBaseY + 0.008 * S],
      [rearU + topW + 0.012 * S, hBaseY - 0.008 * S]
    ];
    const gripHole = [
      [rearU + topW * 0.56, hBaseY + 0.022 * S],
      [rearU + topW + 0.038 * S, hBaseY + 0.026 * S],
      [rearU + topW + 0.042 * S, hTopY - 0.022 * S],
      [rearU + topW * 0.56, hTopY - 0.024 * S]
    ];
    const handleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(handlePts, 0.024 * S, 0.005 * S, {
      axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2, holes: [gripHole]
    }));
    const handleMesh = markNamedPart(makeMesh(`hand_saw_${i + 1}_handle`, handleGeo, matHandle));
    sawGroup.add(handleMesh);
    handleGeo.dispose();

    for (const [bIdx, byFrac] of [[1, 0.28], [2, 0.68]]) {
      const bolt = makeMesh(`hand_saw_${i + 1}_bolt_${bIdx}`, boltGeo, matBrass);
      bolt.rotation.z = Math.PI * 0.5;
      bolt.position.set(0, hBaseY + (hTopY - hBaseY) * byFrac, rearU + topW * 0.24);
      sawGroup.add(bolt);
    }
  }
  boltGeo.dispose();

  // 7. Side-Mounted Try-Square (Left Cheek, Asymmetric Focal Accent) & Compact Workshop Lamp (Right Cheek)
  if (hasSideTools) {
    const outerLeftX = L.cheekX + L.cheekThick * 0.5;
    const peg = makeStrutBetween(
      'side_tool_peg',
      [outerLeftX - 0.012 * S, L.combY - 0.04 * S, L.backZ + 0.06 * S],
      [outerLeftX + 0.036 * S, L.combY - 0.035 * S, L.backZ + 0.06 * S],
      [0.008 * S, 0.006 * S],
      matBrass,
      { parent: animGroup }
    );
    markNamedPart(peg);

    const sqStockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.034 * S, 0.125 * S, 0.004 * S, 1, 2.6));
    const sqStock = markNamedPart(makeMesh('side_trysquare_stock', sqStockGeo, matHandle));
    sqStock.position.set(outerLeftX + 0.018 * S, L.combY - 0.056 * S, L.backZ + 0.072 * S);
    animGroup.add(sqStock);
    sqStockGeo.dispose();

    const sqBladeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.006 * S, 0.21 * S, 0.028 * S, 0.0015 * S, 1, 2.6));
    const sqBlade = makeMesh('side_trysquare_blade', sqBladeGeo, matSteel);
    sqBlade.position.set(outerLeftX + 0.018 * S, L.combY - 0.165 * S, L.backZ + 0.118 * S);
    animGroup.add(sqBlade);
    sqBladeGeo.dispose();

    const sqBrassGeo = makeRoundedBox(0.020 * S, 0.008 * S, 0.120 * S, 0.002 * S, 1, 2.6);
    const sqBrass = makeMesh('side_trysquare_brass_edge', sqBrassGeo, matBrass);
    sqBrass.position.set(outerLeftX + 0.018 * S, L.combY - 0.072 * S, L.backZ + 0.072 * S);
    animGroup.add(sqBrass);
    sqBrassGeo.dispose();
  }

  // Compact brass clip-on workshop indicator lamp on right cheek (-X) for nightMode glow
  const outerRightX = -(L.cheekX + L.cheekThick * 0.5);
  const lampBracket = makeStrutBetween(
    'workshop_lamp_arm',
    [outerRightX + 0.010 * S, L.topY - 0.095 * S, L.backZ + 0.06 * S],
    [outerRightX - 0.036 * S, L.topY - 0.078 * S, L.backZ + 0.075 * S],
    [0.008 * S, 0.007 * S],
    matBrass,
    { parent: animGroup }
  );
  markNamedPart(lampBracket);

  const lampHoodGeo = makeLatheProfile([
    [0, 0], [0.014 * S, 0.002 * S], [0.026 * S, 0.024 * S], [0.030 * S, 0.044 * S], [0, 0.044 * S]
  ], 12);
  const lampHood = markNamedPart(makeMesh('workshop_lamp_hood', lampHoodGeo, matIron));
  lampHood.rotation.z = Math.PI;
  lampHood.position.set(outerRightX - 0.038 * S, L.topY - 0.068 * S, L.backZ + 0.078 * S);
  animGroup.add(lampHood);
  lampHoodGeo.dispose();

  const lampLensGeo = new THREE.SphereGeometry(0.018 * S, 10, 8);
  const lampLens = markNamedPart(makeMesh('workshop_lamp_lens', lampLensGeo, matLamp, false));
  lampLens.position.set(outerRightX - 0.038 * S, L.topY - 0.108 * S, L.backZ + 0.078 * S);
  animGroup.add(lampLens);
  lampLensGeo.dispose();
  rivetGeo.dispose();

  // 8. Standard Sockets & Analytical Colliders
  const slotXs = [-combSpan * 0.34, 0, combSpan * 0.34];
  for (let sIdx = 0; sIdx < slotXs.length; sIdx++) {
    addSocket(`slot_${sIdx + 1}`, animGroup, [slotXs[sIdx], L.combY, L.slotZ], [0, 0, 0], {
      accepts: ['tool', 'weapon_melee', 'prop_small']
    });
  }
  addSocket('interior_socket', drawerOffset, [0, -L.drawerH * 0.10, L.rackD * 0.5 - L.drawerD * 0.5 - 0.012 * S], [0, 0, 0], {
    accepts: ['pickup', 'tool', 'prop_small']
  });
  addSocket('top_stack', lidOffset, [0, 0.032 * S, L.lidD * 0.5 - 0.006 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addCollider({
    name: 'col_rack_base',
    type: 'box',
    parentNode: animGroup,
    center: [0, (L.footH + L.baseH + L.plinthCapH) * 0.5, 0],
    halfExtents: [L.rackW * 0.52, (L.footH + L.baseH + L.plinthCapH) * 0.5, L.rackD * 0.54],
    layer: 'prop'
  });
  addCollider({
    name: 'col_rack_upper',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.deckY + L.upperH * 0.5, L.backZ + 0.075 * S],
    halfExtents: [L.rackW * 0.50, L.upperH * 0.52, 0.115 * S],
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