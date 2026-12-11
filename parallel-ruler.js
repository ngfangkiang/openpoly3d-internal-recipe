// Asset: parallel_ruler | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Articulated parallel navigation & drafting ruler with twin brass linkage arms,
// engraved measurement scales, optional knurled finger knobs & protractor bridge.

export const meta = {
  id: 'parallel_ruler',
  name: 'Articulated Parallel Ruler',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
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
  affordances: ['placeable_floor', 'articulated_linkage', 'drafting_instrument', 'customizable_colorway'],
  sceneTags: ['drafting', 'navigation', 'nautical', 'ruler', 'parallel', 'brass', 'retro_tech', 'instrument', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Open chart-plotting channel between the two parallel blades',
    slot_1: 'Rear blade center deck for small calipers, pencils, or status markers',
    top_stack: 'Front moving blade deck for stacking small drafting pickups'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'nautical_mahogany',
      options: ['nautical_mahogany', 'architect_ebony', 'acrylic_drafting']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    rulerLength: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.56,
      max: 1.04,
      step: 0.04
    },
    hasProtractorAndKnobs: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.45,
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Nautical Mahogany Ruler',
      values: { colorway: 'nautical_mahogany', accentColor: '', rulerLength: 0.78, hasProtractorAndKnobs: true, openAmount: 0.45, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Studio Acrylic',
      values: { colorway: 'acrylic_drafting', accentColor: '', rulerLength: 0.56, hasProtractorAndKnobs: false, openAmount: 0.0, nightMode: false, scale: 0.78 }
    },
    grand_max: {
      label: 'Grand Ebony Chart Ruler',
      values: { colorway: 'architect_ebony', accentColor: '', rulerLength: 1.04, hasProtractorAndKnobs: true, openAmount: 0.90, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Bridge Navigator',
      values: { colorway: 'architect_ebony', accentColor: '#00E5FF', rulerLength: 0.84, hasProtractorAndKnobs: true, openAmount: 0.65, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Flush Drafting Blades',
      values: { colorway: 'nautical_mahogany', accentColor: '#FF9E2C', rulerLength: 0.92, hasProtractorAndKnobs: false, openAmount: 0.85, nightMode: false, scale: 1.1 }
    }
  },
  relatedAssets: [
    'brass_dividers_compass',
    'nautical_chart_table',
    'vintage_marine_sextant',
    'rolling_drafting_case'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['nautical_mahogany', 'architect_ebony', 'acrylic_drafting'], 'nautical_mahogany');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const rulerLength = clamp(options.rulerLength, 0.56, 1.04, 0.78);
  const hasProtractorAndKnobs = options.hasProtractorAndKnobs !== undefined ? Boolean(options.hasProtractorAndKnobs) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.45);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, rulerLength, hasProtractorAndKnobs, openAmount, nightMode, scale: scaleVal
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
    nautical_mahogany: {
      body: '#7A4326',
      inlay: '#E8D5B0',
      brass: '#D8A648',
      darkMetal: '#3E4550',
      pad: '#4B3A2C',
      gem: '#FF9E2C',
      bodyRough: 0.70,
      bodyMetal: 0.03
    },
    architect_ebony: {
      body: '#32363E',
      inlay: '#DCE3EC',
      brass: '#CFA046',
      darkMetal: '#232830',
      pad: '#3B342E',
      gem: '#00E5FF',
      bodyRough: 0.66,
      bodyMetal: 0.05
    },
    acrylic_drafting: {
      body: '#C6DCE8',
      inlay: '#F5FAFD',
      brass: '#B8C4D0',
      darkMetal: '#495361',
      pad: '#525964',
      gem: '#FF3B6B',
      bodyRough: 0.36,
      bodyMetal: 0.06
    }
  };
  const pal = PALETTES[colorway] || PALETTES.nautical_mahogany;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const bladeW = rulerLength * S;
  const bladeD = 0.094 * S;
  const bladeH = 0.022 * S;
  const padH = 0.006 * S;
  const bladeBotY = padH;
  const bladeTopY = padH + bladeH;
  const linkLen = 0.215 * S;
  const linkThick = 0.008 * S;
  const linkW = 0.024 * S;
  const rBoss = 0.017 * S;
  const rPin = 0.011 * S;
  const rKnob = 0.022 * S;
  const rRivet = 0.0048 * S;
  const rGem = 0.009 * S;
  const bushingH = 0.008 * S;
  const armMountY = bladeTopY + bushingH;
  const pinHalfSpan = bladeW * 0.28;
  const pinBiasX = linkLen * 0.24;

  const minPinGapZ = bladeD + 0.014 * S;
  const thetaClosed = Math.asin(Math.min(0.92, minPinGapZ / linkLen));
  const thetaMax = 1.46;
  const thetaOpen = thetaClosed + openAmount * (thetaMax - thetaClosed);
  const deltaLinkX = linkLen * Math.cos(thetaOpen);
  const deltaLinkZ = linkLen * Math.sin(thetaOpen);
  const rearZ = -deltaLinkZ * 0.5;
  const frontZ = rearZ + deltaLinkZ;
  const frontCenterX = deltaLinkX - 2.0 * pinBiasX;

  const L = strictLayout({
    S,
    bladeW,
    bladeD,
    bladeH,
    padH,
    bladeBotY,
    bladeTopY,
    linkLen,
    linkThick,
    linkW,
    rBoss,
    rPin,
    rKnob,
    rRivet,
    rGem,
    bushingH,
    armMountY,
    pinHalfSpan,
    pinBiasX,
    thetaClosed,
    thetaMax,
    thetaOpen,
    deltaLinkX,
    deltaLinkZ,
    rearZ,
    frontZ,
    frontCenterX
  });

  const matBody = makeMat('mat_ruler_body', colorway === 'acrylic_drafting' ? 'primary_surface' : 'wood_natural', {
    color: pal.body,
    roughness: pal.bodyRough,
    metalness: pal.bodyMetal,
    weathering: roleProfile.weatheringPreset
  });
  const matInlay = makeMat('mat_ruler_inlay', 'secondary_trim', {
    color: pal.inlay,
    roughness: 0.44,
    metalness: 0.08
  });
  const matBrass = makeMat('mat_ruler_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.25,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matKnurl = makeMat('mat_ruler_knurl', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.30,
    metalness: 0.54,
    hdrMetalness: 0.88,
    microTexture: true,
    microKind: 'knurled_grip'
  });
  const matDarkMetal = makeMat('mat_ruler_dark_metal', 'metal_hardware', {
    color: pal.darkMetal,
    roughness: 0.36,
    metalness: 0.52,
    hdrMetalness: 0.84
  });
  const matPad = makeMat('mat_ruler_pad', 'stone_mineral', {
    color: pal.pad,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cork'
  });
  const matGem = makeMat('mat_ruler_gem', 'emissive_core', {
    color: gemHex,
    roughness: 0.12,
    metalness: 0.16,
    emissive: gemHex,
    emissiveIntensity: nightMode ? 1.35 : 0.18,
    dayEmissive: gemHex,
    dayEmissiveIntensity: 0.18,
    nightEmissive: gemHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.nautical_mahogany;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_ruler_body) {
      matByName.mat_ruler_body.color.set(p.body);
      matByName.mat_ruler_body.roughness = p.bodyRough;
      matByName.mat_ruler_body.metalness = p.bodyMetal;
    }
    if (matByName.mat_ruler_inlay) matByName.mat_ruler_inlay.color.set(p.inlay);
    if (matByName.mat_ruler_brass) matByName.mat_ruler_brass.color.set(p.brass);
    if (matByName.mat_ruler_knurl) matByName.mat_ruler_knurl.color.set(p.brass);
    if (matByName.mat_ruler_dark_metal) matByName.mat_ruler_dark_metal.color.set(p.darkMetal);
    if (matByName.mat_ruler_pad) matByName.mat_ruler_pad.color.set(p.pad);
    if (matByName.mat_ruler_gem) {
      matByName.mat_ruler_gem.color.set(gHex);
      setDayEmissive(matByName.mat_ruler_gem, gHex, 0.18);
      setNightEmissive(matByName.mat_ruler_gem, gHex, 1.35);
    }
  });

  const matScaleDecal = makeCanvasDecal('mat_ruler_scale_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#EFE2C6';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#3A2A18';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
    const ticks = 48;
    for (let i = 0; i <= ticks; i++) {
      const tx = 18 + ((w - 36) * i) / ticks;
      const isMajor = i % 8 === 0;
      const isMid = i % 4 === 0;
      const th = isMajor ? 34 : isMid ? 22 : 13;
      ctx2d.strokeStyle = isMajor ? '#1F160E' : '#4C3B28';
      ctx2d.lineWidth = isMajor ? 3 : 1.5;
      ctx2d.beginPath();
      ctx2d.moveTo(tx, h - 6);
      ctx2d.lineTo(tx, h - 6 - th);
      ctx2d.stroke();
      if (isMajor) {
        ctx2d.fillStyle = '#1F160E';
        ctx2d.font = 'bold 20px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText(String(i / 4), tx, 38, 36);
      }
    }
  }, { width: 512, height: 96, roughness: 0.42, metalness: 0.08 });

  const matPlaqueDecal = makeCanvasDecal('mat_ruler_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#C9953B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#4A3110';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#2B1D0A';
    ctx2d.font = 'bold 24px serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('MARINER PARALLEL', w * 0.5, h * 0.48, w - 32);
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.fillText('PRECISION NAVIGATION', w * 0.5, h * 0.78, w - 36);
  }, { width: 256, height: 96, roughness: 0.28, metalness: 0.35 });

  const matProtractorDecal = makeCanvasDecal('mat_ruler_protractor_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.46;
    ctx2d.fillStyle = '#D9A94E';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#3B280D';
    ctx2d.lineWidth = 5;
    ctx2d.stroke();
    for (let deg = 0; deg < 360; deg += 15) {
      const a = (deg * Math.PI) / 180;
      const inner = deg % 45 === 0 ? r * 0.72 : r * 0.82;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * inner, cy + Math.sin(a) * inner);
      ctx2d.lineTo(cx + Math.cos(a) * (r - 6), cy + Math.sin(a) * (r - 6));
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#2B1D0A';
    ctx2d.font = 'bold 26px serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('N', cx, cy - r * 0.38, 40);
    ctx2d.fillText('S', cx, cy + r * 0.52, 40);
    ctx2d.fillText('360°', cx, cy + 10, 72);
  }, { width: 256, height: 256, roughness: 0.28, metalness: 0.38, clipCircle: true });

  const halfD = L.bladeD * 0.5;
  const flatTopHalfD = halfD * 0.62;
  const bladeProfile2D = [
    [-halfD, 0],
    [halfD, 0],
    [halfD, L.bladeH * 0.28],
    [flatTopHalfD, L.bladeH],
    [-flatTopHalfD, L.bladeH],
    [-halfD, L.bladeH * 0.28]
  ];
  const bladeGeo = makeBeveledExtrude(bladeProfile2D, L.bladeW, 0.003 * S, {
    axis: 'x',
    cornerRadius: 0.003 * S,
    bevelSegments: 2,
    smoothBevel: true
  });

  const padGeo = makeRoundedBox(0.056 * S, L.padH + 0.003 * S, L.bladeD * 0.64, 0.0025 * S, 1, 2.4);
  const inlayStripGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bladeW - 0.036 * S, 0.004 * S, 0.015 * S, 0.0015 * S, 1, 2.6));
  const bushingGeo = makeLatheProfile([
    [0, 0],
    [L.rBoss * 1.12, 0],
    [L.rBoss * 1.12, L.bushingH * 0.45],
    [L.rBoss * 0.92, L.bushingH * 0.72],
    [L.rBoss * 0.88, L.bushingH],
    [0, L.bushingH]
  ], 18);
  const capScrewGeo = makeLatheProfile([
    [0, 0],
    [L.rPin * 1.15, 0],
    [L.rPin * 1.15, 0.005 * S],
    [L.rPin * 0.95, 0.0095 * S],
    [L.rPin * 0.48, 0.012 * S],
    [0, 0.0125 * S]
  ], 16);
  const slotBarGeo = makeRoundedBox(L.rPin * 1.55, 0.0032 * S, 0.0032 * S, 0.001 * S, 1, 2.4);
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)));

  const knobGeo = makeLatheProfile([
    [0, 0],
    [L.rKnob * 0.96, 0],
    [L.rKnob * 0.96, 0.007 * S],
    [L.rKnob * 0.56, 0.016 * S],
    [L.rKnob * 0.54, 0.024 * S],
    [L.rKnob * 0.92, 0.032 * S],
    [L.rKnob * 0.94, 0.041 * S],
    [L.rKnob * 0.72, 0.047 * S],
    [0, 0.048 * S]
  ], 20);
  const endShoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, L.bladeH + 0.006 * S, L.bladeD + 0.006 * S, 0.004 * S, 1, 2.5));

  const buildBladeHardware = (tag, hostGroup, centerZ, pinOffsetSign) => {
    const bladeMesh = markNamedPart(makeMesh(`ruler_blade_${tag}`, bladeGeo, matBody));
    bladeMesh.position.set(0, L.bladeBotY, centerZ);
    hostGroup.add(bladeMesh);

    for (const [pIdx, px] of [-L.bladeW * 0.39, -L.bladeW * 0.14, L.bladeW * 0.14, L.bladeW * 0.39].entries()) {
      const pad = makeMesh(`ruler_pad_${tag}_${pIdx + 1}`, padGeo, matPad);
      pad.position.set(px, (L.padH + 0.003 * S) * 0.5, centerZ);
      hostGroup.add(pad);
    }

    for (const [sIdx, sz] of [-1, 1].entries()) {
      const strip = makeMesh(`ruler_inlay_${tag}_${sIdx + 1}`, inlayStripGeo, matInlay);
      strip.position.set(0, L.bladeTopY + 0.0012 * S, centerZ + sz * (flatTopHalfD * 0.72));
      hostGroup.add(strip);
    }

    mountSurfaceDecal(`ruler_scale_decal_${tag}`, bladeMesh, matScaleDecal, [L.bladeW * 0.84, flatTopHalfD * 0.92], {
      face: '+y',
      offsetUV: [0, tag === 'front' ? -flatTopHalfD * 0.22 : flatTopHalfD * 0.22],
      surfaceOffset: 0.0042 * S,
      parent: hostGroup
    });

    const pXLeft = -L.pinHalfSpan + pinOffsetSign * L.pinBiasX;
    const pXRight = L.pinHalfSpan + pinOffsetSign * L.pinBiasX;
    for (const [bIdx, bx] of [pXLeft, pXRight].entries()) {
      const bush = makeMesh(`ruler_bushing_${tag}_${bIdx + 1}`, bushingGeo, matBrass);
      bush.position.set(bx, L.bladeTopY - 0.002 * S, centerZ);
      hostGroup.add(bush);
    }

    if (hasProtractorAndKnobs) {
      const knob = markNamedPart(makeMesh(`ruler_knob_${tag}`, knobGeo, matKnurl));
      knob.position.set(0, L.bladeTopY - 0.002 * S, centerZ);
      hostGroup.add(knob);

      const knobGem = makeMesh(`ruler_knob_gem_${tag}`, gemGeo, matGem, false);
      knobGem.position.set(0, L.bladeTopY + 0.049 * S, centerZ);
      knobGem.scale.set(1.0, 0.55, 1.0);
      hostGroup.add(knobGem);

      for (const [eIdx, sx] of [-1, 1].entries()) {
        const shoe = makeMesh(`ruler_end_shoe_${tag}_${eIdx + 1}`, endShoeGeo, matBrass);
        shoe.position.set(sx * (L.bladeW * 0.5 - 0.008 * S), L.bladeBotY + L.bladeH * 0.5, centerZ);
        hostGroup.add(shoe);

        const riv = makeMesh(`ruler_shoe_rivet_${tag}_${eIdx + 1}`, rivetGeo, matDarkMetal);
        riv.position.set(sx * (L.bladeW * 0.5 - 0.008 * S), L.bladeTopY + 0.004 * S, centerZ);
        hostGroup.add(riv);
      }
    } else {
      const pipRing = makeMesh(`ruler_index_ring_${tag}`, bushingGeo, matDarkMetal);
      pipRing.position.set(0, L.bladeTopY - 0.003 * S, centerZ);
      pipRing.scale.set(0.75, 0.55, 0.75);
      hostGroup.add(pipRing);

      const pipGem = makeMesh(`ruler_index_gem_${tag}`, gemGeo, matGem, false);
      pipGem.position.set(0, L.bladeTopY + 0.005 * S, centerZ);
      pipGem.scale.set(0.8, 0.45, 0.8);
      hostGroup.add(pipGem);
    }

    return bladeMesh;
  };

  const rearBladeMesh = buildBladeHardware('rear', animGroup, L.rearZ, -1);

  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.145 * S, 0.005 * S, 0.036 * S, 0.002 * S, 1, 2.4));
  const plaqueMesh = markNamedPart(makeMesh('ruler_maker_plaque', plaqueGeo, matBrass));
  plaqueMesh.position.set(L.bladeW * 0.23, L.bladeTopY + 0.002 * S, L.rearZ);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  mountSurfaceDecal('ruler_plaque_decal', plaqueMesh, matPlaqueDecal, [0.128 * S, 0.030 * S], {
    face: '+y',
    surfaceOffset: 0.0035 * S,
    parent: animGroup
  });

  if (hasProtractorAndKnobs) {
    const compassDialGeo = makeLatheProfile([
      [0, 0],
      [0.036 * S, 0],
      [0.036 * S, 0.005 * S],
      [0.032 * S, 0.008 * S],
      [0, 0.008 * S]
    ], 24);
    const compassDial = markNamedPart(makeMesh('ruler_protractor_dial', compassDialGeo, matBrass));
    compassDial.position.set(-L.bladeW * 0.16, L.bladeTopY - 0.001 * S, L.rearZ);
    animGroup.add(compassDial);
    compassDialGeo.dispose();

    mountSurfaceDecal('ruler_protractor_decal', compassDial, matProtractorDecal, [0.058 * S, 0.058 * S], {
      face: '+y',
      shape: 'circle',
      surfaceOffset: 0.0038 * S,
      parent: animGroup
    });
  }

  const frontPivot = markNamedPart(mountPivotAtLocal('drawer_front_pivot', animGroup, [0, 0, L.rearZ], {
    role: 'parallel_blade_slide',
    kind: 'prismatic_slide',
    axes: ['x', 'z'],
    limitsMeters: { x: [-0.20 * S, 0.25 * S], z: [0.0, L.linkLen] },
    defaultOpenRatio: openAmount
  }));
  const frontOffset = makeOffsetGroup(frontPivot, 'front_blade_offset', {
    rot: [0, 0, 0],
    pos: [L.frontCenterX, 0, L.deltaLinkZ]
  });

  const frontBladeMesh = buildBladeHardware('front', frontOffset, 0, 1);

  if (hasProtractorAndKnobs) {
    const pointerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.018 * S, -0.014 * S], [0.018 * S, -0.014 * S], [0, 0.022 * S]],
      0.006 * S, 0.002 * S, { axis: 'y', cornerRadius: 0.002 * S, bevelSegments: 1 }
    ));
    const pointer = markNamedPart(makeMesh('ruler_vernier_pointer', pointerGeo, matDarkMetal));
    pointer.position.set(0, L.bladeTopY + 0.003 * S, -flatTopHalfD * 0.65);
    pointer.rotation.y = Math.PI;
    frontOffset.add(pointer);
    pointerGeo.dispose();
  }

  const buildLinkArmGeo = () => {
    const pts = [];
    const endSegs = 8;
    for (let i = 0; i <= endSegs; i++) {
      const a = Math.PI * 0.5 + (Math.PI * i) / endSegs;
      pts.push([Math.cos(a) * L.rBoss, Math.sin(a) * L.rBoss]);
    }
    pts.push([L.linkLen * 0.28, -L.linkW * 0.42]);
    pts.push([L.linkLen * 0.72, -L.linkW * 0.42]);
    for (let i = 0; i <= endSegs; i++) {
      const a = -Math.PI * 0.5 + (Math.PI * i) / endSegs;
      pts.push([L.linkLen + Math.cos(a) * L.rBoss, Math.sin(a) * L.rBoss]);
    }
    pts.push([L.linkLen * 0.72, L.linkW * 0.42]);
    pts.push([L.linkLen * 0.28, L.linkW * 0.42]);
    return bakeConvexEdgeHighlight(makeBeveledExtrude(pts, L.linkThick, 0.0022 * S, {
      axis: 'y',
      cornerRadius: 0.002 * S,
      bevelSegments: 2,
      smoothBevel: true
    }));
  };

  const linkArmGeo = buildLinkArmGeo();
  const linkRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.linkLen * 0.64, 0.004 * S, L.linkW * 0.36, 0.0015 * S, 1, 2.4));

  const linkSpecs = [
    { pivotName: 'lever_pivot', tag: 'l', pinX: -L.pinHalfSpan - L.pinBiasX },
    { pivotName: 'link_r_pivot', tag: 'r', pinX: L.pinHalfSpan - L.pinBiasX }
  ];

  for (const spec of linkSpecs) {
    const armPivot = markNamedPart(mountPivotAtLocal(spec.pivotName, animGroup, [spec.pinX, L.armMountY, L.rearZ], {
      role: 'linkage_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-85, -24] },
      defaultOpenRatio: openAmount
    }));
    const armOffset = makeOffsetGroup(armPivot, `link_${spec.tag}_offset`, { rot: [0, -L.thetaOpen, 0] });

    const armMesh = markNamedPart(makeMesh(`ruler_link_arm_${spec.tag}`, linkArmGeo, matBrass));
    armMesh.position.set(0, L.linkThick * 0.5, 0);
    armOffset.add(armMesh);

    const armRib = makeMesh(`ruler_link_rib_${spec.tag}`, linkRibGeo, matDarkMetal);
    armRib.position.set(L.linkLen * 0.5, L.linkThick + 0.0015 * S, 0);
    armOffset.add(armRib);

    for (const [endIdx, ex] of [0, L.linkLen].entries()) {
      const cap = makeMesh(`ruler_pivot_cap_${spec.tag}_${endIdx + 1}`, capScrewGeo, matBrass);
      cap.position.set(ex, L.linkThick - 0.001 * S, 0);
      armOffset.add(cap);

      const slot = makeMesh(`ruler_pivot_slot_${spec.tag}_${endIdx + 1}`, slotBarGeo, matDarkMetal);
      slot.position.set(ex, L.linkThick + 0.0115 * S, 0);
      slot.rotation.y = endIdx === 0 ? 0.35 : -0.45;
      armOffset.add(slot);
    }
  }

  bladeGeo.dispose();
  padGeo.dispose();
  inlayStripGeo.dispose();
  bushingGeo.dispose();
  capScrewGeo.dispose();
  slotBarGeo.dispose();
  rivetGeo.dispose();
  gemGeo.dispose();
  knobGeo.dispose();
  endShoeGeo.dispose();
  linkArmGeo.dispose();
  linkRibGeo.dispose();

  addSocket('interior_socket', animGroup, [L.frontCenterX * 0.5, L.bladeBotY + 0.004 * S, (L.rearZ + L.frontZ) * 0.5], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.bladeTopY + (hasProtractorAndKnobs ? 0.052 * S : 0.006 * S), L.rearZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', frontOffset, [0, L.bladeTopY + (hasProtractorAndKnobs ? 0.052 * S : 0.006 * S), 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(rearBladeMesh, {
    name: 'col_ruler_rear_blade',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(frontBladeMesh, {
    name: 'col_ruler_front_blade',
    type: 'box',
    parentNode: frontOffset,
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