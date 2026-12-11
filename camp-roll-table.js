// Asset: camp_roll_table | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Slatted wooden/alloy roll-top camping table with X-frame scissor legs, hinged prep hatch, slide-out gear tray, and clamp-on lantern rig.

export const meta = {
  id: 'camp_roll_table',
  name: 'Camp Roll Table',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.78,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'surface_placement', 'camping_station'],
  sceneTags: ['camping', 'outdoor', 'table', 'roll_table', 'wood', 'lantern', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Center of hinged roll-top prep hatch for camp cookware or rations',
    tabletop_center: 'Left slatted deck area for mugs, stoves, or trail maps',
    interior_socket: 'Recessed under-hatch utensil bay for small camp tools or spice tins',
    slot_1: 'Inside slide-out under-table camp gear basket'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'beech_olive',
      options: ['beech_olive', 'walnut_brass', 'alpine_alloy']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    tableWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.04,
      min: 0.84,
      max: 1.28,
      step: 0.04
    },
    hasLanternRig: {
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
      min: 0.80,
      max: 1.20,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Beechwood Camp Table',
      values: { colorway: 'beech_olive', accentColor: '', tableWidth: 1.04, hasLanternRig: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Solo Trail Roll Table',
      values: { colorway: 'alpine_alloy', accentColor: '', tableWidth: 0.84, hasLanternRig: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Basecamp Feast Table',
      values: { colorway: 'walnut_brass', accentColor: '', tableWidth: 1.28, hasLanternRig: true, openAmount: 0.7, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Campfire Twilight',
      values: { colorway: 'beech_olive', accentColor: '#FF9E2C', tableWidth: 1.08, hasLanternRig: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Minimal Alloy Prep Table',
      values: { colorway: 'alpine_alloy', accentColor: '#00E5FF', tableWidth: 1.16, hasLanternRig: false, openAmount: 0.3, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'folding_camp_chair',
    'camp_brass_lantern',
    'portable_camp_stove',
    'canvas_cooler_box'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
    makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['beech_olive', 'walnut_brass', 'alpine_alloy'], 'beech_olive');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const tableWidth = clamp(options.tableWidth, 0.84, 1.28, 1.04);
  const hasLanternRig = options.hasLanternRig !== undefined ? Boolean(options.hasLanternRig) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.20, 1.0);

  setAppliedOptions({ colorway, accentColor, tableWidth, hasLanternRig, openAmount, nightMode, scale: S });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    beech_olive:  { deck: '#C89B63', frame: '#3C443B', trim: '#D4A24C', cloth: '#4F6A4C', rubber: '#2C3138', mug: '#C93B4B', glow: '#FF9E2C' },
    walnut_brass: { deck: '#7C4F2C', frame: '#32363D', trim: '#E0AE4E', cloth: '#6A4E36', rubber: '#25282E', mug: '#2F6FD6', glow: '#FFB347' },
    alpine_alloy: { deck: '#B4C0CC', frame: '#2E343E', trim: '#D9822B', cloth: '#3B566E', rubber: '#23272E', mug: '#3B8C5A', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.beech_olive;
  const glowHex = resolveHex(accentColor, pal.glow);
  const isAlloy = colorway === 'alpine_alloy';

  const L = strictLayout({
    S,
    tableW: tableWidth * S,
    tableD: 0.62 * S,
    tableH: 0.54 * S,
    slatThick: 0.024 * S,
    railY: 0.54 * S - 0.024 * S - 0.018 * S,
    legX: tableWidth * S * 0.5 - 0.11 * S,
    legZ: 0.62 * S * 0.5 - 0.075 * S,
    footH: 0.030 * S,
    hatchW: 0.32 * S,
    hatchD: 0.62 * S - 0.07 * S,
    bayH: 0.095 * S,
    drawerW: 0.36 * S,
    drawerH: 0.088 * S,
    drawerD: 0.44 * S,
    drawerY: 0.54 * S - 0.20 * S,
    drawerStroke: 0.24 * S,
    smoothness: roleProfile.smoothness || 2.45
  });

  const matDeck = makeMat('mat_camp_deck', isAlloy ? 'metal_hardware' : 'wood_natural', {
    color: pal.deck,
    roughness: isAlloy ? 0.30 : 0.74,
    metalness: isAlloy ? 0.54 : 0.02,
    hdrMetalness: isAlloy ? 0.88 : 0.04,
    microTexture: true,
    microKind: isAlloy ? 'metal' : 'wood'
  });
  const matFrame = makeMat('mat_camp_frame', 'metal_hardware', {
    color: pal.frame, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.86
  });
  const matTrim = makeMat('mat_camp_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matCloth = makeMat('mat_camp_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.86, metalness: 0.02, microTexture: true, microKind: 'cloth_fold'
  });
  const matRubber = makeMat('mat_camp_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'rubber'
  });
  const matMug = makeMat('mat_camp_mug', 'primary_surface', {
    color: pal.mug, roughness: 0.38, metalness: 0.12
  });
  const matGlass = makeMat('mat_camp_glass', 'glass_clear', {
    color: '#D8F2FF', roughness: 0.10, metalness: 0.10, transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_camp_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.beech_olive;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_camp_deck) matByName.mat_camp_deck.color.set(p.deck);
    if (matByName.mat_camp_frame) matByName.mat_camp_frame.color.set(p.frame);
    if (matByName.mat_camp_trim) matByName.mat_camp_trim.color.set(p.trim);
    if (matByName.mat_camp_cloth) matByName.mat_camp_cloth.color.set(p.cloth);
    if (matByName.mat_camp_mug) matByName.mat_camp_mug.color.set(p.mug);
    if (matByName.mat_camp_glow) {
      matByName.mat_camp_glow.color.set(g);
      setDayEmissive(matByName.mat_camp_glow, g, 0.22);
      setNightEmissive(matByName.mat_camp_glow, g, 1.55);
    }
  });

  // --- 1. X-Frame Scissor Legs, Rubber Feet & Longitudinal Folding Rails ---
  const footGeo = makeLatheProfile([
    [0, 0], [0.025 * S, 0], [0.023 * S, 0.020 * S], [0.017 * S, L.footH], [0, L.footH]
  ], 10);
  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.036 * S, 0.044 * S, 0.008 * S, 1, 2.6));
  const boltGeo = new THREE.CylinderGeometry(0.012 * S, 0.012 * S, 0.044 * S, 8);
  boltGeo.rotateZ(Math.PI * 0.5);

  const scissorMidY = (L.footH + L.railY) * 0.5;
  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const xBase = sx * L.legX;

    for (const sz of [-1, 1]) {
      const fTag = `${sideTag}_${sz > 0 ? 'f' : 'b'}`;
      const foot = markNamedPart(makeMesh(`camp_foot_${fTag}`, footGeo, matRubber));
      foot.position.set(xBase, 0, sz * L.legZ);
      const topClamp = makeMesh(`camp_corner_clamp_${fTag}`, clampGeo, matTrim);
      topClamp.position.set(xBase, L.railY, sz * L.legZ);
      animGroup.add(foot, topClamp);
    }

    makeStrutBetween(
      `camp_leg_x1_${sideTag}`,
      [xBase - sx * 0.011 * S, L.footH * 0.7, -L.legZ],
      [xBase - sx * 0.011 * S, L.railY, L.legZ],
      0.013 * S, matFrame, { parent: animGroup, embed: 0.012 * S }
    );
    makeStrutBetween(
      `camp_leg_x2_${sideTag}`,
      [xBase + sx * 0.011 * S, L.footH * 0.7, L.legZ],
      [xBase + sx * 0.011 * S, L.railY, -L.legZ],
      0.013 * S, matFrame, { parent: animGroup, embed: 0.012 * S }
    );

    const pivotBolt = makeMesh(`camp_scissor_bolt_${sideTag}`, boltGeo, matTrim);
    pivotBolt.position.set(xBase, scissorMidY, 0);
    animGroup.add(pivotBolt);
  }
  footGeo.dispose(); clampGeo.dispose(); boltGeo.dispose();

  // Center folding cross-brace & knuckle
  makeStrutBetween('camp_lower_brace', [-L.legX, scissorMidY, 0], [L.legX, scissorMidY, 0], 0.012 * S, matFrame, { parent: animGroup, embed: 0.015 * S });
  const knuckle = makeMesh('camp_brace_knuckle', bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.032 * S, 0.032 * S, 0.008 * S, 1, 2.6)), matTrim);
  knuckle.position.set(0, scissorMidY, 0);
  animGroup.add(knuckle);

  // Twin longitudinal support rails + rear utility bar with S-hooks (for rich back_34 view)
  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.tableW - 0.08 * S, 0.028 * S, 0.028 * S, 0.007 * S, 1, 2.5));
  const railFront = markNamedPart(makeMesh('camp_rail_front', railGeo, matFrame));
  railFront.position.set(0, L.railY, L.legZ);
  const railRear = markNamedPart(makeMesh('camp_rail_rear', railGeo, matFrame));
  railRear.position.set(0, L.railY, -L.legZ);
  animGroup.add(railFront, railRear);
  railGeo.dispose();

  const rearHookBar = makeMesh('camp_rear_molle_bar', makeRoundedBox(L.tableW * 0.62, 0.014 * S, 0.014 * S, 0.004 * S, 1, 2.5), matTrim);
  rearHookBar.position.set(0, L.railY - 0.036 * S, -L.legZ - 0.026 * S);
  animGroup.add(rearHookBar);
  for (const sx of [-1, 1]) {
    makeStrutBetween(`camp_rear_bar_arm_${sx > 0 ? 'l' : 'r'}`, [sx * L.tableW * 0.28, L.railY, -L.legZ], [sx * L.tableW * 0.28, L.railY - 0.036 * S, -L.legZ - 0.026 * S], 0.007 * S, matFrame, { parent: animGroup });
    const hookLoop = makeMesh(`camp_rear_hook_${sx > 0 ? 'l' : 'r'}`, new THREE.TorusGeometry(0.018 * S, 0.0045 * S, 6, 12, Math.PI * 1.45), matTrim);
    hookLoop.position.set(sx * L.tableW * 0.16, L.railY - 0.056 * S, -L.legZ - 0.026 * S);
    hookLoop.rotation.z = Math.PI * 0.75;
    animGroup.add(hookLoop);
  }

  // Front trail maker badge decal on front rail
  const matBadgeDecal = makeCanvasDecal('mat_camp_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252B26';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#E6B84C';
    ctx2d.beginPath();
    ctx2d.moveTo(22, h - 22);
    ctx2d.lineTo(44, 22);
    ctx2d.lineTo(66, h - 22);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('OUTPOST 04', 78, h * 0.52, w - 92);
  }, { width: 256, height: 80, roughness: 0.36, metalness: 0.20 });

  const badgePlate = makeMesh('camp_front_badge_plate', bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.044 * S, 0.012 * S, 0.004 * S, 1, 2.5)), matFrame);
  badgePlate.position.set(-L.tableW * 0.30, L.railY, L.legZ + 0.018 * S);
  animGroup.add(badgePlate);
  mountSurfaceDecal('camp_brand_decal', badgePlate, matBadgeDecal, [0.16 * S, 0.036 * S], {
    face: '+z', surfaceOffset: 0.004 * S, parent: animGroup
  });

  // --- 2. Roll-Top Slatted Deck (Left & Right Fixed Slats + Under-Straps + Rivets) ---
  const sideSpan = (L.tableW - L.hatchW - 0.024 * S) * 0.5;
  const sideSlatCount = Math.max(3, Math.round(sideSpan / (0.095 * S)));
  const slatGap = 0.007 * S;
  const sideSlatW = (sideSpan - slatGap * (sideSlatCount - 1)) / sideSlatCount;
  const slatGeo = makeRoundedBox(sideSlatW, L.slatThick, L.tableD, 0.007 * S, 2, L.smoothness);
  const rivetGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
  const strapGeo = makeRoundedBox(sideSpan - 0.016 * S, 0.008 * S, 0.032 * S, 0.003 * S, 1, 2.5);

  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const innerEdge = sx * (L.hatchW * 0.5 + 0.012 * S);
    const sideCenter = innerEdge + sx * sideSpan * 0.5;

    for (let i = 0; i < sideSlatCount; i++) {
      const xPos = innerEdge + sx * (sideSlatW * 0.5 + i * (sideSlatW + slatGap));
      const slat = markNamedPart(makeMesh(`camp_slat_${sideTag}_${i + 1}`, slatGeo, matDeck));
      slat.position.set(xPos, L.tableH - L.slatThick * 0.5, 0);
      slat.rotation.y = (rand() - 0.5) * 0.012;
      animGroup.add(slat);

      if (i === 0 || i === sideSlatCount - 1) {
        for (const sz of [-1, 1]) {
          const riv = makeMesh(`camp_slat_rivet_${sideTag}_${i}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matTrim);
          riv.position.set(xPos, L.tableH + 0.001 * S, sz * (L.legZ));
          animGroup.add(riv);
        }
      }
    }

    for (const sz of [-1, 1]) {
      const strap = makeMesh(`camp_roll_strap_${sideTag}_${sz > 0 ? 'f' : 'b'}`, strapGeo, matCloth);
      strap.position.set(sideCenter, L.tableH - L.slatThick - 0.004 * S, sz * (L.tableD * 0.30));
      animGroup.add(strap);
    }

    const endCap = makeMesh(`camp_end_bumper_${sideTag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, L.slatThick + 0.006 * S, L.tableD - 0.04 * S, 0.005 * S, 1, 2.6)), matTrim);
    endCap.position.set(sx * (L.tableW * 0.5 + 0.004 * S), L.tableH - L.slatThick * 0.5, 0);
    animGroup.add(endCap);
  }
  slatGeo.dispose(); rivetGeo.dispose(); strapGeo.dispose();

  // --- 3. Center Recessed Prep Bay & Hinged Roll-Top Hatch (lid_pivot) ---
  const bayGeo = makeRecessedPanel(L.hatchW, L.bayH, L.hatchD, 0.020 * S, L.bayH * 0.78, 0.006 * S, { upAxis: '+y' });
  const prepBay = markNamedPart(makeMesh('camp_prep_bay', bayGeo, matFrame));
  prepBay.position.set(0, L.tableH - L.slatThick - L.bayH * 0.5 + 0.004 * S, 0);
  animGroup.add(prepBay);
  bayGeo.dispose();

  // Interior camp spice tin & folded towel inside the recessed prep bay
  const bayFloorY = L.tableH - L.slatThick - L.bayH * 0.78 + 0.004 * S;
  const tinGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.036 * S, 0.052 * S], [0.032 * S, 0.056 * S], [0, 0.056 * S]], 12);
  const spiceTin = makeMesh('camp_bay_spice_tin', tinGeo, matTrim);
  spiceTin.position.set(-0.065 * S, bayFloorY, 0.04 * S);
  const campTowel = makeMesh('camp_bay_towel', makeRoundedBox(0.11 * S, 0.036 * S, 0.16 * S, 0.012 * S, 2, 2.2), matCloth);
  campTowel.position.set(0.055 * S, bayFloorY + 0.018 * S, -0.02 * S);
  campTowel.rotation.y = 0.08;
  animGroup.add(spiceTin, campTowel);
  tinGeo.dispose();

  // Hinged Roll-Top Hatch Pivot at upper-rear rim (Z <= 0, opens around -X)
  const lidHingeZ = -L.hatchD * 0.5;
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.tableH, lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-98, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

  const hatchSlatCount = 3;
  const hatchSlatW = (L.hatchW - 0.012 * S - slatGap * (hatchSlatCount - 1)) / hatchSlatCount;
  const hatchSlatGeo = makeRoundedBox(hatchSlatW, L.slatThick, L.hatchD, 0.007 * S, 2, L.smoothness);
  for (let i = 0; i < hatchSlatCount; i++) {
    const hx = -(L.hatchW - 0.012 * S) * 0.5 + hatchSlatW * 0.5 + i * (hatchSlatW + slatGap);
    const hSlat = markNamedPart(makeMesh(`camp_hatch_slat_${i + 1}`, hatchSlatGeo, matDeck));
    hSlat.position.set(hx, -L.slatThick * 0.5, L.hatchD * 0.5);
    lidOffset.add(hSlat);
  }
  hatchSlatGeo.dispose();

  const hatchBattenGeo = makeRoundedBox(L.hatchW - 0.036 * S, 0.010 * S, 0.028 * S, 0.003 * S, 1, 2.5);
  for (const bz of [0.09 * S, L.hatchD - 0.09 * S]) {
    const bat = makeMesh(`camp_hatch_batten_${bz > 0.2 * S ? 'f' : 'b'}`, hatchBattenGeo, matCloth);
    bat.position.set(0, -L.slatThick - 0.003 * S, bz);
    lidOffset.add(bat);
  }
  hatchBattenGeo.dispose();

  const hatchPull = makeMesh('camp_hatch_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.014 * S, 0.022 * S, 0.004 * S, 1, 2.6)), matTrim);
  hatchPull.position.set(0, -L.slatThick * 0.45, L.hatchD + 0.008 * S);
  lidOffset.add(hatchPull);

  // Rear brass hinge knuckles visually anchoring lid_pivot
  const hingeKnuckleGeo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.038 * S, 8);
  hingeKnuckleGeo.rotateZ(Math.PI * 0.5);
  for (const sx of [-1, 1]) {
    const hk = makeMesh(`camp_hatch_hinge_${sx > 0 ? 'l' : 'r'}`, hingeKnuckleGeo, matTrim);
    hk.position.set(sx * L.hatchW * 0.34, L.tableH - 0.006 * S, lidHingeZ - 0.006 * S);
    animGroup.add(hk);
  }
  hingeKnuckleGeo.dispose();

  // --- 4. Slide-Out Under-Table Gear Basket (drawer_gear_pivot - prismatic_slide) ---
  for (const sx of [-1, 1]) {
    const trackX = sx * (L.drawerW * 0.5 + 0.014 * S);
    const track = makeMesh(`camp_drawer_track_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.016 * S, 0.018 * S, L.drawerD + 0.04 * S, 0.004 * S, 1, 2.5), matFrame);
    track.position.set(trackX, L.drawerY + L.drawerH * 0.5 + 0.008 * S, 0);
    animGroup.add(track);
    for (const sz of [-1, 1]) {
      makeStrutBetween(
        `camp_drawer_hanger_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
        [trackX, L.railY, sz * L.legZ],
        [trackX, L.drawerY + L.drawerH * 0.5 + 0.008 * S, sz * (L.drawerD * 0.40)],
        0.008 * S, matFrame, { parent: animGroup, embed: 0.010 * S }
      );
    }
  }

  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_gear_pivot', animGroup, [0, L.drawerY, L.drawerD * 0.5], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.drawerStroke] },
    defaultOpenRatio: openAmount
  }));
  const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

  const basketGeo = makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.018 * S, L.drawerH * 0.78, 0.006 * S, { upAxis: '+y' });
  const basketMesh = markNamedPart(makeMesh('camp_gear_basket', basketGeo, matCloth));
  basketMesh.position.set(0, 0, -L.drawerD * 0.5);
  const basketFrontLip = makeMesh('camp_gear_basket_lip', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.012 * S, 0.022 * S, 0.016 * S, 0.005 * S, 1, 2.6)), matFrame);
  basketFrontLip.position.set(0, L.drawerH * 0.35, 0.004 * S);
  const basketPull = makeMesh('camp_gear_basket_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.016 * S, 0.020 * S, 0.005 * S, 1, 2.6)), matTrim);
  basketPull.position.set(0, L.drawerH * 0.35, 0.018 * S);
  const gearRoll = makeMesh('camp_gear_bedroll', makeLatheProfile([[0, -0.11 * S], [0.032 * S, -0.11 * S], [0.034 * S, 0], [0.032 * S, 0.11 * S], [0, 0.11 * S]], 10), matMug);
  gearRoll.rotation.z = Math.PI * 0.5;
  gearRoll.position.set(0, -0.004 * S, -L.drawerD * 0.52);
  drawerOff.add(basketMesh, basketFrontLip, basketPull, gearRoll);
  basketGeo.dispose();

  // --- 5. Optional Clamp-On Lantern Pole, Brass Camp Lantern & Enamel Mug ---
  if (hasLanternRig) {
    const poleX = L.tableW * 0.5 - 0.048 * S;
    const poleZ = -L.tableD * 0.5 + 0.048 * S;
    const poleTopY = L.tableH + 0.56 * S;

    const poleClamp = markNamedPart(makeMesh('camp_pole_clamp', bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.068 * S, 0.056 * S, 0.010 * S, 1, 2.6)), matFrame));
    poleClamp.position.set(poleX, L.tableH - 0.016 * S, poleZ);
    const clampKnob = makeMesh('camp_pole_clamp_knob', makeLatheProfile([[0, 0], [0.018 * S, 0], [0.018 * S, 0.022 * S], [0, 0.022 * S]], 8), matTrim);
    clampKnob.rotation.x = -Math.PI * 0.5;
    clampKnob.position.set(poleX, L.tableH - 0.028 * S, poleZ - 0.028 * S);
    animGroup.add(poleClamp, clampKnob);

    makeStrutBetween('camp_lantern_pole', [poleX, L.tableH - 0.01 * S, poleZ], [poleX, poleTopY, poleZ], 0.010 * S, matFrame, { parent: animGroup, embed: 0.010 * S });
    const poleCollar = makeMesh('camp_lantern_pole_collar', makeLatheProfile([[0, 0], [0.016 * S, 0], [0.016 * S, 0.034 * S], [0, 0.034 * S]], 10), matTrim);
    poleCollar.position.set(poleX, L.tableH + 0.24 * S, poleZ);
    animGroup.add(poleCollar);

    // Curved shepherd's hook arm extending inward toward tabletop
    const hookPts = [
      [poleX, poleTopY - 0.01 * S, poleZ],
      [poleX - 0.04 * S, poleTopY + 0.05 * S, poleZ + 0.04 * S],
      [poleX - 0.14 * S, poleTopY + 0.06 * S, poleZ + 0.12 * S],
      [poleX - 0.19 * S, poleTopY + 0.01 * S, poleZ + 0.16 * S]
    ];
    const hookArm = markNamedPart(makeMesh('camp_lantern_hook', makeTaperedTube(hookPts, 0.0085 * S, 12, 8), matTrim));
    animGroup.add(hookArm);

    const lanX = poleX - 0.19 * S;
    const lanZ = poleZ + 0.16 * S;
    const lanTopY = poleTopY - 0.01 * S;

    const bailRing = makeMesh('camp_lantern_bail', new THREE.TorusGeometry(0.024 * S, 0.0045 * S, 6, 12), matTrim);
    bailRing.position.set(lanX, lanTopY - 0.005 * S, lanZ);
    bailRing.rotation.y = Math.PI * 0.25;

    const lanCapGeo = makeLatheProfile([
      [0, 0.048 * S], [0.022 * S, 0.044 * S], [0.062 * S, 0.016 * S], [0.068 * S, 0], [0, 0]
    ], 14);
    const lanCap = markNamedPart(makeMesh('camp_lantern_cap', lanCapGeo, matTrim));
    lanCap.position.set(lanX, lanTopY - 0.072 * S, lanZ);

    const lanGlassGeo = makeLatheProfile([
      [0, 0], [0.042 * S, 0], [0.048 * S, 0.052 * S], [0.042 * S, 0.104 * S], [0, 0.104 * S]
    ], 14);
    const lanGlass = makeMesh('camp_lantern_glass', lanGlassGeo, matGlass, false);
    lanGlass.position.set(lanX, lanTopY - 0.176 * S, lanZ);

    const lanCore = makeMesh('camp_lantern_core', new THREE.SphereGeometry(0.022 * S, 10, 8), matGlow, false);
    lanCore.position.set(lanX, lanTopY - 0.124 * S, lanZ);

    const lanBaseGeo = makeLatheProfile([
      [0, 0], [0.058 * S, 0], [0.062 * S, 0.024 * S], [0.048 * S, 0.046 * S], [0, 0.046 * S]
    ], 14);
    const lanBase = markNamedPart(makeMesh('camp_lantern_base', lanBaseGeo, matFrame));
    lanBase.position.set(lanX, lanTopY - 0.220 * S, lanZ);

    animGroup.add(bailRing, lanCap, lanGlass, lanCore, lanBase);
    lanCapGeo.dispose(); lanGlassGeo.dispose(); lanBaseGeo.dispose();

    for (let g = 0; g < 4; g++) {
      const ang = g * Math.PI * 0.5 + Math.PI * 0.25;
      const gx = lanX + Math.cos(ang) * 0.054 * S;
      const gz = lanZ + Math.sin(ang) * 0.054 * S;
      makeStrutBetween(`camp_lantern_guard_${g + 1}`, [gx, lanTopY - 0.180 * S, gz], [gx, lanTopY - 0.070 * S, gz], 0.0038 * S, matTrim, { parent: animGroup });
    }

    // Cozy enamel camp mug resting on the left slatted deck
    const mugX = -L.tableW * 0.34;
    const mugZ = 0.08 * S;
    const mugGeo = makeLatheProfile([
      [0, 0], [0.040 * S, 0], [0.042 * S, 0.082 * S], [0.044 * S, 0.088 * S], [0.036 * S, 0.088 * S], [0.035 * S, 0.012 * S], [0, 0.012 * S]
    ], 14);
    const mug = markNamedPart(makeMesh('camp_enamel_mug', mugGeo, matMug));
    mug.position.set(mugX, L.tableH, mugZ);
    mug.rotation.y = 0.38;
    const mugHandle = makeMesh('camp_enamel_mug_handle', new THREE.TorusGeometry(0.024 * S, 0.0055 * S, 6, 12, Math.PI * 1.1), matTrim);
    mugHandle.position.set(mugX + 0.038 * S, L.tableH + 0.045 * S, mugZ - 0.014 * S);
    mugHandle.rotation.set(0, 0.38, -Math.PI * 0.55);
    animGroup.add(mug, mugHandle);
    mugGeo.dispose();
  }

  // --- 6. Standard Sockets & Analytical Collider ---
  addSocket('top_stack', lidOffset, [0, 0.002 * S, L.hatchD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('tabletop_center', animGroup, [-L.tableW * 0.28, L.tableH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, bayFloorY + 0.02 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', drawerOff, [0, 0, -L.drawerD * 0.5], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_camp_table_main',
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