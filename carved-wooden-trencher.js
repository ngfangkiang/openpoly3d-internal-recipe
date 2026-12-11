// Asset: carved_wooden_trencher | Pack: southeast_asia | OpenPoly3D V1.0 Recipe
// Blueprint: A beautiful traditional hand-carved Southeast Asian wooden serving platter (trencher).
// Features curved organic lips, shallow dish recess, dual handles with foliage relief carvings, and low corner feet.

export const meta = {
  id: 'carved_wooden_trencher',
  name: 'Carved Wooden Trencher',
  pack: 'southeast_asia',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.35,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_surface', 'food_container', 'customizable_colorway'],
  sceneTags: ['trencher', 'wooden', 'serving', 'platter', 'carved', 'southeast_asia', 'tableware'],
  region: [],
  cameraPreset: { fov: 32, azimuthDeg: 35, elevationDeg: 28, fillRatio: 0.74 },
  socketDescriptions: {
    serving_surface: 'Center socket of the trencher for placing food items, fruits, or small bowls'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'teak_gold',
      options: ['teak_gold', 'dark_rosewood', 'bali_ebony']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    trencherLength: {
      type: 'number',
      group: 'proportion',
      default: 0.62,
      min: 0.45,
      max: 0.85,
      step: 0.05
    },
    carvingStyle: {
      type: 'select',
      group: 'structure',
      default: 'foliage_relief',
      options: ['foliage_relief', 'geometric_waves', 'smooth_minimal']
    },
    hasCarvedHandles: {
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
      max: 1.3,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Teak Gold Trencher',
      values: { colorway: 'teak_gold', accentColor: '', trencherLength: 0.62, carvingStyle: 'foliage_relief', hasCarvedHandles: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Minimalist Teak Platter',
      values: { colorway: 'teak_gold', accentColor: '', trencherLength: 0.45, carvingStyle: 'smooth_minimal', hasCarvedHandles: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Bali Ebony Platter',
      values: { colorway: 'bali_ebony', accentColor: '', trencherLength: 0.85, carvingStyle: 'foliage_relief', hasCarvedHandles: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Luminous Carved Rosewood',
      values: { colorway: 'dark_rosewood', accentColor: '#FF9E2C', trencherLength: 0.65, carvingStyle: 'geometric_waves', hasCarvedHandles: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wave-Carved Ebony Tray',
      values: { colorway: 'bali_ebony', accentColor: '#D4A24C', trencherLength: 0.75, carvingStyle: 'geometric_waves', hasCarvedHandles: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'tropical_rambutan_fruit',
    'carved_bamboo_cup',
    'wooden_serving_spoon',
    'southeast_clay_pot'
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

  const colorway = pick(options.colorway, ['teak_gold', 'dark_rosewood', 'bali_ebony'], 'teak_gold');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const trencherLength = clamp(options.trencherLength, 0.45, 0.85, 0.62);
  const carvingStyle = pick(options.carvingStyle, ['foliage_relief', 'geometric_waves', 'smooth_minimal'], 'foliage_relief');
  const hasCarvedHandles = options.hasCarvedHandles !== undefined ? Boolean(options.hasCarvedHandles) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.3, 1.0);

  setAppliedOptions({
    colorway, accentColor, trencherLength, carvingStyle, hasCarvedHandles, nightMode, scale: scaleVal
  });

  const PALETTES = {
    teak_gold:     { wood: '#B8860B', trim: '#E5C158', accent: '#D4A24C', glow: '#FF9E2C' },
    dark_rosewood: { wood: '#4A2A18', trim: '#C59A45', accent: '#A0522D', glow: '#FF3B6B' },
    bali_ebony:    { wood: '#231B15', trim: '#FFD700', accent: '#3A3028', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.teak_gold;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const mainL = trencherLength * S;
  const mainW = 0.32 * S;
  const mainH = 0.045 * S;
  const recessD = 0.024 * S;
  const feetH = 0.015 * S;
  const L = strictLayout({ S, mainL, mainW, mainH, recessD, feetH });

  const matWood = makeMat('mat_trencher_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.03 });
  const matInlay = makeMat('mat_trencher_inlay', 'metal_hardware', { color: pal.trim, roughness: 0.28, metalness: 0.55, hdrMetalness: 0.85 });
  const matGlow = makeMat('mat_trencher_glow', 'emissive_core', {
    color: glowHex, roughness: 0.15, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.4 : 0.05,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.05,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.4,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.teak_gold;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_trencher_wood) matByName.mat_trencher_wood.color.set(p.wood);
    if (matByName.mat_trencher_inlay) matByName.mat_trencher_inlay.color.set(p.trim);
    if (matByName.mat_trencher_glow) {
      matByName.mat_trencher_glow.color.set(gHex);
      setDayEmissive(matByName.mat_trencher_glow, gHex, 0.05);
      setNightEmissive(matByName.mat_trencher_glow, gHex, 1.40);
    }
  });

  // Base layout group
  const baseOffset = makeOffsetGroup(animGroup, 'trencher_base_offset', { pos: [0, L.feetH, 0] });

  // Outer trencher shape - main tray
  const trayOutline = [];
  const segments = 16;
  const hL = L.mainL * 0.5;
  const hW = L.mainW * 0.5;

  for (let i = 0; i <= segments; i++) {
    const theta = (i / segments) * Math.PI;
    const x = Math.cos(theta) * hL;
    const z = Math.sin(theta) * hW * (1.0 - 0.15 * Math.sin(theta));
    trayOutline.push([x, z]);
  }
  for (let i = 1; i < segments; i++) {
    const theta = Math.PI + (i / segments) * Math.PI;
    const x = Math.cos(theta) * hL;
    const z = Math.sin(theta) * hW * (1.0 - 0.15 * Math.abs(Math.sin(theta)));
    trayOutline.push([x, z]);
  }

  const trayGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    trayOutline, L.mainH, 0.012 * S, { axis: 'y', cornerRadius: 0.02 * S, bevelSegments: 2 }
  ));
  const trayMesh = markNamedPart(makeMesh('trencher_tray', trayGeo, matWood));
  trayMesh.position.set(0, L.mainH * 0.5, 0);
  baseOffset.add(trayMesh);
  trayGeo.dispose();

  // Innermost recessed bowl section for food
  const innerOutline = trayOutline.map(([x, z]) => [x * 0.86, z * 0.82]);
  const innerRecessGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    innerOutline, L.recessD, 0.008 * S, { axis: 'y', cornerRadius: 0.01 * S, bevelSegments: 2 }
  ));
  const innerRecessMesh = markNamedPart(makeMesh('trencher_recess', innerRecessGeo, matWood));
  innerRecessMesh.position.set(0, L.mainH - L.recessD * 0.42, 0);
  baseOffset.add(innerRecessMesh);
  innerRecessGeo.dispose();

  // Optional Foliage Relief or wave inlay carvings at the inner floor of the tray
  if (carvingStyle !== 'smooth_minimal') {
    const canvasH = 128;
    const canvasW = 256;
    const matCarvingDecal = makeCanvasDecal('mat_trencher_carving_decal', (ctx2d, w, h) => {
      ctx2d.clearRect(0, 0, w, h);
      ctx2d.strokeStyle = pal.trim;
      ctx2d.lineWidth = 4;
      
      if (carvingStyle === 'foliage_relief') {
        // Draw Southeast Asian vine & leaf motifs (Sulu/Pucuk Rebung inspired patterns)
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.15, h * 0.5);
        ctx2d.quadraticCurveTo(w * 0.5, h * 0.1, w * 0.85, h * 0.5);
        ctx2d.quadraticCurveTo(w * 0.5, h * 0.9, w * 0.15, h * 0.5);
        ctx2d.stroke();
        
        // Leaflets
        for (let xOff = 0.25; xOff <= 0.75; xOff += 0.12) {
          ctx2d.fillStyle = pal.trim;
          ctx2d.beginPath();
          ctx2d.arc(w * xOff, h * 0.45, 6, 0, Math.PI * 2);
          ctx2d.arc(w * (1 - xOff), h * 0.55, 6, 0, Math.PI * 2);
          ctx2d.fill();
        }
      } else if (carvingStyle === 'geometric_waves') {
        // Interconnected wave geometric line work
        ctx2d.beginPath();
        for (let x = 10; x < w - 10; x += 15) {
          const yAmp = Math.sin(x * 0.05) * 15 + h * 0.5;
          if (x === 10) ctx2d.moveTo(x, yAmp);
          else ctx2d.lineTo(x, yAmp);
        }
        ctx2d.stroke();
      }
    }, { width: canvasW, height: canvasH, roughness: 0.65, metalness: 0.15 });

    mountSurfaceDecal('trencher_carved_floor', innerRecessMesh, matCarvingDecal, [L.mainL * 0.68, L.mainW * 0.62], {
      face: '+y',
      offsetUV: [0, 0],
      surfaceOffset: 0.002 * S,
      parent: baseOffset
    });
  }

  // Dual Carved Handles at the ends (X axis extremities)
  if (hasCarvedHandles) {
    const handleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.045 * S, 0.02 * S, 0.11 * S, 0.008 * S, 1, 3.0));
    const handleRingGeo = new THREE.TorusGeometry(0.04 * S, 0.01 * S, 8, 16);
    
    for (const sx of [-1, 1]) {
      const hGroup = makeOffsetGroup(baseOffset, `handle_group_${sx > 0 ? 'r' : 'l'}`, {
        pos: [sx * (L.mainL * 0.5 + 0.016 * S), L.mainH * 0.72, 0]
      });

      const handleBlock = makeMesh(`handle_block_${sx > 0 ? 'r' : 'l'}`, handleGeo, matWood);
      hGroup.add(handleBlock);

      const handleRing = makeMesh(`handle_ring_${sx > 0 ? 'r' : 'l'}`, handleRingGeo, matInlay);
      handleRing.rotation.y = Math.PI / 2;
      handleRing.position.set(sx * 0.015 * S, -0.01 * S, 0);
      hGroup.add(handleRing);
    }
    handleGeo.dispose();
  }

  // 4 Low corner feet supporting the tray from underneath
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.035 * S, L.feetH, 0.035 * S, 0.006 * S, 1, 3.0));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`trencher_foot_${sx > 0 ? 'r' : 'l'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matWood);
      foot.position.set(sx * (L.mainL * 0.36), -L.feetH * 0.5, sz * (L.mainW * 0.32));
      baseOffset.add(foot);
    }
  }
  footGeo.dispose();

  // Subtle glowing mystical runes/gem-inlays along the outer rim for Night Mode / State
  if (nightMode) {
    const jewelGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.01 * S, 0)));
    for (const [idx, angle] of [[1, 0], [2, Math.PI * 0.5], [3, Math.PI], [4, Math.PI * 1.5]].entries()) {
      const rX = Math.cos(angle) * (L.mainL * 0.44);
      const rZ = Math.sin(angle) * (L.mainW * 0.42);
      
      const glowInlay = makeMesh(`rim_glow_${idx}`, jewelGeo, matGlow, false);
      glowInlay.position.set(rX, L.mainH * 0.5, rZ);
      baseOffset.add(glowInlay);
    }
    jewelGeo.dispose();
  }

  // Center socket for placing food, pitchers, bowls or relics inside
  addSocket('serving_surface', baseOffset, [0, L.mainH - L.recessD + 0.005 * S, 0], [0, 0, 0], {
    accepts: ['food_item', 'pickup', 'prop_small']
  });

  // Physical colliders
  addAutoCollider(animGroup, {
    name: 'col_trencher_body',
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