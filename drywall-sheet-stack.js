// Asset: drywall_sheet_stack | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Stacked gypsum drywall sheets on wooden forklift dunnage with straps, corner guards, spec decals, and optional work gear.
export const meta = {
  id: 'drywall_sheet_stack',
  name: 'Drywall Sheet Stack',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.15,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'stackable_surface', 'resource_bundle', 'customizable_colorway'],
  sceneTags: ['construction', 'drywall', 'gypsum', 'pallet', 'material', 'warehouse', 'industrial'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top surface of the drywall stack for tools, paint buckets, or additional material bundles',
    front_entry: 'Front forklift tine entry center at pallet base'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'standard_gypsum',
      options: ['standard_gypsum', 'moisture_green', 'firecode_pink']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    sheetLength: {
      type: 'number',
      group: 'proportion',
      default: 1.85,
      min: 1.40,
      max: 2.30,
      step: 0.15
    },
    sheetCount: {
      type: 'number',
      group: 'structure',
      default: 10,
      min: 5,
      max: 16,
      step: 1
    },
    hasWorkGear: {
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
      min: 0.70,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Standard Gypsum Stack',
      values: {
        colorway: 'standard_gypsum',
        accentColor: '',
        sheetLength: 1.85,
        sheetCount: 10,
        hasWorkGear: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Starter Bundle',
      values: {
        colorway: 'standard_gypsum',
        accentColor: '',
        sheetLength: 1.40,
        sheetCount: 5,
        hasWorkGear: false,
        nightMode: false,
        scale: 0.75
      }
    },
    grand_max: {
      label: 'Full Moisture-Shield Pallet',
      values: {
        colorway: 'moisture_green',
        accentColor: '',
        sheetLength: 2.30,
        sheetCount: 16,
        hasWorkGear: true,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Night Shift Firecode Stack',
      values: {
        colorway: 'firecode_pink',
        accentColor: '#FF9E2C',
        sheetLength: 1.95,
        sheetCount: 12,
        hasWorkGear: true,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Wide Unloaded Bulk Stack',
      values: {
        colorway: 'moisture_green',
        accentColor: '#00E5FF',
        sheetLength: 2.15,
        sheetCount: 8,
        hasWorkGear: false,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'joint_compound_bucket',
    'wooden_sawhorse_pair',
    'metal_stud_bundle',
    'portable_work_light_stand'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
    makeTaperedTube, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['standard_gypsum', 'moisture_green', 'firecode_pink'], 'standard_gypsum');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const sheetLength = clamp(options.sheetLength, 1.40, 2.30, 1.85);
  const sheetCount = clampInt(options.sheetCount, 5, 16, 10);
  const hasWorkGear = options.hasWorkGear !== undefined ? Boolean(options.hasWorkGear) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.70, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, sheetLength, sheetCount, hasWorkGear, nightMode, scale: scaleVal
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
    standard_gypsum: {
      paper: '#E6E1D6',
      core: '#CFD3D8',
      tape: '#B68A58',
      pallet: '#A67848',
      strap: '#2D343D',
      guard: '#E6A825',
      tool: '#F0B429',
      steel: '#B4C0CC',
      rubber: '#343B44',
      led: '#FF9E2C',
      badge: 'STD 1/2"'
    },
    moisture_green: {
      paper: '#8BB89E',
      core: '#C4D2CA',
      tape: '#4C8A78',
      pallet: '#9C6B3F',
      strap: '#2B353B',
      guard: '#E87A2E',
      tool: '#E87A2E',
      steel: '#B8C4D0',
      rubber: '#323A42',
      led: '#00E5FF',
      badge: 'MOLD-SHIELD'
    },
    firecode_pink: {
      paper: '#DFB6BA',
      core: '#D8CECC',
      tape: '#C4454D',
      pallet: '#7D5432',
      strap: '#303640',
      guard: '#D94B43',
      tool: '#3B82C4',
      steel: '#BAC6D2',
      rubber: '#2F353D',
      led: '#FF9E2C',
      badge: 'TYPE-X 5/8"'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.standard_gypsum;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const sheetL = sheetLength * S;
  const sheetW = 0.98 * S;
  const sheetH = 0.026 * S;
  const sheetStep = sheetH - 0.002 * S;
  const skidH = 0.095 * S;
  const skidW = 0.085 * S;
  const deckH = 0.024 * S;
  const palletL = sheetL * 0.94;
  const palletD = sheetW * 0.96;
  const stackBaseY = skidH + deckH - 0.005 * S;
  const stackH = sheetCount * sheetStep + 0.002 * S;
  const stackTopY = stackBaseY + stackH;
  const strapX = sheetL * 0.28;
  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.65, 2.45);
  const L = strictLayout({
    S, sheetL, sheetW, sheetH, sheetStep, sheetCount,
    skidH, skidW, deckH, palletL, palletD,
    stackBaseY, stackH, stackTopY, strapX, smoothVal
  });

  const matPaper = makeMat('mat_drywall_paper', 'primary_surface', {
    color: pal.paper,
    roughness: 0.88,
    metalness: 0.0,
    microKind: 'cloth',
    weathering: roleProfile.weatheringPreset
  });
  const matCore = makeMat('mat_gypsum_core', 'stone_mineral', {
    color: pal.core,
    roughness: 0.92,
    metalness: 0.0,
    microKind: 'stone'
  });
  const matTape = makeMat('mat_end_tape', 'secondary_trim', {
    color: pal.tape,
    roughness: 0.76,
    metalness: 0.02,
    microKind: 'cloth'
  });
  const matPallet = makeMat('mat_pallet_wood', 'wood_natural', {
    color: pal.pallet,
    roughness: 0.74,
    metalness: 0.02,
    microKind: 'wood',
    weathering: roleProfile.weatheringPreset
  });
  const matStrap = makeMat('mat_strap_poly', 'cloth_accent', {
    color: pal.strap,
    roughness: 0.44,
    metalness: 0.06,
    microKind: 'rubber'
  });
  const matGuard = makeMat('mat_corner_guard', 'secondary_trim', {
    color: pal.guard,
    roughness: 0.42,
    metalness: 0.06
  });
  const matTool = makeMat('mat_tool_body', 'secondary_trim', {
    color: pal.tool,
    roughness: 0.38,
    metalness: 0.08
  });
  const matSteel = makeMat('mat_steel_hardware', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.88
  });
  const matRubber = makeMat('mat_dark_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.62,
    metalness: 0.04,
    microKind: 'rubber'
  });
  const matGlass = makeMat('mat_worklight_glass', 'glass_clear', {
    color: '#D8F0FF',
    roughness: 0.12,
    metalness: 0.12,
    transparent: true,
    opacity: 0.44,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matLed = makeMat('mat_worklight_led', 'emissive_core', {
    color: ledHex,
    roughness: 0.16,
    metalness: 0.10,
    emissive: ledHex,
    emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: ledHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.standard_gypsum;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_drywall_paper) matByName.mat_drywall_paper.color.set(p.paper);
    if (matByName.mat_gypsum_core) matByName.mat_gypsum_core.color.set(p.core);
    if (matByName.mat_end_tape) matByName.mat_end_tape.color.set(p.tape);
    if (matByName.mat_pallet_wood) matByName.mat_pallet_wood.color.set(p.pallet);
    if (matByName.mat_strap_poly) matByName.mat_strap_poly.color.set(p.strap);
    if (matByName.mat_corner_guard) matByName.mat_corner_guard.color.set(p.guard);
    if (matByName.mat_tool_body) matByName.mat_tool_body.color.set(p.tool);
    if (matByName.mat_steel_hardware) matByName.mat_steel_hardware.color.set(p.steel);
    if (matByName.mat_dark_rubber) matByName.mat_dark_rubber.color.set(p.rubber);
    if (matByName.mat_worklight_led) {
      matByName.mat_worklight_led.color.set(lHex);
      setDayEmissive(matByName.mat_worklight_led, lHex, 0.16);
      setNightEmissive(matByName.mat_worklight_led, lHex, 1.45);
    }
  });

  // 1. Wooden Forklift Dunnage Pallet Base
  const skidGeo = makeRoundedBox(L.skidW, L.skidH, L.palletD, 0.010 * S, 1, L.smoothVal);
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.skidW + 0.012 * S, 0.036 * S, 0.014 * S, 0.004 * S, 1, 2.8));
  const rNail = 0.006 * S;
  const nailGeo = new THREE.CylinderGeometry(rNail, rNail, 0.008 * S, 6);
  const skidFracs = [-0.42, -0.14, 0.14, 0.42];
  for (const [idx, frac] of skidFracs.entries()) {
    const sx = frac * L.palletL;
    const skid = makeMesh(`pallet_skid_${idx + 1}`, skidGeo, matPallet);
    if (idx === 0) markNamedPart(skid);
    skid.position.set(sx, L.skidH * 0.5, 0);
    animGroup.add(skid);

    for (const sz of [-1, 1]) {
      const brk = makeMesh(`pallet_bracket_${idx + 1}_${sz > 0 ? 'f' : 'b'}`, bracketGeo, matSteel);
      brk.position.set(sx, L.skidH * 0.62, sz * (L.palletD * 0.5 + 0.004 * S));
      animGroup.add(brk);

      const nail = makeMesh(`pallet_nail_${idx + 1}_${sz > 0 ? 'f' : 'b'}`, nailGeo, matSteel);
      nail.rotation.x = Math.PI * 0.5;
      nail.position.set(sx, L.skidH * 0.62, sz * (L.palletD * 0.5 + 0.011 * S));
      animGroup.add(nail);
    }
  }
  skidGeo.dispose();
  bracketGeo.dispose();
  nailGeo.dispose();

  const deckBoardGeo = makeRoundedBox(L.palletL + 0.03 * S, L.deckH, 0.14 * S, 0.006 * S, 1, L.smoothVal);
  for (const [dIdx, dzFrac] of [-0.36, 0.0, 0.36].entries()) {
    const deck = makeMesh(`pallet_deck_${dIdx + 1}`, deckBoardGeo, matPallet);
    if (dIdx === 1) markNamedPart(deck);
    deck.position.set(0, L.skidH + L.deckH * 0.5 - 0.004 * S, dzFrac * L.palletD);
    animGroup.add(deck);
  }
  deckBoardGeo.dispose();

  // Safety reflector strips on outer front and rear pallet skids
  const reflectorGeo = makeRoundedBox(0.052 * S, 0.018 * S, 0.008 * S, 0.003 * S, 1, 2.6);
  for (const [rIdx, rFrac] of [-0.42, 0.42].entries()) {
    for (const sz of [-1, 1]) {
      const refl = makeMesh(`pallet_reflector_${rIdx + 1}_${sz > 0 ? 'f' : 'b'}`, reflectorGeo, matLed, false);
      refl.position.set(rFrac * L.palletL, L.skidH * 0.28, sz * (L.palletD * 0.5 + 0.004 * S));
      animGroup.add(refl);
    }
  }
  reflectorGeo.dispose();

  // 2. Stacked Gypsum Drywall Sheets + Paired End-Binding Tape
  let topSheetMesh = null;
  for (let i = 0; i < L.sheetCount; i++) {
    const jitterX = (rand() - 0.5) * 0.009 * S;
    const jitterZ = (rand() - 0.5) * 0.009 * S;
    const jitterYaw = (rand() - 0.5) * 0.007;
    const isTop = i === L.sheetCount - 1;
    const sGeo = makeRoundedBox(
      L.sheetL + (i % 2 === 0 ? 0.003 * S : -0.003 * S),
      L.sheetH,
      L.sheetW + (i % 2 === 0 ? -0.003 * S : 0.003 * S),
      0.005 * S,
      1,
      L.smoothVal
    );
    const sheetMesh = makeMesh(`drywall_sheet_${i + 1}`, sGeo, matPaper);
    sheetMesh.position.set(
      isTop ? 0 : jitterX,
      L.stackBaseY + i * L.sheetStep + L.sheetH * 0.5,
      isTop ? 0 : jitterZ
    );
    sheetMesh.rotation.y = isTop ? 0 : jitterYaw;
    if (isTop) {
      markNamedPart(sheetMesh);
      topSheetMesh = sheetMesh;
    }
    animGroup.add(sheetMesh);
    sGeo.dispose();
  }

  // Exposed gypsum core chamfer bars & paired kraft end-binding tape on -X and +X ends
  const pairCount = Math.ceil(L.sheetCount / 2);
  const endTapeGeo = makeRoundedBox(0.012 * S, L.sheetStep * 1.82, L.sheetW * 0.92, 0.004 * S, 1, 2.5);
  const coreStripGeo = makeRoundedBox(0.008 * S, L.stackH * 0.94, L.sheetW * 0.96, 0.003 * S, 1, 2.4);
  for (const sx of [-1, 1]) {
    const coreStrip = makeMesh(`gypsum_core_end_${sx > 0 ? 'l' : 'r'}`, coreStripGeo, matCore);
    coreStrip.position.set(sx * (L.sheetL * 0.5 + 0.002 * S), L.stackBaseY + L.stackH * 0.5, 0);
    animGroup.add(coreStrip);

    for (let p = 0; p < pairCount; p++) {
      const yPair = L.stackBaseY + Math.min(p * 2 + 1, L.sheetCount - 0.5) * L.sheetStep;
      const tape = makeMesh(`end_tape_${sx > 0 ? 'l' : 'r'}_${p + 1}`, endTapeGeo, matTape);
      tape.position.set(sx * (L.sheetL * 0.5 + 0.008 * S), yPair, 0);
      animGroup.add(tape);
    }
  }
  endTapeGeo.dispose();
  coreStripGeo.dispose();

  // 3. Tensioned Packing Straps, Molded Corner Guards & Crimp Seals
  const strapBotY = L.skidH + 0.004 * S;
  const strapTopY = L.stackTopY + 0.008 * S;
  const strapHalfZ = L.sheetW * 0.5 + 0.010 * S;
  const strapPts = [
    [0, strapBotY, -strapHalfZ],
    [0, strapTopY, -strapHalfZ],
    [0, strapTopY, strapHalfZ],
    [0, strapBotY, strapHalfZ]
  ];
  const strapGeo = makeTaperedTube(strapPts, 0.022 * S, 24, 6, {
    closed: true,
    profile: 'strap',
    aspect: 0.22,
    normalHint: [1, 0, 0]
  });

  const guardPts = [
    [-0.045 * S, 0.016 * S],
    [0.016 * S, 0.016 * S],
    [0.016 * S, -0.045 * S],
    [0.002 * S, -0.045 * S],
    [0.002 * S, 0.002 * S],
    [-0.045 * S, 0.002 * S]
  ];
  const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(guardPts, 0.082 * S, 0.004 * S, {
    axis: 'x',
    cornerRadius: 0.004 * S,
    bevelSegments: 1
  }));
  const sealGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.014 * S, 0.056 * S, 0.004 * S, 1, 2.8));

  for (const [sIdx, sxSign] of [-1, 1].entries()) {
    const sx = sxSign * L.strapX;
    const strap = markNamedPart(makeMesh(`packing_strap_${sIdx + 1}`, strapGeo, matStrap));
    strap.position.set(sx, 0, 0);
    animGroup.add(strap);

    const seal = makeMesh(`strap_crimp_seal_${sIdx + 1}`, sealGeo, matSteel);
    seal.position.set(sx, strapTopY + 0.004 * S, 0.06 * S);
    animGroup.add(seal);

    for (const sz of [-1, 1]) {
      const guard = makeMesh(`corner_guard_${sIdx + 1}_${sz > 0 ? 'f' : 'b'}`, guardGeo, matGuard);
      guard.position.set(sx, L.stackTopY - 0.002 * S, sz * (L.sheetW * 0.5 - 0.002 * S));
      if (sz < 0) guard.rotation.y = Math.PI;
      animGroup.add(guard);
    }
  }
  strapGeo.dispose();
  guardGeo.dispose();
  sealGeo.dispose();

  // 4. Front Shipping Placard + Spec Stencil Decals
  const placardW = 0.28 * S;
  const placardH = Math.min(0.18 * S, L.stackH * 0.72);
  const placardGeo = makeRoundedBox(placardW, placardH, 0.010 * S, 0.003 * S, 1, 2.6);
  const placardMesh = markNamedPart(makeMesh('shipping_placard', placardGeo, matPaper));
  placardMesh.position.set(0, L.stackBaseY + L.stackH * 0.52, L.sheetW * 0.5 + 0.006 * S);
  animGroup.add(placardMesh);
  placardGeo.dispose();

  const matTopStencil = makeCanvasDecal('mat_drywall_top_stencil', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#3A414A';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.fillStyle = '#3A414A';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('GYPSUM BOARD', w * 0.5, 76, w - 56);
    ctx2d.font = 'bold 28px monospace';
    ctx2d.fillStyle = '#5A626E';
    ctx2d.fillText(`${pal.badge} · 1220x2440MM`, w * 0.5, 122, w - 56);
    ctx2d.fillStyle = '#3A414A';
    for (let k = 0; k < 14; k++) {
      const bx = 54 + k * 28;
      const bw = k % 3 === 0 ? 12 : 6;
      ctx2d.fillRect(bx, 154, bw, 58);
    }
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('KEEP DRY · STORE FLAT', w * 0.5, 234, w - 60);
  }, { width: 512, height: 256, roughness: 0.84, metalness: 0.0 });

  if (topSheetMesh) {
    mountSurfaceDecal('drywall_top_spec_decal', topSheetMesh, matTopStencil, [0.54 * S, 0.27 * S], {
      face: '+y',
      offsetUV: [0, 0],
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  const matPlacardDecal = makeCanvasDecal('mat_shipping_tag_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F7F4EC';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E6A825';
    ctx2d.fillRect(0, 0, w, 46);
    ctx2d.strokeStyle = '#2E333B';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#1E2228';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('LOT #DW-408', w * 0.5, 34, w - 28);
    ctx2d.font = 'bold 24px monospace';
    ctx2d.fillText(`QTY: ${L.sheetCount} SHEETS`, w * 0.5, 86, w - 28);
    for (let k = 0; k < 10; k++) {
      ctx2d.fillRect(28 + k * 20, 102, k % 2 === 0 ? 10 : 5, 38);
    }
  }, { width: 256, height: 160, roughness: 0.72, metalness: 0.02 });

  mountSurfaceDecal('pallet_front_tag_decal', placardMesh, matPlacardDecal, [placardW * 0.90, placardH * 0.88], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 5. Optional Contractor Work Gear (T-Square, LED Work Light, Tape Measure, Utility Knife)
  if (hasWorkGear) {
    const gearY = L.stackTopY - 0.003 * S;

    // 5A. Steel Drywall T-Square on right side
    const tSqGroup = new THREE.Group();
    tSqGroup.name = 'drywall_tsquare';
    tSqGroup.position.set(L.sheetL * 0.30, gearY, 0.02 * S);
    tSqGroup.rotation.y = 0.14;
    const tHeadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.016 * S, 0.048 * S, 0.004 * S, 1, 2.8));
    const tHead = makeMesh('tsquare_head', tHeadGeo, matSteel);
    tHead.position.set(0, 0.008 * S, -0.32 * S);
    tSqGroup.add(tHead);
    const tBladeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.008 * S, 0.68 * S, 0.002 * S, 1, 2.8));
    const tBlade = makeMesh('tsquare_blade', tBladeGeo, matSteel);
    tBlade.position.set(0, 0.006 * S, 0.02 * S);
    tSqGroup.add(tBlade);
    animGroup.add(markNamedPart(tSqGroup));
    tHeadGeo.dispose();
    tBladeGeo.dispose();

    // 5B. Compact Contractor LED Work-Light on rear-left corner
    const wlGroup = new THREE.Group();
    wlGroup.name = 'contractor_worklight';
    wlGroup.position.set(-L.sheetL * 0.35, gearY, -L.sheetW * 0.22);
    wlGroup.rotation.y = 0.42;

    const framePts = [
      [-0.088 * S, 0.012 * S, -0.068 * S],
      [-0.088 * S, 0.012 * S, 0.068 * S],
      [0.088 * S, 0.012 * S, 0.068 * S],
      [0.088 * S, 0.012 * S, -0.068 * S]
    ];
    const wlBaseGeo = makeTaperedTube(framePts, 0.011 * S, 20, 8, { closed: true });
    const wlBase = makeMesh('worklight_stand', wlBaseGeo, matRubber);
    wlGroup.add(wlBase);

    const yokePts = [
      [-0.086 * S, 0.014 * S, 0],
      [-0.086 * S, 0.135 * S, 0],
      [0.086 * S, 0.135 * S, 0],
      [0.086 * S, 0.014 * S, 0]
    ];
    const wlYokeGeo = makeTaperedTube(yokePts, 0.010 * S, 16, 8);
    const wlYoke = makeMesh('worklight_yoke', wlYokeGeo, matRubber);
    wlGroup.add(wlYoke);

    const wlBodyGeo = makeRecessedPanel(0.145 * S, 0.115 * S, 0.068 * S, 0.016 * S, 0.022 * S, 0.008 * S, { upAxis: '+z' });
    const wlBody = makeMesh('worklight_housing', wlBodyGeo, matTool);
    wlBody.position.set(0, 0.115 * S, 0);
    wlBody.rotation.x = -0.18;
    wlGroup.add(wlBody);

    const wlLedGeo = makeRoundedBox(0.105 * S, 0.075 * S, 0.012 * S, 0.003 * S, 1, 2.4);
    const wlLed = makeMesh('worklight_led_panel', wlLedGeo, matLed, false);
    wlLed.position.set(0, 0.115 * S, 0.018 * S);
    wlLed.rotation.x = -0.18;
    wlGroup.add(wlLed);

    const wlGlassGeo = makeRoundedBox(0.112 * S, 0.082 * S, 0.008 * S, 0.003 * S, 1, 2.4);
    const wlGlass = makeMesh('worklight_lens', wlGlassGeo, matGlass, false);
    wlGlass.position.set(0, 0.115 * S, 0.032 * S);
    wlGlass.rotation.x = -0.18;
    wlGroup.add(wlGlass);

    const rHandle = 0.013 * S;
    const wlHandleGeo = makeRoundedBox(0.088 * S, rHandle * 2, rHandle * 2, 0.005 * S, 1, 2.4);
    const wlHandle = makeMesh('worklight_handle', wlHandleGeo, matRubber);
    wlHandle.position.set(0, 0.188 * S, 0);
    wlGroup.add(wlHandle);

    animGroup.add(markNamedPart(wlGroup));
    wlBaseGeo.dispose();
    wlYokeGeo.dispose();
    wlBodyGeo.dispose();
    wlLedGeo.dispose();
    wlGlassGeo.dispose();
    wlHandleGeo.dispose();

    // 5C. Contractor Tape Measure on front-left
    const tapeGroup = new THREE.Group();
    tapeGroup.name = 'contractor_tape_measure';
    tapeGroup.position.set(-L.sheetL * 0.24, gearY, L.sheetW * 0.28);
    tapeGroup.rotation.y = -0.52;
    const tapeBodyGeo = makeRoundedBox(0.088 * S, 0.082 * S, 0.044 * S, 0.018 * S, 1, 2.5);
    const tapeBody = makeMesh('tape_measure_body', tapeBodyGeo, matTool);
    tapeBody.position.set(0, 0.041 * S, 0);
    tapeGroup.add(tapeBody);
    const tapeGripGeo = makeRoundedBox(0.094 * S, 0.054 * S, 0.048 * S, 0.012 * S, 1, 2.4);
    const tapeGrip = makeMesh('tape_measure_grip', tapeGripGeo, matRubber);
    tapeGrip.position.set(0, 0.046 * S, 0);
    tapeGroup.add(tapeGrip);
    const tapeHookGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.024 * S, 0.026 * S, 0.003 * S, 1, 2.8));
    const tapeHook = makeMesh('tape_measure_hook', tapeHookGeo, matSteel);
    tapeHook.position.set(0.048 * S, 0.014 * S, 0);
    tapeGroup.add(tapeHook);
    animGroup.add(markNamedPart(tapeGroup));
    tapeBodyGeo.dispose();
    tapeGripGeo.dispose();
    tapeHookGeo.dispose();

    // 5D. Utility Knife near front-right
    const knifeGroup = new THREE.Group();
    knifeGroup.name = 'drywall_utility_knife';
    knifeGroup.position.set(L.sheetL * 0.14, gearY, L.sheetW * 0.30);
    knifeGroup.rotation.y = 0.65;
    const knifeBodyGeo = makeRoundedBox(0.145 * S, 0.022 * S, 0.032 * S, 0.008 * S, 1, 2.5);
    const knifeBody = makeMesh('utility_knife_handle', knifeBodyGeo, matRubber);
    knifeBody.position.set(0, 0.011 * S, 0);
    knifeGroup.add(knifeBody);
    const knifeBladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[0, -0.009 * S], [0.034 * S, -0.009 * S], [0.024 * S, 0.009 * S], [0, 0.009 * S]],
      0.004 * S, 0.001 * S, { axis: 'y', bevelSegments: 1 }
    ));
    const knifeBlade = makeMesh('utility_knife_blade', knifeBladeGeo, matSteel);
    knifeBlade.position.set(0.072 * S, 0.011 * S, 0);
    knifeGroup.add(knifeBlade);
    animGroup.add(knifeGroup);
    knifeBodyGeo.dispose();
    knifeBladeGeo.dispose();
  }

  addSocket('top_stack', animGroup, [0, L.stackTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'tool']
  });
  addSocket('front_entry', animGroup, [0, L.skidH * 0.5, L.palletD * 0.5], [0, 0, 0], {
    accepts: ['prop_small']
  });
  addAutoCollider(animGroup, {
    name: 'col_drywall_stack',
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