// Asset: bucket_with_wringer | Pack: interior | OpenPoly3D V1.0 Recipe
// Commercial rolling mop bucket with articulated side-press wringer, casters, caution decal, and clip-on caddy.
export const meta = {
  id: 'bucket_with_wringer',
  name: 'Commercial Mop Bucket with Wringer',
  pack: 'interior',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.42,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_lever', 'janitorial_prop', 'customizable_colorway'],
  sceneTags: ['janitorial', 'bucket', 'wringer', 'cleaning', 'mop', 'interior', 'commercial', 'utility'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside the bucket basin cavity for mop head immersion or utility pickups',
    top_stack: 'Inside the wringer hopper opening for docking a mop handle or cleaning tool'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'safety_yellow',
      options: ['safety_yellow', 'hospital_blue', 'industrial_slate']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bucketWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.42,
      min: 0.36,
      max: 0.52,
      step: 0.02
    },
    accessories: {
      type: 'select',
      group: 'structure',
      default: 'full_kit',
      options: ['full_kit', 'water_only', 'dry_empty']
    },
    pressAmount: {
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
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Safety Yellow Full Kit',
      values: { colorway: 'safety_yellow', accentColor: '', bucketWidth: 0.42, accessories: 'full_kit', pressAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Dry Hospital Bucket',
      values: { colorway: 'hospital_blue', accentColor: '', bucketWidth: 0.36, accessories: 'dry_empty', pressAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Heavy Duty Pressed Wringer',
      values: { colorway: 'safety_yellow', accentColor: '', bucketWidth: 0.52, accessories: 'full_kit', pressAmount: 0.7, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Shift Slate Utility',
      values: { colorway: 'industrial_slate', accentColor: '#00E5FF', bucketWidth: 0.44, accessories: 'water_only', pressAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Clinic Reserve Bucket',
      values: { colorway: 'hospital_blue', accentColor: '#FF9E2C', bucketWidth: 0.48, accessories: 'dry_empty', pressAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wet_floor_warning_cone',
    'commercial_string_mop',
    'janitorial_supply_cart',
    'industrial_push_broom'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeSmoothBlob,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['safety_yellow', 'hospital_blue', 'industrial_slate'], 'safety_yellow');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bucketWidth = clamp(options.bucketWidth, 0.36, 0.52, 0.42);
  const accessories = pick(options.accessories, ['full_kit', 'water_only', 'dry_empty'], 'full_kit');
  const pressAmount = clamp(options.pressAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, bucketWidth, accessories, pressAmount, nightMode, scale: scaleVal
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
    safety_yellow: {
      body: '#F2B824',
      wringer: '#D99B16',
      rubber: '#2B3038',
      steel: '#C2CDD8',
      darkMetal: '#38404A',
      water: '#7AD7F0',
      cloth: '#3B9C6E',
      glow: '#FF9E2C'
    },
    hospital_blue: {
      body: '#2F7ED6',
      wringer: '#225EA8',
      rubber: '#2C333D',
      steel: '#C8D3DE',
      darkMetal: '#39424E',
      water: '#8EE4F5',
      cloth: '#E0607E',
      glow: '#00E5FF'
    },
    industrial_slate: {
      body: '#5A6573',
      wringer: '#434C58',
      rubber: '#252930',
      steel: '#B8C4D0',
      darkMetal: '#2F353E',
      water: '#6EC5D8',
      cloth: '#D49A3A',
      glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.safety_yellow;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const bucketW = bucketWidth * S;
  const bucketD = 0.50 * S;
  const bucketH = 0.34 * S;
  const wallThick = 0.026 * S;
  const rWheel = 0.032 * S;
  const wheelW = 0.020 * S;
  const casterH = 0.086 * S;
  const bumperH = 0.038 * S;
  const bucketBotY = casterH + bumperH - 0.012 * S;
  const rimY = bucketBotY + bucketH;
  const waterY = bucketBotY + bucketH * 0.62;

  const wringerW = bucketW * 0.86;
  const wringerH = 0.23 * S;
  const wringerD = bucketD * 0.44;
  const wringerWall = 0.022 * S;
  const wringerZ = -bucketD * 0.5 + wringerD * 0.5 - 0.010 * S;
  const wringerCenterY = rimY + wringerH * 0.5 - 0.024 * S;
  const wringerTopY = wringerCenterY + wringerH * 0.5;

  const leverPivotX = -(wringerW * 0.5 + 0.026 * S);
  const leverPivotY = wringerCenterY + 0.018 * S;
  const leverPivotZ = wringerZ - 0.018 * S;

  const pressPivotY = wringerCenterY - wringerH * 0.24;
  const pressPivotZ = wringerZ - wringerD * 0.5 + wringerWall + 0.016 * S;

  const caddyW = 0.095 * S;
  const caddyH = 0.15 * S;
  const caddyD = 0.20 * S;
  const hasWater = accessories === 'full_kit' || accessories === 'water_only';
  const hasCaddy = accessories === 'full_kit';

  const L = strictLayout({
    S, bucketW, bucketD, bucketH, wallThick,
    rWheel, wheelW, casterH, bumperH, bucketBotY, rimY, waterY,
    wringerW, wringerH, wringerD, wringerWall, wringerZ, wringerCenterY, wringerTopY,
    leverPivotX, leverPivotY, leverPivotZ, pressPivotY, pressPivotZ,
    caddyW, caddyH, caddyD, hasWater, hasCaddy
  });

  const smoothVal = roleProfile.smoothness || 2.45;
  const matBody = makeMat('mat_bucket_body', 'primary_surface', {
    color: pal.body, roughness: 0.42, metalness: 0.04, clearcoat: 0.22, clearcoatRoughness: 0.36
  });
  const matWringer = makeMat('mat_wringer_body', 'secondary_trim', {
    color: pal.wringer, roughness: 0.48, metalness: 0.04
  });
  const matRubber = makeMat('mat_rubber_trim', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'rubber'
  });
  const matGrip = makeMat('mat_handle_grip', 'secondary_trim', {
    color: pal.rubber, roughness: 0.84, metalness: 0.02, microTexture: true, microKind: 'knurled_grip'
  });
  const matSteel = makeMat('mat_steel_hardware', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDarkMetal = makeMat('mat_dark_metal', 'metal_hardware', {
    color: pal.darkMetal, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matWater = makeMat('mat_soapy_water', 'glass_clear', {
    color: pal.water, roughness: 0.10, metalness: 0.08,
    transparent: true, opacity: 0.78, depthWrite: false, side: THREE.FrontSide
  });
  const matFoam = makeMat('mat_soap_foam', 'cloth_accent', {
    color: '#F4FAFF', roughness: 0.54, metalness: 0.02
  });
  const matCloth = makeMat('mat_microfiber_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.84, metalness: 0.02, microTexture: true, microKind: 'cloth_fold'
  });
  const matBottle = makeMat('mat_spray_bottle', 'primary_surface', {
    color: '#EEF5FB', roughness: 0.36, metalness: 0.04
  });
  const matGlow = makeMat('mat_safety_glow', 'emissive_core', {
    color: glowHex, roughness: 0.16, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.safety_yellow;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_bucket_body) matByName.mat_bucket_body.color.set(p.body);
    if (matByName.mat_wringer_body) matByName.mat_wringer_body.color.set(p.wringer);
    if (matByName.mat_rubber_trim) matByName.mat_rubber_trim.color.set(p.rubber);
    if (matByName.mat_handle_grip) matByName.mat_handle_grip.color.set(p.rubber);
    if (matByName.mat_steel_hardware) matByName.mat_steel_hardware.color.set(p.steel);
    if (matByName.mat_dark_metal) matByName.mat_dark_metal.color.set(p.darkMetal);
    if (matByName.mat_soapy_water) matByName.mat_soapy_water.color.set(p.water);
    if (matByName.mat_microfiber_cloth) matByName.mat_microfiber_cloth.color.set(p.cloth);
    if (matByName.mat_safety_glow) {
      matByName.mat_safety_glow.color.set(gHex);
      setDayEmissive(matByName.mat_safety_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_safety_glow, gHex, 1.35);
    }
  });

  // 1. Swivel Caster Assemblies (4 corners resting cleanly on y = 0)
  const wheelGeo = makeLatheProfile([
    [0, -L.wheelW * 0.5],
    [L.rWheel * 0.72, -L.wheelW * 0.5],
    [L.rWheel, -L.wheelW * 0.36],
    [L.rWheel, L.wheelW * 0.36],
    [L.rWheel * 0.72, L.wheelW * 0.5],
    [0, L.wheelW * 0.5]
  ], 16);
  const hubGeo = makeLatheProfile([
    [0, -(L.wheelW * 0.5 + 0.004 * S)],
    [L.rWheel * 0.42, -(L.wheelW * 0.5 + 0.004 * S)],
    [L.rWheel * 0.42, L.wheelW * 0.5 + 0.004 * S],
    [0, L.wheelW * 0.5 + 0.004 * S]
  ], 12);
  const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.016 * S, 0.068 * S, 0.005 * S, 1, 2.8));

  const casterOffX = L.bucketW * 0.5 - 0.056 * S;
  const casterOffZ = L.bucketD * 0.5 - 0.064 * S;
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const cx = sx * casterOffX;
      const cz = sz * casterOffZ;

      const wheel = makeMesh(`caster_wheel_${tag}`, wheelGeo, matRubber);
      wheel.rotation.z = Math.PI * 0.5;
      wheel.position.set(cx, L.rWheel, cz);
      animGroup.add(wheel);

      const hub = makeMesh(`caster_hub_${tag}`, hubGeo, matSteel);
      hub.rotation.z = Math.PI * 0.5;
      hub.position.set(cx, L.rWheel, cz);
      animGroup.add(hub);

      const plate = makeMesh(`caster_plate_${tag}`, plateGeo, matSteel);
      plate.position.set(cx, L.casterH - 0.004 * S, cz);
      animGroup.add(plate);

      for (const fSign of [-1, 1]) {
        const fx = cx + fSign * (L.wheelW * 0.5 + 0.007 * S);
        makeStrutBetween(
          `caster_fork_${tag}_${fSign > 0 ? 'o' : 'i'}`,
          [fx, L.rWheel, cz],
          [cx + fSign * 0.016 * S, L.casterH - 0.004 * S, cz - 0.008 * S],
          [0.0065 * S, 0.008 * S],
          matSteel,
          { embed: 0.008 * S, radialSeg: 8, parent: animGroup }
        );
      }
    }
  }
  wheelGeo.dispose();
  hubGeo.dispose();
  plateGeo.dispose();

  // 2. Wrap-Around Rubber Bumper Plinth & Reflective Safety Markers
  const bumperGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.bucketW + 0.030 * S, L.bumperH, L.bucketD + 0.030 * S, 0.014 * S, 2, smoothVal)
  );
  const bumperMesh = markNamedPart(makeMesh('bucket_bumper_base', bumperGeo, matRubber));
  bumperMesh.position.set(0, L.casterH + L.bumperH * 0.5 - 0.008 * S, 0);
  animGroup.add(bumperMesh);
  bumperGeo.dispose();

  const markerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.014 * S, 0.012 * S, 0.004 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const marker = makeMesh(`bumper_safety_marker_${sx > 0 ? 'l' : 'r'}`, markerGeo, matGlow, false);
    marker.position.set(sx * (L.bucketW * 0.34), L.casterH + L.bumperH * 0.5 - 0.008 * S, L.bucketD * 0.5 + 0.015 * S);
    animGroup.add(marker);
  }
  markerGeo.dispose();

  // 3. Main Hollow Bucket Basin + Rolled Rim + Front Pour Spout + Side/Rear Ribs
  const basinGeo = makeRecessedPanel(
    L.bucketW, L.bucketH, L.bucketD,
    L.wallThick, L.bucketH * 0.85, 0.018 * S,
    { upAxis: '+y' }
  );
  const basinMesh = markNamedPart(makeMesh('bucket_basin', basinGeo, matBody));
  basinMesh.position.set(0, L.bucketBotY + L.bucketH * 0.5, 0);
  animGroup.add(basinMesh);
  basinGeo.dispose();

  const frontRimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bucketW + 0.026 * S, 0.024 * S, 0.034 * S, 0.009 * S, 2, smoothVal));
  const frontRim = makeMesh('bucket_rim_front', frontRimGeo, matBody);
  frontRim.position.set(0, L.rimY - 0.004 * S, L.bucketD * 0.5 + 0.004 * S);
  animGroup.add(frontRim);

  const rearRim = makeMesh('bucket_rim_rear', frontRimGeo, matBody);
  rearRim.position.set(0, L.rimY - 0.004 * S, -(L.bucketD * 0.5 + 0.004 * S));
  animGroup.add(rearRim);
  frontRimGeo.dispose();

  const sideRimGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.024 * S, L.bucketD - 0.024 * S, 0.009 * S, 2, smoothVal));
  for (const sx of [-1, 1]) {
    const sideRim = makeMesh(`bucket_rim_${sx > 0 ? 'l' : 'r'}`, sideRimGeo, matBody);
    sideRim.position.set(sx * (L.bucketW * 0.5 + 0.004 * S), L.rimY - 0.004 * S, 0);
    animGroup.add(sideRim);
  }
  sideRimGeo.dispose();

  // Front pour spout lip (+Z)
  const spoutPts = [
    [-0.085 * S, 0],
    [0.085 * S, 0],
    [0.052 * S, 0.042 * S],
    [-0.052 * S, 0.042 * S]
  ];
  const spoutGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(spoutPts, 0.022 * S, 0.005 * S, { axis: 'y', cornerRadius: 0.010 * S, bevelSegments: 1 }));
  const spoutMesh = markNamedPart(makeMesh('bucket_pour_spout', spoutGeo, matWringer));
  spoutMesh.position.set(0, L.rimY - 0.002 * S, L.bucketD * 0.5 + 0.010 * S);
  animGroup.add(spoutMesh);
  spoutGeo.dispose();

  // Side molded stiffening ribs & rear drain plug + rear lift handle
  const sideRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, L.bucketH * 0.64, 0.018 * S, 0.005 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    for (const [rIdx, rz] of [[-0.14 * S], [0.0], [0.14 * S]].map((v, i) => [i + 1, v[0]])) {
      const rib = makeMesh(`bucket_side_rib_${sx > 0 ? 'l' : 'r'}_${rIdx}`, sideRibGeo, matWringer);
      rib.position.set(sx * (L.bucketW * 0.5 + 0.003 * S), L.bucketBotY + L.bucketH * 0.48, rz);
      animGroup.add(rib);
    }
  }
  sideRibGeo.dispose();

  const rearRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, L.bucketH * 0.58, 0.014 * S, 0.005 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const rRib = makeMesh(`bucket_rear_rib_${sx > 0 ? 'l' : 'r'}`, rearRibGeo, matWringer);
    rRib.position.set(sx * (L.bucketW * 0.28), L.bucketBotY + L.bucketH * 0.46, -(L.bucketD * 0.5 + 0.003 * S));
    animGroup.add(rRib);
  }
  rearRibGeo.dispose();

  const drainPlugGeo = makeLatheProfile([
    [0, 0], [0.024 * S, 0], [0.024 * S, 0.014 * S],
    [0.018 * S, 0.016 * S], [0.018 * S, 0.028 * S], [0, 0.028 * S]
  ], 14);
  const drainPlug = markNamedPart(makeMesh('bucket_drain_plug', drainPlugGeo, matRubber));
  drainPlug.rotation.x = -Math.PI * 0.5;
  drainPlug.position.set(0, L.bucketBotY + 0.056 * S, -(L.bucketD * 0.5 - 0.004 * S));
  animGroup.add(drainPlug);
  drainPlugGeo.dispose();

  const rearGripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.028 * S, 0.036 * S, 0.008 * S, 1, 2.8));
  const rearGrip = makeMesh('bucket_rear_lift_grip', rearGripGeo, matRubber);
  rearGrip.position.set(0, L.bucketBotY + L.bucketH * 0.56, -(L.bucketD * 0.5 + 0.012 * S));
  animGroup.add(rearGrip);
  rearGripGeo.dispose();

  // Front Caution Wet Floor Decal (+Z face)
  const matCautionDecal = makeCanvasDecal('mat_caution_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E232A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#F7C948';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);

    // Warning triangle on left
    const tx = 112;
    ctx2d.fillStyle = '#F7C948';
    ctx2d.beginPath();
    ctx2d.moveTo(tx, 46);
    ctx2d.lineTo(tx + 72, 198);
    ctx2d.lineTo(tx - 72, 198);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.strokeStyle = '#1E232A';
    ctx2d.lineWidth = 8;
    ctx2d.stroke();

    // Exclamation mark inside triangle
    ctx2d.fillStyle = '#1E232A';
    ctx2d.fillRect(tx - 8, 92, 16, 56);
    ctx2d.beginPath();
    ctx2d.arc(tx, 172, 10, 0, Math.PI * 2);
    ctx2d.fill();

    // Text on right with explicit maxWidth
    ctx2d.fillStyle = '#F7C948';
    ctx2d.font = 'bold 58px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('CAUTION', 338, 118, 250);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.fillText('WET FLOOR', 338, 178, 250);
  }, { width: 512, height: 256, roughness: 0.34, metalness: 0.06 });

  mountSurfaceDecal('bucket_caution_decal', basinMesh, matCautionDecal, [L.bucketW * 0.68, L.bucketH * 0.52], {
    face: '+z',
    offsetUV: [0, 0.005 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Chrome Wire Carry Bail Handle resting along the front rim
  const bailBossGeo = makeLatheProfile([
    [0, 0], [0.018 * S, 0], [0.018 * S, 0.018 * S], [0.012 * S, 0.022 * S], [0, 0.022 * S]
  ], 12);
  const bailZ = 0.07 * S;
  const bailY = L.rimY - 0.036 * S;
  for (const sx of [-1, 1]) {
    const boss = makeMesh(`bail_boss_${sx > 0 ? 'l' : 'r'}`, bailBossGeo, matDarkMetal);
    boss.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    boss.position.set(sx * (L.bucketW * 0.5 + 0.002 * S), bailY, bailZ);
    animGroup.add(boss);
  }
  bailBossGeo.dispose();

  const bailHalfX = L.bucketW * 0.5 + 0.018 * S;
  const bailFrontZ = L.bucketD * 0.5 + 0.026 * S;
  const bailPts = [
    [-bailHalfX, bailY, bailZ],
    [-bailHalfX - 0.008 * S, bailY - 0.012 * S, bailFrontZ * 0.72],
    [-bailHalfX * 0.68, bailY - 0.024 * S, bailFrontZ],
    [0, bailY - 0.028 * S, bailFrontZ + 0.008 * S],
    [bailHalfX * 0.68, bailY - 0.024 * S, bailFrontZ],
    [bailHalfX + 0.008 * S, bailY - 0.012 * S, bailFrontZ * 0.72],
    [bailHalfX, bailY, bailZ]
  ];
  const bailGeo = makeTaperedTube(bailPts, 0.0065 * S, 20, 8, { capEnds: true });
  const bailMesh = markNamedPart(makeMesh('bucket_bail_handle', bailGeo, matSteel));
  animGroup.add(bailMesh);
  bailGeo.dispose();

  // 4. Optional Interior Soapy Water & Suds Foam
  if (L.hasWater) {
    const innerW = L.bucketW - L.wallThick * 2 - 0.010 * S;
    const innerD = L.bucketD - L.wallThick * 2 - 0.010 * S;
    const waterGeo = makeRoundedBox(innerW, 0.022 * S, innerD, 0.006 * S, 1, 2.8);
    const waterMesh = markNamedPart(makeMesh('bucket_soapy_water', waterGeo, matWater, false));
    waterMesh.position.set(0, L.waterY, 0);
    animGroup.add(waterMesh);
    waterGeo.dispose();

    const foamSpecs = [
      [1, -0.07 * S, 0.11 * S, 0.042 * S],
      [2, 0.06 * S, 0.14 * S, 0.036 * S],
      [3, -0.02 * S, 0.06 * S, 0.030 * S],
      [4, 0.09 * S, 0.07 * S, 0.026 * S]
    ];
    for (const [fIdx, fx, fz, rFoam] of foamSpecs) {
      const fGeo = makeSmoothBlob(rFoam, {
        wSeg: 10, hSeg: 7, amp: 0.12, freq: 3.4, scaleX: 1.25, scaleY: 0.42, scaleZ: 1.15, seed: fIdx * 13
      });
      const foam = makeMesh(`bucket_soap_foam_${fIdx}`, fGeo, matFoam, false);
      foam.position.set(fx, L.waterY + 0.014 * S, fz);
      animGroup.add(foam);
      fGeo.dispose();
    }
  }

  // 5. Rear-Mounted Wringer Hopper Assembly
  const wringerGeo = makeRecessedPanel(
    L.wringerW, L.wringerH, L.wringerD,
    L.wringerWall, L.wringerH * 0.82, 0.014 * S,
    { upAxis: '+y' }
  );
  const wringerMesh = markNamedPart(makeMesh('wringer_hopper', wringerGeo, matWringer));
  wringerMesh.position.set(0, L.wringerCenterY, L.wringerZ);
  animGroup.add(wringerMesh);
  wringerGeo.dispose();

  // Twin clamping saddles straddling the bucket side rims
  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.062 * S, L.wringerD * 0.72, 0.008 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const clampMesh = makeMesh(`wringer_rim_clamp_${sx > 0 ? 'l' : 'r'}`, clampGeo, matDarkMetal);
    clampMesh.position.set(sx * (L.wringerW * 0.5 + 0.006 * S), L.rimY - 0.006 * S, L.wringerZ);
    animGroup.add(clampMesh);
  }
  clampGeo.dispose();

  // Front drainage louver ribs on wringer hopper (+Z face facing into bucket)
  const louverGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wringerW * 0.74, 0.012 * S, 0.012 * S, 0.004 * S, 1, 2.8));
  for (let i = 0; i < 4; i++) {
    const louver = makeMesh(`wringer_drain_louver_${i + 1}`, louverGeo, matBody);
    louver.position.set(0, L.wringerCenterY - 0.048 * S + i * 0.032 * S, L.wringerZ + L.wringerD * 0.5 + 0.003 * S);
    animGroup.add(louver);
  }
  louverGeo.dispose();

  // Rear spring-return gear housing & status strip (-Z face of wringer)
  const gearBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wringerW * 0.62, L.wringerH * 0.56, 0.034 * S, 0.009 * S, 1, 2.8));
  const gearBox = markNamedPart(makeMesh('wringer_rear_gearbox', gearBoxGeo, matDarkMetal));
  gearBox.position.set(0, L.wringerCenterY + 0.012 * S, L.wringerZ - L.wringerD * 0.5 - 0.012 * S);
  animGroup.add(gearBox);
  gearBoxGeo.dispose();

  const statusLedGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.010 * S, 0.008 * S, 0.003 * S, 1, 2.8));
  const statusLed = makeMesh('wringer_status_strip', statusLedGeo, matGlow, false);
  statusLed.position.set(0, L.wringerCenterY + L.wringerH * 0.22, L.wringerZ - L.wringerD * 0.5 - 0.028 * S);
  animGroup.add(statusLed);
  statusLedGeo.dispose();

  // Right-side (-X) circular gear drum housing for the press lever
  const rGear = 0.044 * S;
  const gearDrumGeo = makeLatheProfile([
    [0, 0], [rGear, 0], [rGear, 0.022 * S], [rGear * 0.82, 0.028 * S], [0, 0.028 * S]
  ], 16);
  const gearDrum = markNamedPart(makeMesh('wringer_gear_drum', gearDrumGeo, matDarkMetal));
  gearDrum.rotation.z = Math.PI * 0.5;
  gearDrum.position.set(-(L.wringerW * 0.5 - 0.002 * S), L.leverPivotY, L.leverPivotZ);
  animGroup.add(gearDrum);
  gearDrumGeo.dispose();

  // 6. Articulated Wringer Press Lever (Zeroed Rest Pose: lever_pivot -> lever_press_offset)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.leverPivotX, L.leverPivotY, L.leverPivotZ], {
    role: 'lever_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 72] },
    defaultOpenRatio: pressAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_press_offset', { rot: [pressAmount * 0.92, 0, 0] });

  const bossGeo = makeLatheProfile([
    [0, -0.012 * S], [0.024 * S, -0.012 * S], [0.024 * S, 0.016 * S], [0.016 * S, 0.022 * S], [0, 0.022 * S]
  ], 14);
  const leverBoss = makeMesh('wringer_lever_boss', bossGeo, matSteel);
  leverBoss.rotation.z = Math.PI * 0.5;
  leverBoss.position.set(0.004 * S, 0, 0);
  leverOffset.add(leverBoss);
  bossGeo.dispose();

  const shaftPts = [
    [-0.004 * S, 0, 0],
    [-0.026 * S, 0.08 * S, -0.012 * S],
    [-0.032 * S, 0.24 * S, -0.028 * S],
    [-0.032 * S, 0.36 * S, -0.036 * S]
  ];
  const shaftGeo = makeTaperedTube(shaftPts, [0.012 * S, 0.011 * S, 0.010 * S, 0.010 * S], 14, 10, { capEnds: true });
  const shaftMesh = markNamedPart(makeMesh('wringer_lever_shaft', shaftGeo, matSteel));
  leverOffset.add(shaftMesh);
  shaftGeo.dispose();

  const rGrip = 0.020 * S;
  const gripGeo = makeLatheProfile([
    [0, 0],
    [rGrip * 0.72, 0],
    [rGrip * 0.92, 0.018 * S],
    [rGrip, 0.065 * S],
    [rGrip * 0.96, 0.115 * S],
    [rGrip * 1.06, 0.132 * S],
    [rGrip * 0.85, 0.146 * S],
    [0, 0.146 * S]
  ], 14);
  const gripMesh = markNamedPart(makeMesh('wringer_lever_grip', gripGeo, matGrip));
  gripMesh.position.set(-0.032 * S, 0.345 * S, -0.036 * S);
  leverOffset.add(gripMesh);
  gripGeo.dispose();

  const capGeo = makeLatheProfile([
    [0, 0], [rGrip * 0.78, 0], [rGrip * 0.68, 0.012 * S], [0, 0.014 * S]
  ], 12);
  const gripCap = makeMesh('wringer_lever_cap', capGeo, matGlow, false);
  gripCap.position.set(-0.032 * S, 0.486 * S, -0.036 * S);
  leverOffset.add(gripCap);
  capGeo.dispose();

  // 7. Articulated Interior Squeeze Jaw Plate (press_plate_pivot -> press_plate_offset)
  const pressPlatePivot = markNamedPart(mountPivotAtLocal('press_plate_pivot', animGroup, [0, L.pressPivotY, L.pressPivotZ], {
    role: 'wringer_jaw',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 32] },
    defaultOpenRatio: pressAmount
  }));
  const pressOffset = makeOffsetGroup(pressPlatePivot, 'press_plate_offset', { rot: [pressAmount * 0.46, 0, 0] });

  const jawW = L.wringerW - L.wringerWall * 2 - 0.022 * S;
  const jawH = L.wringerH * 0.66;
  const jawGeo = bakeConvexEdgeHighlight(makeRoundedBox(jawW, jawH, 0.018 * S, 0.006 * S, 1, 2.8));
  const jawMesh = markNamedPart(makeMesh('wringer_press_jaw', jawGeo, matDarkMetal));
  jawMesh.position.set(0, jawH * 0.5, 0.012 * S);
  pressOffset.add(jawMesh);
  jawGeo.dispose();

  const jawRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, jawH * 0.78, 0.012 * S, 0.004 * S, 1, 2.8));
  for (const rx of [-jawW * 0.28, 0, jawW * 0.28]) {
    const jRib = makeMesh(`wringer_jaw_rib_${rx < 0 ? 'r' : rx > 0 ? 'l' : 'c'}`, jawRibGeo, matSteel);
    jRib.position.set(rx, jawH * 0.5, 0.022 * S);
    pressOffset.add(jRib);
  }
  jawRibGeo.dispose();

  // 8. Optional Side Tool Caddy + Spray Bottle + Microfiber Cloth + Mop Clip (+X Hero Asymmetry)
  if (L.hasCaddy) {
    const caddyX = L.bucketW * 0.5 + L.caddyW * 0.5 + 0.006 * S;
    const caddyY = L.rimY - L.caddyH * 0.44;
    const caddyZ = 0.045 * S;

    const caddyGeo = makeRecessedPanel(L.caddyW, L.caddyH, L.caddyD, 0.012 * S, L.caddyH * 0.80, 0.008 * S, { upAxis: '+y' });
    const caddyMesh = markNamedPart(makeMesh('side_tool_caddy', caddyGeo, matRubber));
    caddyMesh.position.set(caddyX, caddyY, caddyZ);
    animGroup.add(caddyMesh);
    caddyGeo.dispose();

    const hookGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.022 * S, L.caddyD * 0.74, 0.006 * S, 1, 2.8));
    const caddyHook = makeMesh('side_caddy_rim_hook', hookGeo, matRubber);
    caddyHook.position.set(L.bucketW * 0.5 + 0.004 * S, L.rimY + 0.006 * S, caddyZ);
    animGroup.add(caddyHook);
    hookGeo.dispose();

    // Cleaner spray bottle tucked inside caddy
    const rBottle = 0.028 * S;
    const bottleGeo = makeLatheProfile([
      [0, 0], [rBottle, 0], [rBottle, 0.11 * S],
      [rBottle * 0.62, 0.145 * S], [rBottle * 0.42, 0.165 * S],
      [rBottle * 0.42, 0.185 * S], [0, 0.185 * S]
    ], 14);
    const bottleMesh = markNamedPart(makeMesh('caddy_spray_bottle', bottleGeo, matBottle));
    bottleMesh.position.set(caddyX, caddyY - L.caddyH * 0.34, caddyZ - 0.042 * S);
    animGroup.add(bottleMesh);
    bottleGeo.dispose();

    const nozzleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.028 * S, 0.056 * S, 0.006 * S, 1, 2.8));
    const nozzleMesh = makeMesh('caddy_spray_nozzle', nozzleGeo, matBody);
    nozzleMesh.position.set(caddyX, caddyY - L.caddyH * 0.34 + 0.194 * S, caddyZ - 0.028 * S);
    animGroup.add(nozzleMesh);
    nozzleGeo.dispose();

    // Folded microfiber cloth draped in front half of caddy
    const clothGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, 0.13 * S, 0.068 * S, 0.014 * S, 2, 2.2));
    const clothMesh = markNamedPart(makeMesh('caddy_microfiber_cloth', clothGeo, matCloth));
    clothMesh.position.set(caddyX, caddyY + 0.018 * S, caddyZ + 0.042 * S);
    clothMesh.rotation.z = -0.06;
    animGroup.add(clothMesh);
    clothGeo.dispose();

    // Rim-mounted mop-handle grip clip at front-left corner
    const mopClipGeo = makeTaperedTube([
      [L.bucketW * 0.5 + 0.004 * S, L.rimY + 0.016 * S, L.bucketD * 0.36],
      [L.bucketW * 0.5 + 0.026 * S, L.rimY + 0.018 * S, L.bucketD * 0.36 + 0.014 * S],
      [L.bucketW * 0.5 + 0.036 * S, L.rimY + 0.018 * S, L.bucketD * 0.36],
      [L.bucketW * 0.5 + 0.026 * S, L.rimY + 0.018 * S, L.bucketD * 0.36 - 0.014 * S]
    ], 0.007 * S, 12, 8, { capEnds: true });
    const mopClip = makeMesh('rim_mop_clip', mopClipGeo, matDarkMetal);
    animGroup.add(mopClip);
    mopClipGeo.dispose();
  }

  // 9. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.waterY + 0.02 * S, 0.06 * S], [0, 0, 0], {
    accepts: ['tool', 'pickup', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.wringerTopY, L.wringerZ], [0, 0, 0], {
    accepts: ['tool', 'prop_small']
  });
  addAutoCollider(animGroup, {
    name: 'col_bucket_wringer_body',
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