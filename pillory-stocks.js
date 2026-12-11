// Asset: pillory_stocks | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'pillory_stocks',
  name: 'Medieval Pillory Stocks',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_yoke', 'medieval_prop', 'customizable_colorway'],
  sceneTags: ['dungeon', 'medieval', 'pillory', 'stocks', 'wooden', 'prop', 'town_square'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center neck aperture between lower and upper stock beams',
    top_stack: 'Top center of the hinged upper yoke beam for props or lanterns',
    slot_1: 'Right base deck corner for buckets, signs, or small dungeon props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'weathered_oak',
      options: ['weathered_oak', 'ironbound_dungeon', 'royal_square']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    yokeWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.36,
      min: 1.12,
      max: 1.62,
      step: 0.05
    },
    hasPlinthAndSign: {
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
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Town Square Pillory',
      values: { colorway: 'weathered_oak', accentColor: '', yokeWidth: 1.36, hasPlinthAndSign: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Dungeon Stocks',
      values: { colorway: 'ironbound_dungeon', accentColor: '', yokeWidth: 1.12, hasPlinthAndSign: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Royal Pillory',
      values: { colorway: 'royal_square', accentColor: '', yokeWidth: 1.62, hasPlinthAndSign: true, openAmount: 0.6, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Night Watch Lantern Pillory',
      values: { colorway: 'ironbound_dungeon', accentColor: '#FF9E2C', yokeWidth: 1.40, hasPlinthAndSign: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Field Trestle Stocks',
      values: { colorway: 'royal_square', accentColor: '#00E5FF', yokeWidth: 1.26, hasPlinthAndSign: false, openAmount: 0.8, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'dungeon_iron_shackles',
    'wooden_proclamation_board',
    'medieval_hanging_lantern',
    'rotten_produce_crate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['weathered_oak', 'ironbound_dungeon', 'royal_square'], 'weathered_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const yokeWidth = clamp(options.yokeWidth, 1.12, 1.62, 1.36);
  const hasPlinthAndSign = options.hasPlinthAndSign !== undefined ? Boolean(options.hasPlinthAndSign) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, yokeWidth, hasPlinthAndSign, openAmount, nightMode, scale: scaleVal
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
    weathered_oak:     { wood: '#8E623A', darkWood: '#5F3F24', iron: '#3A414A', brass: '#D4A24C', glow: '#FF9E2C' },
    ironbound_dungeon: { wood: '#634D3C', darkWood: '#433428', iron: '#2E343D', brass: '#B68C46', glow: '#FF7B29' },
    royal_square:      { wood: '#9C6B3F', darkWood: '#6E4726', iron: '#454E59', brass: '#E2B44F', glow: '#FFAE38' }
  };
  const pal = PALETTES[colorway] || PALETTES.weathered_oak;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const yokeW = yokeWidth * S;
  const halfW = yokeW * 0.5;
  const beamH = 0.20 * S;
  const beamD = 0.092 * S;
  const rNeck = 0.092 * S;
  const rWrist = 0.050 * S;
  const wristX = yokeW * 0.27;
  const postW = 0.115 * S;
  const postX = yokeW * 0.41;
  const plinthW = yokeW + 0.54 * S;
  const plinthD = 0.90 * S;
  const plinthH = 0.13 * S;
  const trestleH = 0.105 * S;
  const baseTopY = hasPlinthAndSign ? plinthH : trestleH;
  const postH = 1.02 * S;
  const yokeBotY = baseTopY + postH;
  const yokeMidY = yokeBotY + beamH;
  const tieY = baseTopY + postH * 0.30;
  const hingeZ = -beamD * 0.5;
  const signPostX = -plinthW * 0.5 + 0.13 * S;
  const signPostH = yokeMidY + beamH + 0.36 * S - baseTopY;

  const L = strictLayout({
    S, yokeW, halfW, beamH, beamD, rNeck, rWrist, wristX,
    postW, postX, plinthW, plinthD, plinthH, trestleH,
    baseTopY, postH, yokeBotY, yokeMidY, tieY, hingeZ,
    signPostX, signPostH, hasPlinthAndSign
  });

  const matWood = makeMat('mat_pillory_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.03, weathering: roleProfile.weatheringPreset
  });
  const matDarkWood = makeMat('mat_pillory_darkwood', 'wood_natural', {
    color: pal.darkWood, roughness: 0.80, metalness: 0.03, weathering: roleProfile.weatheringPreset
  });
  const matIron = makeMat('mat_pillory_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_pillory_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matGlass = makeMat('mat_pillory_glass', 'glass_clear', {
    color: '#D8F1FF', roughness: 0.12, metalness: 0.12,
    transparent: true, opacity: 0.38, depthWrite: false
  });
  const matGlow = makeMat('mat_pillory_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.weathered_oak;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_pillory_wood) matByName.mat_pillory_wood.color.set(p.wood);
    if (matByName.mat_pillory_darkwood) matByName.mat_pillory_darkwood.color.set(p.darkWood);
    if (matByName.mat_pillory_iron) matByName.mat_pillory_iron.color.set(p.iron);
    if (matByName.mat_pillory_brass) matByName.mat_pillory_brass.color.set(p.brass);
    if (matByName.mat_pillory_glow) {
      matByName.mat_pillory_glow.color.set(gHex);
      setDayEmissive(matByName.mat_pillory_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_pillory_glow, gHex, 1.45);
    }
  });

  const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
  const ringGeo = new THREE.TorusGeometry(0.032 * S, 0.008 * S, 6, 12);

  // 1. Base Structure (Timber Plinth OR Trestle Feet)
  if (L.hasPlinthAndSign) {
    const plinthCoreGeo = makeRoundedBox(L.plinthW - 0.04 * S, L.plinthH * 0.72, L.plinthD - 0.04 * S, 0.014 * S, 2, 2.5);
    const plinthCore = markNamedPart(makeMesh('pillory_plinth_base', plinthCoreGeo, matDarkWood));
    plinthCore.position.set(0, L.plinthH * 0.36, 0);
    animGroup.add(plinthCore);
    plinthCoreGeo.dispose();

    const plankCount = 5;
    const plankD = (L.plinthD - 0.05 * S) / plankCount;
    const plankGeo = makeRoundedBox(L.plinthW, L.plinthH * 0.34, plankD - 0.009 * S, 0.009 * S, 2, 2.4);
    for (let i = 0; i < plankCount; i++) {
      const pz = -L.plinthD * 0.5 + 0.025 * S + plankD * (i + 0.5);
      const plank = makeMesh(`plinth_plank_${i + 1}`, plankGeo, i % 2 === 0 ? matWood : matDarkWood);
      plank.position.set(0, L.plinthH - L.plinthH * 0.17, pz);
      plank.rotation.y = (rand() - 0.5) * 0.012;
      animGroup.add(plank);
    }
    plankGeo.dispose();

    const cornerCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.075 * S, L.plinthH + 0.006 * S, 0.075 * S, 0.010 * S, 1, 3.0));
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const cap = makeMesh(`plinth_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerCapGeo, matIron);
        cap.position.set(sx * (L.plinthW * 0.5 - 0.028 * S), L.plinthH * 0.5 + 0.003 * S, sz * (L.plinthD * 0.5 - 0.028 * S));
        animGroup.add(cap);

        const rv = makeMesh(`plinth_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
        rv.position.set(sx * (L.plinthW * 0.5 - 0.028 * S), L.plinthH + 0.008 * S, sz * (L.plinthD * 0.5 - 0.028 * S));
        animGroup.add(rv);
      }
    }
    cornerCapGeo.dispose();
  } else {
    const footGeo = makeRoundedBox(0.15 * S, L.trestleH, 0.80 * S, 0.014 * S, 2, 2.4, 0.94);
    const footShoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.162 * S, 0.044 * S, 0.08 * S, 0.008 * S, 1, 3.0));
    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const foot = markNamedPart(makeMesh(`trestle_foot_${tag}`, footGeo, matDarkWood));
      foot.position.set(sx * L.postX, L.trestleH * 0.5, 0);
      animGroup.add(foot);

      for (const sz of [-1, 1]) {
        const shoe = makeMesh(`trestle_shoe_${tag}_${sz > 0 ? 'f' : 'b'}`, footShoeGeo, matIron);
        shoe.position.set(sx * L.postX, L.trestleH * 0.48, sz * 0.36 * S);
        animGroup.add(shoe);
      }
    }
    footGeo.dispose();
    footShoeGeo.dispose();

    const floorTieGeo = makeRoundedBox(L.postX * 2 - 0.08 * S, 0.072 * S, 0.095 * S, 0.010 * S, 2, 2.4);
    const floorTie = makeMesh('trestle_floor_tie', floorTieGeo, matWood);
    floorTie.position.set(0, L.trestleH * 0.5, 0);
    animGroup.add(floorTie);
    floorTieGeo.dispose();
  }

  // 2. Upright Posts, Base Shoes, Cross-Tie & Diagonal Braces
  const postGeo = makeRoundedBox(L.postW, L.postH + 0.03 * S, L.postW, 0.014 * S, 2, 2.35, 0.96);
  const postCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.028 * S, 0.068 * S, L.postW + 0.028 * S, 0.010 * S, 1, 3.0));
  const cradleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.036 * S, 0.095 * S, L.beamD + 0.036 * S, 0.010 * S, 1, 3.0));

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const px = sx * L.postX;

    const post = markNamedPart(makeMesh(`pillory_post_${tag}`, postGeo, matWood));
    post.position.set(px, L.baseTopY + L.postH * 0.5, 0);
    animGroup.add(post);

    const baseCollar = makeMesh(`post_base_collar_${tag}`, postCollarGeo, matIron);
    baseCollar.position.set(px, L.baseTopY + 0.034 * S, 0);
    animGroup.add(baseCollar);

    const cradle = makeMesh(`post_yoke_cradle_${tag}`, cradleGeo, matIron);
    cradle.position.set(px, L.yokeBotY + 0.018 * S, 0);
    animGroup.add(cradle);

    for (const sz of [-1, 1]) {
      const footBrace = makeStrutBetween(
        `post_foot_brace_${tag}_${sz > 0 ? 'f' : 'b'}`,
        [px, L.baseTopY + 0.34 * S, sz * (L.postW * 0.32)],
        [px, L.baseTopY + 0.02 * S, sz * 0.31 * S],
        [0.026 * S, 0.028 * S],
        matDarkWood,
        { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
      );
      footBrace.castShadow = true;
    }

    makeStrutBetween(
      `yoke_knee_brace_${tag}`,
      [px, L.yokeBotY - 0.30 * S, 0],
      [px - sx * 0.24 * S, L.yokeBotY + 0.015 * S, 0],
      [0.026 * S, 0.026 * S],
      matDarkWood,
      { embed: 0.022 * S, radialSeg: 8, parent: animGroup }
    );

    const ringMount = makeMesh(`post_chain_ring_${tag}`, ringGeo, matIron);
    ringMount.position.set(px + sx * (L.postW * 0.5 + 0.016 * S), L.baseTopY + L.postH * 0.64, 0);
    ringMount.rotation.y = Math.PI * 0.5;
    animGroup.add(ringMount);

    const chainLinkGeo = new THREE.TorusGeometry(0.022 * S, 0.006 * S, 6, 10);
    for (let c = 0; c < 4; c++) {
      const link = makeMesh(`post_chain_${tag}_${c + 1}`, chainLinkGeo, matIron);
      link.position.set(px + sx * (L.postW * 0.5 + 0.024 * S), L.baseTopY + L.postH * 0.60 - c * 0.032 * S, 0);
      link.rotation.y = c % 2 === 0 ? 0 : Math.PI * 0.5;
      animGroup.add(link);
    }
    chainLinkGeo.dispose();

    const shackleGeo = new THREE.TorusGeometry(0.034 * S, 0.009 * S, 8, 14);
    const shackle = makeMesh(`post_shackle_${tag}`, shackleGeo, matBrass);
    shackle.position.set(px + sx * (L.postW * 0.5 + 0.024 * S), L.baseTopY + L.postH * 0.60 - 4 * 0.032 * S - 0.018 * S, 0);
    animGroup.add(shackle);
    shackleGeo.dispose();
  }
  postGeo.dispose();
  postCollarGeo.dispose();
  cradleGeo.dispose();

  const crossTieGeo = makeRoundedBox(L.postX * 2 - 0.02 * S, 0.095 * S, 0.072 * S, 0.011 * S, 2, 2.4);
  const crossTie = markNamedPart(makeMesh('pillory_cross_tie', crossTieGeo, matDarkWood));
  crossTie.position.set(0, L.tieY, 0);
  animGroup.add(crossTie);
  crossTieGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_pillory_crest_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#382516';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E2B44F';
    ctx2d.font = 'bold 24px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CROWN JUSTICE', w * 0.5, h * 0.5, w - 32);
  }, { width: 256, height: 64, roughness: 0.42, metalness: 0.15 });
  mountSurfaceDecal('cross_tie_crest', crossTie, matCrestDecal, [0.34 * S, 0.072 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 3. Lower Stock Beam (Sculpted with 3 Semicircular Cutouts via makeBeveledExtrude)
  const buildNotchedProfile = (isUpper) => {
    const pts = [];
    const segs = 12;
    if (!isUpper) {
      pts.push([-L.halfW, -L.beamH]);
      pts.push([L.halfW, -L.beamH]);
      pts.push([L.halfW, 0]);
      for (const [cx, r] of [[L.wristX, L.rWrist], [0, L.rNeck], [-L.wristX, L.rWrist]]) {
        for (let i = 0; i <= segs; i++) {
          const a = (i / segs) * Math.PI;
          pts.push([cx + r * Math.cos(a), -r * Math.sin(a)]);
        }
      }
      pts.push([-L.halfW, 0]);
    } else {
      pts.push([-L.halfW, 0]);
      for (const [cx, r] of [[-L.wristX, L.rWrist], [0, L.rNeck], [L.wristX, L.rWrist]]) {
        for (let i = 0; i <= segs; i++) {
          const a = Math.PI - (i / segs) * Math.PI;
          pts.push([cx + r * Math.cos(a), r * Math.sin(a)]);
        }
      }
      pts.push([L.halfW, 0]);
      pts.push([L.halfW, L.beamH]);
      pts.push([-L.halfW, L.beamH]);
    }
    return pts;
  };

  const lowerBeamGeo = makeBeveledExtrude(buildNotchedProfile(false), L.beamD, 0.010 * S, {
    axis: 'z', bevelSegments: 2, smoothBevel: true, bevelHighlight: 0.12
  });
  const lowerBeam = markNamedPart(makeMesh('lower_stock_beam', lowerBeamGeo, matWood));
  lowerBeam.position.set(0, L.yokeMidY, 0);
  animGroup.add(lowerBeam);
  lowerBeamGeo.dispose();

  const endCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, L.beamH + 0.008 * S, L.beamD + 0.018 * S, 0.008 * S, 1, 3.0));
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const cap = makeMesh(`lower_end_band_${tag}`, endCapGeo, matIron);
    cap.position.set(sx * (L.halfW - 0.014 * S), L.yokeMidY - L.beamH * 0.5, 0);
    animGroup.add(cap);

    const frontStud = makeMesh(`lower_front_stud_${tag}`, rivetGeo, matBrass);
    frontStud.position.set(sx * (L.halfW - 0.014 * S), L.yokeMidY - L.beamH * 0.5, L.beamD * 0.5 + 0.012 * S);
    animGroup.add(frontStud);
  }
  endCapGeo.dispose();

  // Rear Lower Hinge Straps & Knuckle Barrels (Back-3/4 Craftsmanship)
  const hingeStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, L.beamH * 0.72, 0.016 * S, 0.005 * S, 1, 3.0));
  const knuckleGeo = new THREE.CylinderGeometry(0.018 * S, 0.018 * S, 0.068 * S, 10);
  knuckleGeo.rotateZ(Math.PI * 0.5);

  for (const [hIdx, hx] of [[1, -L.yokeW * 0.155], [2, L.yokeW * 0.155]]) {
    const strap = makeMesh(`rear_hinge_lower_${hIdx}`, hingeStrapGeo, matIron);
    strap.position.set(hx, L.yokeMidY - L.beamH * 0.42, L.hingeZ - 0.010 * S);
    animGroup.add(strap);

    const knuckle = makeMesh(`rear_hinge_knuckle_${hIdx}`, knuckleGeo, matBrass);
    knuckle.position.set(hx, L.yokeMidY, L.hingeZ - 0.012 * S);
    animGroup.add(knuckle);

    const hRivet = makeMesh(`rear_hinge_rivet_${hIdx}`, rivetGeo, matBrass);
    hRivet.position.set(hx, L.yokeMidY - L.beamH * 0.62, L.hingeZ - 0.020 * S);
    animGroup.add(hRivet);
  }
  knuckleGeo.dispose();

  // Front Staple & Interactive Padlock Affordance (Right-Front Clasp)
  const claspX = L.halfW - 0.088 * S;
  const stapleGeo = new THREE.TorusGeometry(0.022 * S, 0.007 * S, 6, 12);
  const staple = makeMesh('front_lock_staple', stapleGeo, matIron);
  staple.position.set(claspX, L.yokeMidY - 0.055 * S, L.beamD * 0.5 + 0.014 * S);
  staple.rotation.y = Math.PI * 0.5;
  animGroup.add(staple);
  stapleGeo.dispose();

  const padlockBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.082 * S, 0.032 * S, 0.010 * S, 2, 2.6));
  const padlockBody = markNamedPart(makeMesh('pillory_padlock_body', padlockBodyGeo, matBrass));
  padlockBody.position.set(claspX, L.yokeMidY - 0.125 * S, L.beamD * 0.5 + 0.024 * S);
  animGroup.add(padlockBody);
  padlockBodyGeo.dispose();

  const padlockShackleGeo = new THREE.TorusGeometry(0.022 * S, 0.007 * S, 6, 12, Math.PI);
  const padlockShackle = makeMesh('pillory_padlock_shackle', padlockShackleGeo, matIron);
  padlockShackle.position.set(claspX, L.yokeMidY - 0.082 * S, L.beamD * 0.5 + 0.024 * S);
  animGroup.add(padlockShackle);
  padlockShackleGeo.dispose();

  const lockGem = makeMesh('pillory_padlock_rune', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0))), matGlow, false);
  lockGem.position.set(claspX, L.yokeMidY - 0.125 * S, L.beamD * 0.5 + 0.044 * S);
  animGroup.add(lockGem);

  // 4. Articulated Upper Stock Beam (Hinged around -X at Rear Rim)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.yokeMidY, L.hingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

  const upperBeamGeo = makeBeveledExtrude(buildNotchedProfile(true), L.beamD, 0.010 * S, {
    axis: 'z', bevelSegments: 2, smoothBevel: true, bevelHighlight: 0.12
  });
  const upperBeam = markNamedPart(makeMesh('upper_stock_beam', upperBeamGeo, matWood));
  upperBeam.position.set(0, 0, L.beamD * 0.5);
  lidOffset.add(upperBeam);
  upperBeamGeo.dispose();

  const upperBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, L.beamH + 0.008 * S, L.beamD + 0.018 * S, 0.008 * S, 1, 3.0));
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const band = makeMesh(`upper_end_band_${tag}`, upperBandGeo, matIron);
    band.position.set(sx * (L.halfW - 0.014 * S), L.beamH * 0.5, L.beamD * 0.5);
    lidOffset.add(band);

    const stud = makeMesh(`upper_front_stud_${tag}`, rivetGeo, matBrass);
    stud.position.set(sx * (L.halfW - 0.014 * S), L.beamH * 0.5, L.beamD + 0.012 * S);
    lidOffset.add(stud);
  }
  upperBandGeo.dispose();

  const topCrestBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.yokeW * 0.36, 0.022 * S, L.beamD * 0.72, 0.006 * S, 1, 3.0));
  const topCrestBar = makeMesh('upper_top_iron_ridge', topCrestBarGeo, matIron);
  topCrestBar.position.set(0, L.beamH + 0.010 * S, L.beamD * 0.5);
  lidOffset.add(topCrestBar);
  topCrestBarGeo.dispose();

  for (const [hIdx, hx] of [[1, -L.yokeW * 0.155], [2, L.yokeW * 0.155]]) {
    const strapUp = makeMesh(`rear_hinge_upper_${hIdx}`, hingeStrapGeo, matIron);
    strapUp.position.set(hx, L.beamH * 0.42, -0.010 * S);
    lidOffset.add(strapUp);

    const rvUp = makeMesh(`rear_hinge_upper_rivet_${hIdx}`, rivetGeo, matBrass);
    rvUp.position.set(hx, L.beamH * 0.62, -0.020 * S);
    lidOffset.add(rvUp);
  }
  hingeStrapGeo.dispose();

  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.135 * S, 0.016 * S, 0.006 * S, 1, 3.0));
  const frontHasp = markNamedPart(makeMesh('upper_front_hasp', haspGeo, matIron));
  frontHasp.position.set(claspX, 0.004 * S, L.beamD + 0.012 * S);
  lidOffset.add(frontHasp);

  const leftLatch = makeMesh('upper_left_clasp', haspGeo, matIron);
  leftLatch.position.set(-claspX, 0.022 * S, L.beamD + 0.012 * S);
  lidOffset.add(leftLatch);
  haspGeo.dispose();

  // 5. Optional Proclamation Signpost & Hanging Brass Lantern (Outside Hinge Sweep Arc)
  if (L.hasPlinthAndSign) {
    const signPostGeo = makeRoundedBox(0.088 * S, L.signPostH, 0.088 * S, 0.012 * S, 2, 2.4, 0.94);
    const signPost = markNamedPart(makeMesh('pillory_sign_post', signPostGeo, matDarkWood));
    signPost.position.set(L.signPostX, L.baseTopY + L.signPostH * 0.5 - 0.015 * S, 0.06 * S);
    animGroup.add(signPost);
    signPostGeo.dispose();

    const signCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.108 * S, 0.042 * S, 0.108 * S, 0.008 * S, 1, 3.0));
    const signCap = makeMesh('sign_post_cap', signCapGeo, matIron);
    signCap.position.set(L.signPostX, L.baseTopY + L.signPostH - 0.01 * S, 0.06 * S);
    animGroup.add(signCap);
    signCapGeo.dispose();

    const armY = L.baseTopY + L.signPostH - 0.10 * S;
    const lanternX = L.signPostX - 0.24 * S;
    makeStrutBetween(
      'lantern_gallows_arm',
      [L.signPostX + 0.02 * S, armY, 0.06 * S],
      [lanternX - 0.02 * S, armY, 0.06 * S],
      [0.016 * S, 0.014 * S],
      matIron,
      { embed: 0.015 * S, radialSeg: 8, parent: animGroup }
    );
    makeStrutBetween(
      'lantern_gallows_brace',
      [L.signPostX, armY - 0.18 * S, 0.06 * S],
      [L.signPostX - 0.16 * S, armY, 0.06 * S],
      [0.012 * S, 0.012 * S],
      matIron,
      { embed: 0.014 * S, radialSeg: 8, parent: animGroup }
    );

    const lanternTopY = armY - 0.11 * S;
    makeStrutBetween(
      'lantern_hang_chain',
      [lanternX, armY, 0.06 * S],
      [lanternX, lanternTopY, 0.06 * S],
      [0.009 * S, 0.009 * S],
      matIron,
      { embed: 0.012 * S, radialSeg: 6, parent: animGroup }
    );

    const hoodGeo = makeLatheProfile([
      [0, 0.055 * S], [0.024 * S, 0.048 * S], [0.078 * S, 0.012 * S],
      [0.088 * S, 0], [0.068 * S, -0.008 * S], [0, -0.008 * S]
    ], 8);
    const lanternHood = markNamedPart(makeMesh('pillory_lantern_hood', hoodGeo, matBrass));
    lanternHood.position.set(lanternX, lanternTopY - 0.045 * S, 0.06 * S);
    animGroup.add(lanternHood);
    hoodGeo.dispose();

    const glassGeo = new THREE.CylinderGeometry(0.056 * S, 0.046 * S, 0.125 * S, 8);
    const lanternGlass = makeMesh('pillory_lantern_glass', glassGeo, matGlass, false);
    lanternGlass.position.set(lanternX, lanternTopY - 0.112 * S, 0.06 * S);
    animGroup.add(lanternGlass);
    glassGeo.dispose();

    const flameGeo = makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0));
    const lanternFlame = makeMesh('pillory_lantern_flame', flameGeo, matGlow, false);
    lanternFlame.position.set(lanternX, lanternTopY - 0.115 * S, 0.06 * S);
    lanternFlame.scale.set(0.85, 1.45, 0.85);
    animGroup.add(lanternFlame);
    flameGeo.dispose();

    const baseCupGeo = makeLatheProfile([
      [0, -0.028 * S], [0.042 * S, -0.022 * S], [0.062 * S, 0], [0.052 * S, 0.014 * S], [0, 0.014 * S]
    ], 8);
    const lanternBase = makeMesh('pillory_lantern_base', baseCupGeo, matBrass);
    lanternBase.position.set(lanternX, lanternTopY - 0.180 * S, 0.06 * S);
    animGroup.add(lanternBase);
    baseCupGeo.dispose();

    const boardGeo = makeRoundedBox(0.32 * S, 0.24 * S, 0.028 * S, 0.008 * S, 2, 2.4);
    const signBoard = markNamedPart(makeMesh('proclamation_board', boardGeo, matWood));
    signBoard.position.set(L.signPostX, L.baseTopY + L.signPostH * 0.56, 0.122 * S);
    animGroup.add(signBoard);
    boardGeo.dispose();

    const matNoticeDecal = makeCanvasDecal('mat_pillory_notice_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#E8D6B5';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#6E4726';
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#3B2314';
      ctx2d.font = 'bold 34px Georgia, serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('PUBLIC NOTICE', w * 0.5, h * 0.28, w - 40);
      ctx2d.fillStyle = '#8C2D2D';
      ctx2d.font = 'bold 26px Georgia, serif';
      ctx2d.fillText('MIND THE LAW', w * 0.5, h * 0.56, w - 40);
      ctx2d.fillStyle = '#5A3A22';
      ctx2d.fillRect(46, h * 0.74, w - 92, 6);
      ctx2d.fillRect(68, h * 0.82, w - 136, 5);
    }, { width: 256, height: 192, roughness: 0.78, metalness: 0.02 });
    mountSurfaceDecal('proclamation_notice_decal', signBoard, matNoticeDecal, [0.27 * S, 0.195 * S], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  rivetGeo.dispose();
  ringGeo.dispose();

  // 6. Standard Sockets & Colliders
  addSocket('interior_socket', animGroup, [0, L.yokeMidY, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.beamH + 0.02 * S, L.beamD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.postX + 0.18 * S, L.baseTopY, 0.22 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_pillory_frame',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lidOffset, {
    name: 'col_pillory_yoke',
    type: 'box',
    parentNode: lidOffset,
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