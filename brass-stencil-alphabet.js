// Asset: brass_stencil_alphabet | Pack: typography_3d | OpenPoly3D V1.0 Recipe
// Interlocking brass stencil alphabet display rack on artisan plinth with workshop dauber brush & ink tin.
// Rig: handheld_showcase (core_pivot rotating stencil crest) | Sockets: label_anchor, top_stack.

export const meta = {
  id: 'brass_stencil_alphabet',
  name: 'Brass Stencil Alphabet',
  pack: 'typography_3d',
  archetype: 'web3d_showcase',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['web3d_showcase', 'typography_specimen', 'customizable_colorway'],
  sceneTags: ['typography', 'brass', 'stencil', 'alphabet', 'workshop', 'craft', 'showcase'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Above central stencil crest for floating UI labels or callout signifiers',
    top_stack: 'Front plinth tray slot for placing additional ink pots or small workshop tools'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'antique_brass',
      options: ['antique_brass', 'foundry_bronze', 'chrome_atelier']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    plateThickness: {
      type: 'number',
      group: 'proportion',
      default: 0.044,
      min: 0.032,
      max: 0.064,
      step: 0.008
    },
    plateCount: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 3,
      max: 5,
      step: 1
    },
    hasStencilTools: {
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
      min: 0.80,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Antique Brass Specimen Set',
      values: { colorway: 'antique_brass', accentColor: '', plateThickness: 0.044, plateCount: 4, hasStencilTools: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact 3-Plate Foundry Rack',
      values: { colorway: 'foundry_bronze', accentColor: '', plateThickness: 0.032, plateCount: 3, hasStencilTools: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand 5-Plate Master Kit',
      values: { colorway: 'antique_brass', accentColor: '', plateThickness: 0.064, plateCount: 5, hasStencilTools: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Illuminated Atelier Display',
      values: { colorway: 'foundry_bronze', accentColor: '#00E5FF', plateThickness: 0.048, plateCount: 4, hasStencilTools: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Chrome Atelier 5-Plate Clean',
      values: { colorway: 'chrome_atelier', accentColor: '#FF9E2C', plateThickness: 0.056, plateCount: 5, hasStencilTools: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'vintage_letterpress_block',
    'brass_calligraphy_pen_set',
    'wooden_type_case_drawer',
    'industrial_stencil_crate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, mountOnBounds,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['antique_brass', 'foundry_bronze', 'chrome_atelier'], 'antique_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const plateThickness = clamp(options.plateThickness, 0.032, 0.064, 0.044);
  const plateCount = clampInt(options.plateCount, 3, 5, 4);
  const hasStencilTools = options.hasStencilTools !== undefined ? Boolean(options.hasStencilTools) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, plateThickness, plateCount, hasStencilTools, nightMode, scale: S
  });

  const PALETTES = {
    antique_brass:  { brass: '#D4A24C', iron: '#3A414A', wood: '#6E4726', felt: '#2E4A3E', ink: '#1D222B', glow: '#FF9E2C', stencilInk: '#1A1C22' },
    foundry_bronze: { brass: '#B87B42', iron: '#2B3038', wood: '#4D3321', felt: '#4A2B2B', ink: '#161920', glow: '#00E5FF', stencilInk: '#15181E' },
    chrome_atelier: { brass: '#C4CDD6', iron: '#353D47', wood: '#8C623D', felt: '#26384F', ink: '#1B2028', glow: '#FF9E2C', stencilInk: '#181E28' }
  };
  const pal = PALETTES[colorway] || PALETTES.antique_brass;
  const glowHex = resolveHex(accentColor, pal.glow);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const plateW = 0.22 * S;
  const plateH = 0.34 * S;
  const plateD = plateThickness * S;
  const platePitch = plateW + 0.018 * S;
  const rackSpanW = plateCount * platePitch + 0.08 * S;
  const plinthW = Math.max(0.96 * S, rackSpanW + 0.20 * S);
  const plinthH = 0.14 * S;
  const plinthD = 0.62 * S;
  const footH = 0.032 * S;
  const trayTopY = footH + plinthH;
  const railY = trayTopY + 0.052 * S;
  const plateCenterY = railY + plateH * 0.5 + 0.016 * S;
  const rackZ = -0.055 * S;
  const rackTopY = plateCenterY + plateH * 0.5 + 0.068 * S;

  const L = strictLayout({
    S, plateCount, hasStencilTools,
    plateW, plateH, plateD, platePitch, rackSpanW,
    plinthW, plinthH, plinthD, footH, trayTopY,
    railY, plateCenterY, rackZ, rackTopY
  });

  const matBrass = makeMat('mat_stencil_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
  });
  const matIron = makeMat('mat_stencil_iron', 'secondary_trim', {
    color: pal.iron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
  });
  const matWood = makeMat('mat_stencil_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02
  });
  const matFelt = makeMat('mat_stencil_felt', 'cloth_accent', {
    color: pal.felt, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matInk = makeMat('mat_stencil_ink', 'primary_surface', {
    color: pal.ink, roughness: 0.14, metalness: 0.08, hdrClearcoat: 0.70
  });
  const matGlow = makeMat('mat_stencil_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.antique_brass;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_stencil_brass) matByName.mat_stencil_brass.color.set(p.brass);
    if (matByName.mat_stencil_iron) matByName.mat_stencil_iron.color.set(p.iron);
    if (matByName.mat_stencil_wood) matByName.mat_stencil_wood.color.set(p.wood);
    if (matByName.mat_stencil_felt) matByName.mat_stencil_felt.color.set(p.felt);
    if (matByName.mat_stencil_ink) matByName.mat_stencil_ink.color.set(p.ink);
    if (matByName.mat_stencil_glow) {
      matByName.mat_stencil_glow.color.set(g);
      setDayEmissive(matByName.mat_stencil_glow, g, 0.18);
      setNightEmissive(matByName.mat_stencil_glow, g, 1.45);
    }
  });

  // 1. Artisan Stepped Plinth, Feet & Recessed Felt Tray
  const plinthGeo = makeRecessedPanel(L.plinthW, L.plinthH, L.plinthD, 0.048 * S, 0.022 * S, 0.016 * S, { upAxis: '+y' });
  const plinthMesh = markNamedPart(makeMesh('stencil_plinth', plinthGeo, matWood));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const feltBedGeo = makeRoundedBox(L.plinthW - 0.115 * S, 0.014 * S, L.plinthD - 0.115 * S, 0.005 * S, 2, roleProfile.smoothness);
  const feltBed = makeMesh('stencil_felt_bed', feltBedGeo, matFelt);
  feltBed.position.set(0, L.trayTopY - 0.014 * S, 0);
  animGroup.add(feltBed);
  feltBedGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.footH, 0.11 * S, 0.012 * S, 2, roleProfile.smoothness));
  const cornerTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.plinthH + 0.008 * S, 0.056 * S, 0.010 * S, 2, 2.5));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`stencil_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matIron);
      foot.position.set(sx * (L.plinthW * 0.5 - 0.08 * S), L.footH * 0.5, sz * (L.plinthD * 0.5 - 0.08 * S));
      animGroup.add(foot);

      const corner = makeMesh(`stencil_plinth_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerTrimGeo, matBrass);
      corner.position.set(sx * (L.plinthW * 0.5 - 0.018 * S), L.footH + L.plinthH * 0.5, sz * (L.plinthD * 0.5 - 0.018 * S));
      animGroup.add(corner);
    }
  }
  footGeo.dispose();
  cornerTrimGeo.dispose();

  // Front Uplight Strip & Mounted Spec Plaque
  const lightBarGeo = makeRoundedBox(L.rackSpanW * 0.82, 0.014 * S, 0.018 * S, 0.005 * S, 2, 2.4);
  const lightBar = markNamedPart(makeMesh('stencil_uplight_strip', lightBarGeo, matGlow, false));
  lightBar.position.set(0, L.trayTopY + 0.004 * S, L.plinthD * 0.5 - 0.032 * S);
  animGroup.add(lightBar);
  lightBarGeo.dispose();

  const plaqueHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.084 * S, 0.036 * S, 0.010 * S, 2, 2.5));
  const plaqueHousing = markNamedPart(makeMesh('stencil_plaque_bezel', plaqueHousingGeo, matBrass));
  mountOnBounds(plaqueHousing, plinthMesh, '+z', 0.010 * S, [0, -0.004 * S, 0], animGroup);
  plaqueHousingGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_stencil_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#191D24';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F5E6C8';
    ctx2d.font = 'bold 46px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('BRASS STENCIL A-Z', w * 0.5, h * 0.42, w - 56);
    ctx2d.fillStyle = glowHex;
    ctx2d.font = 'bold 26px monospace';
    ctx2d.fillText('INTERLOCKING SET · NO. 01', w * 0.5, h * 0.74, w - 64);
  }, {
    width: 512, height: 144, roughness: 0.30, metalness: 0.20,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
  });
  mountSurfaceDecal('stencil_plaque_face', plaqueHousing, matPlaqueDecal, [0.33 * S, 0.064 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // 2. Machined Iron & Brass Display Easel Rack + Rear A-Frame Struts
  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rackSpanW + 0.06 * S, 0.044 * S, 0.088 * S, 0.010 * S, 2, 2.5));
  const baseRail = markNamedPart(makeMesh('stencil_base_rail', railGeo, matIron));
  baseRail.position.set(0, L.railY - 0.016 * S, L.rackZ);
  animGroup.add(baseRail);
  railGeo.dispose();

  const topBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rackSpanW + 0.08 * S, 0.036 * S, 0.056 * S, 0.009 * S, 2, 2.5));
  const topBar = markNamedPart(makeMesh('stencil_top_crossbar', topBarGeo, matIron));
  topBar.position.set(0, L.rackTopY - 0.018 * S, L.rackZ);
  animGroup.add(topBar);
  topBarGeo.dispose();

  const postH = L.rackTopY - L.trayTopY;
  const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, postH, 0.054 * S, 0.010 * S, 2, 2.5));
  const screwGeo = makeLatheProfile(
    [[0, 0], [0.012 * S, 0], [0.012 * S, 0.022 * S], [0.024 * S, 0.024 * S], [0.024 * S, 0.042 * S], [0, 0.044 * S]],
    14
  );

  for (const sx of [-1, 1]) {
    const postX = sx * (L.rackSpanW * 0.5 + 0.015 * S);
    const post = makeMesh(`stencil_rack_post_${sx > 0 ? 'l' : 'r'}`, postGeo, matIron);
    post.position.set(postX, L.trayTopY + postH * 0.5 - 0.008 * S, L.rackZ);
    animGroup.add(post);

    const screw = makeMesh(`stencil_thumb_screw_${sx > 0 ? 'l' : 'r'}`, screwGeo, matBrass);
    screw.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    screw.position.set(postX + sx * 0.016 * S, L.rackTopY - 0.018 * S, L.rackZ);
    animGroup.add(screw);

    // Rear angled A-frame easel support struts (4-view back_34 polish)
    makeStrutBetween(
      `stencil_rear_strut_${sx > 0 ? 'l' : 'r'}`,
      [postX, L.rackTopY - 0.06 * S, L.rackZ - 0.016 * S],
      [postX, L.trayTopY - 0.006 * S, -L.plinthD * 0.36],
      [0.016 * S, 0.018 * S],
      matIron,
      { embed: 0.014 * S, radialSeg: 10, parent: animGroup }
    );

    const anchorFoot = makeMesh(`stencil_rear_foot_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.054 * S, 0.026 * S, 0.054 * S, 0.007 * S, 2, 2.5), matBrass);
    anchorFoot.position.set(postX, L.trayTopY + 0.004 * S, -L.plinthD * 0.36);
    animGroup.add(anchorFoot);
  }
  postGeo.dispose();
  screwGeo.dispose();

  makeStrutBetween(
    'stencil_rear_crossbrace',
    [-(L.rackSpanW * 0.5 + 0.015 * S), L.plateCenterY, L.rackZ - 0.082 * S],
    [+(L.rackSpanW * 0.5 + 0.015 * S), L.plateCenterY, L.rackZ - 0.082 * S],
    0.014 * S,
    matBrass,
    { embed: 0.012 * S, radialSeg: 10, parent: animGroup }
  );

  // 3. Interlocking Brass Stencil Alphabet Plates ("A", "B", "C", "D", "E")
  const LETTERS = ['A', 'B', 'C', 'D', 'E'];
  const plateFrameGeo = bakeConvexEdgeHighlight(
    makeRecessedPanel(L.plateW, L.plateH, L.plateD, 0.022 * S, L.plateD * 0.34, 0.006 * S, { upAxis: '+z' })
  );
  const plateBackPocketGeo = makeRecessedPanel(L.plateW * 0.78, L.plateH * 0.72, 0.018 * S, 0.014 * S, 0.010 * S, 0.004 * S);
  const plateBackingGeo = makeRoundedBox(L.plateW - 0.050 * S, L.plateH - 0.050 * S, 0.010 * S, 0.003 * S, 1, 2.4);
  const interlockTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, L.plateH * 0.84, L.plateD * 0.52, 0.005 * S, 1, 2.5));
  const hangTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.036 * S, L.plateD * 0.58, 0.006 * S, 2, 2.5));
  const rRivet = 0.0085 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);

  function createStencilLetterDecal(letter, idx) {
    return makeCanvasDecal(`mat_stencil_letter_${letter.toLowerCase()}`, (ctx2d, w, h) => {
      // Brushed brass plate backing with dark cutout stencil letter + bridge gaps
      const grad = ctx2d.createLinearGradient(0, 0, w, h);
      grad.addColorStop(0, '#E3B866');
      grad.addColorStop(0.5, pal.brass);
      grad.addColorStop(1, '#9E7330');
      ctx2d.fillStyle = grad;
      ctx2d.fillRect(0, 0, w, h);

      // Subtle inner stamped border
      ctx2d.strokeStyle = 'rgba(42, 28, 12, 0.55)';
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(18, 18, w - 36, h - 36);

      // Registration corner ticks
      ctx2d.fillStyle = '#3A2814';
      ctx2d.fillRect(28, 28, 14, 14);
      ctx2d.fillRect(w - 42, 28, 14, 14);
      ctx2d.fillRect(28, h - 42, 14, 14);
      ctx2d.fillRect(w - 42, h - 42, 14, 14);

      // Bold stencil letter cutout
      ctx2d.fillStyle = pal.stencilInk;
      ctx2d.font = 'bold 310px monospace';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText(letter, w * 0.5, h * 0.50, w - 96);

      // Stencil metal bridge bars across the letter so it reads as authentic die-cut stencil
      ctx2d.fillStyle = pal.brass;
      ctx2d.fillRect(w * 0.48, h * 0.14, w * 0.042, h * 0.72);
      ctx2d.fillRect(w * 0.18, h * 0.485, w * 0.64, h * 0.032);

      // Stamped bottom plate number
      ctx2d.fillStyle = '#3B2914';
      ctx2d.font = 'bold 28px monospace';
      ctx2d.fillText(`0${idx + 1} · ${letter}`, w * 0.5, h - 44, w - 110);
    }, { width: 512, height: 512, roughness: 0.28, metalness: 0.35 });
  }

  for (let i = 0; i < L.plateCount; i++) {
    const letter = LETTERS[i % LETTERS.length];
    const px = (i - (L.plateCount - 1) * 0.5) * L.platePitch;
    const py = L.plateCenterY;
    const pz = L.rackZ;

    const frame = markNamedPart(makeMesh(`stencil_plate_${letter}`, plateFrameGeo, matBrass));
    frame.position.set(px, py, pz);
    animGroup.add(frame);

    const backing = makeMesh(`stencil_plate_backing_${letter}`, plateBackingGeo, matBrass);
    backing.position.set(px, py, pz + L.plateD * 0.5 - L.plateD * 0.34 + 0.008 * S);
    animGroup.add(backing);

    const matLetter = createStencilLetterDecal(letter, i);
    mountSurfaceDecal(`stencil_glyph_${letter}`, backing, matLetter, [L.plateW - 0.062 * S, L.plateH - 0.062 * S], {
      face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const rearPocket = makeMesh(`stencil_plate_rear_${letter}`, plateBackPocketGeo, matIron);
    rearPocket.rotation.y = Math.PI;
    rearPocket.position.set(px, py, pz - L.plateD * 0.5 + 0.004 * S);
    animGroup.add(rearPocket);

    const lockL = makeMesh(`stencil_lock_l_${letter}`, interlockTabGeo, matBrass);
    lockL.position.set(px + L.plateW * 0.5 + 0.004 * S, py, pz - L.plateD * 0.14);
    const lockR = makeMesh(`stencil_lock_r_${letter}`, interlockTabGeo, matBrass);
    lockR.position.set(px - L.plateW * 0.5 - 0.004 * S, py, pz + L.plateD * 0.14);
    animGroup.add(lockL, lockR);

    const hangTab = makeMesh(`stencil_hang_tab_${letter}`, hangTabGeo, matBrass);
    hangTab.position.set(px, py + L.plateH * 0.5 + 0.012 * S, pz);
    animGroup.add(hangTab);

    for (const sy of [-1, 1]) {
      const riv = makeMesh(`stencil_rivet_${letter}_${sy > 0 ? 't' : 'b'}`, rivetGeo, matIron);
      riv.position.set(px + (i % 2 === 0 ? 1 : -1) * (L.plateW * 0.42), py + sy * (L.plateH * 0.42), pz + L.plateD * 0.5 + 0.002 * S);
      animGroup.add(riv);
    }
  }
  plateFrameGeo.dispose();
  plateBackPocketGeo.dispose();
  plateBackingGeo.dispose();
  interlockTabGeo.dispose();
  hangTabGeo.dispose();
  rivetGeo.dispose();

  // 4. Central Rotating 3D Stencil Emblem Crest (core_pivot with idleMotion)
  const rPin = 0.014 * S;
  const crestPinGeo = makeLatheProfile(
    [[0, 0], [rPin * 1.4, 0], [rPin * 1.4, 0.018 * S], [rPin, 0.024 * S], [rPin, 0.072 * S], [0, 0.076 * S]],
    12
  );
  const crestPin = makeMesh('stencil_crest_pin', crestPinGeo, matBrass);
  crestPin.position.set(0, L.rackTopY - 0.006 * S, L.rackZ);
  animGroup.add(crestPin);
  crestPinGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.rackTopY + 0.125 * S, L.rackZ], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.008 * S, bobHz: 0.65 }
  }));

  // Sculpted 3D Beveled Letter "A" Emblem with triangular counter hole (cornerRadius <= 0.35 * wallThickness)
  const letterAOuter = [
    [-0.082 * S, -0.088 * S], [-0.044 * S, -0.088 * S], [-0.030 * S, -0.042 * S],
    [0.030 * S, -0.042 * S], [0.044 * S, -0.088 * S], [0.082 * S, -0.088 * S],
    [0.024 * S, 0.092 * S], [-0.024 * S, 0.092 * S]
  ];
  const letterAHole = [
    [-0.019 * S, -0.010 * S], [0.019 * S, -0.010 * S], [0.0, 0.046 * S]
  ];
  const letterAGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(letterAOuter, 0.030 * S, 0.006 * S, {
    axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 2, holes: [letterAHole]
  }));
  const crestLetterMesh = markNamedPart(makeMesh('stencil_crest_letter_a', letterAGeo, matBrass));
  corePivot.add(crestLetterMesh);
  letterAGeo.dispose();

  const crestGem = makeMesh('stencil_crest_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0))), matGlow, false);
  crestGem.position.set(0, -0.056 * S, 0);
  corePivot.add(crestGem);

  // 5. Optional Workshop Stencil Tools (Dauber Brush, Brass Ink Tin, Leaning Spare Plate "Z")
  if (L.hasStencilTools) {
    // Stencil Dauber Brush resting on front-left of plinth tray
    const brushGroup = K.makeGroup('stencil_dauber_brush');
    const rBrush = 0.024 * S;
    const handleGeo = makeLatheProfile([
      [0, 0], [rBrush * 0.72, 0.008 * S], [rBrush * 0.92, 0.045 * S],
      [rBrush * 0.68, 0.115 * S], [rBrush * 0.86, 0.165 * S], [0, 0.168 * S]
    ], 14);
    const ferruleGeo = makeLatheProfile([
      [0, 0.162 * S], [rBrush * 0.92, 0.162 * S], [rBrush * 0.96, 0.205 * S], [0, 0.206 * S]
    ], 14);
    const bristleGeo = makeLatheProfile([
      [0, 0.202 * S], [rBrush * 0.90, 0.202 * S], [rBrush * 0.98, 0.258 * S], [rBrush * 0.78, 0.272 * S], [0, 0.274 * S]
    ], 14);

    const brushHandle = markNamedPart(makeMesh('stencil_brush_handle', handleGeo, matWood));
    const brushFerrule = makeMesh('stencil_brush_ferrule', ferruleGeo, matBrass);
    const brushBristle = makeMesh('stencil_brush_bristle', bristleGeo, matInk);
    brushGroup.add(brushHandle, brushFerrule, brushBristle);
    brushGroup.rotation.set(0, 0.28, -Math.PI * 0.5);
    brushGroup.position.set(-L.plinthW * 0.34, L.trayTopY + rBrush * 0.76, L.plinthD * 0.22);
    animGroup.add(brushGroup);
    handleGeo.dispose();
    ferruleGeo.dispose();
    bristleGeo.dispose();

    // Brass Ink Tin on front-right of plinth tray
    const rTin = 0.068 * S;
    const tinH = 0.046 * S;
    const tinX = L.plinthW * 0.28;
    const tinZ = L.plinthD * 0.20;
    const tinBodyGeo = makeLatheProfile([
      [0, 0], [rTin * 0.96, 0], [rTin, 0.006 * S], [rTin, tinH - 0.006 * S],
      [rTin * 0.92, tinH], [0, tinH]
    ], 20);
    const tinBody = markNamedPart(makeMesh('stencil_ink_tin', tinBodyGeo, matBrass));
    tinBody.position.set(tinX, L.trayTopY - 0.006 * S, tinZ);
    animGroup.add(tinBody);
    tinBodyGeo.dispose();

    const matTinTopDecal = makeCanvasDecal('mat_stencil_tin_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#1E232C';
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.strokeStyle = '#D4A24C';
      ctx2d.lineWidth = 10;
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.fillStyle = '#F5E6C8';
      ctx2d.font = 'bold 42px monospace';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('INK', w * 0.5, h * 0.46, w * 0.62);
      ctx2d.fillStyle = glowHex;
      ctx2d.font = 'bold 24px monospace';
      ctx2d.fillText('NO. 4', w * 0.5, h * 0.66, w * 0.56);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.22, metalness: 0.20 });
    mountSurfaceDecal('stencil_ink_tin_label', tinBody, matTinTopDecal, [rTin * 1.65, rTin * 1.65], {
      face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Asymmetric Spare Leaning Plate "Z" resting against right post
    const spareGroup = K.makeGroup('stencil_spare_plate_group');
    const spareFrame = markNamedPart(makeMesh(
      'stencil_plate_Z',
      bakeConvexEdgeHighlight(makeRecessedPanel(L.plateW * 0.86, L.plateH * 0.86, L.plateD * 0.78, 0.018 * S, L.plateD * 0.24, 0.005 * S, { upAxis: '+z' })),
      matBrass
    ));
    const spareBack = makeMesh(
      'stencil_plate_backing_Z',
      makeRoundedBox(L.plateW * 0.66, L.plateH * 0.66, 0.008 * S, 0.003 * S, 1, 2.4),
      matBrass
    );
    spareBack.position.set(0, 0, L.plateD * 0.78 * 0.5 - L.plateD * 0.24 + 0.006 * S);
    const matSpareZ = createStencilLetterDecal('Z', 5);
    mountSurfaceDecal('stencil_glyph_Z', spareBack, matSpareZ, [L.plateW * 0.60, L.plateH * 0.60], {
      face: '+z', surfaceOffset: 0.0045 * S, parent: spareGroup
    });
    spareGroup.add(spareFrame, spareBack);
    spareGroup.rotation.set(-0.22, -0.34, 0.14);
    spareGroup.position.set(L.rackSpanW * 0.5 - 0.03 * S, L.trayTopY + L.plateH * 0.42, L.rackZ + 0.145 * S);
    animGroup.add(spareGroup);
  }

  // 6. Standard Sockets & Analytical Collider
  addSocket('label_anchor', animGroup, [0, L.rackTopY + 0.26 * S, L.rackZ], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.trayTopY + 0.008 * S, L.plinthD * 0.22], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_brass_stencil_alphabet',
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