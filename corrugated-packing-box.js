// Asset: corrugated_packing_box | Pack: warehouse_logistics | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'corrugated_packing_box',
  name: 'Corrugated Packing Box',
  pack: 'warehouse_logistics',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.50,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'loot_source', 'customizable_colorway'],
  sceneTags: ['warehouse', 'logistics', 'box', 'container', 'industrial', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside box cavity for logistics cargo, loot, or powerups',
    top_stack: 'Top center of closed box flaps for stacking sibling boxes'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'kraft_cardboard',
      options: ['kraft_cardboard', 'recycled_gray', 'hazardous_yellow']
    },
    boxWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.80,
      min: 0.60,
      max: 1.10,
      step: 0.05
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: 0.0,
      max: 1.0,
      step: 0.1
    },
    hasFragileStickers: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasPackingTape: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Standard Kraft Box',
      values: { colorway: 'kraft_cardboard', boxWidth: 0.80, openAmount: 0.0, hasFragileStickers: true, hasPackingTape: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Small Closed Recycled Carton',
      values: { colorway: 'recycled_gray', boxWidth: 0.60, openAmount: 0.0, hasFragileStickers: false, hasPackingTape: true, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Large Open Hazmat Crate',
      values: { colorway: 'hazardous_yellow', boxWidth: 1.10, openAmount: 0.8, hasFragileStickers: true, hasPackingTape: false, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Night Shift Hazard Container',
      values: { colorway: 'hazardous_yellow', boxWidth: 0.85, openAmount: 0.3, hasFragileStickers: true, hasPackingTape: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Half-Open Box',
      values: { colorway: 'kraft_cardboard', boxWidth: 1.00, openAmount: 0.5, hasFragileStickers: true, hasPackingTape: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'wooden_shipping_pallet',
    'hydraulic_hand_pallet_truck',
    'barcode_scanner_pistol',
    'industrial_shelving_unit'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, strictLayout,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['kraft_cardboard', 'recycled_gray', 'hazardous_yellow'], 'kraft_cardboard');
  const boxWidth = clamp(options.boxWidth, 0.60, 1.10, 0.80);
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const hasFragileStickers = options.hasFragileStickers !== undefined ? Boolean(options.hasFragileStickers) : true;
  const hasPackingTape = options.hasPackingTape !== undefined ? Boolean(options.hasPackingTape) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, boxWidth, openAmount, hasFragileStickers, hasPackingTape, nightMode, scale: scaleVal
  });

  const PALETTES = {
    kraft_cardboard:  { cardboard: '#C49E73', tape: '#9E744A', rim: '#B28E62', hazard: '#D4A24C', text: '#2A1F16' },
    recycled_gray:    { cardboard: '#8A9199', tape: '#4E555C', rim: '#7C838B', hazard: '#3E4652', text: '#1E232A' },
    hazardous_yellow: { cardboard: '#E2B83B', tape: '#3E3529', rim: '#D4AA2B', hazard: '#FF9E2C', text: '#1F1B12' }
  };
  const pal = PALETTES[colorway] || PALETTES.kraft_cardboard;

  const S = scaleVal;
  const baseW = boxWidth * S;
  const baseH = 0.58 * S;
  const baseD = 0.62 * S;
  const thick = 0.024 * S;
  const flapY = baseH;
  const L = strictLayout({ S, baseW, baseH, baseD, thick, flapY });

  const matCardboard = makeMat('mat_box_cardboard', 'primary_surface', { color: pal.cardboard, roughness: 0.88, metalness: 0.02 });
  const matRim = makeMat('mat_box_rim', 'secondary_trim', { color: pal.rim, roughness: 0.82, metalness: 0.04 });
  const matTape = makeMat('mat_box_tape', 'cloth_accent', { color: pal.tape, roughness: 0.38, metalness: 0.08 });
  const matHazard = makeMat('mat_box_hazard', 'emissive_core', {
    color: pal.hazard, roughness: 0.45, metalness: 0.12,
    emissive: pal.hazard, emissiveIntensity: nightMode ? 1.10 : 0.0,
    dayEmissive: pal.hazard, dayEmissiveIntensity: 0.0,
    nightEmissive: pal.hazard, nightEmissiveIntensity: 1.10
  });

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.kraft_cardboard;
    if (matByName.mat_box_cardboard) matByName.mat_box_cardboard.color.set(p.cardboard);
    if (matByName.mat_box_rim) matByName.mat_box_rim.color.set(p.rim);
    if (matByName.mat_box_tape) matByName.mat_box_tape.color.set(p.tape);
    if (matByName.mat_box_hazard) {
      matByName.mat_box_hazard.color.set(p.hazard);
      setDayEmissive(matByName.mat_box_hazard, p.hazard, 0.0);
      setNightEmissive(matByName.mat_box_hazard, p.hazard, 1.10);
    }
  });

  const bodyGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.thick, L.baseH * 0.90, L.thick * 0.5, { upAxis: '+y' });
  const bodyMesh = markNamedPart(makeMesh('box_body', bodyGeo, matCardboard));
  bodyMesh.position.set(0, L.baseH * 0.5, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  const edgeH = L.baseH + 0.002 * S;
  const edgeW = L.thick * 1.1;
  const vertCornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(edgeW, edgeH, edgeW, 0.006 * S, 1, 3.0));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const corner = makeMesh(`box_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, vertCornerGeo, matRim);
      corner.position.set(sx * (L.baseW * 0.5 - edgeW * 0.2), L.baseH * 0.5, sz * (L.baseD * 0.5 - edgeW * 0.2));
      animGroup.add(corner);
    }
  }
  vertCornerGeo.dispose();

  if (hasPackingTape) {
    const tapeW = 0.068 * S;
    const tapeThick = 0.0035 * S;
    const vTapeGeo = bakeConvexEdgeHighlight(makeRoundedBox(tapeW, L.baseH * 0.92, tapeThick, 0.002 * S, 1, 3.0));
    const frontTape = makeMesh('box_front_tape', vTapeGeo, matTape);
    frontTape.position.set(0, L.baseH * 0.46, L.baseD * 0.5 + tapeThick * 0.5);
    animGroup.add(frontTape);

    const backTape = makeMesh('box_back_tape', vTapeGeo, matTape);
    backTape.position.set(0, L.baseH * 0.46, -(L.baseD * 0.5 + tapeThick * 0.5));
    animGroup.add(backTape);
    vTapeGeo.dispose();
  }

  const decalLogo = makeCanvasDecal('mat_box_logo_decal', (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h);
    ctx.strokeStyle = pal.text;
    ctx.lineWidth = 4;
    ctx.strokeRect(6, 6, w - 12, h - 12);
    ctx.fillStyle = pal.text;
    ctx.font = 'bold 16px monospace';
    ctx.fillText('RD LOGISTICS', 14, 28, w - 28);
    ctx.font = '10px monospace';
    ctx.fillText('KUALA LUMPUR, MY', 14, 44, w - 28);
    ctx.fillRect(14, 52, w - 28, 4);
  }, { width: 128, height: 64, roughness: 0.80, metalness: 0.05 });

  mountSurfaceDecal('box_front_logo', bodyMesh, decalLogo, [0.24 * S, 0.12 * S], {
    face: '+z',
    offsetUV: [-0.08 * S, -0.04 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  if (hasFragileStickers) {
    const decalFragile = makeCanvasDecal('mat_box_fragile_decal', (ctx, w, h) => {
      ctx.fillStyle = '#C93B4B';
      ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 3;
      ctx.strokeRect(4, 4, w - 8, h - 8);
      ctx.fillStyle = '#FFFFFF';
      ctx.font = 'bold 13px sans-serif';
      ctx.fillText('FRAGILE', 14, 24, w - 28);
      ctx.font = '9px sans-serif';
      ctx.fillText('HANDLE WITH CARE', 6, 38, w - 12);
    }, { width: 128, height: 48, roughness: 0.55, metalness: 0.02 });

    mountSurfaceDecal('box_side_fragile', bodyMesh, decalFragile, [0.18 * S, 0.075 * S], {
      face: '+x',
      offsetUV: [0.06 * S, 0.08 * S],
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  const fW = L.baseW - L.thick * 1.6;
  const fD = L.baseD * 0.5 - L.thick * 0.8;
  const fThick = L.thick * 0.72;

  const flapGeo = bakeConvexEdgeHighlight(makeRoundedBox(fW, fThick, fD, 0.004 * S, 1, 3.0));

  const fFlapPivot = markNamedPart(mountPivotAtLocal('front_flap_pivot', animGroup, [0, L.flapY, L.baseD * 0.5 - L.thick], {
    role: 'front_flap_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 115] },
    defaultOpenRatio: openAmount
  }));
  const fFlapOffset = makeOffsetGroup(fFlapPivot, 'front_flap_open_offset', { rot: [openAmount * 1.95, 0, 0] });
  const fFlapMesh = makeMesh('box_front_flap', flapGeo, matCardboard);
  fFlapMesh.position.set(0, fThick * 0.5, -fD * 0.5);
  fFlapOffset.add(fFlapMesh);

  const bFlapPivot = markNamedPart(mountPivotAtLocal('back_flap_pivot', animGroup, [0, L.flapY, -(L.baseD * 0.5 - L.thick)], {
    role: 'back_flap_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-115, 0] },
    defaultOpenRatio: openAmount
  }));
  const bFlapOffset = makeOffsetGroup(bFlapPivot, 'back_flap_open_offset', { rot: [-openAmount * 1.95, 0, 0] });
  const bFlapMesh = makeMesh('box_back_flap', flapGeo, matCardboard);
  bFlapMesh.position.set(0, fThick * 0.5, fD * 0.5);
  bFlapOffset.add(bFlapMesh);

  if (hasPackingTape && openAmount < 0.15) {
    const horizontalTapeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, fThick * 1.2, L.baseD, 0.002 * S, 1, 3.0));
    const hTape = makeMesh('box_h_tape', horizontalTapeGeo, matTape);
    hTape.position.set(0, L.flapY + fThick * 0.8, 0);
    animGroup.add(hTape);
    horizontalTapeGeo.dispose();
  }

  flapGeo.dispose();

  addSocket('interior_socket', animGroup, [0, L.baseH * 0.40, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.flapY + fThick, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_box_body',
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