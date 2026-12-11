// Asset: rope_deadeye | Pack: fishing_cozy | OpenPoly3D V1.0 Recipe
// Blueprint: Paired nautical wooden 3-hole deadeye rigging assembly on bolted timber channel plinth
// with iron chainplate, reeved 3-strand hemp lanyard, deck rope coil, and optional brass marker lantern.

export const meta = {
  id: 'rope_deadeye',
  name: 'Nautical Rope Deadeye',
  pack: 'fishing_cozy',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.52,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'nautical_rigging', 'customizable_colorway', 'night_lantern'],
  sceneTags: ['nautical', 'maritime', 'ship', 'rigging', 'rope', 'deadeye', 'dock', 'prop', 'wood'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    shroud_top: 'Top shroud eye splice for connecting standing rigging lines or mast stays',
    top_stack: 'Timber deck plinth cleat zone for attaching small nautical props or coils',
    lantern_hook: 'Side brass bracket hook for hanging small ship lanterns or rigging tags'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'weathered_oak',
      options: ['weathered_oak', 'gilded_galleon', 'ironbound_whaler']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    lanyardSpan: {
      type: 'number',
      group: 'proportion',
      default: 0.36,
      min: 0.24,
      max: 0.52,
      step: 0.04
    },
    hasUpperPair: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasDeckLantern: {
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Weathered Oak Deadeye Pair',
      values: { colorway: 'weathered_oak', accentColor: '', lanyardSpan: 0.36, hasUpperPair: true, hasDeckLantern: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Single Deck Block',
      values: { colorway: 'ironbound_whaler', accentColor: '', lanyardSpan: 0.24, hasUpperPair: false, hasDeckLantern: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Galleon Shroud Assembly',
      values: { colorway: 'gilded_galleon', accentColor: '', lanyardSpan: 0.52, hasUpperPair: true, hasDeckLantern: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Watch Deck Rigging',
      values: { colorway: 'ironbound_whaler', accentColor: '#FF9E2C', lanyardSpan: 0.40, hasUpperPair: true, hasDeckLantern: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tall Gilded Pair (No Lantern)',
      values: { colorway: 'gilded_galleon', accentColor: '#00E5FF', lanyardSpan: 0.32, hasUpperPair: true, hasDeckLantern: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wooden_belaying_pin_rack',
    'coiled_mooring_rope',
    'brass_ship_cleat',
    'dockside_rigging_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeTaperedTube, makeLatheProfile,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['weathered_oak', 'gilded_galleon', 'ironbound_whaler'], 'weathered_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const lanyardSpan = clamp(options.lanyardSpan, 0.24, 0.52, 0.36);
  const hasUpperPair = options.hasUpperPair !== undefined ? Boolean(options.hasUpperPair) : true;
  const hasDeckLantern = options.hasDeckLantern !== undefined ? Boolean(options.hasDeckLantern) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, lanyardSpan, hasUpperPair, hasDeckLantern, nightMode, scale: scaleVal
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
    weathered_oak:    { wood: '#8E623A', deadeye: '#6E4524', rope: '#C8A977', leather: '#5A3820', iron: '#3C434D', brass: '#D4A24C', glow: '#FF9E2C' },
    gilded_galleon:   { wood: '#744225', deadeye: '#562D18', rope: '#D8BE8C', leather: '#4B2B18', iron: '#323842', brass: '#E8B84B', glow: '#FFB84D' },
    ironbound_whaler: { wood: '#5D4B3C', deadeye: '#44352A', rope: '#B59B72', leather: '#3B2C22', iron: '#2D343E', brass: '#B69358', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.weathered_oak;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const footH = 0.036 * S;
  const plinthW = 0.78 * S;
  const plinthH = 0.14 * S;
  const plinthD = 0.34 * S;
  const plinthTopY = footH + plinthH - 0.004 * S;

  const rDisc = 0.145 * S;
  const discThick = 0.068 * S;
  const discBevel = 0.011 * S;
  const rHoleRing = rDisc * 0.44;
  const rHole = rDisc * 0.175;
  const rStrop = 0.019 * S;
  const rRope = 0.0145 * S;
  const rShroud = 0.021 * S;

  const lowerCenterY = plinthTopY + 0.068 * S + rDisc;
  const upperCenterY = lowerCenterY + rDisc * 2.0 + lanyardSpan * 0.52 * S;
  const shroudNeckY = (hasUpperPair ? upperCenterY : lowerCenterY) + rDisc + 0.055 * S;
  const shroudTopY = shroudNeckY + (hasUpperPair ? 0.16 * S : 0.095 * S);

  const postX = plinthW * 0.36;
  const postH = 0.34 * S;
  const coilX = -plinthW * 0.33;

  const L = strictLayout({
    S, footH, plinthW, plinthH, plinthD, plinthTopY,
    rDisc, discThick, discBevel, rHoleRing, rHole, rStrop, rRope, rShroud,
    lowerCenterY, upperCenterY, shroudNeckY, shroudTopY,
    postX, postH, coilX,
    smoothness: roleProfile.smoothness || 2.35
  });

  const matTimber = makeMat('mat_channel_timber', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02, microKind: 'wood', weathering: 'subtle'
  });
  const matDeadeye = makeMat('mat_deadeye_wood', 'wood_natural', {
    color: pal.deadeye, roughness: 0.68, metalness: 0.03, microKind: 'wood', weathering: 'subtle'
  });
  const matRope = makeMat('mat_hemp_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.88, metalness: 0.01, microKind: 'woven_basket'
  });
  const matLeather = makeMat('mat_seizing_leather', 'secondary_trim', {
    color: pal.leather, roughness: 0.64, metalness: 0.03, microKind: 'leather'
  });
  const matIron = makeMat('mat_chainplate_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_nautical_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#D8F0FA', roughness: 0.10, metalness: 0.10,
    transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_lantern_core', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.weathered_oak;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_channel_timber) matByName.mat_channel_timber.color.set(p.wood);
    if (matByName.mat_deadeye_wood) matByName.mat_deadeye_wood.color.set(p.deadeye);
    if (matByName.mat_hemp_rope) matByName.mat_hemp_rope.color.set(p.rope);
    if (matByName.mat_seizing_leather) matByName.mat_seizing_leather.color.set(p.leather);
    if (matByName.mat_chainplate_iron) matByName.mat_chainplate_iron.color.set(p.iron);
    if (matByName.mat_nautical_brass) matByName.mat_nautical_brass.color.set(p.brass);
    if (matByName.mat_lantern_core) {
      matByName.mat_lantern_core.color.set(gHex);
      setDayEmissive(matByName.mat_lantern_core, gHex, 0.16);
      setNightEmissive(matByName.mat_lantern_core, gHex, 1.45);
    }
  });

  // 1. Timber Channel Plinth & Bolted Iron End Straps
  const plinthGeo = makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.018 * S, 2, L.smoothness, 0.96);
  const plinthMesh = markNamedPart(makeMesh('channel_plinth', plinthGeo, matTimber));
  plinthMesh.position.set(0, L.footH - 0.004 * S + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, L.footH, L.plinthD * 0.92, 0.010 * S, 2, 2.4));
  const endBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, L.plinthH + 0.012 * S, L.plinthD + 0.014 * S, 0.008 * S, 1, 2.6));
  const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);

  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const foot = makeMesh(`plinth_foot_${sideTag}`, footGeo, matIron);
    foot.position.set(sx * (L.plinthW * 0.36), L.footH * 0.5, 0);
    animGroup.add(foot);

    const band = makeMesh(`plinth_band_${sideTag}`, endBandGeo, matIron);
    band.position.set(sx * (L.plinthW * 0.455), L.footH - 0.004 * S + L.plinthH * 0.5, 0);
    animGroup.add(band);

    for (const sz of [-1, 1]) {
      for (const ry of [0.28, 0.72]) {
        const rivet = makeMesh(`plinth_rivet_${sideTag}_${sz > 0 ? 'f' : 'b'}_${ry > 0.5 ? 't' : 'b'}`, rivetGeo, matBrass);
        rivet.position.set(
          sx * (L.plinthW * 0.455),
          L.footH - 0.004 * S + L.plinthH * ry,
          sz * (L.plinthD * 0.5 + 0.008 * S)
        );
        animGroup.add(rivet);
      }
    }
  }
  footGeo.dispose();
  endBandGeo.dispose();

  // Maritime Stamped Brass Plaque Decal on unobstructed -X front face of plinth
  const matPlaqueDecal = makeCanvasDecal('mat_rigging_plaque', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2714';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = '#E8B84B';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(20, 20, w - 40, h - 40);
    ctx2d.fillStyle = '#E8B84B';
    ctx2d.font = 'bold 28px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SHROUD NO. 4', w * 0.5, h * 0.38, w - 56);
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillStyle = '#C8A977';
    ctx2d.fillText('DEADEYE RIG', w * 0.5, h * 0.68, w - 56);
  }, { width: 256, height: 128, roughness: 0.30, metalness: 0.35 });
  mountSurfaceDecal('plinth_front_plaque', plinthMesh, matPlaqueDecal, [0.19 * S, 0.075 * S], {
    face: '+z',
    offsetUV: [-0.20 * S, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 2. Forged Iron Chainplate & Yoke Assembly (Front & Back Symmetrical)
  const strapH = L.plinthH + 0.072 * S;
  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, strapH, 0.018 * S, 0.005 * S, 1, 2.8));
  const boltGeo = new THREE.CylinderGeometry(0.013 * S, 0.013 * S, 0.016 * S, 6);
  boltGeo.rotateX(Math.PI / 2);

  for (const sz of [-1, 1]) {
    const fTag = sz > 0 ? 'front' : 'back';
    const strap = markNamedPart(makeMesh(`chainplate_strap_${fTag}`, strapGeo, matIron));
    strap.position.set(0, L.footH + strapH * 0.5 - 0.004 * S, sz * (L.plinthD * 0.5 + 0.007 * S));
    animGroup.add(strap);

    for (const [bi, by] of [0.06, 0.115].entries()) {
      const bolt = makeMesh(`chainplate_bolt_${fTag}_${bi + 1}`, boltGeo, matBrass);
      bolt.position.set(0, L.footH + by * S, sz * (L.plinthD * 0.5 + 0.017 * S));
      animGroup.add(bolt);
    }
  }
  strapGeo.dispose();
  boltGeo.dispose();

  const yokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.076 * S, 0.088 * S, 0.064 * S, 0.010 * S, 2, 2.5));
  const yokeMesh = markNamedPart(makeMesh('chainplate_yoke', yokeGeo, matIron));
  yokeMesh.position.set(0, L.plinthTopY + 0.036 * S, 0);
  animGroup.add(yokeMesh);
  yokeGeo.dispose();

  const yokePinGeo = new THREE.CylinderGeometry(0.014 * S, 0.014 * S, 0.094 * S, 8);
  yokePinGeo.rotateZ(Math.PI / 2);
  const yokePin = makeMesh('chainplate_pin', yokePinGeo, matBrass);
  yokePin.position.set(0, L.plinthTopY + 0.044 * S, 0);
  animGroup.add(yokePin);
  yokePinGeo.dispose();

  // Helper geometry data for 3-hole deadeye discs
  const outerSegs = lodSeg(32, 20);
  const holeSegs = lodSeg(16, 12);
  const outerPts = [];
  for (let i = 0; i < outerSegs; i++) {
    const a = (i / outerSegs) * Math.PI * 2;
    outerPts.push([Math.cos(a) * L.rDisc, Math.sin(a) * L.rDisc]);
  }

  const lowerHoleAngles = [-Math.PI * 0.5, Math.PI / 6, (5 * Math.PI) / 6];
  const upperHoleAngles = [Math.PI * 0.5, -Math.PI / 6, (-5 * Math.PI) / 6];

  const makeHolePolys = (angles) => angles.map((ang) => {
    const cx = Math.cos(ang) * L.rHoleRing;
    const cy = Math.sin(ang) * L.rHoleRing;
    const poly = [];
    for (let i = 0; i < holeSegs; i++) {
      const a = -(i / holeSegs) * Math.PI * 2;
      poly.push([cx + Math.cos(a) * L.rHole, cy + Math.sin(a) * L.rHole]);
    }
    return poly;
  });

  const eyeletGeo = new THREE.TorusGeometry(L.rHole + 0.002 * S, 0.0075 * S, 8, lodSeg(18, 12));

  // 3. Lower Deadeye Disc (3 true lanyard holes + brass front/back eyelets + iron strop)
  const lowerDiscGeo = makeBeveledExtrude(outerPts, L.discThick, L.discBevel, {
    axis: 'z',
    bevelSegments: 2,
    holes: makeHolePolys(lowerHoleAngles)
  });
  const lowerDiscMesh = markNamedPart(makeMesh('deadeye_lower_disc', lowerDiscGeo, matDeadeye));
  lowerDiscMesh.position.set(0, L.lowerCenterY, 0);
  animGroup.add(lowerDiscMesh);
  lowerDiscGeo.dispose();

  const lowerStropGeo = new THREE.TorusGeometry(L.rDisc + L.rStrop * 0.55, L.rStrop, 10, lodSeg(28, 18));
  const lowerStropMesh = markNamedPart(makeMesh('deadeye_lower_strop', lowerStropGeo, matIron));
  lowerStropMesh.position.set(0, L.lowerCenterY, 0);
  animGroup.add(lowerStropMesh);
  lowerStropGeo.dispose();

  for (const [hi, ang] of lowerHoleAngles.entries()) {
    const hx = Math.cos(ang) * L.rHoleRing;
    const hy = L.lowerCenterY + Math.sin(ang) * L.rHoleRing;
    for (const sz of [-1, 1]) {
      const eye = makeMesh(`lower_eyelet_${hi + 1}_${sz > 0 ? 'f' : 'b'}`, eyeletGeo, matBrass);
      eye.position.set(hx, hy, sz * (L.discThick * 0.5 + 0.004 * S));
      animGroup.add(eye);
    }
  }

  // 4. Upper Deadeye Pair, Shroud Strop, Seizings & Reeved 3-Strand Lanyard
  if (hasUpperPair) {
    const upperDiscGeo = makeBeveledExtrude(outerPts, L.discThick, L.discBevel, {
      axis: 'z',
      bevelSegments: 2,
      holes: makeHolePolys(upperHoleAngles)
    });
    const upperDiscMesh = markNamedPart(makeMesh('deadeye_upper_disc', upperDiscGeo, matDeadeye));
    upperDiscMesh.position.set(0, L.upperCenterY, 0);
    animGroup.add(upperDiscMesh);
    upperDiscGeo.dispose();

    for (const [hi, ang] of upperHoleAngles.entries()) {
      const hx = Math.cos(ang) * L.rHoleRing;
      const hy = L.upperCenterY + Math.sin(ang) * L.rHoleRing;
      for (const sz of [-1, 1]) {
        const eye = makeMesh(`upper_eyelet_${hi + 1}_${sz > 0 ? 'f' : 'b'}`, eyeletGeo, matBrass);
        eye.position.set(hx, hy, sz * (L.discThick * 0.5 + 0.004 * S));
        animGroup.add(eye);
      }
    }

    // Heavy hemp rope strop wrapping upper deadeye groove and pinching at shroud neck
    const stropPts = [];
    const rStropPath = L.rDisc + L.rShroud * 0.52;
    stropPts.push([-0.020 * S, L.shroudNeckY + 0.06 * S, 0]);
    stropPts.push([-0.032 * S, L.shroudNeckY, 0]);
    for (let i = 0; i <= 16; i++) {
      const a = Math.PI * 0.62 + (i / 16) * (Math.PI * 1.76);
      stropPts.push([Math.cos(a) * rStropPath, L.upperCenterY + Math.sin(a) * rStropPath, 0]);
    }
    stropPts.push([0.032 * S, L.shroudNeckY, 0]);
    stropPts.push([0.020 * S, L.shroudNeckY + 0.06 * S, 0]);

    const upperStropGeo = makeTaperedTube(stropPts, L.rShroud, lodSeg(34, 22), lodSeg(10, 8), {
      profile: 'round', capEnds: true
    });
    const upperStropMesh = markNamedPart(makeMesh('shroud_rope_strop', upperStropGeo, matRope));
    animGroup.add(upperStropMesh);
    upperStropGeo.dispose();

    // Leather chafing sleeve + 3 stacked seizing wraps at pinched throat
    const chafeGeo = new THREE.CylinderGeometry(0.034 * S, 0.042 * S, 0.072 * S, 12);
    const chafeMesh = makeMesh('shroud_leather_chafe', chafeGeo, matLeather);
    chafeMesh.position.set(0, L.shroudNeckY + 0.022 * S, 0);
    animGroup.add(chafeMesh);
    chafeGeo.dispose();

    const seizingGeo = new THREE.TorusGeometry(0.039 * S, 0.0085 * S, 8, 16);
    seizingGeo.rotateX(Math.PI / 2);
    for (const [si, sy] of [0.0, 0.022, 0.044].entries()) {
      const seiz = makeMesh(`shroud_seizing_${si + 1}`, seizingGeo, matLeather);
      seiz.position.set(0, L.shroudNeckY + sy * S, 0);
      animGroup.add(seiz);
    }
    seizingGeo.dispose();

    // Standing shroud stub + top eye-splice loop
    const stubGeo = makeTaperedTube(
      [[0, L.shroudNeckY + 0.03 * S, 0], [0, L.shroudTopY - 0.025 * S, 0]],
      [L.rShroud * 1.15, L.rShroud * 0.95], 8, 10, { capEnds: true }
    );
    const stubMesh = markNamedPart(makeMesh('standing_shroud_stub', stubGeo, matRope));
    animGroup.add(stubMesh);
    stubGeo.dispose();

    const topCapGeo = new THREE.TorusGeometry(0.036 * S, 0.011 * S, 8, 18);
    const topCapMesh = makeMesh('shroud_eye_splice', topCapGeo, matBrass);
    topCapMesh.position.set(0, L.shroudTopY + 0.015 * S, 0);
    animGroup.add(topCapMesh);
    topCapGeo.dispose();

    // Reeved 3-Strand Rope Lanyards connecting lower and upper deadeye holes
    const lPts = lowerHoleAngles.map((a) => [Math.cos(a) * L.rHoleRing, L.lowerCenterY + Math.sin(a) * L.rHoleRing]);
    const uPts = upperHoleAngles.map((a) => [Math.cos(a) * L.rHoleRing, L.upperCenterY + Math.sin(a) * L.rHoleRing]);
    const zClear = L.discThick * 0.5 + L.rRope * 0.85;

    const strandPairs = [
      { id: 'left',   a: lPts[2], b: uPts[2], zA: -zClear, zB: zClear },
      { id: 'center', a: lPts[0], b: uPts[0], zA: zClear,  zB: -zClear },
      { id: 'right',  a: lPts[1], b: uPts[1], zA: -zClear, zB: zClear }
    ];

    for (const sp of strandPairs) {
      const midX = (sp.a[0] + sp.b[0]) * 0.5;
      const midY = (sp.a[1] + sp.b[1]) * 0.5;
      const pts = [
        [sp.a[0], sp.a[1], sp.zA * 1.05],
        [sp.a[0], sp.a[1], 0],
        [sp.a[0] * 0.96, sp.a[1] + (midY - sp.a[1]) * 0.45, -sp.zA * 0.55],
        [midX, midY, (sp.zA + sp.zB) * 0.15],
        [sp.b[0] * 0.96, sp.b[1] - (sp.b[1] - midY) * 0.45, -sp.zB * 0.55],
        [sp.b[0], sp.b[1], 0],
        [sp.b[0], sp.b[1], sp.zB * 1.05]
      ];
      const strandGeo = makeTaperedTube(pts, L.rRope, lodSeg(20, 14), lodSeg(8, 6), { capEnds: true });
      const strandMesh = markNamedPart(makeMesh(`lanyard_strand_${sp.id}`, strandGeo, matRope));
      animGroup.add(strandMesh);
      strandGeo.dispose();
    }

    // Diagonal back/front reeving crossovers between holes
    const crossA = makeTaperedTube([
      [uPts[2][0], uPts[2][1], zClear],
      [(uPts[2][0] + lPts[0][0]) * 0.5 - 0.01 * S, (uPts[2][1] + lPts[0][1]) * 0.5, zClear * 1.15],
      [lPts[0][0], lPts[0][1], zClear]
    ], L.rRope * 0.94, 14, 8, { capEnds: true });
    animGroup.add(makeMesh('lanyard_cross_front', crossA, matRope));
    crossA.dispose();

    const crossB = makeTaperedTube([
      [uPts[0][0], uPts[0][1], -zClear],
      [(uPts[0][0] + lPts[1][0]) * 0.5 + 0.01 * S, (uPts[0][1] + lPts[1][1]) * 0.5, -zClear * 1.15],
      [lPts[1][0], lPts[1][1], -zClear]
    ], L.rRope * 0.94, 14, 8, { capEnds: true });
    animGroup.add(makeMesh('lanyard_cross_back', crossB, matRope));
    crossB.dispose();

    // Matthew Walker stopper knot on rear-left lower hole
    const knotGeo = new THREE.TorusKnotGeometry(0.020 * S, 0.0085 * S, 28, 6, 2, 3);
    const knotMesh = markNamedPart(makeMesh('lanyard_stopper_knot', knotGeo, matRope));
    knotMesh.position.set(lPts[2][0], lPts[2][1], -zClear - 0.006 * S);
    animGroup.add(knotMesh);
    knotGeo.dispose();

    // Bitter end hitch running from right-upper hole up to shroud seizing
    const hitchGeo = makeTaperedTube([
      [uPts[1][0], uPts[1][1], zClear],
      [L.rDisc * 0.72, L.upperCenterY + L.rDisc * 0.45, zClear * 0.85],
      [0.044 * S, L.shroudNeckY + 0.015 * S, 0.026 * S],
      [0, L.shroudNeckY + 0.025 * S, 0.036 * S]
    ], L.rRope * 0.92, 16, 8, { capEnds: true });
    animGroup.add(makeMesh('lanyard_bitter_hitch', hitchGeo, matRope));
    hitchGeo.dispose();
  } else {
    // Single-deadeye compact rigging mode: top shackle ring + short reeved tail through lower holes
    const shackleGeo = new THREE.TorusGeometry(0.046 * S, 0.012 * S, 8, 18);
    const shackleMesh = markNamedPart(makeMesh('single_top_shackle', shackleGeo, matIron));
    shackleMesh.position.set(0, L.lowerCenterY + L.rDisc + 0.042 * S, 0);
    animGroup.add(shackleMesh);
    shackleGeo.dispose();

    const lPts = lowerHoleAngles.map((a) => [Math.cos(a) * L.rHoleRing, L.lowerCenterY + Math.sin(a) * L.rHoleRing]);
    const zClear = L.discThick * 0.5 + L.rRope * 0.85;
    const loopPts = [
      [lPts[2][0], lPts[2][1], -zClear],
      [lPts[2][0], lPts[2][1], zClear],
      [lPts[1][0], lPts[1][1], zClear * 1.08],
      [lPts[1][0], lPts[1][1], -zClear],
      [lPts[0][0], lPts[0][1], -zClear * 1.08],
      [lPts[0][0], lPts[0][1], zClear],
      [L.coilX + 0.05 * S, L.plinthTopY + L.rRope * 1.4, 0.04 * S]
    ];
    const singleTailGeo = makeTaperedTube(loopPts, L.rRope, 24, 8, { capEnds: true });
    animGroup.add(markNamedPart(makeMesh('single_lanyard_tail', singleTailGeo, matRope)));
    singleTailGeo.dispose();

    const knotGeo = new THREE.TorusKnotGeometry(0.020 * S, 0.0085 * S, 28, 6, 2, 3);
    const knotMesh = makeMesh('single_stopper_knot', knotGeo, matRope);
    knotMesh.position.set(lPts[2][0], lPts[2][1], -zClear - 0.006 * S);
    animGroup.add(knotMesh);
    knotGeo.dispose();
  }
  eyeletGeo.dispose();

  // 5. Coiled Spare Lanyard Rope on -X Side of Timber Plinth (Always Present for Asymmetry)
  const coilPts = [];
  const coilTurns = 3.2;
  const coilSteps = lodSeg(40, 26);
  for (let i = 0; i <= coilSteps; i++) {
    const t = i / coilSteps;
    const ang = t * Math.PI * 2 * coilTurns;
    const rad = (0.026 + t * 0.058) * S;
    const yLift = L.plinthTopY + L.rRope * 0.85 + Math.sin(t * Math.PI) * 0.004 * S;
    coilPts.push([L.coilX + Math.cos(ang) * rad, yLift, Math.sin(ang) * rad]);
  }
  const coilGeo = makeTaperedTube(coilPts, L.rRope * 0.92, coilSteps, 8, { capEnds: true });
  const coilMesh = markNamedPart(makeMesh('deck_rope_coil', coilGeo, matRope));
  animGroup.add(coilMesh);
  coilGeo.dispose();

  // 6. Optional Side Bollard Post, Brass Cleat & Hanging Maritime Marker Lantern (+X Side)
  const lanternHookPos = [L.postX - 0.065 * S, L.plinthTopY + L.postH - 0.015 * S, 0];
  if (hasDeckLantern) {
    const postGeo = makeRoundedBox(0.072 * S, L.postH, 0.072 * S, 0.012 * S, 2, 2.4, 0.92);
    const postMesh = markNamedPart(makeMesh('lantern_bollard_post', postGeo, matTimber));
    postMesh.position.set(L.postX, L.plinthTopY + L.postH * 0.5 - 0.010 * S, 0);
    postMesh.rotation.z = (rand() - 0.5) * 0.03;
    animGroup.add(postMesh);
    postGeo.dispose();

    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.084 * S, 0.024 * S, 0.084 * S, 0.006 * S, 1, 2.6));
    const capMesh = makeMesh('lantern_post_cap', capGeo, matBrass);
    capMesh.position.set(L.postX, L.plinthTopY + L.postH - 0.004 * S, 0);
    animGroup.add(capMesh);
    capGeo.dispose();

    // Curved forged-iron hanging arm bridging post to lantern ring
    const armPts = [
      [L.postX - 0.01 * S, L.plinthTopY + L.postH - 0.045 * S, 0],
      [L.postX - 0.055 * S, L.plinthTopY + L.postH + 0.012 * S, 0],
      [L.postX - 0.095 * S, L.plinthTopY + L.postH + 0.005 * S, 0],
      [L.postX - 0.105 * S, L.plinthTopY + L.postH - 0.024 * S, 0]
    ];
    const armGeo = makeTaperedTube(armPts, 0.0085 * S, 14, 8, { capEnds: true });
    animGroup.add(markNamedPart(makeMesh('lantern_iron_arm', armGeo, matIron)));
    armGeo.dispose();

    const lx = L.postX - 0.105 * S;
    const lTopY = L.plinthTopY + L.postH - 0.038 * S;
    const lBodyH = 0.108 * S;
    const lMidY = lTopY - 0.034 * S - lBodyH * 0.5;
    const lBotY = lMidY - lBodyH * 0.5;
    const rLantern = 0.044 * S;

    const ringGeo = new THREE.TorusGeometry(0.014 * S, 0.0045 * S, 6, 12);
    const ringMesh = makeMesh('lantern_hang_ring', ringGeo, matBrass);
    ringMesh.position.set(lx, lTopY + 0.004 * S, 0);
    animGroup.add(ringMesh);
    ringGeo.dispose();

    const hoodGeo = makeLatheProfile([
      [0, 0.034 * S], [0.016 * S, 0.028 * S], [rLantern * 1.12, 0.004 * S], [rLantern * 1.12, 0], [0, 0]
    ], 14);
    const hoodMesh = markNamedPart(makeMesh('lantern_brass_hood', hoodGeo, matBrass));
    hoodMesh.position.set(lx, lTopY - 0.034 * S, 0);
    animGroup.add(hoodMesh);
    hoodGeo.dispose();

    const dishGeo = makeLatheProfile([
      [0, 0], [rLantern * 1.05, 0], [rLantern * 0.85, -0.022 * S], [0, -0.026 * S]
    ], 14);
    const dishMesh = makeMesh('lantern_brass_base', dishGeo, matBrass);
    dishMesh.position.set(lx, lBotY, 0);
    animGroup.add(dishMesh);
    dishGeo.dispose();

    const glassGeo = makeLatheProfile([
      [0, lBodyH * 0.5], [rLantern * 0.86, lBodyH * 0.46], [rLantern * 0.96, 0], [rLantern * 0.82, -lBodyH * 0.46], [0, -lBodyH * 0.5]
    ], 14);
    const glassMesh = markNamedPart(makeMesh('lantern_glass_globe', glassGeo, matGlass, false));
    glassMesh.position.set(lx, lMidY, 0);
    animGroup.add(glassMesh);
    glassGeo.dispose();

    const coreGeo = new THREE.OctahedronGeometry(0.022 * S, 1);
    const coreMesh = markNamedPart(makeMesh('lantern_glow_core', coreGeo, matGlow, false));
    coreMesh.position.set(lx, lMidY, 0);
    animGroup.add(coreMesh);
    coreGeo.dispose();

    for (let ci = 0; ci < 4; ci++) {
      const ca = (ci / 4) * Math.PI * 2 + Math.PI * 0.25;
      const cx = lx + Math.cos(ca) * rLantern * 1.02;
      const cz = Math.sin(ca) * rLantern * 1.02;
      makeStrutBetween(
        `lantern_cage_bar_${ci + 1}`,
        [cx, lTopY - 0.030 * S, cz],
        [cx, lBotY - 0.004 * S, cz],
        0.0038 * S, matBrass, { embed: 0.004 * S, radialSeg: 6, parent: animGroup }
      );
    }

    // Horned nautical brass cleat on front-right deck plinth
    const cleatBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.022 * S, 0.026 * S, 0.005 * S, 1, 2.5));
    const cleatBase = makeMesh('deck_cleat_base', cleatBaseGeo, matBrass);
    cleatBase.position.set(L.postX - 0.08 * S, L.plinthTopY + 0.008 * S, L.plinthD * 0.28);
    animGroup.add(cleatBase);
    cleatBaseGeo.dispose();

    const cleatHornGeo = makeTaperedTube([
      [L.postX - 0.145 * S, L.plinthTopY + 0.028 * S, L.plinthD * 0.28],
      [L.postX - 0.080 * S, L.plinthTopY + 0.024 * S, L.plinthD * 0.28],
      [L.postX - 0.015 * S, L.plinthTopY + 0.028 * S, L.plinthD * 0.28]
    ], [0.007 * S, 0.012 * S, 0.007 * S], 12, 8, { capEnds: true });
    animGroup.add(markNamedPart(makeMesh('deck_cleat_horns', cleatHornGeo, matBrass)));
    cleatHornGeo.dispose();
  }

  rivetGeo.dispose();

  // 7. Standard Hardware Sockets & Analytical Colliders
  addSocket('shroud_top', animGroup, [0, L.shroudTopY + 0.02 * S, 0], [0, 0, 0], {
    accepts: ['pipe_port', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [L.coilX, L.plinthTopY + L.rRope * 2.0, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  if (hasDeckLantern) {
    addSocket('lantern_hook', animGroup, lanternHookPos, [0, 0, 0], {
      accepts: ['prop_small', 'vfx_status']
    });
  }

  addAutoCollider(plinthMesh, {
    name: 'col_channel_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(animGroup, {
    name: 'col_deadeye_assembly',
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