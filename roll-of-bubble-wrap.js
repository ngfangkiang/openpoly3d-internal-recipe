// Asset: roll_of_bubble_wrap | Pack: warehouse_logistics | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup | Sub-Category: powerup_relic | Visual Style: vinyl_chibi / stylized_hero

export const meta = {
  id: 'roll_of_bubble_wrap',
  name: 'Roll of Bubble Wrap',
  pack: 'warehouse_logistics',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.35,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'pickup', 'customizable_colorway', 'fragile_indicator'],
  sceneTags: ['warehouse', 'logistics', 'shipping', 'packaging', 'industrial', 'bubblewrap'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center socket of the bubble wrap roll for picking up and handling'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'clear_poly',
      options: ['clear_poly', 'protective_blue', 'recycled_green']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    wrapWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.45,
      min: 0.35,
      max: 0.75,
      step: 0.05
    },
    rollThickness: {
      type: 'number',
      group: 'proportion',
      default: 0.28,
      min: 0.15,
      max: 0.40,
      step: 0.05
    },
    unrollLength: {
      type: 'number',
      group: 'structure',
      default: 0.30,
      min: 0.0,
      max: 0.60,
      step: 0.10
    },
    hasFragileLabel: {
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
      label: 'Standard Clear Wrap',
      values: { colorway: 'clear_poly', accentColor: '', wrapWidth: 0.45, rollThickness: 0.28, unrollLength: 0.30, hasFragileLabel: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Mini Desktop Wrap Roll',
      values: { colorway: 'protective_blue', accentColor: '', wrapWidth: 0.35, rollThickness: 0.15, unrollLength: 0.00, hasFragileLabel: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Industrial Heavy Duty Roll',
      values: { colorway: 'recycled_green', accentColor: '', wrapWidth: 0.75, rollThickness: 0.40, unrollLength: 0.50, hasFragileLabel: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Neon Core Warehouse Roll',
      values: { colorway: 'protective_blue', accentColor: '#00E5FF', wrapWidth: 0.50, rollThickness: 0.30, unrollLength: 0.40, hasFragileLabel: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Pack Eco Roll',
      values: { colorway: 'recycled_green', accentColor: '#FF9E2C', wrapWidth: 0.60, rollThickness: 0.25, unrollLength: 0.20, hasFragileLabel: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'cardboard_shipping_box',
    'packing_tape_dispenser',
    'utility_box_cutter',
    'wooden_shipping_pallet'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    makeOffsetGroup,
    makeMat, makeMesh, makeRoundedBox,
    makeBeveledExtrude, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['clear_poly', 'protective_blue', 'recycled_green'], 'clear_poly');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const wrapWidth = clamp(options.wrapWidth, 0.35, 0.75, 0.45);
  const rollThickness = clamp(options.rollThickness, 0.15, 0.40, 0.28);
  const unrollLength = clamp(options.unrollLength, 0.0, 0.60, 0.30);
  const hasFragileLabel = options.hasFragileLabel !== undefined ? Boolean(options.hasFragileLabel) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, wrapWidth, rollThickness, unrollLength, hasFragileLabel, nightMode, scale: scaleVal
  });

  // 60-30-10 Palette Specification
  // 60% Plastic Wrap, 30% Cardboard Core Center, 10% Label / Neon accent
  const PALETTES = {
    clear_poly:      { plastic: '#E2F0F9', core: '#D4A67B', label: '#C93B4B', emissive: '#FF3B6B' },
    protective_blue: { plastic: '#87CEEB', core: '#A88063', label: '#2F6FD6', emissive: '#00E5FF' },
    recycled_green:  { plastic: '#A2E8B9', core: '#8F725B', label: '#2E6F40', emissive: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.clear_poly;
  const coreEmissiveHex = resolveHex(accentColor, pal.emissive);

  const S = scaleVal;
  const rollH = wrapWidth * S;
  const rollOuterR = (rollThickness * 0.5) * S;
  const rollInnerR = (rollThickness * 0.14) * S; // Inner cardboard tube radius
  const L = strictLayout({ S, rollH, rollOuterR, rollInnerR });

  // PBR Roughness Spread Specification
  // Transparent wrap gets high specularity, cardboard core is very matte.
  const matPlastic = makeMat('mat_bubble_plastic', 'glass_clear', {
    color: pal.plastic,
    roughness: 0.14,
    metalness: 0.08,
    transparent: true,
    opacity: 0.78,
    depthWrite: true,
    side: THREE.DoubleSide
  });

  const matCore = makeMat('mat_cardboard_core', 'wood_natural', {
    color: pal.core,
    roughness: 0.88,
    metalness: 0.02,
    side: THREE.DoubleSide
  });

  const matLabel = makeMat('mat_label_backing', 'cloth_accent', {
    color: '#FFF6E5',
    roughness: 0.72,
    metalness: 0.02
  });

  const matNeonCore = makeMat('mat_neon_core', 'emissive_core', {
    color: coreEmissiveHex,
    roughness: 0.22,
    metalness: 0.12,
    emissive: coreEmissiveHex,
    emissiveIntensity: nightMode ? 1.60 : 0.15,
    dayEmissive: coreEmissiveHex,
    dayEmissiveIntensity: 0.15,
    nightEmissive: coreEmissiveHex,
    nightEmissiveIntensity: 1.60,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.clear_poly;
    const neonHex = rHex(applied.accentColor, p.emissive);
    if (matByName.mat_bubble_plastic) matByName.mat_bubble_plastic.color.set(p.plastic);
    if (matByName.mat_cardboard_core) matByName.mat_cardboard_core.color.set(p.core);
    if (matByName.mat_neon_core) {
      matByName.mat_neon_core.color.set(neonHex);
      setDayEmissive(matByName.mat_neon_core, neonHex, 0.15);
      setNightEmissive(matByName.mat_neon_core, neonHex, 1.60);
    }
  });

  // Master Anchor Node
  const masterOffset = makeOffsetGroup(animGroup, 'roll_base_offset', { pos: [0, 0, 0] });

  // 1. CARDBOARD CENTER CORE (Hollow cylinder inside)
  const coreSegs = 24;
  const coreGeo = new THREE.CylinderGeometry(L.rollInnerR, L.rollInnerR, L.rollH + 0.015 * S, coreSegs, 1, true);
  const coreMesh = markNamedPart(makeMesh('cardboard_core_tube', coreGeo, matCore));
  coreMesh.position.set(0, L.rollH * 0.5, 0);
  masterOffset.add(coreMesh);

  // Core Interior Glowing Rings (Visual interest for nightMode)
  const ringGeo = new THREE.TorusGeometry(L.rollInnerR - 0.003 * S, 0.005 * S, 8, 16);
  for (const ry of [0.25, 0.5, 0.75]) {
    const ring = makeMesh(`core_neon_ring_${ry * 100}`, ringGeo, matNeonCore);
    ring.rotation.x = Math.PI * 0.5;
    ring.position.set(0, L.rollH * ry, 0);
    masterOffset.add(ring);
  }

  // 2. MAIN BUBBLE WRAP ROLL (Cylindrical mass with layers representation)
  // To avoid simple flat cylinders, we use concentric beveled cylinders to represent the wrapped spiral look
  const layerCount = 4;
  const maxRadialLimit = L.rollOuterR;
  const minRadialLimit = L.rollInnerR + 0.008 * S;
  const radialDelta = (maxRadialLimit - minRadialLimit) / layerCount;

  for (let i = 0; i < layerCount; i++) {
    const curOuterR = minRadialLimit + (i + 1) * radialDelta;
    const curInnerR = minRadialLimit + i * radialDelta;
    
    // Slight height variance on the layers representing individual wrap sheets staggered slightly (0.5mm variance)
    const curLayerH = L.rollH - (i * 0.002 * S);
    const spiralGeo = new THREE.CylinderGeometry(curOuterR, curOuterR, curLayerH, 24, 1, false);
    const wrapLayer = makeMesh(`wrap_spiral_layer_${i}`, spiralGeo, matPlastic);
    wrapLayer.position.set(0, L.rollH * 0.5, 0);
    masterOffset.add(wrapLayer);
  }

  // 3. INDIVIDUAL BUBBLES REPRESENTATION (Slices / Blobs attached to the outer layer)
  // We place beveled domes around the outermost layer to convey "bubble wrap" instantly
  const bubbleRadius = 0.012 * S;
  const bubbleHeight = 0.006 * S;
  const bubbleGeo = new THREE.SphereGeometry(bubbleRadius, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.5); // Dome only
  bubbleGeo.scale(1.0, bubbleHeight / bubbleRadius, 1.0); // Flatten sphere into a dome

  const bubbleRows = 5;
  const bubblesPerRow = 8;
  const outerPlacingR = L.rollOuterR - 0.001 * S;

  for (let r = 0; r < bubbleRows; r++) {
    const yFactor = (r + 0.5) / bubbleRows;
    const curY = L.rollH * 0.15 + (L.rollH * 0.70) * yFactor;
    // Stagger rows slightly
    const startAngle = (r % 2) * (Math.PI / bubblesPerRow);

    for (let b = 0; b < bubblesPerRow; b++) {
      const angle = startAngle + (b * (Math.PI * 2)) / bubblesPerRow;
      const bx = Math.cos(angle) * outerPlacingR;
      const bz = Math.sin(angle) * outerPlacingR;

      const singleBubble = makeMesh(`bubble_${r}_${b}`, bubbleGeo, matPlastic);
      singleBubble.position.set(bx, curY, bz);
      
      // Orient bubble pointing outwards radially from center Y-axis
      singleBubble.rotation.set(0, -angle + Math.PI * 0.5, 0);
      singleBubble.rotation.x = Math.PI * 0.5; // Rotate to face outward
      
      masterOffset.add(singleBubble);
    }
  }

  // 4. UNROLLED SHEET TAIL (Asymmetric Focal Element)
  // Represents a sheet of bubble wrap being unrolled onto the floor
  if (unrollLength > 0.0) {
    const tailL = unrollLength * S;
    const tailW = L.rollH * 0.96;
    
    // Subdivided sheet to represent drape/curviness of the unrolling film
    const steps = 6;
    const vertices = [];
    const indices = [];

    // Form flat or curved profile draping down to floor
    for (let step = 0; step <= steps; step++) {
      const t = step / steps;
      // Interpolate from edge of roll tangent outwards and down
      const zPos = L.rollOuterR + t * tailL;
      const yPos = L.rollH * 0.05 * (1.0 - t); // Gently touches the ground floor
      
      for (let side = 0; side < 2; side++) {
        const xPos = (side - 0.5) * tailW;
        vertices.push(xPos, yPos, zPos);
      }
    }

    for (let step = 0; step < steps; step++) {
      const rowA = step * 2;
      const rowB = (step + 1) * 2;
      // Triangle 1
      indices.push(rowA, rowA + 1, rowB);
      // Triangle 2
      indices.push(rowA + 1, rowB + 1, rowB);
    }

    const unrollGeo = new THREE.BufferGeometry();
    unrollGeo.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
    unrollGeo.setIndex(indices);
    unrollGeo.computeVertexNormals();

    const unrollMesh = markNamedPart(makeMesh('unrolled_wrap_tail', unrollGeo, matPlastic));
    masterOffset.add(unrollMesh);

    // Add bubbles on the unrolled tail sheet
    const tailBubbleCount = 4;
    for (let j = 0; j < tailBubbleCount; j++) {
      const tFactor = (j + 0.5) / tailBubbleCount;
      const bZ = L.rollOuterR + tFactor * tailL * 0.85;
      const bY = L.rollH * 0.05 * (1.0 - tFactor) + 0.002 * S;
      
      for (const bXOffset of [-tailW * 0.25, tailW * 0.25]) {
        const tailBubble = makeMesh(`tail_bubble_${j}_${bXOffset > 0 ? 'r' : 'l'}`, bubbleGeo, matPlastic);
        tailBubble.position.set(bXOffset, bY, bZ);
        tailBubble.rotation.set(0, 0, 0); // Lays flat on unrolled sheet
        masterOffset.add(tailBubble);
      }
    }
  }

  // 5. FRAGILE PACKAGING LABEL (Drape-attached or printed onto wrap)
  if (hasFragileLabel) {
    const labelW = 0.16 * S;
    const labelH = 0.08 * S;
    
    // Physical base for the label on top of the roll
    const labelBackingGeo = bakeConvexEdgeHighlight(makeRoundedBox(labelW, labelH, 0.004 * S, 0.002 * S, 1, 3.0));
    const labelBacking = makeMesh('shipping_label_backing', labelBackingGeo, matLabel);
    // Put label flat on the top quadrant curve of the roll
    labelBacking.position.set(0, L.rollH * 0.70, L.rollOuterR + 0.002 * S);
    labelBacking.rotation.set(0, 0, 0);
    masterOffset.add(labelBacking);

    // Dynamic 2D canvas decal graphic with FRAGILE warning
    const matFragileDecal = makeCanvasDecal('mat_fragile_decal', (ctx2d, w, h) => {
      // Red background border
      ctx2d.fillStyle = '#EEF5FB';
      ctx2d.fillRect(0, 0, w, h);
      
      ctx2d.strokeStyle = '#C93B4B'; // Bright Warning Red
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);
      
      ctx2d.fillStyle = '#C93B4B';
      ctx2d.fillRect(16, 16, w - 32, 28);

      // Warning Header
      ctx2d.fillStyle = '#EEF5FB';
      ctx2d.font = 'bold 20px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('FRAGILE', w * 0.5, 38, w - 40);

      // Warning Content
      ctx2d.fillStyle = '#2E333B';
      ctx2d.font = 'bold 12px sans-serif';
      ctx2d.fillText('HANDLE WITH CARE', w * 0.5, 64, w - 40);
      ctx2d.font = '10px sans-serif';
      ctx2d.fillText('JANGAN PECAH', w * 0.5, 80, w - 40);
    }, { width: 256, height: 128, roughness: 0.40, metalness: 0.02 });

    mountSurfaceDecal('shipping_fragile_graphic', labelBacking, matFragileDecal, [labelW * 0.95, labelH * 0.95], {
      face: '+z',
      offsetUV: [0, 0],
      surfaceOffset: 0.001 * S,
      parent: masterOffset
    });
  }

  // Anchor and Sockets setup
  addSocket('pickup_center', masterOffset, [0, L.rollH * 0.5, 0], [0, 0, 0], {
    accepts: ['hand_character', 'vfx_glow']
  });

  addAutoCollider(masterOffset, {
    name: 'col_roll_body',
    type: 'box',
    parentNode: masterOffset,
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