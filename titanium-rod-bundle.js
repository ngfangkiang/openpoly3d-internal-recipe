// Asset: titanium_rod_bundle | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | RigClass: static_diorama | Pivot: bottom-center
// Blueprint: Hex-packed machined Ti-6Al-4V rod bundle, perimeter tension straps, crane shackles, dunnage skids & spec plaque

export const meta = {
  id: 'titanium_rod_bundle',
  name: 'Titanium Rod Bundle',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.62,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'crafting_material', 'stackable_prop', 'customizable_colorway'],
  sceneTags: ['titanium', 'rod', 'metal', 'ingot', 'bundle', 'crafting', 'resource', 'industrial', 'scifi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center of mass for crane hooks, forklifts, or crafting table slots',
    top_stack: 'Top apex ridge for stacking small crates, tools, or secondary bundles'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'aerospace_grade',
      options: ['aerospace_grade', 'anodized_cobalt', 'forge_heat_treated']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    rodLength: {
      type: 'number',
      group: 'proportion',
      default: 1.05,
      min: 0.75,
      max: 1.35,
      step: 0.05
    },
    bundleTier: {
      type: 'select',
      group: 'structure',
      default: 'standard',
      options: ['compact', 'standard', 'heavy']
    },
    hasCradleAndTag: {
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
      label: 'Aerospace Ti-6Al-4V Bundle',
      values: { colorway: 'aerospace_grade', accentColor: '', rodLength: 1.05, bundleTier: 'standard', hasCradleAndTag: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact 3-Rod Pack',
      values: { colorway: 'anodized_cobalt', accentColor: '', rodLength: 0.75, bundleTier: 'compact', hasCradleAndTag: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Heavy 10-Rod Pallet Stack',
      values: { colorway: 'forge_heat_treated', accentColor: '', rodLength: 1.35, bundleTier: 'heavy', hasCradleAndTag: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night RFID-Tagged Stock',
      values: { colorway: 'anodized_cobalt', accentColor: '#00E5FF', rodLength: 1.10, bundleTier: 'standard', hasCradleAndTag: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Raw Forge 10-Rod Bundle',
      values: { colorway: 'forge_heat_treated', accentColor: '#FF9E2C', rodLength: 0.90, bundleTier: 'heavy', hasCradleAndTag: false, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'carbon_fiber_spool_rack',
    'refined_copper_ingot_stack',
    'industrial_alloy_smelter_crate',
    'heavy_steel_beam_pallet'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeLatheProfile, makeRoundedBox, makeTaperedTube,
    makeBeveledExtrude, makeRecessedPanel, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['aerospace_grade', 'anodized_cobalt', 'forge_heat_treated'], 'aerospace_grade');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const rodLength = clamp(options.rodLength, 0.75, 1.35, 1.05);
  const bundleTier = pick(options.bundleTier, ['compact', 'standard', 'heavy'], 'standard');
  const hasCradleAndTag = options.hasCradleAndTag !== undefined ? Boolean(options.hasCradleAndTag) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({ colorway, accentColor, rodLength, bundleTier, hasCradleAndTag, nightMode, scale: S });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    aerospace_grade:    { rod: '#B8C4D0', band: '#D6E0EA', strap: '#38404A', buckle: '#D4A24C', wood: '#8B5E38', rubber: '#2B3038', led: '#00E5FF' },
    anodized_cobalt:    { rod: '#7A92B2', band: '#4D79B8', strap: '#2E3642', buckle: '#C6CED8', wood: '#6E4B2E', rubber: '#262B33', led: '#38D9FF' },
    forge_heat_treated: { rod: '#9A8E96', band: '#C98A5B', strap: '#3A3432', buckle: '#E09F3E', wood: '#784C2C', rubber: '#2D2928', led: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.aerospace_grade;
  const ledHex = resolveHex(accentColor, pal.led);

  const baseCount = bundleTier === 'compact' ? 2 : (bundleTier === 'heavy' ? 4 : 3);
  const rRod = 0.068 * S;
  const rodPitch = rRod * 2.02;
  const rowDy = rodPitch * Math.sqrt(3) * 0.5;
  const lenX = rodLength * S;
  const skidH = hasCradleAndTag ? 0.056 * S : 0;
  const yRow0 = hasCradleAndTag ? (skidH + rRod - 0.004 * S) : rRod;
  const yTop = yRow0 + (baseCount - 1) * rowDy;
  const zMax = (baseCount - 1) * 0.5 * rodPitch;
  const strapX = lenX * 0.28;
  const skidD = (baseCount - 1) * rodPitch + rRod * 2 + 0.13 * S;
  const rWrap = rRod + 0.009 * S;

  const L = strictLayout({
    S, baseCount, rRod, rodPitch, rowDy, lenX, skidH, yRow0, yTop, zMax, strapX, skidD, rWrap,
    topApexY: yTop + rRod + 0.016 * S,
    bundleCenterY: (yRow0 + yTop) * 0.5
  });

  const matRod = makeMat('mat_titanium_rod', 'primary_surface', {
    color: pal.rod, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
    microKind: 'metal', weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matBand = makeMat('mat_titanium_band', 'secondary_trim', {
    color: pal.band, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92
  });
  const matStrap = makeMat('mat_strap_steel', 'metal_hardware', {
    color: pal.strap, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.84
  });
  const matBuckle = makeMat('mat_buckle_brass', 'metal_hardware', {
    color: pal.buckle, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
  });
  const matWood = makeMat('mat_dunnage_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.78, metalness: 0.02, microKind: 'wood'
  });
  const matRubber = makeMat('mat_rubber_pad', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matLed = makeMat('mat_rfid_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.aerospace_grade;
    const g = rHex(applied.accentColor, p.led);
    if (matByName.mat_titanium_rod) matByName.mat_titanium_rod.color.set(p.rod);
    if (matByName.mat_titanium_band) matByName.mat_titanium_band.color.set(p.band);
    if (matByName.mat_strap_steel) matByName.mat_strap_steel.color.set(p.strap);
    if (matByName.mat_buckle_brass) matByName.mat_buckle_brass.color.set(p.buckle);
    if (matByName.mat_dunnage_wood) matByName.mat_dunnage_wood.color.set(p.wood);
    if (matByName.mat_rubber_pad) matByName.mat_rubber_pad.color.set(p.rubber);
    if (matByName.mat_rfid_led) {
      matByName.mat_rfid_led.color.set(g);
      setDayEmissive(matByName.mat_rfid_led, g, 0.22);
      setNightEmissive(matByName.mat_rfid_led, g, 1.45);
    }
  });

  const halfL = L.lenX * 0.5;
  const ch = 0.016 * S;
  const grv = 0.004 * S;
  const rodGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -halfL + 0.006 * S],
    [L.rRod * 0.36, -halfL + 0.006 * S],
    [L.rRod * 0.44, -halfL],
    [L.rRod - ch, -halfL],
    [L.rRod, -halfL + ch],
    [L.rRod, -halfL + 0.085 * S],
    [L.rRod - grv, -halfL + 0.092 * S],
    [L.rRod - grv, -halfL + 0.106 * S],
    [L.rRod, -halfL + 0.113 * S],
    [L.rRod, halfL - 0.113 * S],
    [L.rRod - grv, halfL - 0.106 * S],
    [L.rRod - grv, halfL - 0.092 * S],
    [L.rRod, halfL - 0.085 * S],
    [L.rRod, halfL - ch],
    [L.rRod - ch, halfL],
    [L.rRod * 0.44, halfL],
    [L.rRod * 0.36, halfL - 0.006 * S],
    [0, halfL - 0.006 * S]
  ], 14));

  const ringGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rRod - 0.001 * S, -0.016 * S],
    [L.rRod + 0.0025 * S, -0.013 * S],
    [L.rRod + 0.0025 * S, 0.013 * S],
    [L.rRod - 0.001 * S, 0.016 * S]
  ], 14));

  let rodIdx = 0;
  for (let row = 0; row < L.baseCount; row++) {
    const countInRow = L.baseCount - row;
    const y = L.yRow0 + row * L.rowDy;
    for (let col = 0; col < countInRow; col++) {
      rodIdx++;
      const z = (col - (countInRow - 1) * 0.5) * L.rodPitch;
      const xShift = (((row * 3 + col * 5) % 3) - 1) * 0.010 * S;
      const rodMesh = makeMesh(`titanium_rod_${rodIdx}`, rodGeo, matRod);
      rodMesh.rotation.z = -Math.PI * 0.5;
      rodMesh.position.set(xShift, y, z);
      if (rodIdx === 1 || row === L.baseCount - 1) markNamedPart(rodMesh);
      animGroup.add(rodMesh);

      if (row === L.baseCount - 1 || col === 0 || col === countInRow - 1) {
        const bandMesh = makeMesh(`rod_grade_band_${rodIdx}`, ringGeo, matBand);
        bandMesh.rotation.z = -Math.PI * 0.5;
        bandMesh.position.set(xShift + halfL * 0.64 * (rodIdx % 2 === 0 ? 1 : -1), y, z);
        animGroup.add(bandMesh);
      }
    }
  }
  rodGeo.dispose();
  ringGeo.dispose();

  const buildStrapPoints = (xPos) => {
    const pts = [];
    const pushArc = (cy, cz, a0, a1, steps) => {
      for (let i = 0; i <= steps; i++) {
        const a = a0 + (a1 - a0) * (i / steps);
        pts.push([xPos, cy + L.rWrap * Math.sin(a), cz + L.rWrap * Math.cos(a)]);
      }
    };
    pushArc(L.yRow0, L.zMax, -Math.PI * 0.5, Math.PI / 6, 4);
    pushArc(L.yTop, 0, Math.PI / 6, Math.PI * 5 / 6, 4);
    pushArc(L.yRow0, -L.zMax, Math.PI * 5 / 6, Math.PI * 1.5, 4);
    return pts;
  };

  const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.072 * S, 0.020 * S, 0.005 * S, 1, 2.8));
  const leverGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.044 * S, 0.014 * S, 0.004 * S, 1, 2.6));
  const ledStripGeo = makeRoundedBox(0.032 * S, 0.010 * S, 0.008 * S, 0.002 * S, 1, 2.5);
  const backGuardGeo = makeRoundedBox(0.056 * S, 0.068 * S, 0.018 * S, 0.005 * S, 1, 2.4);
  const saddleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.024 * S, 0.046 * S, 0.005 * S, 1, 2.8));
  const shackleGeo = new THREE.TorusGeometry(0.032 * S, 0.0085 * S, 8, 14);
  const rivetGeo = new THREE.SphereGeometry(0.0065 * S, 6, 6);

  const frontSlopeMidY = (L.yRow0 + L.yTop) * 0.5 + L.rWrap * Math.sin(Math.PI / 6);
  const frontSlopeMidZ = L.zMax * 0.5 + L.rWrap * Math.cos(Math.PI / 6);
  const backSlopeMidY = (L.yRow0 + L.yTop) * 0.5 + L.rWrap * Math.sin(Math.PI * 5 / 6);
  const backSlopeMidZ = -L.zMax * 0.5 + L.rWrap * Math.cos(Math.PI * 5 / 6);

  for (const [sIdx, sx] of [[-1, -L.strapX], [1, L.strapX]]) {
    const tag = sIdx < 0 ? 'l' : 'r';
    const strapGeo = makeTaperedTube(buildStrapPoints(sx), 0.018 * S, 28, 6, {
      closed: true, profile: 'strap', aspect: 0.28, normalHint: [1, 0, 0]
    });
    animGroup.add(markNamedPart(makeMesh(`bundle_tension_strap_${tag}`, strapGeo, matStrap)));
    strapGeo.dispose();

    const buckle = markNamedPart(makeMesh(`strap_ratchet_buckle_${tag}`, buckleGeo, matBuckle));
    buckle.position.set(sx, frontSlopeMidY + 0.004 * S, frontSlopeMidZ + 0.007 * S);
    buckle.rotation.x = -Math.PI / 6;
    animGroup.add(buckle);

    const lever = makeMesh(`strap_ratchet_lever_${tag}`, leverGeo, matStrap);
    lever.position.set(sx + sIdx * 0.004 * S, frontSlopeMidY + 0.010 * S, frontSlopeMidZ + 0.017 * S);
    lever.rotation.x = -Math.PI / 6 - 0.18;
    animGroup.add(lever);

    const bLed = makeMesh(`strap_grade_led_${tag}`, ledStripGeo, matLed, false);
    bLed.position.set(sx, frontSlopeMidY - 0.014 * S, frontSlopeMidZ + 0.017 * S);
    bLed.rotation.x = -Math.PI / 6;
    animGroup.add(bLed);

    for (const ry of [-0.022 * S, 0.022 * S]) {
      const rv = makeMesh(`buckle_rivet_${tag}_${ry > 0 ? 't' : 'b'}`, rivetGeo, matStrap);
      rv.position.set(sx + sIdx * 0.016 * S, frontSlopeMidY + ry * 0.86 + 0.008 * S, frontSlopeMidZ - ry * 0.50 + 0.015 * S);
      animGroup.add(rv);
    }

    const backGuard = makeMesh(`strap_back_guard_${tag}`, backGuardGeo, matRubber);
    backGuard.position.set(sx, backSlopeMidY + 0.003 * S, backSlopeMidZ - 0.006 * S);
    backGuard.rotation.x = Math.PI / 6;
    animGroup.add(backGuard);

    const saddle = makeMesh(`crane_shackle_saddle_${tag}`, saddleGeo, matStrap);
    saddle.position.set(sx, L.yTop + L.rWrap + 0.008 * S, 0);
    animGroup.add(saddle);

    const shackle = markNamedPart(makeMesh(`crane_lifting_ring_${tag}`, shackleGeo, matBuckle));
    shackle.rotation.y = Math.PI * 0.5;
    shackle.position.set(sx, L.yTop + L.rWrap + 0.036 * S, 0);
    animGroup.add(shackle);
  }
  buckleGeo.dispose(); leverGeo.dispose(); ledStripGeo.dispose(); backGuardGeo.dispose();
  saddleGeo.dispose(); shackleGeo.dispose(); rivetGeo.dispose();

  if (hasCradleAndTag) {
    const skidGeo = makeRoundedBox(0.095 * S, L.skidH, L.skidD, 0.008 * S, 1, 2.5);
    const padGeo = makeRoundedBox(0.088 * S, 0.012 * S, L.skidD - 0.06 * S, 0.004 * S, 1, 2.4);
    const chockGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.036 * S, 0], [0.036 * S, 0], [0.024 * S, 0.048 * S], [-0.036 * S, 0.016 * S]],
      0.072 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 1 }
    ));
    const boltGeo = new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.014 * S, 6);

    for (const [sIdx, sx] of [[-1, -L.strapX], [1, L.strapX]]) {
      const tag = sIdx < 0 ? 'l' : 'r';
      const skid = markNamedPart(makeMesh(`dunnage_skid_${tag}`, skidGeo, matWood));
      skid.position.set(sx, L.skidH * 0.5, 0);
      animGroup.add(skid);

      const pad = makeMesh(`dunnage_rubber_pad_${tag}`, padGeo, matRubber);
      pad.position.set(sx, L.skidH + 0.003 * S, 0);
      animGroup.add(pad);

      for (const sz of [-1, 1]) {
        const chock = makeMesh(`skid_end_chock_${tag}_${sz > 0 ? 'f' : 'b'}`, chockGeo, matStrap);
        chock.position.set(sx, L.skidH - 0.004 * S, sz * (L.skidD * 0.5 - 0.038 * S));
        if (sz < 0) chock.rotation.y = Math.PI;
        animGroup.add(chock);

        const bolt = makeMesh(`chock_hex_bolt_${tag}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matBuckle);
        bolt.position.set(sx, L.skidH + 0.042 * S, sz * (L.skidD * 0.5 - 0.022 * S));
        animGroup.add(bolt);
      }
    }
    skidGeo.dispose(); padGeo.dispose(); chockGeo.dispose(); boltGeo.dispose();

    const tagZ = L.skidD * 0.5 + 0.018 * S;
    const tagBracketGeo = makeRoundedBox(0.032 * S, 0.034 * S, 0.042 * S, 0.005 * S, 1, 2.6);
    const tagBracket = makeMesh('spec_plaque_bracket', tagBracketGeo, matStrap);
    tagBracket.position.set(0, L.skidH * 0.65, L.skidD * 0.5 - 0.004 * S);
    animGroup.add(tagBracket);
    tagBracketGeo.dispose();

    const plaqueW = 0.22 * S;
    const plaqueH = 0.115 * S;
    const plaqueD = 0.022 * S;
    const plaqueGeo = bakeConvexEdgeHighlight(makeRecessedPanel(plaqueW, plaqueH, plaqueD, 0.012 * S, 0.006 * S, 0.004 * S, { upAxis: '+z' }));
    const plaqueMesh = markNamedPart(makeMesh('spec_plaque_housing', plaqueGeo, matStrap));
    plaqueMesh.position.set(0, L.skidH + plaqueH * 0.36, tagZ);
    animGroup.add(plaqueMesh);
    plaqueGeo.dispose();

    const plaqueLedGeo = makeRoundedBox(plaqueW * 0.52, 0.011 * S, 0.008 * S, 0.002 * S, 1, 2.4);
    const plaqueLed = makeMesh('spec_plaque_rfid_led', plaqueLedGeo, matLed, false);
    plaqueLed.position.set(0, L.skidH + plaqueH * 0.36 + plaqueH * 0.5 - 0.005 * S, tagZ + plaqueD * 0.42);
    animGroup.add(plaqueLed);
    plaqueLedGeo.dispose();

    const matSpecDecal = makeCanvasDecal('mat_titanium_spec_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#1E242C';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#D4A24C';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);
      ctx2d.fillStyle = '#D4A24C';
      ctx2d.fillRect(14, 14, w - 28, 28);
      ctx2d.fillStyle = '#181C22';
      ctx2d.font = 'bold 18px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('TI-6AL-4V GRADE 5', w * 0.5, 34, w - 36);
      ctx2d.fillStyle = '#E6EEF8';
      ctx2d.font = 'bold 20px monospace';
      ctx2d.fillText('LOT #084-AERO', w * 0.5, 72, w - 36);
      ctx2d.fillStyle = '#8FA4BC';
      for (let i = 0; i < 14; i++) {
        const bw = (i % 3 === 0) ? 7 : 3;
        ctx2d.fillRect(28 + i * 14, 86, bw, 24);
      }
    }, { width: 256, height: 128, roughness: 0.32, metalness: 0.18, transparent: false });

    mountSurfaceDecal('spec_plaque_label', plaqueMesh, matSpecDecal, [plaqueW - 0.028 * S, plaqueH - 0.028 * S], {
      face: '+z',
      insideRecess: true,
      recessDepth: 0.006 * S,
      surfaceOffset: 0.0025 * S,
      parent: animGroup
    });
  }

  addSocket('pickup_center', animGroup, [0, L.bundleCenterY, 0], [0, 0, 0], {
    provides: 'pickup'
  });
  addSocket('top_stack', animGroup, [0, L.topApexY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_titanium_bundle_main',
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