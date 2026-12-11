// Asset: lignum_vitae_deadeye | Pack: fishing_cozy | OpenPoly3D V1.0 Recipe
// Traditional turned lignum vitae 3-hole nautical deadeye with iron strop / hemp shroud rigging and oak deck chock.
export const meta = {
  id: 'lignum_vitae_deadeye',
  name: 'Lignum Vitae Deadeye',
  pack: 'fishing_cozy',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.45,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'nautical_rigging_prop', 'customizable_colorway'],
  sceneTags: ['nautical', 'maritime', 'deadeye', 'rigging', 'lignum_vitae', 'shipwright', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top crown of the deadeye strop for attaching standing shroud lines or small nautical props',
    slot_1: 'Front lanyard face anchor for attaching hanging rigging tags or lanterns'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'lignum_classic',
      options: ['lignum_classic', 'weathered_galleon', 'royal_admiralty']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    discRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.24,
      min: 0.18,
      max: 0.32,
      step: 0.02
    },
    mountStyle: {
      type: 'select',
      group: 'structure',
      default: 'iron_strop',
      options: ['iron_strop', 'rope_shroud', 'double_chainplate']
    },
    hasLanyardRigging: {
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
      label: 'Classic Iron-Strop Deadeye',
      values: {
        colorway: 'lignum_classic',
        accentColor: '',
        discRadius: 0.24,
        mountStyle: 'iron_strop',
        hasLanyardRigging: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Hemp-Shroud Deadeye',
      values: {
        colorway: 'weathered_galleon',
        accentColor: '',
        discRadius: 0.18,
        mountStyle: 'rope_shroud',
        hasLanyardRigging: false,
        nightMode: false,
        scale: 0.75
      }
    },
    grand_max: {
      label: 'Grand Admiralty Double-Chainplate',
      values: {
        colorway: 'royal_admiralty',
        accentColor: '',
        discRadius: 0.32,
        mountStyle: 'double_chainplate',
        hasLanyardRigging: true,
        nightMode: false,
        scale: 1.30
      }
    },
    night_or_state: {
      label: 'Night Watch Lantern Deadeye',
      values: {
        colorway: 'weathered_galleon',
        accentColor: '#00E5FF',
        discRadius: 0.26,
        mountStyle: 'iron_strop',
        hasLanyardRigging: true,
        nightMode: true,
        scale: 1.05
      }
    },
    alt_silhouette: {
      label: 'Tall-Ship Hemp Hawser Deadeye',
      values: {
        colorway: 'royal_admiralty',
        accentColor: '#FF9E2C',
        discRadius: 0.28,
        mountStyle: 'rope_shroud',
        hasLanyardRigging: true,
        nightMode: false,
        scale: 1.0
      }
    }
  },
  relatedAssets: [
    'brass_ship_belaying_pin',
    'coiled_hemp_dock_hawser',
    'wooden_tackle_pulley_block',
    'wrought_iron_mooring_cleat'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['lignum_classic', 'weathered_galleon', 'royal_admiralty'], 'lignum_classic');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const discRadius = clamp(options.discRadius, 0.18, 0.32, 0.24);
  const mountStyle = pick(options.mountStyle, ['iron_strop', 'rope_shroud', 'double_chainplate'], 'iron_strop');
  const hasLanyardRigging = options.hasLanyardRigging !== undefined ? Boolean(options.hasLanyardRigging) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, discRadius, mountStyle, hasLanyardRigging, nightMode, scale: scaleVal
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
    lignum_classic:    { lignum: '#4B4128', heartwood: '#362F1D', oak: '#8C6239', iron: '#3A414A', brass: '#D4A24C', rope: '#C9AE7E', glow: '#FF9E2C' },
    weathered_galleon: { lignum: '#3E3829', heartwood: '#2B271D', oak: '#6E553B', iron: '#333A42', brass: '#B88D48', rope: '#A99470', glow: '#00E5FF' },
    royal_admiralty:   { lignum: '#57442B', heartwood: '#3E2D1A', oak: '#7B4D2B', iron: '#2E343D', brass: '#E3B448', rope: '#D6BE90', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.lignum_classic;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rDisc = discRadius * S;
  const grooveDepth = 0.036 * S;
  const rGroove = rDisc - grooveDepth;
  const halfThick = Math.max(0.088 * S, rDisc * 0.38);
  const waistHalf = halfThick * 0.42;
  const cheekThick = halfThick - waistHalf;
  const rHoleOrbit = rDisc * 0.43;
  const rHole = rDisc * 0.145;
  const plinthH = 0.10 * S;
  const plinthW = Math.max(rDisc * 2.55, 0.56 * S);
  const plinthD = Math.max(halfThick * 3.1, 0.34 * S);
  const neckClearance = 0.14 * S;
  const discCenterY = plinthH + neckClearance + rDisc;
  const rStrop = 0.024 * S;
  const rRope = 0.017 * S;
  const smoothK = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, rDisc, grooveDepth, rGroove, halfThick, waistHalf, cheekThick,
    rHoleOrbit, rHole, plinthH, plinthW, plinthD, neckClearance, discCenterY,
    rStrop, rRope, smoothK
  });

  const matLignum = makeMat('mat_lignum_wood', 'wood_natural', {
    color: pal.lignum, roughness: 0.56, metalness: 0.04, weathering: 'subtle'
  });
  const matHeartwood = makeMat('mat_lignum_core', 'wood_natural', {
    color: pal.heartwood, roughness: 0.62, metalness: 0.03, weathering: 'subtle'
  });
  const matOak = makeMat('mat_oak_plinth', 'wood_natural', {
    color: pal.oak, roughness: 0.80, metalness: 0.02, weathering: 'subtle'
  });
  const matIron = makeMat('mat_forged_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, weathering: 'subtle'
  });
  const matBrass = makeMat('mat_naval_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matRope = makeMat('mat_hemp_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.88, metalness: 0.0, microTexture: true, microKind: 'woven_basket'
  });
  const matGlow = makeMat('mat_deadeye_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.15,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.14,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.lignum_classic;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_lignum_wood) matByName.mat_lignum_wood.color.set(p.lignum);
    if (matByName.mat_lignum_core) matByName.mat_lignum_core.color.set(p.heartwood);
    if (matByName.mat_oak_plinth) matByName.mat_oak_plinth.color.set(p.oak);
    if (matByName.mat_forged_iron) matByName.mat_forged_iron.color.set(p.iron);
    if (matByName.mat_naval_brass) matByName.mat_naval_brass.color.set(p.brass);
    if (matByName.mat_hemp_rope) matByName.mat_hemp_rope.color.set(p.rope);
    if (matByName.mat_deadeye_glow) {
      matByName.mat_deadeye_glow.color.set(gHex);
      setDayEmissive(matByName.mat_deadeye_glow, gHex, 0.14);
      setNightEmissive(matByName.mat_deadeye_glow, gHex, 1.35);
    }
  });

  const makeCirclePts = (cx, cy, rad, segs, ccw = true) => {
    const pts = [];
    for (let i = 0; i < segs; i++) {
      const a = (i / segs) * Math.PI * 2 * (ccw ? 1 : -1);
      pts.push([cx + Math.cos(a) * rad, cy + Math.sin(a) * rad]);
    }
    return pts;
  };

  // Classic triangular 3-hole deadeye layout: 2 upper holes, 1 lower apex hole
  const holeCenters = [
    [-L.rHoleOrbit * 0.866, L.rHoleOrbit * 0.5],
    [L.rHoleOrbit * 0.866, L.rHoleOrbit * 0.5],
    [0, -L.rHoleOrbit]
  ];

  // --- 1. Primary Oak Ship-Rail / Deck Chock Plinth ---
  const plinthGeo = makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.018 * S, {
    segments: 2, smoothness: L.smoothK, taper: 0.94
  });
  const plinthMesh = markNamedPart(makeMesh('deck_oak_plinth', plinthGeo, matOak));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const cornerBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, L.plinthH + 0.012 * S, 0.058 * S, 0.010 * S, 1, 2.8));
  const deckBoltGeo = new THREE.CylinderGeometry(0.016 * S, 0.019 * S, 0.022 * S, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const br = makeMesh(`plinth_corner_${tag}`, cornerBracketGeo, matIron);
      br.position.set(sx * (L.plinthW * 0.5 - 0.024 * S), L.plinthH * 0.5 + 0.004 * S, sz * (L.plinthD * 0.5 - 0.024 * S));
      animGroup.add(br);

      const bolt = makeMesh(`plinth_bolt_${tag}`, deckBoltGeo, matBrass);
      bolt.position.set(sx * (L.plinthW * 0.5 - 0.024 * S), L.plinthH + 0.014 * S, sz * (L.plinthD * 0.5 - 0.024 * S));
      animGroup.add(bolt);
    }
  }
  cornerBracketGeo.dispose();
  deckBoltGeo.dispose();

  // --- 2. Primary Lignum Vitae 3-Hole Turned Deadeye Block ---
  const outerSegs = lodSeg(32, 20);
  const holeSegs = lodSeg(16, 10);
  const outerRimPts = makeCirclePts(0, 0, L.rDisc, outerSegs, true);
  const waistRimPts = makeCirclePts(0, 0, L.rGroove, outerSegs, true);
  const cheekHoles = holeCenters.map(([hx, hy]) => makeCirclePts(hx, hy, L.rHole, holeSegs, false));
  const waistHoles = holeCenters.map(([hx, hy]) => makeCirclePts(hx, hy, L.rHole + 0.004 * S, holeSegs, false));

  const cheekGeo = makeBeveledExtrude(outerRimPts, L.cheekThick, 0.018 * S, {
    axis: 'z', holes: cheekHoles, bevelDepth: 0.014 * S, bevelSegments: 2, smoothBevel: true
  });
  const frontCheek = markNamedPart(makeMesh('deadeye_cheek_front', cheekGeo, matLignum));
  frontCheek.position.set(0, L.discCenterY, L.waistHalf + L.cheekThick * 0.5);
  animGroup.add(frontCheek);

  const backCheek = markNamedPart(makeMesh('deadeye_cheek_back', cheekGeo, matLignum));
  backCheek.position.set(0, L.discCenterY, -(L.waistHalf + L.cheekThick * 0.5));
  animGroup.add(backCheek);
  cheekGeo.dispose();

  const waistGeo = makeBeveledExtrude(waistRimPts, L.waistHalf * 2 + 0.012 * S, 0.006 * S, {
    axis: 'z', holes: waistHoles, bevelDepth: 0.004 * S, bevelSegments: 1, smoothBevel: true
  });
  const waistMesh = markNamedPart(makeMesh('deadeye_groove_waist', waistGeo, matHeartwood));
  waistMesh.position.set(0, L.discCenterY, 0);
  animGroup.add(waistMesh);
  waistGeo.dispose();

  // 6 chamfered brass eyelet bushings framing the 3 through-holes on both front and back faces
  const bushingGeo = new THREE.TorusGeometry(L.rHole + 0.006 * S, 0.009 * S, 8, lodSeg(18, 12));
  for (const [hIdx, [hx, hy]] of holeCenters.entries()) {
    for (const sz of [1, -1]) {
      const bush = makeMesh(`deadeye_bushing_${hIdx + 1}_${sz > 0 ? 'f' : 'b'}`, bushingGeo, matBrass);
      bush.position.set(hx, L.discCenterY + hy, sz * (L.halfThick + 0.008 * S));
      animGroup.add(bush);
    }
  }
  bushingGeo.dispose();

  // --- 3. Structural Mount Variant (Iron Strop / Hemp Shroud / Double Chainplate) ---
  const stropPts = [];
  const stropSegs = lodSeg(30, 20);
  const rStropPath = L.rGroove + L.rStrop * 0.72;
  for (let i = 0; i < stropSegs; i++) {
    const a = (i / stropSegs) * Math.PI * 2;
    stropPts.push([Math.cos(a) * rStropPath, L.discCenterY + Math.sin(a) * rStropPath, 0]);
  }

  if (mountStyle === 'iron_strop' || mountStyle === 'double_chainplate') {
    const stropGeo = bakeConvexEdgeHighlight(makeTaperedTube(stropPts, L.rStrop, {
      tubularSeg: lodSeg(36, 24), radialSeg: 10, closed: true, profile: 'strap', aspect: 1.45, normalHint: [0, 0, 1]
    }));
    const stropMesh = markNamedPart(makeMesh('iron_strop_band', stropGeo, matIron));
    animGroup.add(stropMesh);
    stropGeo.dispose();

    const collarLugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.095 * S, L.rStrop * 2.6, 0.012 * S, 1, 2.8));
    const collarLug = markNamedPart(makeMesh('strop_collar_lug', collarLugGeo, matIron));
    collarLug.position.set(0, L.discCenterY - rStropPath - 0.036 * S, 0);
    animGroup.add(collarLug);
    collarLugGeo.dispose();

    const clampBoltGeo = new THREE.CylinderGeometry(0.014 * S, 0.014 * S, L.rStrop * 3.1, 8);
    clampBoltGeo.rotateX(Math.PI / 2);
    for (const [bIdx, bx] of [-0.024 * S, 0.024 * S].entries()) {
      const bolt = makeMesh(`strop_clamp_bolt_${bIdx + 1}`, clampBoltGeo, matBrass);
      bolt.position.set(bx, L.discCenterY - rStropPath - 0.032 * S, 0);
      animGroup.add(bolt);
    }
    clampBoltGeo.dispose();

    // Chainplate anchor link bridging strop collar solidly into the oak deck plinth
    const shackleGeo = new THREE.TorusGeometry(0.044 * S, 0.015 * S, 8, 16);
    const shackle = markNamedPart(makeMesh('chainplate_shackle', shackleGeo, matIron));
    shackle.rotation.y = Math.PI / 2;
    shackle.position.set(0, L.plinthH + 0.042 * S, 0);
    animGroup.add(shackle);
    shackleGeo.dispose();

    const deckEyeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.036 * S, 0.11 * S, 0.008 * S, 1, 2.8));
    const deckEye = makeMesh('chainplate_deck_pad', deckEyeGeo, matBrass);
    deckEye.position.set(0, L.plinthH + 0.012 * S, 0);
    animGroup.add(deckEye);
    deckEyeGeo.dispose();

    const pinGeo = new THREE.CylinderGeometry(0.014 * S, 0.014 * S, 0.092 * S, 8);
    pinGeo.rotateZ(Math.PI / 2);
    const pinMesh = makeMesh('shackle_clevis_pin', pinGeo, matBrass);
    pinMesh.position.set(0, L.plinthH + 0.072 * S, 0);
    animGroup.add(pinMesh);
    pinGeo.dispose();

    if (mountStyle === 'double_chainplate') {
      const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, L.rDisc * 0.92, 0.016 * S, 0.005 * S, 1, 2.8));
      const sideRivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
      const sideEyeGeo = new THREE.TorusGeometry(0.036 * S, 0.013 * S, 8, 14);
      for (const sx of [-1, 1]) {
        const sTag = sx > 0 ? 'l' : 'r';
        const anchorX = sx * (L.rGroove + 0.012 * S);
        const sideLink = makeStrutBetween(
          `double_chainplate_strut_${sTag}`,
          [anchorX, L.discCenterY - 0.02 * S, 0],
          [sx * (L.plinthW * 0.34), L.plinthH + 0.01 * S, 0],
          [0.019 * S, 0.022 * S],
          matIron,
          { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
        );
        markNamedPart(sideLink);

        const sEye = makeMesh(`double_chainplate_eye_${sTag}`, sideEyeGeo, matBrass);
        sEye.position.set(sx * (L.plinthW * 0.34), L.plinthH + 0.018 * S, 0);
        animGroup.add(sEye);

        for (const sz of [1, -1]) {
          const cheekStrap = makeMesh(`admiralty_cheek_strap_${sTag}_${sz > 0 ? 'f' : 'b'}`, strapGeo, matBrass);
          cheekStrap.position.set(sx * (L.rDisc * 0.72), L.discCenterY, sz * (L.halfThick + 0.010 * S));
          animGroup.add(cheekStrap);

          const rv = makeMesh(`admiralty_strap_rivet_${sTag}_${sz > 0 ? 'f' : 'b'}`, sideRivetGeo, matIron);
          rv.position.set(sx * (L.rDisc * 0.72), L.discCenterY + L.rDisc * 0.28, sz * (L.halfThick + 0.019 * S));
          animGroup.add(rv);
        }
      }
      strapGeo.dispose();
      sideRivetGeo.dispose();
      sideEyeGeo.dispose();
    }
  } else {
    // Rope Shroud variant: heavy tarred hemp hawser wrapped in the deadeye groove + brass seizing collars + oak fid
    const hawserGeo = makeTaperedTube(stropPts, L.rStrop * 1.18, {
      tubularSeg: lodSeg(36, 24), radialSeg: 10, closed: true, profile: 'round'
    });
    const hawserMesh = markNamedPart(makeMesh('hemp_shroud_hawser', hawserGeo, matRope));
    animGroup.add(hawserMesh);
    hawserGeo.dispose();

    const seizingGeo = new THREE.TorusGeometry(L.rStrop * 1.52, 0.012 * S, 8, 16);
    seizingGeo.rotateX(Math.PI / 2);
    for (const [wIdx, wy] of [0.02 * S, 0.055 * S, 0.09 * S].entries()) {
      const wrap = makeMesh(`shroud_seizing_wrap_${wIdx + 1}`, seizingGeo, matBrass);
      wrap.position.set(0, L.plinthH + wy, 0);
      animGroup.add(wrap);
    }
    seizingGeo.dispose();

    for (const sx of [-1, 1]) {
      makeStrutBetween(
        `shroud_throat_leg_${sx > 0 ? 'l' : 'r'}`,
        [sx * 0.024 * S, L.discCenterY - rStropPath + 0.01 * S, 0],
        [sx * 0.022 * S, L.plinthH - 0.008 * S, 0],
        [L.rStrop * 0.92, L.rStrop * 0.95],
        matRope,
        { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
      );
    }

    // Horizontal turned wooden rigging toggle (fid) seated across the seizing throat
    const fidGeo = makeTaperedTube(
      [[-0.14 * S, L.plinthH + 0.055 * S, 0.048 * S], [0, L.plinthH + 0.055 * S, 0.052 * S], [0.14 * S, L.plinthH + 0.055 * S, 0.048 * S]],
      [0.011 * S, 0.021 * S, 0.011 * S],
      { tubularSeg: 14, radialSeg: 8, capEnds: true }
    );
    const fidMesh = markNamedPart(makeMesh('rigging_toggle_fid', fidGeo, matLignum));
    fidMesh.rotation.z = (rand() - 0.5) * 0.06;
    animGroup.add(fidMesh);
    fidGeo.dispose();
  }

  // --- 4. Optional Threaded 3-Strand Hemp Lanyards & Coiled Deck Tail ---
  if (hasLanyardRigging) {
    const whipGeo = new THREE.TorusGeometry(L.rRope * 1.18, 0.006 * S, 6, 12);
    for (const [hIdx, [hx, hy]] of holeCenters.entries()) {
      const holeY = L.discCenterY + hy;
      const sideBias = hIdx === 0 ? -0.06 * S : (hIdx === 1 ? 0.06 * S : 0.0);
      const lanyardPts = [
        [hx + sideBias * 0.3, L.plinthH + 0.012 * S, L.halfThick + 0.065 * S],
        [hx + sideBias * 0.5, holeY - 0.06 * S, L.halfThick + 0.055 * S],
        [hx, holeY, L.halfThick + 0.022 * S],
        [hx, holeY, -(L.halfThick + 0.022 * S)],
        [hx + sideBias * 0.4, holeY - 0.07 * S, -(L.halfThick + 0.055 * S)],
        [hx + sideBias * 0.25, L.plinthH + 0.012 * S, -(L.halfThick + 0.060 * S)]
      ];
      const lanGeo = makeTaperedTube(lanyardPts, L.rRope, {
        tubularSeg: lodSeg(24, 16), radialSeg: 8, capEnds: true
      });
      const lanMesh = markNamedPart(makeMesh(`hemp_lanyard_strand_${hIdx + 1}`, lanGeo, matRope));
      animGroup.add(lanMesh);
      lanGeo.dispose();

      const whip = makeMesh(`lanyard_whip_collar_${hIdx + 1}`, whipGeo, matBrass);
      whip.position.set(hx + sideBias * 0.45, holeY - 0.055 * S, L.halfThick + 0.052 * S);
      whip.rotation.x = Math.PI / 2;
      animGroup.add(whip);
    }
    whipGeo.dispose();

    // Asymmetric coiled hemp rope tail resting on the left deck plinth shoulder
    const coilPts = [];
    const coilTurns = 2.2;
    const coilSegs = 28;
    const coilCx = L.plinthW * 0.30;
    const coilCz = L.plinthD * 0.14;
    for (let i = 0; i <= coilSegs; i++) {
      const t = i / coilSegs;
      const ang = t * Math.PI * 2 * coilTurns;
      const rad = (0.024 + t * 0.052) * S;
      coilPts.push([coilCx + Math.cos(ang) * rad, L.plinthH + L.rRope * 0.85, coilCz + Math.sin(ang) * rad]);
    }
    const coilGeo = makeTaperedTube(coilPts, L.rRope * 0.92, {
      tubularSeg: lodSeg(28, 18), radialSeg: 7, capEnds: true
    });
    const coilMesh = markNamedPart(makeMesh('deck_rope_coil', coilGeo, matRope));
    animGroup.add(coilMesh);
    coilGeo.dispose();
  }

  // --- 5. Localized Night Beacon Stud & Admiralty Brass Decals ---
  const beaconGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)));
  const beaconMesh = markNamedPart(makeMesh('deadeye_watch_beacon', beaconGeo, matGlow, false));
  beaconMesh.position.set(0, L.discCenterY + rStropPath + L.rStrop * 0.95, 0);
  animGroup.add(beaconMesh);
  beaconGeo.dispose();

  const beaconCollarGeo = new THREE.TorusGeometry(0.024 * S, 0.008 * S, 8, 12);
  beaconCollarGeo.rotateX(Math.PI / 2);
  const beaconCollar = makeMesh('deadeye_beacon_bezel', beaconCollarGeo, matBrass);
  beaconCollar.position.set(0, L.discCenterY + rStropPath + L.rStrop * 0.65, 0);
  animGroup.add(beaconCollar);
  beaconCollarGeo.dispose();

  const matMedallionDecal = makeCanvasDecal('mat_deadeye_medallion_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'maritime_anchor', {
      bgColor: '#3A2E1B',
      primaryColor: '#D4A24C',
      accentColor: '#FFF6E5',
      transparentBg: false
    });
    ctx2d.strokeStyle = '#E3B448';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.45, 0, Math.PI * 2);
    ctx2d.stroke();
  }, { width: 256, height: 256, roughness: 0.28, metalness: 0.45, clipCircle: true });

  const medallionDiam = Math.min(L.rHoleOrbit * 0.72, 0.085 * S);
  mountSurfaceDecal('deadeye_center_medallion', frontCheek, matMedallionDecal, [medallionDiam, medallionDiam], {
    face: '+z',
    shape: 'circle',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const matPlaqueDecal = makeCanvasDecal('mat_plinth_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B2216';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2D28B';
    ctx2d.font = 'bold 26px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('LIGNUM VITAE', w * 0.5, h * 0.42, w - 36);
    ctx2d.font = 'bold 16px Georgia, serif';
    ctx2d.fillStyle = '#C9AE7E';
    ctx2d.fillText('NO. 3 DEADEYE', w * 0.5, h * 0.72, w - 36);
  }, { width: 256, height: 96, roughness: 0.30, metalness: 0.40 });

  mountSurfaceDecal('plinth_front_plaque', plinthMesh, matPlaqueDecal, [L.plinthW * 0.44, L.plinthH * 0.62], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // --- 6. Sockets & Analytical Physics Collider ---
  addSocket('top_stack', animGroup, [0, L.discCenterY + rStropPath + L.rStrop * 1.4, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.discCenterY, L.halfThick + 0.025 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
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