// Asset: stage_bass_box | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Pro 18-inch stage subwoofer bass box with recessed baffle, dual bass-reflex ports,
// rear Class-D heatsink amplifier bay, optional steel grille, and top pole-mount cup.

export const meta = {
  id: 'stage_bass_box',
  name: 'Stage Bass Box',
  pack: 'music_stage',
  archetype: 'ergonomic_furniture',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.58,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'surface_placement', 'audio_equipment', 'customizable_colorway'],
  sceneTags: ['bass_box', 'subwoofer', 'speaker', 'music', 'stage', 'audio', 'concert', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top deck center for stacking satellite speakers, mixers, or stage props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'tour_obsidian',
      options: ['tour_obsidian', 'studio_walnut', 'neon_club']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cabinetWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.72,
      min: 0.56,
      max: 0.92,
      step: 0.06
    },
    hasProtectiveGrille: {
      type: 'boolean',
      group: 'structure',
      default: false
    },
    hasTopPoleMount: {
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
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Touring 18" Bass Box',
      values: { colorway: 'tour_obsidian', accentColor: '', cabinetWidth: 0.72, hasProtectiveGrille: false, hasTopPoleMount: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Studio Sub',
      values: { colorway: 'studio_walnut', accentColor: '', cabinetWidth: 0.56, hasProtectiveGrille: false, hasTopPoleMount: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Festival Armored Sub',
      values: { colorway: 'tour_obsidian', accentColor: '', cabinetWidth: 0.92, hasProtectiveGrille: true, hasTopPoleMount: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Neon Club Bass Rig',
      values: { colorway: 'neon_club', accentColor: '#00E5FF', cabinetWidth: 0.78, hasProtectiveGrille: false, hasTopPoleMount: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Vintage Walnut Grille Sub',
      values: { colorway: 'studio_walnut', accentColor: '#FF9E2C', cabinetWidth: 0.84, hasProtectiveGrille: true, hasTopPoleMount: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'stage_wedge_monitor',
    'concert_line_array_speaker',
    'dj_mixing_console_desk',
    'stage_truss_spotlight_rig'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['tour_obsidian', 'studio_walnut', 'neon_club'], 'tour_obsidian');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cabinetWidth = clamp(options.cabinetWidth, 0.56, 0.92, 0.72);
  const hasProtectiveGrille = options.hasProtectiveGrille !== undefined ? Boolean(options.hasProtectiveGrille) : false;
  const hasTopPoleMount = options.hasTopPoleMount !== undefined ? Boolean(options.hasTopPoleMount) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, cabinetWidth, hasProtectiveGrille, hasTopPoleMount, nightMode, scale: scaleVal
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
    tour_obsidian: { cabinet: '#2B3038', baffle: '#1E2229', rubber: '#191C22', metal: '#8B95A3', brass: '#D4A24C', cone: '#252932', glow: '#00E5FF' },
    studio_walnut: { cabinet: '#7A4E2D', baffle: '#2A2522', rubber: '#1F1C1A', metal: '#9EA8B5', brass: '#E2B454', cone: '#2D2824', glow: '#FF9E2C' },
    neon_club:     { cabinet: '#242236', baffle: '#181626', rubber: '#14121E', metal: '#A3B1C6', brass: '#FF3B6B', cone: '#201D33', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.tour_obsidian;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const cabW = cabinetWidth * S;
  const cabH = 0.84 * S;
  const cabD = 0.62 * S;
  const footH = 0.042 * S;
  const frameBorder = 0.052 * S;
  const baffleRecess = 0.058 * S;
  const innerW = cabW - frameBorder * 2;
  const innerH = cabH - frameBorder * 2;
  const cabCenterY = footH + cabH * 0.5;
  const baffleZ = cabD * 0.5 - baffleRecess + 0.010 * S;
  const rWoofer = Math.min(innerW * 0.43, innerH * 0.34);
  const wooferY = cabCenterY + cabH * 0.095;
  const rPort = Math.min(innerW * 0.135, 0.068 * S);
  const portY = footH + frameBorder + rPort + 0.032 * S;
  const portSpanX = Math.min(innerW * 0.27, cabW * 0.24);
  const smoothCab = Math.min(Math.max(roleProfile.smoothness || 2.45, 2.2), 2.65);

  const L = strictLayout({
    S, cabW, cabH, cabD, footH, frameBorder, baffleRecess,
    innerW, innerH, cabCenterY, baffleZ, rWoofer, wooferY,
    rPort, portY, portSpanX, smoothCab
  });

  const isWood = colorway === 'studio_walnut';
  const matCabinet = makeMat('mat_bass_cabinet', isWood ? 'wood_natural' : 'primary_surface', {
    color: pal.cabinet, roughness: isWood ? 0.74 : 0.84, metalness: 0.02,
    microKind: isWood ? 'wood' : 'leather'
  });
  const matBaffle = makeMat('mat_bass_baffle', 'secondary_trim', {
    color: pal.baffle, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matRubber = makeMat('mat_bass_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.70, metalness: 0.03, microKind: 'rubber'
  });
  const matMetal = makeMat('mat_bass_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.28, metalness: 0.55, hdrMetalness: 0.88, microKind: 'metal'
  });
  const matBrass = makeMat('mat_bass_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matCone = makeMat('mat_bass_cone', 'secondary_trim', {
    color: pal.cone, roughness: 0.44, metalness: 0.10, microKind: 'carbon_weave'
  });
  const matDustcap = makeMat('mat_bass_dustcap', 'secondary_trim', {
    color: pal.rubber, roughness: 0.16, metalness: 0.18
  });
  const matGlow = makeMat('mat_bass_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.tour_obsidian;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_bass_cabinet) matByName.mat_bass_cabinet.color.set(p.cabinet);
    if (matByName.mat_bass_baffle) matByName.mat_bass_baffle.color.set(p.baffle);
    if (matByName.mat_bass_rubber) matByName.mat_bass_rubber.color.set(p.rubber);
    if (matByName.mat_bass_metal) matByName.mat_bass_metal.color.set(p.metal);
    if (matByName.mat_bass_brass) matByName.mat_bass_brass.color.set(p.brass);
    if (matByName.mat_bass_cone) matByName.mat_bass_cone.color.set(p.cone);
    if (matByName.mat_bass_dustcap) matByName.mat_bass_dustcap.color.set(p.rubber);
    if (matByName.mat_bass_glow) {
      matByName.mat_bass_glow.color.set(gHex);
      setDayEmissive(matByName.mat_bass_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_bass_glow, gHex, 1.45);
    }
  });

  // 1. Primary recessed cabinet shell + inner acoustic baffle
  const cabGeo = makeRecessedPanel(L.cabW, L.cabH, L.cabD, L.frameBorder, L.baffleRecess, 0.018 * S, { upAxis: '+z' });
  const cabMesh = markNamedPart(makeMesh('bass_cabinet_body', cabGeo, matCabinet));
  cabMesh.position.set(0, L.cabCenterY, 0);
  animGroup.add(cabMesh);
  cabGeo.dispose();

  const baffleGeo = makeRoundedBox(L.innerW - 0.008 * S, L.innerH - 0.008 * S, 0.014 * S, 0.005 * S, 1, 2.5);
  const baffleMesh = markNamedPart(makeMesh('bass_front_baffle', baffleGeo, matBaffle));
  baffleMesh.position.set(0, L.cabCenterY, L.baffleZ - 0.002 * S);
  animGroup.add(baffleMesh);
  baffleGeo.dispose();

  // 2. Heavy rubber isolation feet + 8 road-case corner protectors
  const rFoot = 0.044 * S;
  const footGeo = makeLatheProfile([
    [0, 0], [rFoot * 0.88, 0], [rFoot, L.footH * 0.22],
    [rFoot * 0.94, L.footH * 0.78], [rFoot * 0.78, L.footH + 0.010 * S], [0, L.footH + 0.010 * S]
  ], 14);
  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.088 * S, 0.088 * S, 0.018 * S, 2, L.smoothCab));
  const rivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const fTag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`bass_foot_${fTag}`, footGeo, matRubber);
      foot.position.set(sx * (L.cabW * 0.5 - 0.085 * S), 0, sz * (L.cabD * 0.5 - 0.085 * S));
      animGroup.add(foot);

      for (const sy of [-1, 1]) {
        const cTag = `${fTag}_${sy > 0 ? 't' : 'd'}`;
        const corner = makeMesh(`bass_corner_${cTag}`, cornerGeo, matMetal);
        corner.position.set(
          sx * (L.cabW * 0.5 - 0.036 * S),
          L.cabCenterY + sy * (L.cabH * 0.5 - 0.036 * S),
          sz * (L.cabD * 0.5 - 0.036 * S)
        );
        animGroup.add(corner);

        const rivet = makeMesh(`bass_corner_rivet_${cTag}`, rivetGeo, matBrass);
        rivet.position.set(
          sx * (L.cabW * 0.5 + 0.009 * S),
          L.cabCenterY + sy * (L.cabH * 0.5 - 0.036 * S),
          sz * (L.cabD * 0.5 - 0.036 * S)
        );
        animGroup.add(rivet);
      }
    }
  }
  footGeo.dispose(); cornerGeo.dispose(); rivetGeo.dispose();

  // 3. Hero 18" sculpted woofer assembly (basket flange, half-roll surround, ribbed cone, dustcap, bolts)
  const rFlange = L.rWoofer * 1.06;
  const basketGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rWoofer * 0.86, 0], [rFlange, 0], [rFlange, 0.016 * S],
    [L.rWoofer * 0.94, 0.022 * S], [L.rWoofer * 0.86, 0.014 * S], [L.rWoofer * 0.86, 0]
  ], 28));
  const basketMesh = markNamedPart(makeMesh('bass_woofer_basket', basketGeo, matMetal));
  basketMesh.rotation.x = Math.PI * 0.5;
  basketMesh.position.set(0, L.wooferY, L.baffleZ + 0.004 * S);
  animGroup.add(basketMesh);
  basketGeo.dispose();

  const surroundGeo = makeLatheProfile([
    [L.rWoofer * 0.72, 0.004 * S],
    [L.rWoofer * 0.77, 0.024 * S],
    [L.rWoofer * 0.83, 0.030 * S],
    [L.rWoofer * 0.89, 0.022 * S],
    [L.rWoofer * 0.93, 0.008 * S],
    [L.rWoofer * 0.72, 0.004 * S]
  ], 28);
  const surroundMesh = markNamedPart(makeMesh('bass_woofer_surround', surroundGeo, matRubber));
  surroundMesh.rotation.x = Math.PI * 0.5;
  surroundMesh.position.set(0, L.wooferY, L.baffleZ + 0.006 * S);
  animGroup.add(surroundMesh);
  surroundGeo.dispose();

  const coneGeo = makeLatheProfile([
    [0, -0.026 * S],
    [L.rWoofer * 0.28, -0.026 * S],
    [L.rWoofer * 0.48, -0.014 * S],
    [L.rWoofer * 0.64, -0.002 * S],
    [L.rWoofer * 0.75, 0.012 * S],
    [L.rWoofer * 0.75, 0.002 * S],
    [0, -0.032 * S]
  ], 28);
  const coneMesh = markNamedPart(makeMesh('bass_woofer_cone', coneGeo, matCone));
  coneMesh.rotation.x = Math.PI * 0.5;
  coneMesh.position.set(0, L.wooferY, L.baffleZ + 0.014 * S);
  animGroup.add(coneMesh);
  coneGeo.dispose();

  const rDust = L.rWoofer * 0.30;
  const dustGeo = makeLatheProfile([
    [0, -0.010 * S],
    [rDust, -0.010 * S],
    [rDust * 0.94, 0.006 * S],
    [rDust * 0.70, 0.020 * S],
    [rDust * 0.36, 0.028 * S],
    [0, 0.031 * S]
  ], 22);
  const dustMesh = markNamedPart(makeMesh('bass_woofer_dustcap', dustGeo, matDustcap));
  dustMesh.rotation.x = Math.PI * 0.5;
  dustMesh.position.set(0, L.wooferY, L.baffleZ + 0.002 * S);
  animGroup.add(dustMesh);
  dustGeo.dispose();

  const accentRingGeo = new THREE.TorusGeometry(rDust * 1.03, 0.0045 * S, 8, 28);
  const accentRing = makeMesh('bass_woofer_accent_ring', accentRingGeo, matGlow, false);
  accentRing.position.set(0, L.wooferY, L.baffleZ - 0.004 * S);
  animGroup.add(accentRing);
  accentRingGeo.dispose();

  const boltGeo = new THREE.CylinderGeometry(0.0085 * S, 0.0085 * S, 0.010 * S, 6);
  const rBoltRing = L.rWoofer * 1.005;
  for (let i = 0; i < 8; i++) {
    const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
    const bolt = makeMesh(`bass_woofer_bolt_${i + 1}`, boltGeo, matBrass);
    bolt.rotation.x = Math.PI * 0.5;
    bolt.position.set(Math.cos(ang) * rBoltRing, L.wooferY + Math.sin(ang) * rBoltRing, L.baffleZ + 0.022 * S);
    animGroup.add(bolt);
  }
  boltGeo.dispose();

  // 4. Twin lower bass-reflex flared ports
  const portOuterGeo = makeLatheProfile([
    [L.rPort * 0.72, -0.018 * S], [L.rPort * 0.76, 0.008 * S], [L.rPort * 1.04, 0.018 * S],
    [L.rPort * 1.12, 0.012 * S], [L.rPort * 1.12, 0], [L.rPort * 0.72, -0.018 * S]
  ], 18);
  const portCavityGeo = new THREE.CylinderGeometry(L.rPort * 0.71, L.rPort * 0.71, 0.012 * S, 16);
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const portRing = markNamedPart(makeMesh(`bass_port_bezel_${tag}`, portOuterGeo, matRubber));
    portRing.rotation.x = Math.PI * 0.5;
    portRing.position.set(sgn * L.portSpanX, L.portY, L.baffleZ + 0.004 * S);
    const portCore = makeMesh(`bass_port_cavity_${tag}`, portCavityGeo, matBaffle, false);
    portCore.rotation.x = Math.PI * 0.5;
    portCore.position.set(sgn * L.portSpanX, L.portY, L.baffleZ - 0.002 * S);
    animGroup.add(portRing, portCore);
  }
  portOuterGeo.dispose(); portCavityGeo.dispose();

  // 5. Front upper brand badge plaque + localized LED VU meter bar
  const plaqueW = Math.min(0.22 * S, L.cabW * 0.34);
  const plaqueH = 0.036 * S;
  const plaqueMesh = markNamedPart(makeMesh(
    'bass_brand_plaque',
    bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.012 * S, 0.004 * S, 1, 2.5)),
    matMetal
  ));
  plaqueMesh.position.set(0, L.footH + L.cabH - L.frameBorder * 0.5, L.cabD * 0.5 + 0.006 * S);
  animGroup.add(plaqueMesh);

  const matBrandDecal = makeCanvasDecal('mat_bass_brand_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#181C22';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#F2F5F8';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('BASS-X 1800W', w * 0.5, h * 0.52, w - 24);
  }, { width: 256, height: 64, roughness: 0.30, metalness: 0.20 });
  mountSurfaceDecal('bass_brand_decal', plaqueMesh, matBrandDecal, [plaqueW * 0.92, plaqueH * 0.84], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const ledHousing = makeMesh('bass_led_housing', makeRoundedBox(0.095 * S, 0.022 * S, 0.012 * S, 0.004 * S, 1, 2.5), matRubber);
  ledHousing.position.set(L.cabW * 0.32, L.footH + L.cabH - L.frameBorder * 0.5, L.cabD * 0.5 + 0.005 * S);
  const ledBar = markNamedPart(makeMesh('bass_led_vu_bar', makeRoundedBox(0.074 * S, 0.009 * S, 0.006 * S, 0.002 * S, 1, 2.4), matGlow, false));
  ledBar.position.set(L.cabW * 0.32, L.footH + L.cabH - L.frameBorder * 0.5, L.cabD * 0.5 + 0.010 * S);
  animGroup.add(ledHousing, ledBar);

  // 6. Optional heavy steel protective front grille (structure toggle)
  if (hasProtectiveGrille) {
    const grilleZ = L.cabD * 0.5 - 0.010 * S;
    const gW = L.innerW - 0.010 * S;
    const gH = L.innerH - 0.010 * S;
    const barThick = 0.014 * S;

    const topBar = markNamedPart(makeMesh('bass_grille_top', bakeConvexEdgeHighlight(makeRoundedBox(gW, barThick, 0.016 * S, 0.004 * S, 1, 2.5)), matMetal));
    topBar.position.set(0, L.cabCenterY + gH * 0.5 - barThick * 0.5, grilleZ);
    const botBar = makeMesh('bass_grille_bot', bakeConvexEdgeHighlight(makeRoundedBox(gW, barThick, 0.016 * S, 0.004 * S, 1, 2.5)), matMetal);
    botBar.position.set(0, L.cabCenterY - gH * 0.5 + barThick * 0.5, grilleZ);
    animGroup.add(topBar, botBar);

    for (const sgn of [-1, 1]) {
      const sideBar = makeMesh(`bass_grille_side_${sgn > 0 ? 'l' : 'r'}`, bakeConvexEdgeHighlight(makeRoundedBox(barThick, gH - barThick * 2, 0.016 * S, 0.004 * S, 1, 2.5)), matMetal);
      sideBar.position.set(sgn * (gW * 0.5 - barThick * 0.5), L.cabCenterY, grilleZ);
      animGroup.add(sideBar);
    }

    const louverCount = 7;
    const louverGeo = makeRoundedBox(gW - barThick * 2 + 0.006 * S, 0.009 * S, 0.010 * S, 0.003 * S, 1, 2.4);
    for (let i = 0; i < louverCount; i++) {
      const u = (i + 1) / (louverCount + 1);
      const ly = (L.cabCenterY - gH * 0.5 + barThick) + u * (gH - barThick * 2);
      const louver = makeMesh(`bass_grille_louver_${i + 1}`, louverGeo, matMetal);
      louver.position.set(0, ly, grilleZ - 0.002 * S);
      animGroup.add(louver);
    }
    louverGeo.dispose();

    const vRibGeo = makeRoundedBox(0.008 * S, gH - barThick * 2 + 0.006 * S, 0.008 * S, 0.002 * S, 1, 2.4);
    for (const sgn of [-1, 1]) {
      const rib = makeMesh(`bass_grille_rib_${sgn > 0 ? 'l' : 'r'}`, vRibGeo, matMetal);
      rib.position.set(sgn * gW * 0.22, L.cabCenterY, grilleZ + 0.004 * S);
      animGroup.add(rib);
    }
    vRibGeo.dispose();
  }

  // 7. Side recessed carry handles (+/-X views)
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const pocketW = 0.044 * S;
    const pocketH = 0.145 * S;
    const pocketD = 0.175 * S;
    const pocketGeo = makeRecessedPanel(pocketW, pocketH, pocketD, 0.016 * S, 0.032 * S, 0.006 * S, {
      upAxis: sgn > 0 ? '+x' : '-x'
    });
    const pocket = markNamedPart(makeMesh(`bass_handle_pocket_${tag}`, pocketGeo, matMetal));
    pocket.position.set(sgn * (L.cabW * 0.5 - pocketW * 0.5 + 0.008 * S), L.cabCenterY + 0.04 * S, 0);
    animGroup.add(pocket);
    pocketGeo.dispose();

    makeStrutBetween(
      `bass_handle_bar_${tag}`,
      [sgn * (L.cabW * 0.5 - 0.004 * S), L.cabCenterY + 0.04 * S, -pocketD * 0.36],
      [sgn * (L.cabW * 0.5 - 0.004 * S), L.cabCenterY + 0.04 * S, pocketD * 0.36],
      0.011 * S,
      matRubber,
      { parent: animGroup, embed: 0.014 * S }
    );
  }

  // 8. Top-down detail: stacking skids + optional 35mm pole-mount cup & fly-bars
  const skidGeo = makeRoundedBox(0.042 * S, 0.014 * S, L.cabD * 0.64, 0.005 * S, 1, 2.5);
  for (const sgn of [-1, 1]) {
    const skid = makeMesh(`bass_top_skid_${sgn > 0 ? 'l' : 'r'}`, skidGeo, matRubber);
    skid.position.set(sgn * (L.cabW * 0.32), L.footH + L.cabH + 0.005 * S, 0);
    animGroup.add(skid);
  }
  skidGeo.dispose();

  if (hasTopPoleMount) {
    const rCup = 0.068 * S;
    const cupGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [rCup, 0], [rCup, 0.012 * S],
      [rCup * 0.52, 0.014 * S], [rCup * 0.44, 0.004 * S], [0, 0.004 * S]
    ], 18));
    const poleCup = markNamedPart(makeMesh('bass_top_pole_cup', cupGeo, matMetal));
    poleCup.position.set(0, L.footH + L.cabH + 0.002 * S, 0);
    animGroup.add(poleCup);
    cupGeo.dispose();

    const cupWell = makeMesh('bass_pole_well', new THREE.CylinderGeometry(rCup * 0.38, rCup * 0.38, 0.010 * S, 14), matBaffle, false);
    cupWell.position.set(0, L.footH + L.cabH + 0.008 * S, 0);
    animGroup.add(cupWell);

    const flyGeo = new THREE.TorusGeometry(0.022 * S, 0.006 * S, 8, 14);
    for (const sgn of [-1, 1]) {
      const flyRing = makeMesh(`bass_fly_point_${sgn > 0 ? 'l' : 'r'}`, flyGeo, matBrass);
      flyRing.position.set(sgn * (L.cabW * 0.36), L.footH + L.cabH + 0.018 * S, -L.cabD * 0.30);
      animGroup.add(flyRing);
    }
    flyGeo.dispose();
  }

  // 9. Rear Class-D amplifier heatsink & I/O bay (-Z Back 3/4 view)
  const ampW = Math.min(L.cabW * 0.62, 0.44 * S);
  const ampH = L.cabH * 0.56;
  const ampD = 0.036 * S;
  const ampGeo = makeRecessedPanel(ampW, ampH, ampD, 0.022 * S, 0.020 * S, 0.006 * S, { upAxis: '-z' });
  const ampBay = markNamedPart(makeMesh('bass_rear_amp_bay', ampGeo, matMetal));
  ampBay.position.set(0, L.cabCenterY + 0.02 * S, -L.cabD * 0.5 - ampD * 0.5 + 0.014 * S);
  animGroup.add(ampBay);
  ampGeo.dispose();

  const ampBackZ = -L.cabD * 0.5 - 0.006 * S;
  const finGeo = makeRoundedBox(0.009 * S, ampH * 0.34, 0.022 * S, 0.002 * S, 1, 2.4);
  for (let i = 0; i < 6; i++) {
    const fx = ((i / 5) - 0.5) * (ampW * 0.72);
    const fin = makeMesh(`bass_heatsink_fin_${i + 1}`, finGeo, matBaffle);
    fin.position.set(fx, L.cabCenterY + ampH * 0.24, ampBackZ - 0.004 * S);
    animGroup.add(fin);
  }
  finGeo.dispose();

  const rKnob = 0.020 * S;
  const knobGeo = makeLatheProfile([
    [0, 0], [rKnob, 0], [rKnob * 0.92, 0.020 * S], [rKnob * 0.76, 0.024 * S], [0, 0.024 * S]
  ], 14);
  for (const [kIdx, kx] of [[1, -ampW * 0.22], [2, -ampW * 0.04]]) {
    const knob = markNamedPart(makeMesh(`bass_rear_knob_${kIdx}`, knobGeo, matBrass));
    knob.rotation.x = -Math.PI * 0.5;
    knob.position.set(kx, L.cabCenterY - 0.02 * S, ampBackZ);
    animGroup.add(knob);
  }
  knobGeo.dispose();

  const xlrGeo = new THREE.CylinderGeometry(0.016 * S, 0.016 * S, 0.016 * S, 12);
  for (const [jIdx, jx] of [[1, ampW * 0.14], [2, ampW * 0.28]]) {
    const jack = makeMesh(`bass_rear_xlr_${jIdx}`, xlrGeo, matRubber);
    jack.rotation.x = Math.PI * 0.5;
    jack.position.set(jx, L.cabCenterY - 0.02 * S, ampBackZ - 0.004 * S);
    animGroup.add(jack);
  }
  xlrGeo.dispose();

  const specPlateW = ampW * 0.78;
  const specPlateH = ampH * 0.22;
  const specPlate = makeMesh(
    'bass_rear_spec_plate',
    makeRoundedBox(specPlateW, specPlateH, 0.008 * S, 0.003 * S, 1, 2.4),
    matBaffle
  );
  specPlate.position.set(0, L.cabCenterY - ampH * 0.26, ampBackZ - 0.002 * S);
  animGroup.add(specPlate);

  const matSpecDecal = makeCanvasDecal('mat_bass_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#14171D';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#8B95A3';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(5, 5, w - 10, h - 10);
    ctx2d.fillStyle = '#E6ECF2';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('CLASS-D 1800W DSP', w * 0.5, h * 0.38, w - 20);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.fillText('32Hz - 180Hz  |  XLR / SPEAKON', w * 0.5, h * 0.72, w - 20);
  }, { width: 256, height: 96, roughness: 0.34, metalness: 0.15 });
  mountSurfaceDecal('bass_rear_spec_decal', specPlate, matSpecDecal, [specPlateW * 0.94, specPlateH * 0.88], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  addSocket('top_stack', animGroup, [0, L.footH + L.cabH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_bass_box_main',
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