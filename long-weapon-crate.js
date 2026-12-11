// Asset: long_weapon_crate | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Tactical ruggedized long weapon crate with hollow vaulted lid, biometric lock, and optional sculpted rifle bay.

export const meta = {
  id: 'long_weapon_crate',
  name: 'Long Weapon Crate',
  pack: 'destructible_debris',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.85,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'loot_source', 'customizable_colorway'],
  sceneTags: ['tactical', 'military', 'weapon', 'crate', 'armory', 'container', 'loot', 'prop', 'industrial'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside recessed foam weapon bay for rifles, launchers, or tactical pickups',
    slot_1: 'Front-left interior foam slot for spare magazines or compact gear',
    slot_2: 'Front-right interior foam slot for optics, grenades, or ammo boxes',
    top_stack: 'Top center of closed lid for stacking ammo cans, medkits, or secondary crates'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'olive_drab',
      options: ['olive_drab', 'desert_tan', 'spec_ops_charcoal']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    crateLength: {
      type: 'number',
      group: 'proportion',
      default: 1.36,
      min: 1.06,
      max: 1.66,
      step: 0.06
    },
    hasWeaponInsert: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Olive Tactical Rifle Crate',
      values: { colorway: 'olive_drab', accentColor: '', crateLength: 1.36, hasWeaponInsert: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Carbine Case',
      values: { colorway: 'desert_tan', accentColor: '', crateLength: 1.06, hasWeaponInsert: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Heavy Sniper Ordnance Crate',
      values: { colorway: 'spec_ops_charcoal', accentColor: '', crateLength: 1.66, hasWeaponInsert: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Armed Night Ops Armory Case',
      values: { colorway: 'spec_ops_charcoal', accentColor: '#00E5FF', crateLength: 1.42, hasWeaponInsert: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Empty Supply Case',
      values: { colorway: 'desert_tan', accentColor: '#FF9E2C', crateLength: 1.54, hasWeaponInsert: false, openAmount: 0.4, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'tactical_ammo_can',
    'armory_weapon_rack',
    'explosive_hazard_barrel',
    'field_supply_footlocker'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['olive_drab', 'desert_tan', 'spec_ops_charcoal'], 'olive_drab');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const crateLength = clamp(options.crateLength, 1.06, 1.66, 1.36);
  const hasWeaponInsert = options.hasWeaponInsert !== undefined ? Boolean(options.hasWeaponInsert) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, crateLength, hasWeaponInsert, openAmount, nightMode, scale: scaleVal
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
    olive_drab: {
      body: '#4F5D46',
      trim: '#2D333A',
      metal: '#8A95A2',
      brass: '#D4A24C',
      foam: '#252930',
      weapon: '#3B424D',
      accent: '#FF9E2C',
      stencilBg: '#2A3325',
      stencilFg: '#E6C25A'
    },
    desert_tan: {
      body: '#B59E7A',
      trim: '#3D362F',
      metal: '#8C867E',
      brass: '#D9A74A',
      foam: '#2B2825',
      weapon: '#46413C',
      accent: '#FF6B35',
      stencilBg: '#4A3F32',
      stencilFg: '#F5E4BE'
    },
    spec_ops_charcoal: {
      body: '#3C434E',
      trim: '#1E232A',
      metal: '#9CA8B8',
      brass: '#C99E46',
      foam: '#1C2026',
      weapon: '#505A69',
      accent: '#00E5FF',
      stencilBg: '#1C2128',
      stencilFg: '#7CE8FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.olive_drab;
  const ledHex = resolveHex(accentColor, pal.accent);

  const S = scaleVal;
  const baseW = crateLength * S;
  const baseH = 0.28 * S;
  const baseD = 0.48 * S;
  const skidH = 0.036 * S;
  const wallT = 0.042 * S;
  const cavityDepth = baseH * 0.76;
  const floorY = skidH + baseH - cavityDepth;
  const lidH = 0.115 * S;
  const lidArchH = 0.022 * S;
  const lidHingeY = skidH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const innerW = baseW - wallT * 2;
  const innerD = baseD - wallT * 2;
  const smoothness = roleProfile.smoothness || 2.5;

  const L = strictLayout({
    S, baseW, baseH, baseD, skidH, wallT, cavityDepth, floorY,
    lidH, lidArchH, lidHingeY, lidHingeZ, innerW, innerD, smoothness
  });

  const matBody = makeMat('mat_crate_body', 'primary_surface', {
    color: pal.body, roughness: 0.56, metalness: 0.06,
    microKind: 'panel_lines', weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matTrim = makeMat('mat_crate_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.76, metalness: 0.04,
    microKind: 'rubber'
  });
  const matMetal = makeMat('mat_crate_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_crate_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
  });
  const matFoam = makeMat('mat_crate_foam', 'cloth_accent', {
    color: pal.foam, roughness: 0.90, metalness: 0.0,
    microKind: 'rubber'
  });
  const matWeapon = makeMat('mat_crate_weapon', 'metal_hardware', {
    color: pal.weapon, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84
  });
  const matLed = makeMat('mat_crate_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.12,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.olive_drab;
    const gHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_crate_body) matByName.mat_crate_body.color.set(p.body);
    if (matByName.mat_crate_trim) matByName.mat_crate_trim.color.set(p.trim);
    if (matByName.mat_crate_metal) matByName.mat_crate_metal.color.set(p.metal);
    if (matByName.mat_crate_brass) matByName.mat_crate_brass.color.set(p.brass);
    if (matByName.mat_crate_foam) matByName.mat_crate_foam.color.set(p.foam);
    if (matByName.mat_crate_weapon) matByName.mat_crate_weapon.color.set(p.weapon);
    if (matByName.mat_crate_led) {
      matByName.mat_crate_led.color.set(gHex);
      setDayEmissive(matByName.mat_crate_led, gHex, 0.22);
      setNightEmissive(matByName.mat_crate_led, gHex, 1.45);
    }
  });

  // 1. Primary Hollow Base Shell
  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallT, L.cavityDepth, 0.014 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('crate_base', baseGeo, matBody));
  baseMesh.position.set(0, L.skidH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  // 2. Floor-Resting Molded Skids (3 transverse skids embedded 0.008*S into base bottom)
  const skidFullH = L.skidH + 0.008 * S;
  const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, skidFullH, L.baseD - 0.032 * S, 0.010 * S, 2, L.smoothness));
  const skidXs = [-L.baseW * 0.39, 0, L.baseW * 0.39];
  for (const [si, sx] of skidXs.entries()) {
    const skid = makeMesh(`crate_skid_${si + 1}`, skidGeo, matTrim);
    skid.position.set(sx, skidFullH * 0.5, 0);
    animGroup.add(skid);
  }
  skidGeo.dispose();

  // 3. Stepped Perimeter Seal Gasket Rim (non-overlapping rails stepped proud of base)
  const rimH = 0.018 * S;
  const rimThick = 0.014 * S;
  const rimFBGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW + rimThick * 2, rimH, rimThick, 0.004 * S, 1, L.smoothness));
  const rimLRGeo = bakeConvexEdgeHighlight(makeRoundedBox(rimThick, rimH, L.baseD - 0.004 * S, 0.004 * S, 1, L.smoothness));
  for (const sz of [-1, 1]) {
    const rimFB = makeMesh(`crate_rim_${sz > 0 ? 'f' : 'b'}`, rimFBGeo, matTrim);
    rimFB.position.set(0, L.lidHingeY - rimH * 0.55, sz * (L.baseD * 0.5 + rimThick * 0.45));
    animGroup.add(rimFB);
  }
  for (const sx of [-1, 1]) {
    const rimLR = makeMesh(`crate_rim_${sx > 0 ? 'l' : 'r'}`, rimLRGeo, matTrim);
    rimLR.position.set(sx * (L.baseW * 0.5 + rimThick * 0.45), L.lidHingeY - rimH * 0.55, 0);
    animGroup.add(rimLR);
  }
  rimFBGeo.dispose();
  rimLRGeo.dispose();

  // 4. Chunky Corner Bumpers & 1.5x Brass Rivets
  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.baseH - 0.012 * S, 0.068 * S, 0.014 * S, 2, L.smoothness));
  const rRivet = 0.0095 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const bumper = makeMesh(`crate_bumper_${tag}`, bumperGeo, matTrim);
      bumper.position.set(
        sx * (L.baseW * 0.5 - 0.020 * S),
        L.skidH + L.baseH * 0.5,
        sz * (L.baseD * 0.5 - 0.020 * S)
      );
      animGroup.add(bumper);

      for (const [ri, ry] of [L.skidH + L.baseH * 0.24, L.skidH + L.baseH * 0.76].entries()) {
        const rivet = makeMesh(`crate_rivet_${tag}_${ri + 1}`, rivetGeo, matBrass);
        rivet.position.set(
          sx * (L.baseW * 0.5 - 0.018 * S),
          ry,
          sz * (L.baseD * 0.5 + 0.014 * S)
        );
        animGroup.add(rivet);
      }
    }
  }
  bumperGeo.dispose();
  rivetGeo.dispose();

  // 5. Structural Front & Rear Reinforcing Ribs (framing center stencil zone)
  const ribPositions = crateLength >= 1.48
    ? [-L.baseW * 0.36, -L.baseW * 0.21, L.baseW * 0.21, L.baseW * 0.36]
    : [-L.baseW * 0.34, L.baseW * 0.34];
  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, L.baseH - 0.044 * S, 0.022 * S, 0.006 * S, 2, L.smoothness));
  for (const [ri, rx] of ribPositions.entries()) {
    for (const sz of [-1, 1]) {
      const rib = makeMesh(`crate_rib_${sz > 0 ? 'f' : 'b'}_${ri + 1}`, ribGeo, matBody);
      rib.position.set(rx, L.skidH + L.baseH * 0.48, sz * (L.baseD * 0.5 + 0.007 * S));
      animGroup.add(rib);
    }
  }
  ribGeo.dispose();

  // 6. Twin Side Carry Handles (Embedded Backing Plates + Tapered Tube U-Grips)
  const sidePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.11 * S, 0.20 * S, 0.006 * S, 2, L.smoothness));
  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const plate = makeMesh(`crate_handle_plate_${sideTag}`, sidePlateGeo, matTrim);
    plate.position.set(sx * (L.baseW * 0.5 + 0.006 * S), L.skidH + L.baseH * 0.54, 0);
    animGroup.add(plate);

    const handlePts = [
      [sx * (L.baseW * 0.5 + 0.002 * S), L.skidH + L.baseH * 0.58, -0.068 * S],
      [sx * (L.baseW * 0.5 + 0.048 * S), L.skidH + L.baseH * 0.52, -0.056 * S],
      [sx * (L.baseW * 0.5 + 0.048 * S), L.skidH + L.baseH * 0.52, 0.056 * S],
      [sx * (L.baseW * 0.5 + 0.002 * S), L.skidH + L.baseH * 0.58, 0.068 * S]
    ];
    const handleGeo = makeTaperedTube(handlePts, 0.0115 * S, 16, 8, { profile: 'round' });
    const handleMesh = markNamedPart(makeMesh(`crate_side_handle_${sideTag}`, handleGeo, matMetal));
    animGroup.add(handleMesh);
    handleGeo.dispose();
  }
  sidePlateGeo.dispose();

  // 7. Front Biometric Lock Housing, Status LED, Dual Compression Latches & Asymmetric Pressure Valve
  const lockHousingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.068 * S, 0.036 * S], [0.068 * S, 0.036 * S], [0.056 * S, -0.042 * S], [-0.056 * S, -0.042 * S]],
    0.028 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2 }
  ));
  const lockHousing = markNamedPart(makeMesh('crate_biometric_lock', lockHousingGeo, matTrim));
  lockHousing.position.set(0, L.lidHingeY - 0.042 * S, L.baseD * 0.5 + 0.008 * S);
  animGroup.add(lockHousing);
  lockHousingGeo.dispose();

  const ledBarGeo = makeRoundedBox(0.064 * S, 0.014 * S, 0.012 * S, 0.004 * S, 1, 2.2);
  const lockLed = markNamedPart(makeMesh('crate_lock_led', ledBarGeo, matLed, false));
  lockLed.position.set(0, L.lidHingeY - 0.036 * S, L.baseD * 0.5 + 0.022 * S);
  animGroup.add(lockLed);
  ledBarGeo.dispose();

  const latchBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.088 * S, 0.026 * S, 0.007 * S, 2, L.smoothness));
  const latchLeverGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.062 * S, 0.016 * S, 0.005 * S, 1, L.smoothness));
  const latchXs = [-L.baseW * 0.28, L.baseW * 0.28];
  for (const [li, lx] of latchXs.entries()) {
    const latchTag = li === 0 ? 'r' : 'l';
    const latchBase = markNamedPart(makeMesh(`crate_latch_${latchTag}`, latchBaseGeo, matMetal));
    latchBase.position.set(lx, L.lidHingeY - 0.050 * S, L.baseD * 0.5 + 0.012 * S);
    animGroup.add(latchBase);

    const latchLever = makeMesh(`crate_latch_lever_${latchTag}`, latchLeverGeo, matBrass);
    latchLever.position.set(lx, L.lidHingeY - 0.064 * S, L.baseD * 0.5 + 0.024 * S);
    animGroup.add(latchLever);
  }
  latchBaseGeo.dispose();
  latchLeverGeo.dispose();

  // Asymmetric front-right pressure equalization valve
  const rValve = 0.022 * S;
  const valveGeo = makeLatheProfile([
    [0, 0], [rValve * 1.15, 0], [rValve * 1.15, 0.012 * S],
    [rValve * 0.85, 0.016 * S], [rValve * 0.85, 0.026 * S], [0, 0.026 * S]
  ], 14);
  const valve = markNamedPart(makeMesh('crate_pressure_valve', valveGeo, matMetal));
  valve.rotation.x = Math.PI * 0.5;
  valve.position.set(L.baseW * 0.16, L.skidH + L.baseH * 0.62, L.baseD * 0.5 + 0.002 * S);
  animGroup.add(valve);
  valveGeo.dispose();

  const valveLedGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
  const valveLed = makeMesh('crate_valve_led', valveLedGeo, matLed, false);
  valveLed.position.set(L.baseW * 0.16, L.skidH + L.baseH * 0.62, L.baseD * 0.5 + 0.027 * S);
  animGroup.add(valveLed);
  valveLedGeo.dispose();

  // 8. Heavy-Duty Rear Barrel Hinges (Back-3/4 Polish)
  const hingeXs = [-L.baseW * 0.30, 0, L.baseW * 0.30];
  const hingeBarrelGeo = makeLatheProfile([
    [0, -0.044 * S], [0.014 * S, -0.044 * S], [0.016 * S, -0.022 * S],
    [0.016 * S, 0.022 * S], [0.014 * S, 0.044 * S], [0, 0.044 * S]
  ], 12);
  const hingeStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.068 * S, 0.020 * S, 0.005 * S, 1, L.smoothness));
  for (const [hi, hx] of hingeXs.entries()) {
    const barrel = makeMesh(`crate_rear_hinge_${hi + 1}`, hingeBarrelGeo, matMetal);
    barrel.rotation.z = -Math.PI * 0.5;
    barrel.position.set(hx, L.lidHingeY, L.lidHingeZ - 0.014 * S);
    animGroup.add(barrel);

    const strap = makeMesh(`crate_rear_hinge_strap_${hi + 1}`, hingeStrapGeo, matTrim);
    strap.position.set(hx, L.lidHingeY - 0.042 * S, L.lidHingeZ - 0.008 * S);
    animGroup.add(strap);
  }
  hingeBarrelGeo.dispose();
  hingeStrapGeo.dispose();

  // 9. Crisp Front & Rear Tactical Stencil Decals
  const matFrontStencil = makeCanvasDecal('mat_crate_front_stencil', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.stencilBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.stencilFg;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = pal.stencilFg;
    ctx2d.fillRect(18, 18, 22, h - 36);
    ctx2d.font = 'bold 28px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ORDNANCE // MK-IV', 52, h * 0.38, w - 72);
    ctx2d.font = 'bold 18px monospace';
    ctx2d.fillText('CLASS 1.4S · SEALED', 52, h * 0.72, w - 72);
  }, { width: 384, height: 112, roughness: 0.52, metalness: 0.08 });

  mountSurfaceDecal('crate_front_stencil', baseMesh, matFrontStencil, [0.34 * S, 0.094 * S], {
    face: '+z',
    offsetUV: [0, -0.056 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  mountSurfaceDecal('crate_rear_stencil', baseMesh, matFrontStencil, [0.34 * S, 0.094 * S], {
    face: '-z',
    offsetUV: [0, -0.036 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 10. Optional Interior Die-Cut Foam Bay & Stylized Tactical Rifle
  if (hasWeaponInsert) {
    const foamH = 0.068 * S;
    const foamBedGeo = makeRoundedBox(L.innerW - 0.012 * S, foamH, L.innerD - 0.012 * S, 0.010 * S, 1, 2.2);
    const foamBed = markNamedPart(makeMesh('crate_foam_bed', foamBedGeo, matFoam));
    foamBed.position.set(0, L.floorY + foamH * 0.5, 0);
    animGroup.add(foamBed);
    foamBedGeo.dispose();

    const cradleGeo = makeRoundedBox(0.052 * S, 0.044 * S, L.innerD * 0.42, 0.008 * S, 1, 2.2);
    for (const [ci, cx] of [-L.innerW * 0.24, L.innerW * 0.22].entries()) {
      const cradle = makeMesh(`crate_foam_cradle_${ci + 1}`, cradleGeo, matFoam);
      cradle.position.set(cx, L.floorY + foamH + 0.014 * S, -L.innerD * 0.14);
      animGroup.add(cradle);
    }
    cradleGeo.dispose();

    const rifleY = L.floorY + foamH + 0.044 * S;
    const rifleZ = -L.innerD * 0.14;
    const rifleSpan = Math.min(L.innerW * 0.84, 1.06 * S);

    // Sculpted Rifle Receiver
    const receiverW = rifleSpan * 0.30;
    const receiverGeo = bakeConvexEdgeHighlight(makeRoundedBox(receiverW, 0.066 * S, 0.056 * S, 0.008 * S, 2, L.smoothness));
    const receiver = markNamedPart(makeMesh('crate_rifle_receiver', receiverGeo, matWeapon));
    receiver.position.set(-rifleSpan * 0.06, rifleY, rifleZ);
    animGroup.add(receiver);
    receiverGeo.dispose();

    // Angled Tactical Buttstock (-X end)
    const stockLen = rifleSpan * 0.26;
    const stockGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[0, 0.028 * S], [-stockLen, 0.032 * S], [-stockLen, -0.046 * S], [-stockLen * 0.32, -0.032 * S], [0, -0.020 * S]],
      0.044 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
    ));
    const stock = makeMesh('crate_rifle_stock', stockGeo, matTrim);
    stock.position.set(-rifleSpan * 0.06 - receiverW * 0.46, rifleY, rifleZ);
    animGroup.add(stock);
    stockGeo.dispose();

    // Slotted Modular Handguard (+X side)
    const hgLen = rifleSpan * 0.26;
    const handguardGeo = bakeConvexEdgeHighlight(makeRoundedBox(hgLen, 0.054 * S, 0.048 * S, 0.008 * S, 2, L.smoothness));
    const handguard = makeMesh('crate_rifle_handguard', handguardGeo, matTrim);
    handguard.position.set(-rifleSpan * 0.06 + receiverW * 0.48 + hgLen * 0.46, rifleY + 0.004 * S, rifleZ);
    animGroup.add(handguard);
    handguardGeo.dispose();

    // Tapered Barrel + Muzzle Brake extending along +X (rotation.z = -PI/2 maps +Y -> +X)
    const barrelLen = rifleSpan * 0.22;
    const rBarrel = 0.012 * S;
    const barrelGeo = makeLatheProfile([
      [0, 0], [rBarrel * 1.15, 0], [rBarrel, barrelLen * 0.72],
      [rBarrel * 1.45, barrelLen * 0.76], [rBarrel * 1.45, barrelLen], [0, barrelLen]
    ], 12);
    const barrel = markNamedPart(makeMesh('crate_rifle_barrel', barrelGeo, matMetal));
    barrel.rotation.z = -Math.PI * 0.5;
    barrel.position.set(-rifleSpan * 0.06 + receiverW * 0.48 + hgLen * 0.90, rifleY + 0.008 * S, rifleZ);
    animGroup.add(barrel);
    barrelGeo.dispose();

    // Top Tactical Optic Scope + Glowing Lens Cap
    const scopeLen = rifleSpan * 0.20;
    const rScope = 0.017 * S;
    const scopeGeo = makeLatheProfile([
      [0, 0], [rScope * 0.92, 0], [rScope * 0.92, scopeLen * 0.28],
      [rScope * 0.74, scopeLen * 0.34], [rScope * 0.74, scopeLen * 0.68],
      [rScope * 1.15, scopeLen * 0.76], [rScope * 1.15, scopeLen], [0, scopeLen]
    ], 12);
    const scope = markNamedPart(makeMesh('crate_rifle_optic', scopeGeo, matWeapon));
    scope.rotation.z = -Math.PI * 0.5;
    scope.position.set(-rifleSpan * 0.14, rifleY + 0.048 * S, rifleZ);
    animGroup.add(scope);
    scopeGeo.dispose();

    const scopeLensGeo = new THREE.CylinderGeometry(rScope * 0.92, rScope * 0.92, 0.006 * S, 10);
    const scopeLens = makeMesh('crate_rifle_optic_lens', scopeLensGeo, matLed, false);
    scopeLens.rotation.z = -Math.PI * 0.5;
    scopeLens.position.set(-rifleSpan * 0.14 + scopeLen + 0.001 * S, rifleY + 0.048 * S, rifleZ);
    animGroup.add(scopeLens);
    scopeLensGeo.dispose();

    // Spare Magazines (Front-Left Bay) & Compact Brass-Clasped Ammo Box (Front-Right Bay)
    const magGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.036 * S, 0.048 * S, 0.006 * S, 1, L.smoothness));
    for (const [mi, mx] of [-L.innerW * 0.32, -L.innerW * 0.17].entries()) {
      const mag = makeMesh(`crate_spare_mag_${mi + 1}`, magGeo, matTrim);
      mag.position.set(mx, L.floorY + foamH + 0.016 * S, L.innerD * 0.24);
      animGroup.add(mag);
    }
    magGeo.dispose();

    const ammoBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.056 * S, 0.105 * S, 0.009 * S, 2, L.smoothness));
    const ammoBox = markNamedPart(makeMesh('crate_interior_ammo_box', ammoBoxGeo, matBody));
    ammoBox.position.set(L.innerW * 0.26, L.floorY + foamH + 0.024 * S, L.innerD * 0.20);
    animGroup.add(ammoBox);
    ammoBoxGeo.dispose();

    const ammoClaspGeo = makeRoundedBox(0.032 * S, 0.026 * S, 0.014 * S, 0.003 * S, 1, 2.2);
    const ammoClasp = makeMesh('crate_interior_ammo_clasp', ammoClaspGeo, matBrass);
    ammoClasp.position.set(L.innerW * 0.26, L.floorY + foamH + 0.032 * S, L.innerD * 0.20 + 0.054 * S);
    animGroup.add(ammoClasp);
    ammoClaspGeo.dispose();
  }

  // 11. Zeroed Hinged Lid Rig (lid_pivot -> lid_open_offset)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-100, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

  // Hollow Vaulted Lid Shell (never clips interior weapon!)
  const lidGeo = makeVaultedChestBox(L.baseW, L.baseW * 0.985, L.lidH, L.baseD, L.baseD * 0.965, L.lidArchH, {
    hollow: true,
    wallThickness: 0.028 * S
  });
  const lidMesh = markNamedPart(makeMesh('crate_lid', lidGeo, matBody));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Interior Lid Foam Cushion Pad (visible when lid is open)
  const lidFoamGeo = makeRoundedBox(L.innerW - 0.024 * S, 0.022 * S, L.innerD - 0.024 * S, 0.006 * S, 1, 2.2);
  const lidFoam = makeMesh('crate_lid_foam', lidFoamGeo, matFoam);
  lidFoam.position.set(0, L.lidH - 0.024 * S, L.baseD * 0.5);
  lidOffset.add(lidFoam);
  lidFoamGeo.dispose();

  // Hollow Vaulted Lid Reinforcing Ribs (matching base ribs for crisp top-down silhouette)
  const lidRibGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.058 * S, 0.062 * S, L.lidH + 0.012 * S,
    L.baseD + 0.020 * S, L.baseD * 0.97 + 0.020 * S, L.lidArchH + 0.010 * S,
    { hollow: true, wallThickness: 0.020 * S }
  ));
  for (const [ri, rx] of ribPositions.entries()) {
    const lidRib = makeMesh(`crate_lid_rib_${ri + 1}`, lidRibGeo, matTrim);
    lidRib.position.set(rx, L.lidH * 0.5, L.baseD * 0.5);
    lidOffset.add(lidRib);
  }
  lidRibGeo.dispose();

  // 4 Top Corner Stacking Lugs
  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.020 * S, 0.088 * S, 0.006 * S, 1, L.smoothness));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const lug = makeMesh(`crate_lid_lug_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, lugGeo, matTrim);
      lug.position.set(
        sx * (L.baseW * 0.5 - 0.064 * S),
        L.lidH + L.lidArchH * 0.52,
        L.baseD * 0.5 + sz * (L.baseD * 0.5 - 0.064 * S)
      );
      lidOffset.add(lug);
    }
  }
  lugGeo.dispose();

  // Front Lid Latch Catches & Center Hasp
  const catchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.042 * S, 0.022 * S, 0.005 * S, 1, L.smoothness));
  for (const [li, lx] of latchXs.entries()) {
    const lidCatch = makeMesh(`crate_lid_catch_${li === 0 ? 'r' : 'l'}`, catchGeo, matMetal);
    lidCatch.position.set(lx, 0.026 * S, L.baseD + 0.010 * S);
    lidOffset.add(lidCatch);
  }
  catchGeo.dispose();

  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, 0.056 * S, 0.022 * S, 0.006 * S, 1, L.smoothness));
  const lidHasp = markNamedPart(makeMesh('crate_lid_hasp', haspGeo, matMetal));
  lidHasp.position.set(0, 0.018 * S, L.baseD + 0.012 * S);
  lidOffset.add(lidHasp);
  haspGeo.dispose();

  // Top-Down Identification Stencil Decal on Lid Crown
  const matTopStencil = makeCanvasDecal('mat_crate_top_stencil', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.stencilBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.stencilFg;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = pal.stencilFg;
    ctx2d.font = 'bold 34px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ARMORY // LONG ARMS', w * 0.5, h * 0.38, w - 40);
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('HANDLE WITH CARE · DO NOT DROP', w * 0.5, h * 0.72, w - 40);
  }, { width: 512, height: 160, roughness: 0.52, metalness: 0.08 });

  mountSurfaceDecal('crate_top_stencil', lidMesh, matTopStencil, [0.46 * S, 0.145 * S], {
    face: '+y',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: lidOffset
  });

  // 12. Sockets & Analytical Physics Collider
  addSocket('interior_socket', animGroup, [0, L.floorY + 0.075 * S, 0], [0, 0, 0], {
    accepts: ['weapon_ranged', 'weapon_melee', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-L.baseW * 0.25, L.floorY + 0.075 * S, L.baseD * 0.22], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', animGroup, [L.baseW * 0.25, L.floorY + 0.075 * S, L.baseD * 0.22], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.lidArchH + 0.008 * S, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_weapon_crate_body',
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