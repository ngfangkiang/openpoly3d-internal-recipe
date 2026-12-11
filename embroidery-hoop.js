// Asset: embroidery_hoop | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Artisan wooden embroidery hoop with brass tension screw, 512px stitched linen motif,
// optional wooden tabletop cradle stand, and sum-of-radii spaced sewing kit cluster.

export const meta = {
  id: 'embroidery_hoop',
  name: 'Artisan Embroidery Hoop',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.36,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'crafting_prop', 'decorative_display', 'customizable_colorway'],
  sceneTags: ['crafting', 'embroidery', 'sewing', 'cozy', 'artisan', 'wood', 'textile', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top brass tension screw crest for hanging charms or status signifiers',
    wall_mount: 'Rear hoop rim anchor for wall peg or craft board mounting'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'botanical_bloom',
      options: ['botanical_bloom', 'celestial_moon', 'folk_sampler']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    hoopDiameter: {
      type: 'number',
      group: 'proportion',
      default: 0.42,
      min: 0.30,
      max: 0.58,
      step: 0.02
    },
    hasStand: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSewingKit: {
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
      max: 1.5,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Botanical Bloom Display',
      values: { colorway: 'botanical_bloom', accentColor: '', hoopDiameter: 0.42, hasStand: true, hasSewingKit: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Bare Hoop',
      values: { colorway: 'folk_sampler', accentColor: '', hoopDiameter: 0.30, hasStand: false, hasSewingKit: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Masterpiece Hoop',
      values: { colorway: 'botanical_bloom', accentColor: '#FF9E2C', hoopDiameter: 0.58, hasStand: true, hasSewingKit: true, nightMode: false, scale: 1.35 }
    },
    night_or_state: {
      label: 'Celestial Starlight Hoop',
      values: { colorway: 'celestial_moon', accentColor: '#00E5FF', hoopDiameter: 0.44, hasStand: true, hasSewingKit: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Folk Bench Kit (No Stand)',
      values: { colorway: 'folk_sampler', accentColor: '#FF3B6B', hoopDiameter: 0.50, hasStand: false, hasSewingKit: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'tailor_pincushion_tray',
    'wooden_sewing_box',
    'artisan_yarn_basket',
    'brass_tailor_shears'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeCogPoints, makeLatheProfile,
    makeTaperedTube, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['botanical_bloom', 'celestial_moon', 'folk_sampler'], 'botanical_bloom');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const hoopDiameter = clamp(options.hoopDiameter, 0.30, 0.58, 0.42);
  const hasStand = options.hasStand !== undefined ? Boolean(options.hasStand) : true;
  const hasSewingKit = options.hasSewingKit !== undefined ? Boolean(options.hasSewingKit) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.5, 1.0);

  setAppliedOptions({
    colorway, accentColor, hoopDiameter, hasStand, hasSewingKit, nightMode, scale: scaleVal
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
    botanical_bloom: {
      woodOuter: '#B88450',
      woodInner: '#9C6B3F',
      standWood: '#734A28',
      fabric: '#F5EFE2',
      backFelt: '#4E6B52',
      brass: '#D4A24C',
      threadMain: '#C93B4B',
      threadAccent: '#3B8C5A',
      cushion: '#C93B4B',
      gem: '#FF9E2C'
    },
    celestial_moon: {
      woodOuter: '#6E4726',
      woodInner: '#56361D',
      standWood: '#422916',
      fabric: '#232C47',
      backFelt: '#1B2238',
      brass: '#E2B857',
      threadMain: '#F2C94C',
      threadAccent: '#56CCF2',
      cushion: '#2F4D8F',
      gem: '#00E5FF'
    },
    folk_sampler: {
      woodOuter: '#A67242',
      woodInner: '#87572E',
      standWood: '#633E20',
      fabric: '#EFE4CE',
      backFelt: '#8E3B3B',
      brass: '#C9963E',
      threadMain: '#D95D39',
      threadAccent: '#2F6FD6',
      cushion: '#D95D39',
      gem: '#FF3B6B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.botanical_bloom;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const rOuter = hoopDiameter * 0.5 * S;
  const rimThick = 0.015 * S;
  const innerThick = 0.013 * S;
  const rSplitInner = rOuter - rimThick;
  const rInnerHole = rSplitInner - innerThick;
  const rFabric = rInnerHole + 0.0025 * S;
  const hoopDepth = 0.044 * S;
  const innerDepth = 0.036 * S;
  const fabricDepth = 0.010 * S;
  const gapHalfRad = 0.115;
  const standBaseH = 0.030 * S;
  const standLift = hasStand ? 0.036 * S : 0.0;
  const hoopCenterY = standLift + rOuter;
  const lugW = 0.014 * S;
  const lugH = 0.046 * S;
  const lugD = hoopDepth * 0.72;
  const lugOffsetX = rOuter * Math.sin(gapHalfRad) + lugW * 0.42;
  const lugBaseY = hoopCenterY + rSplitInner * Math.cos(gapHalfRad) - 0.006 * S;
  const lugScrewY = lugBaseY + lugH * 0.68;
  const rCushion = 0.048 * S;
  const rSpool = 0.024 * S;
  const kitRightX = rOuter * 0.78 + rCushion + 0.024 * S;
  const kitLeftX = -(rOuter * 0.78 + rSpool + 0.024 * S);

  const L = strictLayout({
    S,
    rOuter,
    rimThick,
    innerThick,
    rSplitInner,
    rInnerHole,
    rFabric,
    hoopDepth,
    innerDepth,
    fabricDepth,
    gapHalfRad,
    standBaseH,
    standLift,
    hoopCenterY,
    lugW,
    lugH,
    lugD,
    lugOffsetX,
    lugBaseY,
    lugScrewY,
    rCushion,
    rSpool,
    kitRightX,
    kitLeftX
  });

  const matWoodOuter = makeMat('mat_hoop_wood_outer', 'wood_natural', {
    color: pal.woodOuter, roughness: 0.70, metalness: 0.03, weathering: roleProfile.weatheringPreset
  });
  const matWoodInner = makeMat('mat_hoop_wood_inner', 'wood_natural', {
    color: pal.woodInner, roughness: 0.74, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matStandWood = makeMat('mat_stand_wood', 'wood_natural', {
    color: pal.standWood, roughness: 0.72, metalness: 0.03, weathering: roleProfile.weatheringPreset
  });
  const matFabric = makeMat('mat_hoop_fabric', 'cloth_accent', {
    color: pal.fabric, roughness: 0.88, metalness: 0.0, microTexture: true, microKind: 'cloth_fold'
  });
  const matBackFelt = makeMat('mat_hoop_back_felt', 'cloth_accent', {
    color: pal.backFelt, roughness: 0.90, metalness: 0.0, microTexture: true, microKind: 'cloth'
  });
  const matBrass = makeMat('mat_hoop_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matSteel = makeMat('mat_needle_steel', 'metal_hardware', {
    color: '#C8D2DC', roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92
  });
  const matThreadMain = makeMat('mat_thread_main', 'cloth_accent', {
    color: pal.threadMain, roughness: 0.76, metalness: 0.02, microTexture: true, microKind: 'cloth'
  });
  const matThreadAccent = makeMat('mat_thread_accent', 'cloth_accent', {
    color: pal.threadAccent, roughness: 0.76, metalness: 0.02, microTexture: true, microKind: 'cloth'
  });
  const matCushion = makeMat('mat_pincushion_velvet', 'cloth_accent', {
    color: pal.cushion, roughness: 0.84, metalness: 0.0, microTexture: true, microKind: 'cloth_fold'
  });
  const matPearl = makeMat('mat_pin_pearl', 'primary_surface', {
    color: '#FFF6E5', roughness: 0.16, metalness: 0.06
  });
  const matGem = makeMat('mat_stitch_gem', 'emissive_core', {
    color: gemHex, roughness: 0.12, metalness: 0.15,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.35 : 0.18,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.18,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.botanical_bloom;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_hoop_wood_outer) matByName.mat_hoop_wood_outer.color.set(p.woodOuter);
    if (matByName.mat_hoop_wood_inner) matByName.mat_hoop_wood_inner.color.set(p.woodInner);
    if (matByName.mat_stand_wood) matByName.mat_stand_wood.color.set(p.standWood);
    if (matByName.mat_hoop_fabric) matByName.mat_hoop_fabric.color.set(p.fabric);
    if (matByName.mat_hoop_back_felt) matByName.mat_hoop_back_felt.color.set(p.backFelt);
    if (matByName.mat_hoop_brass) matByName.mat_hoop_brass.color.set(p.brass);
    if (matByName.mat_thread_main) matByName.mat_thread_main.color.set(p.threadMain);
    if (matByName.mat_thread_accent) matByName.mat_thread_accent.color.set(p.threadAccent);
    if (matByName.mat_pincushion_velvet) matByName.mat_pincushion_velvet.color.set(p.cushion);
    if (matByName.mat_stitch_gem) {
      matByName.mat_stitch_gem.color.set(gHex);
      setDayEmissive(matByName.mat_stitch_gem, gHex, 0.18);
      setNightEmissive(matByName.mat_stitch_gem, gHex, 1.35);
    }
  });

  const segRing = lodSeg(36, 20);
  const makeCirclePts = (radius, segs, clockwise = false) => {
    const pts = [];
    for (let i = 0; i < segs; i++) {
      const a = (i / segs) * Math.PI * 2 * (clockwise ? -1 : 1);
      pts.push([Math.cos(a) * radius, Math.sin(a) * radius]);
    }
    return pts;
  };

  // 1. Outer Split Wooden Ring (C-profile with top gap for tension lugs)
  const outerRingPts = [];
  const startAng = Math.PI * 0.5 + L.gapHalfRad;
  const endAng = Math.PI * 2.5 - L.gapHalfRad;
  for (let i = 0; i <= segRing; i++) {
    const a = startAng + (endAng - startAng) * (i / segRing);
    outerRingPts.push([Math.cos(a) * L.rOuter, Math.sin(a) * L.rOuter]);
  }
  for (let i = segRing; i >= 0; i--) {
    const a = startAng + (endAng - startAng) * (i / segRing);
    outerRingPts.push([Math.cos(a) * L.rSplitInner, Math.sin(a) * L.rSplitInner]);
  }
  const outerRingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(outerRingPts, L.hoopDepth, 0.0035 * S, {
    axis: 'z', bevelSegments: 2, smoothBevel: true
  }));
  const outerRingMesh = markNamedPart(makeMesh('hoop_outer_ring', outerRingGeo, matWoodOuter));
  outerRingMesh.position.set(0, L.hoopCenterY, 0);
  animGroup.add(outerRingMesh);
  outerRingGeo.dispose();

  // 2. Inner Wooden Ring (closed ring slightly inset in Z to prevent coplanar Z-fighting)
  const innerRingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeCirclePts(L.rSplitInner + 0.0018 * S, segRing, false),
    L.innerDepth,
    0.0028 * S,
    { axis: 'z', bevelSegments: 2, smoothBevel: true, holes: [makeCirclePts(L.rInnerHole, segRing, true)] }
  ));
  const innerRingMesh = markNamedPart(makeMesh('hoop_inner_ring', innerRingGeo, matWoodInner));
  innerRingMesh.position.set(0, L.hoopCenterY, 0);
  animGroup.add(innerRingMesh);
  innerRingGeo.dispose();

  // 3. Stretched Linen Fabric Drum
  const fabricGeo = makeBeveledExtrude(makeCirclePts(L.rFabric, segRing, false), L.fabricDepth, 0.0012 * S, {
    axis: 'z', bevelSegments: 1
  });
  const fabricMesh = markNamedPart(makeMesh('hoop_fabric_drum', fabricGeo, matFabric));
  fabricMesh.position.set(0, L.hoopCenterY, 0);
  animGroup.add(fabricMesh);
  fabricGeo.dispose();

  // 4. Back-3/4 Polish: Recessed Felt Backing Disc, Tucked Fabric Gather Collar & Maker Tag
  const backFeltGeo = makeBeveledExtrude(makeCirclePts(L.rFabric * 0.91, lodSeg(28, 16), false), 0.005 * S, 0.001 * S, {
    axis: 'z', bevelSegments: 1
  });
  const backFeltMesh = markNamedPart(makeMesh('hoop_back_felt', backFeltGeo, matBackFelt));
  backFeltMesh.position.set(0, L.hoopCenterY, -L.fabricDepth * 0.5 - 0.003 * S);
  animGroup.add(backFeltMesh);
  backFeltGeo.dispose();

  const gatherRingGeo = makeBeveledExtrude(
    makeCirclePts(L.rSplitInner - 0.002 * S, lodSeg(28, 16), false),
    0.008 * S,
    0.0018 * S,
    { axis: 'z', bevelSegments: 1, holes: [makeCirclePts(L.rFabric * 0.87, lodSeg(28, 16), true)] }
  );
  const gatherRingMesh = makeMesh('hoop_back_gather_ring', gatherRingGeo, matFabric);
  gatherRingMesh.position.set(0, L.hoopCenterY, -L.innerDepth * 0.5 + 0.005 * S);
  animGroup.add(gatherRingMesh);
  gatherRingGeo.dispose();

  const makerTagGeo = makeRoundedBox(0.048 * S, 0.022 * S, 0.006 * S, 0.002 * S, 1, 2.4);
  const makerTagMesh = makeMesh('hoop_maker_tag', makerTagGeo, matFabric);
  makerTagMesh.position.set(L.rFabric * 0.34, L.hoopCenterY - L.rFabric * 0.42, -L.fabricDepth * 0.5 - 0.0065 * S);
  makerTagMesh.rotation.z = 0.22;
  animGroup.add(makerTagMesh);
  makerTagGeo.dispose();

  // 5. High-Res 512px Procedural Embroidery Artwork Decal (+Z Front Face)
  const matEmbroideryDecal = makeCanvasDecal('mat_hoop_embroidery_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rMax = w * 0.48;

    ctx2d.fillStyle = pal.fabric;
    ctx2d.fillRect(0, 0, w, h);

    // Subtle woven linen grain
    ctx2d.strokeStyle = colorway === 'celestial_moon' ? 'rgba(255,255,255,0.05)' : 'rgba(110,82,52,0.08)';
    ctx2d.lineWidth = 1;
    for (let i = 0; i < w; i += 8) {
      ctx2d.beginPath();
      ctx2d.moveTo(i, 0);
      ctx2d.lineTo(i, h);
      ctx2d.stroke();
      ctx2d.beginPath();
      ctx2d.moveTo(0, i);
      ctx2d.lineTo(w, i);
      ctx2d.stroke();
    }

    // Outer running-stitch border ring
    ctx2d.save();
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 4;
    ctx2d.setLineDash([12, 8]);
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rMax * 0.88, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.restore();

    if (colorway === 'celestial_moon') {
      // Golden crescent moon
      ctx2d.save();
      ctx2d.fillStyle = '#F2C94C';
      ctx2d.beginPath();
      ctx2d.arc(cx - 18, cy, rMax * 0.42, 0.35, Math.PI * 2 - 0.35);
      ctx2d.arc(cx + 26, cy - 8, rMax * 0.35, Math.PI * 2 - 0.55, 0.55, true);
      ctx2d.closePath();
      ctx2d.fill();
      ctx2d.strokeStyle = '#FFF2B2';
      ctx2d.lineWidth = 3;
      ctx2d.stroke();

      // Starbursts & constellation stitches
      const stars = [
        [cx + 68, cy - 64, 24],
        [cx + 92, cy + 28, 16],
        [cx + 24, cy + 96, 18],
        [cx - 88, cy - 92, 14],
        [cx - 96, cy + 72, 14]
      ];
      for (const [sx, sy, sr] of stars) {
        ctx2d.strokeStyle = '#56CCF2';
        ctx2d.lineWidth = 4;
        ctx2d.beginPath();
        ctx2d.moveTo(sx - sr, sy);
        ctx2d.lineTo(sx + sr, sy);
        ctx2d.moveTo(sx, sy - sr);
        ctx2d.lineTo(sx, sy + sr);
        ctx2d.stroke();
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.beginPath();
        ctx2d.arc(sx, sy, 5, 0, Math.PI * 2);
        ctx2d.fill();
      }
      ctx2d.restore();
    } else if (colorway === 'folk_sampler') {
      // Cross-stitch folk diamond frame + stylized tulip motif
      ctx2d.save();
      ctx2d.strokeStyle = pal.threadAccent;
      ctx2d.lineWidth = 7;
      ctx2d.beginPath();
      ctx2d.moveTo(cx, cy - rMax * 0.72);
      ctx2d.lineTo(cx + rMax * 0.72, cy);
      ctx2d.lineTo(cx, cy + rMax * 0.72);
      ctx2d.lineTo(cx - rMax * 0.72, cy);
      ctx2d.closePath();
      ctx2d.stroke();

      // Stem & leaves
      ctx2d.strokeStyle = '#3B8C5A';
      ctx2d.lineWidth = 8;
      ctx2d.lineCap = 'round';
      ctx2d.beginPath();
      ctx2d.moveTo(cx, cy + 102);
      ctx2d.lineTo(cx, cy - 24);
      ctx2d.stroke();
      for (const side of [-1, 1]) {
        ctx2d.fillStyle = '#3B8C5A';
        ctx2d.beginPath();
        ctx2d.ellipse(cx + side * 44, cy + 38, 38, 16, side * -0.55, 0, Math.PI * 2);
        ctx2d.fill();
      }

      // Folk tulip petals
      ctx2d.fillStyle = pal.threadMain;
      for (const [px, py, rot] of [[cx - 28, cy - 36, -0.32], [cx + 28, cy - 36, 0.32], [cx, cy - 48, 0]]) {
        ctx2d.beginPath();
        ctx2d.ellipse(px, py, 24, 46, rot, 0, Math.PI * 2);
        ctx2d.fill();
      }
      ctx2d.fillStyle = '#F2C94C';
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2;
        ctx2d.beginPath();
        ctx2d.arc(cx + Math.cos(a) * rMax * 0.76, cy + Math.sin(a) * rMax * 0.76, 8, 0, Math.PI * 2);
        ctx2d.fill();
      }
      ctx2d.restore();
    } else {
      // Botanical bloom wreath with satin-stitch petals & French knots
      ctx2d.save();
      ctx2d.strokeStyle = pal.threadAccent;
      ctx2d.lineWidth = 7;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, rMax * 0.56, 0.15, Math.PI * 2 - 0.15);
      ctx2d.stroke();

      for (let i = 0; i < 14; i++) {
        const a = (i / 14) * Math.PI * 2;
        const lx = cx + Math.cos(a) * rMax * 0.56;
        const ly = cy + Math.sin(a) * rMax * 0.56;
        ctx2d.fillStyle = i % 2 === 0 ? '#3B8C5A' : '#56A846';
        ctx2d.beginPath();
        ctx2d.ellipse(lx + Math.cos(a + 0.5) * 18, ly + Math.sin(a + 0.5) * 18, 22, 10, a + 0.7, 0, Math.PI * 2);
        ctx2d.fill();
      }

      // Central hero wildflower
      for (let p = 0; p < 6; p++) {
        const a = (p / 6) * Math.PI * 2;
        ctx2d.fillStyle = p % 2 === 0 ? pal.threadMain : '#E25D6A';
        ctx2d.beginPath();
        ctx2d.ellipse(cx + Math.cos(a) * 42, cy + Math.sin(a) * 42, 34, 20, a, 0, Math.PI * 2);
        ctx2d.fill();
      }
      ctx2d.fillStyle = '#F2C94C';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, 24, 0, Math.PI * 2);
      ctx2d.fill();

      // French-knot accent buds around wreath
      for (const [bx, by, col] of [
        [cx - 96, cy - 66, '#E25D6A'],
        [cx + 102, cy - 52, '#F2C94C'],
        [cx - 72, cy + 94, '#F2C94C'],
        [cx + 78, cy + 88, '#E25D6A']
      ]) {
        ctx2d.fillStyle = col;
        ctx2d.beginPath();
        ctx2d.arc(bx, by, 14, 0, Math.PI * 2);
        ctx2d.fill();
      }
      ctx2d.restore();
    }
  }, {
    width: 512,
    height: 512,
    roughness: 0.84,
    metalness: 0.0,
    clipCircle: true
  });
  mountSurfaceDecal('hoop_embroidery_decal', fabricMesh, matEmbroideryDecal, [L.rFabric * 1.84, L.rFabric * 1.84], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 6. Top Brass Tension Screw Assembly (Lugs, Rivets, Threaded Rod, Knurled Thumbwheel, Acorn Nut)
  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.lugW, L.lugH, L.lugD, 0.003 * S, 2, 2.4));
  const rivetGeo = new THREE.SphereGeometry(0.0042 * S, 8, 6);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const lug = markNamedPart(makeMesh(`tension_lug_${tag}`, lugGeo, matBrass));
    lug.position.set(sx * L.lugOffsetX, L.lugBaseY + L.lugH * 0.5, 0);
    animGroup.add(lug);

    for (const sz of [-1, 1]) {
      const riv = makeMesh(`lug_rivet_${tag}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      riv.position.set(sx * (L.lugOffsetX + 0.001 * S), L.lugBaseY + L.lugH * 0.24, sz * (L.lugD * 0.5 + 0.0015 * S));
      animGroup.add(riv);
    }
  }
  lugGeo.dispose();
  rivetGeo.dispose();

  const rodLen = L.lugOffsetX * 2 + 0.056 * S;
  const rRod = 0.0052 * S;
  const rodGeo = makeLatheProfile([
    [0, -rodLen * 0.45],
    [rRod, -rodLen * 0.45],
    [rRod * 1.06, -rodLen * 0.20],
    [rRod * 0.94, 0],
    [rRod * 1.06, rodLen * 0.20],
    [rRod, rodLen * 0.55],
    [0, rodLen * 0.55]
  ], lodSeg(14, 10));
  const rodMesh = markNamedPart(makeMesh('tension_screw_rod', rodGeo, matBrass));
  rodMesh.rotation.z = -Math.PI * 0.5;
  rodMesh.position.set(0.005 * S, L.lugScrewY, 0);
  animGroup.add(rodMesh);
  rodGeo.dispose();

  const thumbPts = makeCogPoints(12, 0.018 * S, 0.015 * S, 0.5);
  const thumbGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(thumbPts, 0.014 * S, 0.002 * S, {
    axis: 'x', bevelSegments: 1
  }));
  const thumbMesh = markNamedPart(makeMesh('tension_thumbwheel', thumbGeo, matBrass));
  thumbMesh.position.set(L.lugOffsetX + 0.028 * S, L.lugScrewY, 0);
  animGroup.add(thumbMesh);
  thumbGeo.dispose();

  const acornGeo = makeLatheProfile([
    [0, 0],
    [0.010 * S, 0],
    [0.010 * S, 0.009 * S],
    [0.007 * S, 0.015 * S],
    [0, 0.018 * S]
  ], lodSeg(12, 8));
  const acornMesh = makeMesh('tension_acorn_nut', acornGeo, matBrass);
  acornMesh.rotation.z = Math.PI * 0.5;
  acornMesh.position.set(-L.lugOffsetX - 0.008 * S, L.lugScrewY, 0);
  animGroup.add(acornMesh);
  acornGeo.dispose();

  // Hanging Stitch-Marker Charm (Localized Emissive Focal Accent <= 10%)
  const markerRingGeo = new THREE.TorusGeometry(0.011 * S, 0.0022 * S, 8, 16);
  const markerRing = makeMesh('stitch_marker_ring', markerRingGeo, matBrass);
  markerRing.position.set(-L.lugOffsetX * 0.25, L.lugScrewY - 0.012 * S, 0.012 * S);
  markerRing.rotation.y = 0.35;
  animGroup.add(markerRing);
  markerRingGeo.dispose();

  const markerGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.012 * S, 0)));
  const markerGem = markNamedPart(makeMesh('stitch_marker_gem', markerGemGeo, matGem, false));
  markerGem.position.set(-L.lugOffsetX * 0.25, L.lugScrewY - 0.028 * S, 0.014 * S);
  markerGem.scale.set(0.85, 1.25, 0.85);
  animGroup.add(markerGem);
  markerGemGeo.dispose();

  // 7. Hero Steel Embroidery Needle & Flowing 3D Silk Thread
  const needleLen = 0.125 * S;
  const rNeedle = 0.0030 * S;
  const needleGeo = makeLatheProfile([
    [0, 0],
    [rNeedle * 0.35, needleLen * 0.18],
    [rNeedle, needleLen * 0.45],
    [rNeedle * 1.15, needleLen * 0.88],
    [rNeedle * 0.85, needleLen],
    [0, needleLen]
  ], lodSeg(10, 8));
  const needleMesh = markNamedPart(makeMesh('embroidery_needle', needleGeo, matSteel));
  const needleTipPos = [L.rFabric * 0.28, L.hoopCenterY + L.rFabric * 0.18, L.fabricDepth * 0.5 - 0.006 * S];
  needleMesh.position.set(needleTipPos[0], needleTipPos[1], needleTipPos[2]);
  needleMesh.rotation.set(0.72, 0.15, -0.58);
  animGroup.add(needleMesh);
  needleGeo.dispose();

  const threadPts = [
    [needleTipPos[0] + 0.056 * S, needleTipPos[1] + 0.068 * S, needleTipPos[2] + 0.072 * S],
    [needleTipPos[0] + 0.095 * S, needleTipPos[1] + 0.042 * S, L.hoopDepth * 0.5 + 0.036 * S],
    [L.rOuter * 0.82, L.hoopCenterY - L.rOuter * 0.18, L.hoopDepth * 0.5 + 0.018 * S],
    [L.rOuter * 0.62, L.hoopCenterY - L.rOuter * 0.56, L.hoopDepth * 0.5 - 0.002 * S]
  ];
  const threadGeo = makeTaperedTube(threadPts, 0.0026 * S, lodSeg(18, 12), 6, { capEnds: true });
  const threadMesh = markNamedPart(makeMesh('needle_thread_trail', threadGeo, matThreadMain));
  animGroup.add(threadMesh);
  threadGeo.dispose();

  // 8. Optional Structure Knob 1: Artisan Wooden Tabletop Cradle Stand
  if (hasStand) {
    const standW = L.rOuter * 1.18;
    const standD = 0.145 * S;
    const baseGeo = bakeConvexEdgeHighlight(makeRoundedBox(standW, L.standBaseH, standD, 0.008 * S, 2, 2.4, 0.94));
    const standBase = markNamedPart(makeMesh('stand_base', baseGeo, matStandWood));
    standBase.position.set(0, L.standBaseH * 0.5, 0);
    animGroup.add(standBase);
    baseGeo.dispose();

    // Front and rear cradle lip rails hugging the lower rim of the hoop
    const lipW = L.rOuter * 0.72;
    const lipH = 0.036 * S;
    const lipD = 0.018 * S;
    const lipGeo = bakeConvexEdgeHighlight(makeRoundedBox(lipW, lipH, lipD, 0.005 * S, 2, 2.4));
    const pinGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);
    for (const sz of [-1, 1]) {
      const zTag = sz > 0 ? 'front' : 'back';
      const lip = makeMesh(`stand_cradle_${zTag}`, lipGeo, matStandWood);
      lip.position.set(0, L.standBaseH + lipH * 0.42, sz * (L.hoopDepth * 0.5 + lipD * 0.48));
      animGroup.add(lip);

      for (const sx of [-1, 1]) {
        const pin = makeMesh(`stand_pin_${zTag}_${sx > 0 ? 'l' : 'r'}`, pinGeo, matBrass);
        pin.position.set(sx * lipW * 0.34, L.standBaseH + lipH * 0.45, sz * (L.hoopDepth * 0.5 + lipD * 0.95));
        animGroup.add(pin);
      }
    }
    lipGeo.dispose();
    pinGeo.dispose();

    // Twin angled side cheek supports cradling the hoop curve
    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.068 * S, 0.062 * S, 0.006 * S, 2, 2.4, 0.85));
    for (const sx of [-1, 1]) {
      const cheek = makeMesh(`stand_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matStandWood);
      cheek.position.set(sx * L.rOuter * 0.44, L.standBaseH + 0.024 * S, 0);
      cheek.rotation.z = sx * -0.26;
      animGroup.add(cheek);
    }
    cheekGeo.dispose();

    // Rear angled brass-pinned easel buttress for back-3/4 silhouette
    const buttress = makeStrutBetween(
      'stand_rear_strut',
      [0, L.standBaseH * 0.7, -standD * 0.40],
      [0, L.hoopCenterY - L.rOuter * 0.36, -L.hoopDepth * 0.5 + 0.004 * S],
      [0.011 * S, 0.008 * S],
      matStandWood,
      { embed: 0.010 * S, radialSeg: 8, parent: animGroup }
    );
    markNamedPart(buttress);
  }

  // 9. Optional Structure Knob 2: Sum-of-Radii Spaced Sewing Kit (Pincushion + Turned Thread Spools)
  if (hasSewingKit) {
    // Velvet Pincushion on +X side
    const cupH = 0.022 * S;
    const cupGeo = makeLatheProfile([
      [0, 0],
      [L.rCushion * 0.76, 0],
      [L.rCushion * 0.92, cupH * 0.55],
      [L.rCushion * 0.96, cupH],
      [0, cupH]
    ], lodSeg(18, 12));
    const cupMesh = markNamedPart(makeMesh('pincushion_cup', cupGeo, matStandWood));
    cupMesh.position.set(L.kitRightX, 0, 0.034 * S);
    animGroup.add(cupMesh);
    cupGeo.dispose();

    const puffGeo = makeSmoothBlob(L.rCushion, {
      wSeg: 14, hSeg: 10, amp: 0.05, freq: 5.0, scaleX: 1.0, scaleY: 0.68, scaleZ: 1.0, seed: 11
    });
    const puffMesh = markNamedPart(makeMesh('pincushion_velvet', puffGeo, matCushion));
    puffMesh.position.set(L.kitRightX, cupH + L.rCushion * 0.42, 0.034 * S);
    animGroup.add(puffMesh);
    puffGeo.dispose();

    const pinHeadGeo = new THREE.SphereGeometry(0.0075 * S, 10, 8);
    const pinSpecs = [
      [1, 0.018 * S, 0.044 * S, 0.012 * S, matPearl],
      [2, -0.022 * S, 0.042 * S, 0.008 * S, matPearl],
      [3, 0.002 * S, 0.048 * S, -0.018 * S, matGem]
    ];
    for (const [idx, dx, dy, dz, headMat] of pinSpecs) {
      const pBase = [L.kitRightX + dx * 0.35, cupH + L.rCushion * 0.52, 0.034 * S + dz * 0.35];
      const pHead = [L.kitRightX + dx, cupH + L.rCushion * 0.52 + dy, 0.034 * S + dz];
      makeStrutBetween(`sewing_pin_shaft_${idx}`, pBase, pHead, 0.0018 * S, matSteel, {
        embed: 0.006 * S, radialSeg: 6, parent: animGroup
      });
      const head = makeMesh(`sewing_pin_head_${idx}`, pinHeadGeo, headMat, idx !== 3);
      head.position.set(pHead[0], pHead[1], pHead[2]);
      animGroup.add(head);
    }
    pinHeadGeo.dispose();

    // Two Turned Wooden Thread Spools on -X side (sum-of-radii spaced)
    const spoolH = 0.068 * S;
    const spoolWoodGeo = makeLatheProfile([
      [0, 0],
      [L.rSpool, 0],
      [L.rSpool, 0.010 * S],
      [L.rSpool * 0.52, 0.014 * S],
      [L.rSpool * 0.52, spoolH - 0.014 * S],
      [L.rSpool, spoolH - 0.010 * S],
      [L.rSpool, spoolH],
      [0, spoolH]
    ], lodSeg(16, 10));
    const spoolFlossGeo = makeLatheProfile([
      [0, 0.012 * S],
      [L.rSpool * 0.86, 0.012 * S],
      [L.rSpool * 0.90, spoolH * 0.5],
      [L.rSpool * 0.86, spoolH - 0.012 * S],
      [0, spoolH - 0.012 * S]
    ], lodSeg(16, 10));

    const spoolPlacements = [
      [1, L.kitLeftX, 0.036 * S, matThreadMain],
      [2, L.kitLeftX - 0.052 * S, -0.026 * S, matThreadAccent]
    ];
    for (const [sIdx, sx, sz, flossMat] of spoolPlacements) {
      const sWood = markNamedPart(makeMesh(`thread_spool_wood_${sIdx}`, spoolWoodGeo, matWoodInner));
      sWood.position.set(sx, 0, sz);
      animGroup.add(sWood);

      const sFloss = makeMesh(`thread_spool_floss_${sIdx}`, spoolFlossGeo, flossMat);
      sFloss.position.set(sx, 0, sz);
      animGroup.add(sFloss);
    }
    spoolWoodGeo.dispose();
    spoolFlossGeo.dispose();
  }

  addSocket('top_stack', animGroup, [0, L.lugScrewY + 0.022 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('wall_mount', animGroup, [0, L.hoopCenterY + L.rOuter * 0.72, -L.hoopDepth * 0.5], [0, Math.PI, 0], {
    accepts: ['prop_small']
  });
  addAutoCollider(animGroup, {
    name: 'col_embroidery_hoop',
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