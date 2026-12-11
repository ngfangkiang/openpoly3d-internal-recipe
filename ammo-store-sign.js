// Asset: ammo_store_sign | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Blueprint: Heavy-duty freestanding armory storefront sign with recessed double-sided lightbox,
// sculpted brass cartridge marquee crest, gooseneck floodlamps, and tactical plinth cluster.

export const meta = {
  id: 'ammo_store_sign',
  name: 'Ammo Store Sign',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.05,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'night_illuminated', 'customizable_colorway', 'shop_landmark'],
  sceneTags: ['signage', 'ammo', 'gunshop', 'store', 'billboard', 'industrial', 'neon', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of the marquee header beam for mounting beacons, birds, or antennas',
    slot_1: 'Front plinth deck slot for placing extra ammo crates, lanterns, or shop props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'brass_armory',
      options: ['brass_armory', 'tactical_olive', 'neon_outpost']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    signHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.85,
      min: 2.40,
      max: 3.60,
      step: 0.15
    },
    signWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.55,
      min: 1.20,
      max: 2.00,
      step: 0.10
    },
    hasBulletMarquee: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasAmmoCrateBase: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Brass Armory Hero',
      values: {
        colorway: 'brass_armory',
        accentColor: '',
        signHeight: 2.85,
        signWidth: 1.55,
        hasBulletMarquee: true,
        hasAmmoCrateBase: true,
        nightMode: false
      }
    },
    compact_min: {
      label: 'Compact Field Sign',
      values: {
        colorway: 'tactical_olive',
        accentColor: '',
        signHeight: 2.40,
        signWidth: 1.20,
        hasBulletMarquee: false,
        hasAmmoCrateBase: false,
        nightMode: false
      }
    },
    grand_max: {
      label: 'Grand Armory Billboard',
      values: {
        colorway: 'brass_armory',
        accentColor: '#FF9E2C',
        signHeight: 3.45,
        signWidth: 1.90,
        hasBulletMarquee: true,
        hasAmmoCrateBase: true,
        nightMode: false
      }
    },
    night_or_state: {
      label: 'Neon Outpost Night',
      values: {
        colorway: 'neon_outpost',
        accentColor: '#00E5FF',
        signHeight: 2.85,
        signWidth: 1.65,
        hasBulletMarquee: true,
        hasAmmoCrateBase: false,
        nightMode: true
      }
    },
    alt_silhouette: {
      label: 'Tactical Depot Standard',
      values: {
        colorway: 'tactical_olive',
        accentColor: '#FF3B6B',
        signHeight: 3.15,
        signWidth: 1.40,
        hasBulletMarquee: false,
        hasAmmoCrateBase: true,
        nightMode: false
      }
    }
  },
  relatedAssets: [
    'ammo_supply_crate',
    'shop_overhead_lantern',
    'wooden_target_stand',
    'weapon_rack_display'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeBeveledExtrude, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['brass_armory', 'tactical_olive', 'neon_outpost'], 'brass_armory');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const signHeight = clamp(options.signHeight, 2.40, 3.60, 2.85);
  const signWidth = clamp(options.signWidth, 1.20, 2.00, 1.55);
  const hasBulletMarquee = options.hasBulletMarquee !== undefined ? Boolean(options.hasBulletMarquee) : true;
  const hasAmmoCrateBase = options.hasAmmoCrateBase !== undefined ? Boolean(options.hasAmmoCrateBase) : true;
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, signHeight, signWidth, hasBulletMarquee, hasAmmoCrateBase, nightMode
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
    brass_armory: {
      panel: '#4B3A2C',
      frame: '#3A414A',
      brass: '#D4A24C',
      copper: '#C86D44',
      concrete: '#7A828E',
      crate: '#4F6344',
      hazard: '#E5A823',
      glow: '#FF9E2C',
      boardBg: '#231D18',
      boardText: '#FFF2D6'
    },
    tactical_olive: {
      panel: '#3B4A38',
      frame: '#2E343B',
      brass: '#C99A45',
      copper: '#B8623C',
      concrete: '#6E757E',
      crate: '#5B4631',
      hazard: '#E0B028',
      glow: '#FF9E2C',
      boardBg: '#1F281E',
      boardText: '#F2EAD5'
    },
    neon_outpost: {
      panel: '#2A3346',
      frame: '#2A2F38',
      brass: '#B8C4D0',
      copper: '#D47B4A',
      concrete: '#636B78',
      crate: '#3C4656',
      hazard: '#F2B83B',
      glow: '#00E5FF',
      boardBg: '#141B29',
      boardText: '#E8F7FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.brass_armory;
  const glowHex = resolveHex(accentColor, pal.glow);

  const plinthH = 0.24;
  const plinthCollarH = 0.06;
  const plinthTopY = plinthH + plinthCollarH;
  const postW = 0.13;
  const postX = signWidth * 0.5 + postW * 0.5 + 0.08;
  const plinthW = (postX + postW * 0.5) * 2 + 0.44;
  const plinthD = 0.78;
  const headerH = 0.14;
  const headerY = signHeight - (hasBulletMarquee ? 0.44 : 0.16);
  const postTopY = headerY + headerH * 0.5;
  const postH = postTopY - plinthTopY + 0.03;
  const boxH = clamp(signHeight * 0.34, 0.78, 1.12, 0.94);
  const boxW = signWidth;
  const boxD = 0.22;
  const boxCenterY = headerY - headerH * 0.5 - boxH * 0.5 - 0.14;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.4);

  const L = strictLayout({
    plinthH, plinthCollarH, plinthTopY, plinthW, plinthD,
    postW, postX, postH, postTopY,
    headerH, headerY,
    boxW, boxH, boxD, boxCenterY,
    smooth,
    hasBulletMarquee, hasAmmoCrateBase
  });

  const matConcrete = makeMat('mat_sign_concrete', 'stone_mineral', {
    color: pal.concrete, roughness: 0.88, metalness: 0.02, weathering: 'subtle'
  });
  const matIron = makeMat('mat_sign_iron', 'metal_hardware', {
    color: pal.frame, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86,
    microKind: 'panel_lines', weathering: 'subtle'
  });
  const matPanel = makeMat('mat_sign_panel', 'primary_surface', {
    color: pal.panel, roughness: 0.46, metalness: 0.16,
    microKind: 'panel_lines', weathering: 'subtle'
  });
  const matBrass = makeMat('mat_sign_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matCopper = makeMat('mat_sign_copper', 'secondary_trim', {
    color: pal.copper, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matCrate = makeMat('mat_ammo_crate', 'wood_natural', {
    color: pal.crate, roughness: 0.74, metalness: 0.04, weathering: 'subtle'
  });
  const matHazard = makeMat('mat_sign_hazard', 'secondary_trim', {
    color: pal.hazard, roughness: 0.48, metalness: 0.08
  });
  const matGlow = makeMat('mat_sign_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  const matFrontBoard = makeCanvasDecal('mat_sign_front_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.boardBg;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(26, 26, w - 52, h - 52);

    ctx2d.fillStyle = pal.hazard;
    ctx2d.fillRect(36, 36, 30, 10);
    ctx2d.fillRect(w - 66, 36, 30, 10);
    ctx2d.fillRect(36, h - 46, 30, 10);
    ctx2d.fillRect(w - 66, h - 46, 30, 10);

    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, 62, 16, 0, Math.PI * 2);
    ctx2d.moveTo(w * 0.5 - 24, 62);
    ctx2d.lineTo(w * 0.5 + 24, 62);
    ctx2d.moveTo(w * 0.5, 38);
    ctx2d.lineTo(w * 0.5, 86);
    ctx2d.stroke();

    ctx2d.fillStyle = pal.boardText;
    ctx2d.font = 'bold 68px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('AMMO STORE', w * 0.5, h * 0.54, w - 84);

    ctx2d.fillStyle = pal.brass;
    ctx2d.fillRect(68, h * 0.72, w - 136, 4);

    ctx2d.fillStyle = glowHex;
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('ROUNDS  •  SHELLS  •  GEAR', w * 0.5, h * 0.82, w - 92);
  }, {
    width: 512, height: 256, roughness: 0.32, metalness: 0.10, transparent: false,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.14,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.95
  });

  const matBackBoard = makeCanvasDecal('mat_sign_back_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.boardBg;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.strokeStyle = pal.hazard;
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(26, 26, w - 52, h - 52);

    ctx2d.fillStyle = pal.boardText;
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('AMMO & SUPPLY', w * 0.5, h * 0.42, w - 88);

    ctx2d.fillStyle = pal.brass;
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText('RELOAD STATION  •  OPEN', w * 0.5, h * 0.68, w - 92);
  }, {
    width: 512, height: 256, roughness: 0.36, metalness: 0.10, transparent: false,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.10,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.72
  });

  const matMiniPlaque = makeCanvasDecal('mat_sign_open_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1C2026';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = glowHex;
    ctx2d.font = 'bold 58px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('OPEN', w * 0.5, h * 0.52, w - 36);
  }, {
    width: 256, height: 128, roughness: 0.28, metalness: 0.12, transparent: false,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.10,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.brass_armory;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_sign_concrete) matByName.mat_sign_concrete.color.set(p.concrete);
    if (matByName.mat_sign_iron) matByName.mat_sign_iron.color.set(p.frame);
    if (matByName.mat_sign_panel) matByName.mat_sign_panel.color.set(p.panel);
    if (matByName.mat_sign_brass) matByName.mat_sign_brass.color.set(p.brass);
    if (matByName.mat_sign_copper) matByName.mat_sign_copper.color.set(p.copper);
    if (matByName.mat_ammo_crate) matByName.mat_ammo_crate.color.set(p.crate);
    if (matByName.mat_sign_hazard) matByName.mat_sign_hazard.color.set(p.hazard);
    if (matByName.mat_sign_glow) {
      matByName.mat_sign_glow.color.set(gHex);
      setDayEmissive(matByName.mat_sign_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_sign_glow, gHex, 1.55);
    }
    if (matByName.mat_sign_front_decal) {
      setDayEmissive(matByName.mat_sign_front_decal, '#FFFFFF', 0.14);
      setNightEmissive(matByName.mat_sign_front_decal, '#FFFFFF', 0.95);
    }
    if (matByName.mat_sign_back_decal) {
      setDayEmissive(matByName.mat_sign_back_decal, '#FFFFFF', 0.10);
      setNightEmissive(matByName.mat_sign_back_decal, '#FFFFFF', 0.72);
    }
    if (matByName.mat_sign_open_decal) {
      setDayEmissive(matByName.mat_sign_open_decal, gHex, 0.18);
      setNightEmissive(matByName.mat_sign_open_decal, gHex, 1.10);
    }
  });

  // 1. Stepped Concrete Plinth & Steel Base Collar
  const plinthGeo = makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.032, 2, L.smooth, 0.92);
  const plinthMesh = markNamedPart(makeMesh('sign_plinth', plinthGeo, matConcrete));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW - 0.14, L.plinthCollarH, L.plinthD - 0.14, 0.016, 2, L.smooth));
  const collarMesh = markNamedPart(makeMesh('sign_plinth_collar', collarGeo, matIron));
  collarMesh.position.set(0, L.plinthH + L.plinthCollarH * 0.5 - 0.008, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  // 2. Twin Steel Support Posts, Footplates & Diagonal Gussets
  const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, L.postH, L.postW, 0.018, 2, L.smooth));
  const flangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.12, 0.044, L.postW + 0.12, 0.010, 1, 2.8));
  const boltGeo = new THREE.CylinderGeometry(0.014, 0.014, 0.024, 6);
  const sleeveGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.04, 0.10, L.postW + 0.04, 0.012, 1, 2.8));

  for (const [idx, sx] of [-1, 1].entries()) {
    const tag = sx > 0 ? 'l' : 'r';
    const px = sx * L.postX;

    const post = markNamedPart(makeMesh(`sign_post_${tag}`, postGeo, matIron));
    post.position.set(px, L.plinthTopY + L.postH * 0.5 - 0.02, 0);
    animGroup.add(post);

    const flange = makeMesh(`sign_post_flange_${tag}`, flangeGeo, matBrass);
    flange.position.set(px, L.plinthTopY + 0.014, 0);
    animGroup.add(flange);

    for (const bx of [-1, 1]) {
      for (const bz of [-1, 1]) {
        const bolt = makeMesh(`sign_base_bolt_${tag}_${bx > 0 ? 'a' : 'b'}_${bz > 0 ? 'f' : 'r'}`, boltGeo, matIron);
        bolt.position.set(px + bx * (L.postW * 0.5 + 0.026), L.plinthTopY + 0.036, bz * (L.postW * 0.5 + 0.026));
        animGroup.add(bolt);
      }
    }

    const sleeveLow = makeMesh(`sign_post_sleeve_low_${tag}`, sleeveGeo, matBrass);
    sleeveLow.position.set(px, L.boxCenterY - L.boxH * 0.34, 0);
    animGroup.add(sleeveLow);

    const sleeveHigh = makeMesh(`sign_post_sleeve_high_${tag}`, sleeveGeo, matBrass);
    sleeveHigh.position.set(px, L.boxCenterY + L.boxH * 0.34, 0);
    animGroup.add(sleeveHigh);

    const gusset = makeStrutBetween(
      `sign_post_gusset_${tag}`,
      [px - sx * 0.24, L.plinthTopY - 0.01, 0],
      [px, L.plinthTopY + 0.36, 0],
      [0.026, 0.022],
      matIron,
      { embed: 0.02, radialSeg: 8 }
    );
    animGroup.add(gusset);

    const clampTop = makeStrutBetween(
      `sign_mount_clamp_top_${tag}`,
      [px, L.boxCenterY + L.boxH * 0.34, 0],
      [sx * (L.boxW * 0.5 - 0.02), L.boxCenterY + L.boxH * 0.34, 0],
      0.024,
      matBrass,
      { embed: 0.02, radialSeg: 8 }
    );
    animGroup.add(clampTop);

    const clampBot = makeStrutBetween(
      `sign_mount_clamp_bot_${tag}`,
      [px, L.boxCenterY - L.boxH * 0.34, 0],
      [sx * (L.boxW * 0.5 - 0.02), L.boxCenterY - L.boxH * 0.34, 0],
      0.024,
      matBrass,
      { embed: 0.02, radialSeg: 8 }
    );
    animGroup.add(clampBot);

    if (idx === 0) {
      // Lower tie-beam stabilizing twin posts below the main cabinet
      const tieBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postX * 2 - 0.04, 0.075, 0.085, 0.012, 1, 2.8));
      const tieBeam = markNamedPart(makeMesh('sign_lower_tie_beam', tieBeamGeo, matIron));
      tieBeam.position.set(0, L.boxCenterY - L.boxH * 0.5 - 0.16, 0);
      animGroup.add(tieBeam);
      tieBeamGeo.dispose();
    }
  }
  postGeo.dispose(); flangeGeo.dispose(); boltGeo.dispose(); sleeveGeo.dispose();

  // 3. Top Header Beam & End Caps
  const headerW = L.postX * 2 + L.postW + 0.26;
  const headerGeo = bakeConvexEdgeHighlight(makeRoundedBox(headerW, L.headerH, 0.22, 0.022, 2, L.smooth));
  const headerMesh = markNamedPart(makeMesh('sign_header_beam', headerGeo, matIron));
  headerMesh.position.set(0, L.headerY, 0);
  animGroup.add(headerMesh);
  headerGeo.dispose();

  const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.08, L.headerH + 0.036, 0.25, 0.014, 1, 2.8));
  for (const sx of [-1, 1]) {
    const cap = makeMesh(`sign_header_cap_${sx > 0 ? 'l' : 'r'}`, capGeo, matBrass);
    cap.position.set(sx * (headerW * 0.5 - 0.01), L.headerY, 0);
    animGroup.add(cap);
  }
  capGeo.dispose();

  // 4. Main Double-Sided Recessed Lightbox Cabinet + Decals + Marquee Bulbs
  const cabinetGeo = makeRoundedBox(L.boxW, L.boxH, L.boxD, 0.028, 2, L.smooth);
  const cabinetMesh = markNamedPart(makeMesh('sign_cabinet_body', cabinetGeo, matPanel));
  cabinetMesh.position.set(0, L.boxCenterY, 0);
  animGroup.add(cabinetMesh);
  cabinetGeo.dispose();

  const frontRecessGeo = bakeConvexEdgeHighlight(
    makeRecessedPanel(L.boxW - 0.04, L.boxH - 0.04, 0.055, 0.052, 0.026, 0.010, { upAxis: '+z' })
  );
  const frontBezel = markNamedPart(makeMesh('sign_front_bezel', frontRecessGeo, matIron));
  frontBezel.position.set(0, L.boxCenterY, L.boxD * 0.5 + 0.014);
  animGroup.add(frontBezel);
  frontRecessGeo.dispose();

  const backRecessGeo = bakeConvexEdgeHighlight(
    makeRecessedPanel(L.boxW - 0.04, L.boxH - 0.04, 0.055, 0.052, 0.026, 0.010, { upAxis: '-z' })
  );
  const backBezel = markNamedPart(makeMesh('sign_back_bezel', backRecessGeo, matIron));
  backBezel.position.set(0, L.boxCenterY, -L.boxD * 0.5 - 0.014);
  animGroup.add(backBezel);
  backRecessGeo.dispose();

  const decalW = L.boxW - 0.16;
  const decalH = L.boxH - 0.16;
  mountSurfaceDecal('sign_front_graphic', frontBezel, matFrontBoard, [decalW, decalH], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.026,
    surfaceOffset: 0.005,
    parent: animGroup
  });
  mountSurfaceDecal('sign_back_graphic', backBezel, matBackBoard, [decalW, decalH], {
    face: '-z',
    insideRecess: true,
    recessDepth: 0.026,
    surfaceOffset: 0.005,
    parent: animGroup
  });

  // Corner Brass Armor Plates & Chunky 1.5x Rivets on Cabinet
  const cornerPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0], [0.11, 0], [0.11, 0.04], [0.04, 0.04], [0.04, 0.11], [0, 0.11]],
    0.024, 0.005, { axis: 'z', cornerRadius: 0.006, bevelSegments: 1 }
  ));
  const rivetGeo = new THREE.SphereGeometry(0.013, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const tag = `${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}_${sz > 0 ? 'f' : 'bk'}`;
        const plate = makeMesh(`sign_corner_plate_${tag}`, cornerPlateGeo, matBrass);
        plate.position.set(
          sx * (L.boxW * 0.5 - 0.015),
          L.boxCenterY + sy * (L.boxH * 0.5 - 0.015),
          sz * (L.boxD * 0.5 + 0.036)
        );
        plate.rotation.z = (sx > 0 ? (sy > 0 ? Math.PI : Math.PI * 0.5) : (sy > 0 ? -Math.PI * 0.5 : 0));
        animGroup.add(plate);

        const rivet = makeMesh(`sign_corner_rivet_${tag}`, rivetGeo, matBrass);
        rivet.position.set(
          sx * (L.boxW * 0.5 - 0.045),
          L.boxCenterY + sy * (L.boxH * 0.5 - 0.045),
          sz * (L.boxD * 0.5 + 0.048)
        );
        animGroup.add(rivet);
      }
    }
  }
  cornerPlateGeo.dispose(); rivetGeo.dispose();

  // Localized Marquee Accent Bulbs along Top & Bottom Cabinet Rails
  const bulbCount = Math.max(5, Math.round(L.boxW / 0.24));
  const bulbSocketGeo = new THREE.CylinderGeometry(0.018, 0.022, 0.018, 8);
  const bulbGlassGeo = new THREE.SphereGeometry(0.019, 10, 8);
  for (let i = 0; i < bulbCount; i++) {
    const u = bulbCount === 1 ? 0 : (i / (bulbCount - 1) - 0.5);
    const bx = u * (L.boxW - 0.24);
    for (const sy of [-1, 1]) {
      const by = L.boxCenterY + sy * (L.boxH * 0.5 - 0.015);
      const sock = makeMesh(`sign_bulb_sock_${sy > 0 ? 't' : 'b'}_${i}`, bulbSocketGeo, matBrass);
      sock.rotation.x = Math.PI * 0.5;
      sock.position.set(bx, by, L.boxD * 0.5 + 0.042);
      animGroup.add(sock);

      const bulb = makeMesh(`sign_bulb_${sy > 0 ? 't' : 'b'}_${i}`, bulbGlassGeo, matGlow, false);
      bulb.position.set(bx, by, L.boxD * 0.5 + 0.056);
      animGroup.add(bulb);
    }
  }
  bulbSocketGeo.dispose(); bulbGlassGeo.dispose();

  // 5. Hero Asymmetry: Electrical Junction Box & Conduit (+X post) + Hanging "OPEN" Mini-Plaque (-X post)
  const jboxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.22, 0.13, 0.014, 1, 2.8));
  const jbox = markNamedPart(makeMesh('sign_junction_box', jboxGeo, matIron));
  jbox.position.set(L.postX + L.postW * 0.5 + 0.042, L.plinthTopY + 0.62, 0);
  animGroup.add(jbox);
  jboxGeo.dispose();

  const jboxSwitch = makeMesh('sign_junction_lever', makeRoundedBox(0.026, 0.068, 0.026, 0.005, 1, 2.8), matHazard);
  jboxSwitch.position.set(L.postX + L.postW * 0.5 + 0.098, L.plinthTopY + 0.64, 0.025);
  jboxSwitch.rotation.z = -0.28;
  animGroup.add(jboxSwitch);

  const conduitGeo = makeTaperedTube(
    [
      [L.postX + L.postW * 0.5 + 0.04, L.plinthTopY + 0.72, 0],
      [L.postX + L.postW * 0.5 + 0.045, L.boxCenterY, 0],
      [L.postX, L.boxCenterY + 0.08, -0.02],
      [L.boxW * 0.5 - 0.02, L.boxCenterY + 0.08, -0.02]
    ],
    0.016, 16, 8
  );
  const conduit = makeMesh('sign_power_conduit', conduitGeo, matCopper);
  animGroup.add(conduit);
  conduitGeo.dispose();

  const hangArmX0 = -L.postX - L.postW * 0.5 + 0.02;
  const hangArmX1 = -L.postX - 0.42;
  const hangArmY = L.boxCenterY - L.boxH * 0.12;
  animGroup.add(makeStrutBetween(
    'sign_mini_arm',
    [hangArmX0, hangArmY, 0],
    [hangArmX1, hangArmY, 0],
    0.018, matIron, { embed: 0.02, radialSeg: 8 }
  ));
  animGroup.add(makeStrutBetween(
    'sign_mini_brace',
    [hangArmX0, hangArmY - 0.20, 0],
    [hangArmX1 + 0.10, hangArmY, 0],
    0.013, matIron, { embed: 0.018, radialSeg: 8 }
  ));

  const miniW = 0.34;
  const miniH = 0.16;
  const miniCx = (hangArmX0 + hangArmX1) * 0.5 - 0.04;
  const miniCy = hangArmY - 0.17;
  for (const [ci, cxOff] of [-0.10, 0.10].entries()) {
    animGroup.add(makeStrutBetween(
      `sign_mini_chain_${ci}`,
      [miniCx + cxOff, hangArmY, 0],
      [miniCx + cxOff, miniCy + miniH * 0.5 - 0.01, 0],
      0.008, matBrass, { embed: 0.012, radialSeg: 6 }
    ));
  }
  const miniGeo = bakeConvexEdgeHighlight(makeRoundedBox(miniW, miniH, 0.036, 0.008, 1, 2.8));
  const miniBoard = markNamedPart(makeMesh('sign_mini_open_board', miniGeo, matIron));
  miniBoard.position.set(miniCx, miniCy, 0);
  miniBoard.rotation.z = (rand() - 0.5) * 0.05;
  animGroup.add(miniBoard);
  miniGeo.dispose();

  mountSurfaceDecal('sign_mini_open_front', miniBoard, matMiniPlaque, [miniW - 0.035, miniH - 0.035], {
    face: '+z', surfaceOffset: 0.004, parent: miniBoard
  });
  mountSurfaceDecal('sign_mini_open_back', miniBoard, matMiniPlaque, [miniW - 0.035, miniH - 0.035], {
    face: '-z', surfaceOffset: 0.004, parent: miniBoard
  });

  // 6. Sculpted Giant Brass Cartridge Marquee Crest & Gooseneck Floodlamps (hasBulletMarquee)
  let topSocketY = L.headerY + L.headerH * 0.5;
  if (L.hasBulletMarquee) {
    const bulletLen = Math.min(L.boxW * 0.86, 1.38);
    const rCartridge = 0.115;
    const bulletY = L.headerY + L.headerH * 0.5 + rCartridge + 0.12;
    topSocketY = bulletY + rCartridge;

    // Watertight brass casing (y = -0.5*L to +0.18*L in lathe local Y -> rotated to +X)
    const caseGeo = makeLatheProfile([
      [0, -bulletLen * 0.50],
      [rCartridge * 1.04, -bulletLen * 0.50],
      [rCartridge * 1.04, -bulletLen * 0.46],
      [rCartridge * 0.86, -bulletLen * 0.44],
      [rCartridge * 0.86, -bulletLen * 0.40],
      [rCartridge * 1.00, -bulletLen * 0.37],
      [rCartridge * 0.96, bulletLen * 0.04],
      [rCartridge * 0.74, bulletLen * 0.12],
      [rCartridge * 0.74, bulletLen * 0.18],
      [0, bulletLen * 0.18]
    ], 18);
    const bulletCase = markNamedPart(makeMesh('sign_marquee_casing', caseGeo, matBrass));
    bulletCase.rotation.z = -Math.PI * 0.5;
    bulletCase.position.set(0, bulletY, 0);
    animGroup.add(bulletCase);
    caseGeo.dispose();

    // Watertight copper ogive bullet tip seated into casing neck
    const tipGeo = makeLatheProfile([
      [0, bulletLen * 0.14],
      [rCartridge * 0.69, bulletLen * 0.14],
      [rCartridge * 0.68, bulletLen * 0.24],
      [rCartridge * 0.58, bulletLen * 0.34],
      [rCartridge * 0.38, bulletLen * 0.43],
      [rCartridge * 0.15, bulletLen * 0.49],
      [0, bulletLen * 0.52]
    ], 18);
    const bulletTip = markNamedPart(makeMesh('sign_marquee_tip', tipGeo, matCopper));
    bulletTip.rotation.z = -Math.PI * 0.5;
    bulletTip.position.set(0, bulletY, 0);
    animGroup.add(bulletTip);
    tipGeo.dispose();

    // Twin Steel Cradle Pedestals Bridging Header Beam to Cartridge
    for (const [ci, cx] of [-bulletLen * 0.26, bulletLen * 0.10].entries()) {
      animGroup.add(makeStrutBetween(
        `sign_bullet_cradle_${ci}`,
        [cx, L.headerY + L.headerH * 0.5 - 0.02, 0],
        [cx, bulletY - rCartridge * 0.55, 0],
        [0.036, 0.028], matIron, { embed: 0.02, radialSeg: 8 }
      ));
      const saddle = makeMesh(
        `sign_bullet_band_${ci}`,
        new THREE.TorusGeometry(rCartridge * 1.02, 0.016, 8, 16),
        matIron
      );
      saddle.rotation.y = Math.PI * 0.5;
      saddle.position.set(cx, bulletY, 0);
      animGroup.add(saddle);
    }

    // Twin Gooseneck Floodlamps arching over +Z sign face
    const lampShadeGeo = makeLatheProfile([
      [0, 0.09],
      [0.032, 0.088],
      [0.048, 0.055],
      [0.095, 0.0],
      [0.084, 0.0],
      [0.036, 0.052],
      [0, 0.068]
    ], 14);
    const lampBulbGeo = new THREE.SphereGeometry(0.032, 10, 8);

    for (const sx of [-1, 1]) {
      const lx = sx * (L.boxW * 0.30);
      const neckGeo = makeTaperedTube([
        [lx, L.headerY + 0.02, 0.08],
        [lx, L.headerY + 0.12, 0.22],
        [lx, L.headerY + 0.08, 0.36],
        [lx, L.headerY - 0.02, 0.40]
      ], 0.015, 12, 8);
      const neck = makeMesh(`sign_lamp_arm_${sx > 0 ? 'l' : 'r'}`, neckGeo, matIron);
      animGroup.add(neck);
      neckGeo.dispose();

      const shade = markNamedPart(makeMesh(`sign_lamp_shade_${sx > 0 ? 'l' : 'r'}`, lampShadeGeo, matPanel));
      shade.position.set(lx, L.headerY - 0.09, 0.39);
      shade.rotation.x = -0.32;
      animGroup.add(shade);

      const lampBulb = makeMesh(`sign_lamp_bulb_${sx > 0 ? 'l' : 'r'}`, lampBulbGeo, matGlow, false);
      lampBulb.position.set(lx, L.headerY - 0.065, 0.38);
      animGroup.add(lampBulb);
    }
    lampShadeGeo.dispose(); lampBulbGeo.dispose();
  } else {
    // Clean Peaked Rain Cap when Marquee is disabled
    const rainCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(headerW + 0.06, 0.055, 0.28, 0.014, 1, 2.8, 0.86));
    const rainCap = markNamedPart(makeMesh('sign_rain_cap', rainCapGeo, matBrass));
    rainCap.position.set(0, L.headerY + L.headerH * 0.5 + 0.02, 0);
    animGroup.add(rainCap);
    rainCapGeo.dispose();
    topSocketY = L.headerY + L.headerH * 0.5 + 0.05;
  }

  // 7. Base Tactical Ammo Crate & Guard Bollards (hasAmmoCrateBase)
  if (L.hasAmmoCrateBase) {
    const crateW = 0.44;
    const crateH = 0.28;
    const crateD = 0.26;
    const crateX = -Math.min(L.postX * 0.44, 0.34);
    const crateZ = 0.12;
    const crateYaw = 0.08 + (rand() - 0.5) * 0.06;

    const crateBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(crateW, crateH, crateD, 0.016, 2, 2.6));
    const crateMesh = markNamedPart(makeMesh('sign_base_ammo_crate', crateBodyGeo, matCrate));
    crateMesh.position.set(crateX, L.plinthTopY + crateH * 0.5 - 0.008, crateZ);
    crateMesh.rotation.y = crateYaw;
    animGroup.add(crateMesh);
    crateBodyGeo.dispose();

    const crateLidGeo = bakeConvexEdgeHighlight(makeRoundedBox(crateW + 0.024, 0.048, crateD + 0.024, 0.010, 1, 2.8));
    const crateLid = makeMesh('sign_base_crate_lid', crateLidGeo, matIron);
    crateLid.position.set(0, crateH * 0.5 - 0.01, 0);
    crateMesh.add(crateLid);
    crateLidGeo.dispose();

    const latchGeo = makeRoundedBox(0.034, 0.065, 0.020, 0.004, 1, 2.8);
    for (const lx of [-0.12, 0.12]) {
      const latch = makeMesh(`sign_crate_latch_${lx > 0 ? 'l' : 'r'}`, latchGeo, matBrass);
      latch.position.set(lx, crateH * 0.34, crateD * 0.5 + 0.008);
      crateMesh.add(latch);
    }
    latchGeo.dispose();

    // Twin Protective Steel Bollards flanking front corners of plinth
    const rBollard = 0.044;
    const bollardH = 0.42;
    const bollardGeo = makeLatheProfile([
      [0, 0],
      [rBollard * 1.25, 0],
      [rBollard * 1.25, 0.04],
      [rBollard, 0.05],
      [rBollard, bollardH - 0.05],
      [rBollard * 0.78, bollardH - 0.012],
      [0, bollardH]
    ], 12);
    const bandGeo = new THREE.CylinderGeometry(rBollard + 0.005, rBollard + 0.005, 0.06, 12);

    for (const sx of [-1, 1]) {
      const bx = sx * (L.plinthW * 0.5 - 0.11);
      const bz = L.plinthD * 0.5 - 0.11;
      const bollard = makeMesh(`sign_guard_bollard_${sx > 0 ? 'l' : 'r'}`, bollardGeo, matIron);
      bollard.position.set(bx, L.plinthH - 0.012, bz);
      animGroup.add(bollard);

      const stripe = makeMesh(`sign_bollard_stripe_${sx > 0 ? 'l' : 'r'}`, bandGeo, matHazard);
      stripe.position.set(bx, L.plinthH + bollardH * 0.66, bz);
      animGroup.add(stripe);
    }
    bollardGeo.dispose(); bandGeo.dispose();
  }

  // 8. Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, topSocketY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [Math.min(L.postX * 0.40, 0.32), L.plinthTopY, 0.14], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_ammo_store_sign',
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