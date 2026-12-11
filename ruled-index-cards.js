// Asset: ruled_index_cards | Pack: office_tech | OpenPoly3D V1.0 Recipe
// Description: Stylized vintage desktop mahogany box organizer holding a splayed stack of ruled index cards with handwritten canvas graphics.

export const meta = {
  id: 'ruled_index_cards',
  name: 'Ruled Index Cards',
  pack: 'office_tech',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'surface_deck',
    clearanceRadius: 0.22,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_surface', 'customizable_colorway', 'readable_item'],
  sceneTags: ['office', 'tech', 'desk', 'stationery', 'prop', 'education'],
  region: [],
  cameraPreset: { fov: 32, azimuthDeg: 40, elevationDeg: 28, fillRatio: 0.74 },
  socketDescriptions: {
    pen_rest: 'Socket on the right side of the wooden tray to cradle a pen or stylus'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'warm_walnut',
      options: ['warm_walnut', 'cherry_wood', 'classic_blackboard']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boxWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.32,
      min: 0.26,
      max: 0.38,
      step: 0.02
    },
    cardDensity: {
      type: 'number',
      group: 'structure',
      default: 0.85,
      min: 0.50,
      max: 1.00,
      step: 0.05
    },
    scale: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.8,
      max: 1.2,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Walnut Desktop Organizer',
      values: { colorway: 'warm_walnut', accentColor: '', boxWidth: 0.32, cardDensity: 0.85, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Card Pack',
      values: { colorway: 'classic_blackboard', accentColor: '', boxWidth: 0.26, cardDensity: 0.50, scale: 0.85 }
    },
    grand_max: {
      label: 'Deluxe Cherrywood Indexer',
      values: { colorway: 'cherry_wood', accentColor: '', boxWidth: 0.38, cardDensity: 1.00, scale: 1.15 }
    },
    night_or_state: {
      label: 'Luminous Blueprint Index',
      values: { colorway: 'classic_blackboard', accentColor: '#00E5FF', boxWidth: 0.32, cardDensity: 0.75, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Revision Deck',
      values: { colorway: 'warm_walnut', accentColor: '#FF8A80', boxWidth: 0.36, cardDensity: 0.60, scale: 1.0 }
    }
  },
  relatedAssets: [
    'fountain_pen',
    'desktop_blotter_mat',
    'magnifying_glass',
    'wooden_pencil_cup'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    makeOffsetGroup,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  // 1. Resolve Knobs and options
  const colorway = pick(options.colorway, ['warm_walnut', 'cherry_wood', 'classic_blackboard'], 'warm_walnut');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boxWidth = clamp(options.boxWidth, 0.26, 0.38, 0.32);
  const cardDensity = clamp(options.cardDensity, 0.50, 1.00, 0.85);
  const scaleVal = clamp(options.scale, 0.8, 1.2, 1.0);

  setAppliedOptions({
    colorway, accentColor, boxWidth, cardDensity, scale: scaleVal
  });

  // 2. Palette definitions
  const PALETTES = {
    warm_walnut:        { wood: '#8B5A32', paper: '#FFF6E5', accent: '#56A846', metal: '#D4A24C' },
    cherry_wood:        { wood: '#A84332', paper: '#FFFAED', accent: '#C93B4B', metal: '#E2C285' },
    classic_blackboard: { wood: '#3E4652', paper: '#EEF5FB', accent: '#2F6FD6', metal: '#B8C4D0' }
  };
  const pal = PALETTES[colorway] || PALETTES.warm_walnut;
  const dividerAccentHex = resolveHex(accentColor, pal.accent);

  // 3. Layout computation
  const S = scaleVal;
  const bW = boxWidth * S;
  const bH = 0.12 * S;
  const bD = 0.24 * S;
  const wallThick = 0.012 * S;
  const L = strictLayout({ S, bW, bH, bD, wallThick });

  // 4. Materials setup
  const matWood = makeMat('mat_index_box', 'wood_natural', { color: pal.wood, roughness: 0.68, metalness: 0.04 });
  const matMetal = makeMat('mat_index_metal', 'metal_hardware', { color: pal.metal, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90 });
  const matPaper = makeMat('mat_index_paper', 'primary_surface', { color: pal.paper, roughness: 0.88, metalness: 0.01 });
  const matDivider = makeMat('mat_index_divider', 'cloth_accent', { color: dividerAccentHex, roughness: 0.84, metalness: 0.02 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex }) => {
    const p = PALETTES[applied.colorway] || PALETTES.warm_walnut;
    const aHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_index_box) matByName.mat_index_box.color.set(p.wood);
    if (matByName.mat_index_metal) matByName.mat_index_metal.color.set(p.metal);
    if (matByName.mat_index_paper) matByName.mat_index_paper.color.set(p.paper);
    if (matByName.mat_index_divider) matByName.mat_index_divider.color.set(aHex);
  });

  // 5. Wood Organizer Box Construction
  // Use makeRecessedPanel to carve a watertight wood container with interior depth
  const boxGeo = makeRecessedPanel(L.bW, L.bH, L.bD, L.wallThick, L.bH * 0.82, L.wallThick * 1.1, { upAxis: '+y' });
  const boxMesh = markNamedPart(makeMesh('index_box_base', boxGeo, matWood));
  boxMesh.position.set(0, L.bH * 0.5, 0);
  animGroup.add(boxMesh);
  boxGeo.dispose();

  // Decorative corner brackets with beveled look
  const bracketGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0], [0.028 * S, 0], [0.028 * S, 0.008 * S], [0.008 * S, 0.028 * S], [0, 0.028 * S]],
    0.012 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }
  ));

  const rivetGeo = new THREE.SphereGeometry(0.004 * S, 8, 6);

  // Position brackets and brass rivets on the front-left and front-right bottom edges
  for (const sx of [-1, 1]) {
    const bOffset = makeOffsetGroup(animGroup, `bracket_offset_${sx > 0 ? 'l' : 'r'}`, {
      rot: [0, sx > 0 ? 0 : Math.PI / 2, 0],
      pos: [sx * (L.bW * 0.5 - 0.001 * S), 0.001 * S, L.bD * 0.5 - 0.001 * S]
    });

    const bMesh = makeMesh(`bracket_metal_${sx > 0 ? 'l' : 'r'}`, bracketGeo, matMetal);
    bOffset.add(bMesh);

    // Front tiny dome rivets
    for (const rY of [0.008 * S, 0.022 * S]) {
      const rivet = makeMesh(`bracket_rivet_${sx > 0 ? 'l' : 'r'}_${rY.toFixed(3)}`, rivetGeo, matMetal);
      rivet.position.set(sx * -0.006 * S, rY, 0.002 * S);
      bOffset.add(rivet);
    }
  }
  bracketGeo.dispose();
  rivetGeo.dispose();

  // 6. Dense Card Stack Construction (Primary/Secondary massing)
  const maxCards = Math.round(42 * cardDensity);
  const cardW = (L.bW - L.wallThick * 2.5);
  const cardH = L.bH * 1.15;
  const cardD = 0.0018 * S; // Slim stylized sheet representation
  const stackZSpan = L.bD - L.wallThick * 3.5;

  const cardGeo = bakeConvexEdgeHighlight(makeRoundedBox(cardW, cardH, cardD, 0.001 * S, 1, 3.0));

  // Distribute splayed cards throughout the depth of the box
  for (let i = 0; i < maxCards; i++) {
    const progress = i / (maxCards - 1 || 1);
    const zPos = -stackZSpan * 0.5 + progress * stackZSpan;

    // Cozy human-like randomness/tilt for natural vinyl toy / diorama appeal
    const tiltX = (Math.sin(i * 12.3) * 0.02) - 0.08; // slightly leaned backward
    const tiltY = Math.cos(i * 7.9) * 0.035;       // subtle lateral rotation
    const tiltZ = Math.sin(i * 15.1) * 0.012;      // slight tilt

    const cardOffset = makeOffsetGroup(animGroup, `card_offset_${i}`, {
      rot: [tiltX, tiltY, tiltZ],
      pos: [Math.sin(i * 4.5) * 0.004 * S, L.bH * 0.16 + cardH * 0.5, zPos]
    });

    // Color the middle card as a bright divider tab
    const isDivider = i === Math.floor(maxCards * 0.42);
    const isTopFrontCard = i === maxCards - 1;

    if (isDivider) {
      // Divider has an offset tall index tab on the top-left
      const dividerTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(cardW * 0.35, cardH + 0.016 * S, cardD * 1.5, 0.001 * S, 1, 3.0));
      const divMesh = makeMesh(`card_divider_${i}`, dividerTabGeo, matDivider);
      divMesh.position.set(-cardW * 0.25, 0.008 * S, 0);
      cardOffset.add(divMesh);
      dividerTabGeo.dispose();
    } else {
      const cMesh = makeMesh(`card_leaf_${i}`, cardGeo, isTopFrontCard ? matPaper : matPaper);
      cardOffset.add(cMesh);

      // 7. Apply Handwritten Canvas Decal to the very top front-most visible card
      if (isTopFrontCard) {
        // High-resolution decal drawing ruled lines and mini diagrams
        const matRuleDecal = makeCanvasDecal('mat_ruled_lines_decal', (ctx, w, h) => {
          // Off-white vintage background
          ctx.fillStyle = pal.paper;
          ctx.fillRect(0, 0, w, h);

          // Horizontal ruled blue lines
          ctx.strokeStyle = '#2F6FD6';
          ctx.lineWidth = 2.5;
          const lineSpacing = h / 9;
          for (let row = 1; row < 8; row++) {
            const y = row * lineSpacing + 12;
            ctx.beginPath();
            ctx.moveTo(w * 0.15, y);
            ctx.lineTo(w * 0.95, y);
            ctx.stroke();
          }

          // Vertical margin line in red
          ctx.strokeStyle = '#C93B4B';
          ctx.lineWidth = 3.0;
          ctx.beginPath();
          ctx.moveTo(w * 0.18, 0);
          ctx.lineTo(w * 0.18, h);
          ctx.stroke();

          // Stylized handwritten notes & charts
          ctx.fillStyle = '#111625';
          ctx.font = 'bold 24px Georgia, serif';
          ctx.fillText('Project Alpha Notes', w * 0.22, lineSpacing - 4, w * 0.7);

          ctx.font = 'italic 16px "Courier New", monospace';
          ctx.fillText('• Base layout configured', w * 0.22, lineSpacing * 2.5, w * 0.7);
          ctx.fillText('• 3D asset pipeline live', w * 0.22, lineSpacing * 3.5, w * 0.7);
          ctx.fillText('• Shading mode: hybrid', w * 0.22, lineSpacing * 4.5, w * 0.7);

          // Mini sketched diagram box inside the ruled card
          ctx.strokeStyle = '#3A414A';
          ctx.lineWidth = 2.0;
          ctx.strokeRect(w * 0.65, lineSpacing * 5.2, w * 0.25, lineSpacing * 2.4);
          ctx.font = '9px monospace';
          ctx.fillText('Top-Down', w * 0.68, lineSpacing * 5.2 - 4);
        }, { width: 512, height: 256, roughness: 0.92, metalness: 0.01 });

        mountSurfaceDecal('front_card_ruled_face', cMesh, matRuleDecal, [cardW * 0.98, cardH * 0.98], {
          face: '+z',
          offsetUV: [0, 0],
          surfaceOffset: 0.001 * S,
          parent: cardOffset
        });
      }
    }
  }
  cardGeo.dispose();

  // 8. Add pen-rest socket on the right side of the tray
  addSocket('pen_rest', animGroup, [L.bW * 0.5 + 0.016 * S, L.bH * 0.2, 0], [0, 0, 0], {
    accepts: ['tool', 'prop_small']
  });

  // 9. Low-poly analytical collision geometry
  addAutoCollider(animGroup, {
    name: 'col_index_box',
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