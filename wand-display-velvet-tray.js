// Asset: wand_display_velvet_tray | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Sculpted hardwood wand presentation tray with tufted velvet cradles, brass filigree, showcase wands & hinged glass cover.

export const meta = {
  id: 'wand_display_velvet_tray',
  name: 'Wand Display Velvet Tray',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.42,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_tabletop', 'openable_container', 'item_display', 'customizable_colorway'],
  sceneTags: ['dungeon', 'arcane', 'wand', 'velvet', 'tray', 'display', 'magic', 'shop', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the velvet tray bed for small relics, rings, or arcane status VFX',
    slot_1: 'Primary velvet wand cradle slot (rear row)',
    slot_2: 'Secondary velvet wand cradle slot',
    slot_3: 'Tertiary velvet wand cradle slot',
    slot_4: 'Quaternary velvet wand cradle slot (when 4-slot layout is active)',
    top_stack: 'Top center of the glass display cover for stacking small notes or candles when closed'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'royal_crimson',
      options: ['royal_crimson', 'midnight_arcane', 'emerald_apothecary']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    trayWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.62,
      min: 0.48,
      max: 0.78,
      step: 0.02
    },
    slotCount: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 2,
      max: 4,
      step: 1
    },
    hasDisplayWands: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.70,
      min: 0.0,
      max: 1.0,
      step: 0.05
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Royal Crimson Wand Tray',
      values: { colorway: 'royal_crimson', accentColor: '', trayWidth: 0.62, slotCount: 3, hasDisplayWands: true, openAmount: 0.70, nightMode: false }
    },
    compact_min: {
      label: 'Compact Closed Duo Case',
      values: { colorway: 'emerald_apothecary', accentColor: '', trayWidth: 0.48, slotCount: 2, hasDisplayWands: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Four-Wand Collector Tray',
      values: { colorway: 'royal_crimson', accentColor: '#FF9E2C', trayWidth: 0.78, slotCount: 4, hasDisplayWands: true, openAmount: 0.85, nightMode: false }
    },
    night_or_state: {
      label: 'Midnight Arcane Showcase',
      values: { colorway: 'midnight_arcane', accentColor: '#00E5FF', trayWidth: 0.66, slotCount: 3, hasDisplayWands: true, openAmount: 0.60, nightMode: true }
    },
    alt_silhouette: {
      label: 'Empty Four-Slot Apothecary Tray',
      values: { colorway: 'midnight_arcane', accentColor: '#FF3B6B', trayWidth: 0.56, slotCount: 4, hasDisplayWands: false, openAmount: 0.40, nightMode: false }
    }
  },
  relatedAssets: [
    'arcane_oak_wand',
    'velvet_ring_cushion',
    'brass_apothecary_scale',
    'illuminated_spell_ledger'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['royal_crimson', 'midnight_arcane', 'emerald_apothecary'], 'royal_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const trayWidth = clamp(options.trayWidth, 0.48, 0.78, 0.62);
  const slotCount = clampInt(options.slotCount, 2, 4, 3);
  const hasDisplayWands = options.hasDisplayWands !== undefined ? Boolean(options.hasDisplayWands) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.70);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, trayWidth, slotCount, hasDisplayWands, openAmount, nightMode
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
    royal_crimson:      { wood: '#6E3F24', velvet: '#8B1E32', velvetTrim: '#A82940', brass: '#D4A24C', bronze: '#4A3828', wandWood: '#9C6B3F', gem: '#FF9E2C', plaqueBg: '#3A2314' },
    midnight_arcane:    { wood: '#3A3244', velvet: '#24346E', velvetTrim: '#334B96', brass: '#C9B37E', bronze: '#2F3545', wandWood: '#7A5438', gem: '#00E5FF', plaqueBg: '#1D2236' },
    emerald_apothecary: { wood: '#5A432C', velvet: '#1F5C43', velvetTrim: '#2D7A59', brass: '#D9AE54', bronze: '#3C3A2E', wandWood: '#8F623A', gem: '#FF3B6B', plaqueBg: '#1E3328' }
  };
  const pal = PALETTES[colorway] || PALETTES.royal_crimson;
  const gemHex = resolveHex(accentColor, pal.gem);

  const wallThick = 0.032;
  const slotPitch = 0.088;
  const trayW = trayWidth;
  const trayD = slotCount * slotPitch + wallThick * 2 + 0.044;
  const footH = 0.022;
  const trayH = 0.076;
  const recessD = 0.052;
  const innerW = trayW - wallThick * 2;
  const innerD = trayD - wallThick * 2;
  const cavityFloorY = footH + trayH - recessD;
  const velvetH = 0.014;
  const velvetTopY = cavityFloorY + velvetH;
  const cradleH = 0.018;
  const wandCenterY = velvetTopY + cradleH;
  const wandLen = innerW - 0.068;
  const cradleX = wandLen * 0.28;
  const lidH = 0.030;
  const lidRailW = 0.028;
  const lidHingeY = footH + trayH;
  const lidHingeZ = -trayD * 0.5;
  const smoothness = clamp(roleProfile.smoothness, 2.2, 2.6, 2.4);

  const L = strictLayout({
    trayW, trayD, trayH, wallThick, slotPitch, footH, recessD,
    innerW, innerD, cavityFloorY, velvetH, velvetTopY, cradleH,
    wandCenterY, wandLen, cradleX, lidH, lidRailW, lidHingeY, lidHingeZ,
    slotCount, smoothness
  });

  const matWood = makeMat('mat_tray_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.03,
    microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matVelvet = makeMat('mat_tray_velvet', 'cloth_accent', {
    color: pal.velvet, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matVelvetRib = makeMat('mat_tray_velvet_rib', 'cloth_accent', {
    color: pal.velvetTrim, roughness: 0.85, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matBrass = makeMat('mat_tray_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matBronze = makeMat('mat_tray_bronze', 'metal_hardware', {
    color: pal.bronze, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
  });
  const matWandWood = makeMat('mat_wand_wood', 'wood_natural', {
    color: pal.wandWood, roughness: 0.62, metalness: 0.04,
    microTexture: true, microKind: 'wood'
  });
  const matGlass = makeMat('mat_tray_glass', 'glass_clear', {
    color: '#D8F0FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.26, depthWrite: false, side: THREE.FrontSide
  });
  const matGem = makeMat('mat_arcane_gem', 'emissive_core', {
    color: gemHex, roughness: 0.12, metalness: 0.16,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.22,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.royal_crimson;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_tray_wood) matByName.mat_tray_wood.color.set(p.wood);
    if (matByName.mat_tray_velvet) matByName.mat_tray_velvet.color.set(p.velvet);
    if (matByName.mat_tray_velvet_rib) matByName.mat_tray_velvet_rib.color.set(p.velvetTrim);
    if (matByName.mat_tray_brass) matByName.mat_tray_brass.color.set(p.brass);
    if (matByName.mat_tray_bronze) matByName.mat_tray_bronze.color.set(p.bronze);
    if (matByName.mat_wand_wood) matByName.mat_wand_wood.color.set(p.wandWood);
    if (matByName.mat_arcane_gem) {
      matByName.mat_arcane_gem.color.set(gHex);
      setDayEmissive(matByName.mat_arcane_gem, gHex, 0.22);
      setNightEmissive(matByName.mat_arcane_gem, gHex, 1.45);
    }
  });

  // 1. Primary Sculpted Tray Frame (upward-opening hollow cavity)
  const baseGeo = makeRecessedPanel(L.trayW, L.trayH, L.trayD, L.wallThick, L.recessD, 0.010, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('tray_base', baseGeo, matWood));
  baseMesh.position.set(0, L.footH + L.trayH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  // 2. Sculpted Brass Bun Feet, Corner Filigree & Rivets
  const rFoot = 0.022;
  const footGeo = makeLatheProfile([
    [0, 0],
    [rFoot * 0.65, 0],
    [rFoot * 1.0, L.footH * 0.38],
    [rFoot * 0.88, L.footH * 0.72],
    [rFoot * 0.58, L.footH],
    [rFoot * 0.68, L.footH + 0.010],
    [0, L.footH + 0.010]
  ], 14);
  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038, L.trayH - 0.010, 0.038, 0.008, 2, L.smoothness));
  const rivetGeo = new THREE.SphereGeometry(0.0055, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`tray_foot_${tag}`, footGeo, matBronze);
      foot.position.set(sx * (L.trayW * 0.5 - 0.044), 0, sz * (L.trayD * 0.5 - 0.044));
      animGroup.add(foot);

      const corner = makeMesh(`tray_corner_${tag}`, cornerGeo, matBrass);
      corner.position.set(sx * (L.trayW * 0.5 - 0.012), L.footH + L.trayH * 0.5, sz * (L.trayD * 0.5 - 0.012));
      animGroup.add(corner);

      const rivetTop = makeMesh(`tray_rivet_top_${tag}`, rivetGeo, matBrass);
      rivetTop.position.set(sx * (L.trayW * 0.5 - 0.010), L.footH + L.trayH * 0.76, sz * (L.trayD * 0.5 + 0.008));
      animGroup.add(rivetTop);

      const rivetBot = makeMesh(`tray_rivet_bot_${tag}`, rivetGeo, matBrass);
      rivetBot.position.set(sx * (L.trayW * 0.5 - 0.010), L.footH + L.trayH * 0.24, sz * (L.trayD * 0.5 + 0.008));
      animGroup.add(rivetBot);
    }
  }
  footGeo.dispose();
  cornerGeo.dispose();
  rivetGeo.dispose();

  // 3. Twin Side Carry Handles & Rear Brass Hinges (Back-3/4 Polish)
  const escGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014, 0.030, 0.128, 0.004, 2, L.smoothness));
  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const esc = makeMesh(`tray_handle_plate_${sideTag}`, escGeo, matBronze);
    esc.position.set(sx * (L.trayW * 0.5 + 0.005), L.footH + L.trayH * 0.52, 0);
    animGroup.add(esc);

    const rHandle = 0.0062;
    const handleGeo = makeTaperedTube([
      [sx * (L.trayW * 0.5 + 0.002), L.footH + L.trayH * 0.52, -0.044],
      [sx * (L.trayW * 0.5 + 0.028), L.footH + L.trayH * 0.50, -0.038],
      [sx * (L.trayW * 0.5 + 0.035), L.footH + L.trayH * 0.48, 0],
      [sx * (L.trayW * 0.5 + 0.028), L.footH + L.trayH * 0.50, 0.038],
      [sx * (L.trayW * 0.5 + 0.002), L.footH + L.trayH * 0.52, 0.044]
    ], rHandle, 16, 8, { profile: 'round' });
    const handle = markNamedPart(makeMesh(`tray_handle_${sideTag}`, handleGeo, matBrass));
    animGroup.add(handle);
    handleGeo.dispose();
  }
  escGeo.dispose();

  const hingeLeafGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042, 0.030, 0.010, 0.003, 1, 2.5));
  const rHinge = 0.0065;
  const hingePinGeo = new THREE.CylinderGeometry(rHinge, rHinge, 0.048, 8);
  hingePinGeo.rotateZ(Math.PI * 0.5);
  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const hx = sx * (L.trayW * 0.28);
    const leaf = makeMesh(`tray_rear_hinge_${sideTag}`, hingeLeafGeo, matBrass);
    leaf.position.set(hx, L.lidHingeY - 0.016, L.lidHingeZ - 0.004);
    animGroup.add(leaf);

    const pin = makeMesh(`tray_hinge_pin_${sideTag}`, hingePinGeo, matBronze);
    pin.position.set(hx, L.lidHingeY, L.lidHingeZ - 0.004);
    animGroup.add(pin);
  }
  hingeLeafGeo.dispose();
  hingePinGeo.dispose();

  // 4. Front Brass Maker's Nameplate (Decal) & Arcane Lock Escutcheon
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.168, 0.030, 0.012, 0.003, 1, 2.4));
  const plaqueMesh = markNamedPart(makeMesh('tray_nameplate', plaqueGeo, matBrass));
  plaqueMesh.position.set(0, L.footH + 0.024, L.trayD * 0.5 + 0.005);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_tray_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.plaqueBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(7, 7, w - 14, h - 14);
    ctx2d.fillStyle = '#F6DFA4';
    ctx2d.font = 'bold 26px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ARCANE WANDS', w * 0.5, h * 0.52, w - 32);
  }, { width: 256, height: 64, roughness: 0.30, metalness: 0.28 });
  mountSurfaceDecal('tray_nameplate_decal', plaqueMesh, matPlaqueDecal, [0.152, 0.024], {
    face: '+z',
    surfaceOffset: 0.004,
    parent: animGroup
  });

  const claspPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.028, 0.012], [0.028, 0.012], [0.022, -0.010], [0, -0.016], [-0.022, -0.010]],
    0.012, 0.003, { axis: 'z', cornerRadius: 0.004, bevelSegments: 1 }
  ));
  const claspPlate = markNamedPart(makeMesh('tray_clasp_plate', claspPlateGeo, matBrass));
  claspPlate.position.set(0, L.lidHingeY - 0.012, L.trayD * 0.5 + 0.006);
  animGroup.add(claspPlate);
  claspPlateGeo.dispose();

  const rGem = 0.0095;
  const claspGem = makeMesh('tray_clasp_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(rGem, 0))), matGem, false);
  claspGem.position.set(0, L.lidHingeY - 0.012, L.trayD * 0.5 + 0.016);
  animGroup.add(claspGem);

  // 5. Plush Tufted Velvet Bed, Divider Bolsters & Wand Cradles
  const velvetBedGeo = makeRoundedBox(L.innerW - 0.008, L.velvetH, L.innerD - 0.008, 0.006, 2, 2.2);
  const velvetBed = markNamedPart(makeMesh('tray_velvet_bed', velvetBedGeo, matVelvet));
  velvetBed.position.set(0, L.cavityFloorY + L.velvetH * 0.5, 0);
  animGroup.add(velvetBed);
  velvetBedGeo.dispose();

  const dividerGeo = makeRoundedBox(L.innerW - 0.024, 0.015, 0.016, 0.006, 2, 2.3);
  const cradleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [
      [-0.024, 0], [0.024, 0], [0.022, L.cradleH + 0.004],
      [0.012, L.cradleH + 0.004], [0.008, L.cradleH - 0.007],
      [-0.008, L.cradleH - 0.007], [-0.012, L.cradleH + 0.004],
      [-0.022, L.cradleH + 0.004]
    ],
    0.016, 0.003, { axis: 'x', cornerRadius: 0.003, bevelSegments: 1 }
  ));

  const zFirstSlot = -((L.slotCount - 1) * L.slotPitch) * 0.5;
  for (let d = 0; d <= L.slotCount; d++) {
    const divZ = zFirstSlot + (d - 0.5) * L.slotPitch;
    const divider = makeMesh(`tray_velvet_divider_${d + 1}`, dividerGeo, matVelvetRib);
    divider.position.set(0, L.velvetTopY + 0.004, divZ);
    animGroup.add(divider);
  }
  dividerGeo.dispose();

  const wandFinialGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.0115, 0)));
  const wandRingGeo = new THREE.TorusGeometry(0.0105, 0.0028, 8, 14);
  wandRingGeo.rotateY(Math.PI * 0.5);

  for (let i = 0; i < L.slotCount; i++) {
    const slotIdx = i + 1;
    const slotZ = zFirstSlot + i * L.slotPitch;

    for (const sx of [-1, 1]) {
      const cradle = makeMesh(`tray_cradle_${slotIdx}_${sx > 0 ? 'l' : 'r'}`, cradleGeo, matVelvetRib);
      cradle.position.set(sx * L.cradleX, L.velvetTopY - 0.003, slotZ);
      animGroup.add(cradle);
    }

    if (hasDisplayWands) {
      const lenVar = L.wandLen * (1.0 - (i % 2) * 0.04);
      const shaftEnd = lenVar - 0.030;
      const pommelR = 0.011 + (i % 3) * 0.001;
      const shaftGeo = makeLatheProfile([
        [0, 0],
        [pommelR * 0.72, 0.004],
        [pommelR, 0.016],
        [pommelR * 0.78, 0.034],
        [0.0105, 0.072],
        [0.0085, 0.112],
        [0.0096, 0.126],
        [0.0076, 0.145],
        [0.0056, shaftEnd * 0.78],
        [0.0044, shaftEnd],
        [0, shaftEnd]
      ], 14);
      shaftGeo.rotateZ(-Math.PI * 0.5);
      const wandShaft = markNamedPart(makeMesh(`display_wand_${slotIdx}`, shaftGeo, matWandWood));
      wandShaft.position.set(-lenVar * 0.5, L.wandCenterY, slotZ);
      animGroup.add(wandShaft);
      shaftGeo.dispose();

      const gripRing = makeMesh(`display_wand_ring_${slotIdx}`, wandRingGeo, matBrass);
      gripRing.position.set(-lenVar * 0.5 + 0.126, L.wandCenterY, slotZ);
      animGroup.add(gripRing);

      const ferruleGeo = makeLatheProfile([
        [0, 0],
        [0.0068, 0],
        [0.0078, 0.012],
        [0.0062, 0.022],
        [0, 0.022]
      ], 12);
      ferruleGeo.rotateZ(-Math.PI * 0.5);
      const ferrule = makeMesh(`display_wand_ferrule_${slotIdx}`, ferruleGeo, matBrass);
      ferrule.position.set(-lenVar * 0.5 + shaftEnd - 0.006, L.wandCenterY, slotZ);
      animGroup.add(ferrule);
      ferruleGeo.dispose();

      const finial = makeMesh(`display_wand_crystal_${slotIdx}`, wandFinialGeo, matGem, false);
      finial.position.set(-lenVar * 0.5 + shaftEnd + 0.018, L.wandCenterY, slotZ);
      finial.scale.set(1.25, 0.85, 0.85);
      finial.rotation.x = i * 0.45;
      animGroup.add(finial);
    }

    addSocket(`slot_${slotIdx}`, animGroup, [0, L.wandCenterY, slotZ], [0, 0, 0], {
      accepts: ['weapon_melee', 'tool', 'pickup', 'prop_small']
    });
  }
  cradleGeo.dispose();
  wandFinialGeo.dispose();
  wandRingGeo.dispose();

  // 6. Hinged Brass-Framed Glass Display Cover (Zeroed Rest Pose)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.52, 0, 0] });

  const railFBGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.trayW, L.lidH, L.lidRailW, 0.005, 2, L.smoothness));
  const railLRGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.lidRailW, L.lidH - 0.004, L.trayD - L.lidRailW * 2, 0.005, 2, L.smoothness));

  const lidRear = makeMesh('lid_rail_rear', railFBGeo, matWood);
  lidRear.position.set(0, L.lidH * 0.5, L.lidRailW * 0.5);
  lidOffset.add(lidRear);

  const lidFront = markNamedPart(makeMesh('lid_rail_front', railFBGeo, matWood));
  lidFront.position.set(0, L.lidH * 0.5, L.trayD - L.lidRailW * 0.5);
  lidOffset.add(lidFront);

  for (const sx of [-1, 1]) {
    const lidSide = makeMesh(`lid_rail_${sx > 0 ? 'l' : 'r'}`, railLRGeo, matWood);
    lidSide.position.set(sx * (L.trayW * 0.5 - L.lidRailW * 0.5), L.lidH * 0.5, L.trayD * 0.5);
    lidOffset.add(lidSide);
  }
  railFBGeo.dispose();
  railLRGeo.dispose();

  const lidCornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036, L.lidH + 0.004, 0.036, 0.006, 1, 2.5));
  for (const sx of [-1, 1]) {
    for (const [tagZ, lz] of [['b', 0.015], ['f', L.trayD - 0.015]]) {
      const cap = makeMesh(`lid_corner_${sx > 0 ? 'l' : 'r'}_${tagZ}`, lidCornerGeo, matBrass);
      cap.position.set(sx * (L.trayW * 0.5 - 0.015), L.lidH * 0.5 + 0.001, lz);
      lidOffset.add(cap);
    }
  }
  lidCornerGeo.dispose();

  const glassGeo = makeRoundedBox(L.trayW - L.lidRailW * 1.7, 0.006, L.trayD - L.lidRailW * 1.7, 0.002, 1, 2.0);
  const glassPane = markNamedPart(makeMesh('lid_glass_pane', glassGeo, matGlass, false));
  glassPane.position.set(0, L.lidH * 0.58, L.trayD * 0.5);
  lidOffset.add(glassPane);
  glassGeo.dispose();

  const lidHaspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032, 0.028, 0.012, 0.004, 1, 2.6));
  const lidHasp = makeMesh('lid_front_hasp', lidHaspGeo, matBrass);
  lidHasp.position.set(0, 0.004, L.trayD + 0.006);
  lidOffset.add(lidHasp);
  lidHaspGeo.dispose();

  addSocket('interior_socket', animGroup, [0, L.velvetTopY + 0.012, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH, L.trayD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_wand_tray_body',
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