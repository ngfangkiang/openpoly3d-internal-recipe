// Asset: wooden_fish_box | Pack: fishing_cozy | OpenPoly3D V1.0 Recipe
// Blueprint: Slatted harbor wooden fish crate with hollow ice-packed cavity, sculpted fish catch, hinged slatted lid, rope handles, and side dockside lantern.
// Rig: hinge_mechanism (zeroed lid_pivot at upper-rear rim, preview angle sunk into lid_open_offset).

export const meta = {
  id: 'wooden_fish_box',
  name: 'Wooden Fish Box',
  pack: 'fishing_cozy',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.65,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'loot_source', 'customizable_colorway'],
  sceneTags: ['fishing', 'harbor', 'wooden_box', 'fish_crate', 'seafood', 'cozy', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside the ice-packed crate cavity for fish, bait, or harbor pickups',
    top_stack: 'Top center of the slatted wooden lid for stacking baskets, tackle, or crates',
    slot_1: 'Side rail hook on the left wall for hanging a scale, bucket, or net'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'harbor_cedar',
      options: ['harbor_cedar', 'salt_driftwood', 'market_pine']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boxWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.92,
      min: 0.72,
      max: 1.16,
      step: 0.04
    },
    fishCount: {
      type: 'integer',
      group: 'structure',
      default: 4,
      min: 0,
      max: 6,
      step: 1
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.35,
      min: 0.0,
      max: 1.0,
      step: 0.05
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
      label: 'Harbor Cedar Catch',
      values: { colorway: 'harbor_cedar', accentColor: '', boxWidth: 0.92, fishCount: 4, openAmount: 0.35, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Driftwood Box',
      values: { colorway: 'salt_driftwood', accentColor: '', boxWidth: 0.72, fishCount: 0, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Market Haul',
      values: { colorway: 'market_pine', accentColor: '', boxWidth: 1.16, fishCount: 6, openAmount: 0.65, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Pier Lantern Box',
      values: { colorway: 'salt_driftwood', accentColor: '#FF9E2C', boxWidth: 0.96, fishCount: 5, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Open Market Display',
      values: { colorway: 'market_pine', accentColor: '#00E5FF', boxWidth: 1.08, fishCount: 2, openAmount: 0.85, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'wooden_fishing_rod_rack',
    'harbor_bait_bucket',
    'coiled_dock_rope',
    'pier_hanging_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLoftSurface, makeTaperedTube, makeSmoothBlob, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['harbor_cedar', 'salt_driftwood', 'market_pine'], 'harbor_cedar');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boxWidth = clamp(options.boxWidth, 0.72, 1.16, 0.92);
  const fishCount = clampInt(options.fishCount, 0, 6, 4);
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, boxWidth, fishCount, openAmount, nightMode, scale: scaleVal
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
    harbor_cedar: {
      wood: '#9C6B3F',
      woodDark: '#6E4726',
      rope: '#C9AD7F',
      iron: '#3A414A',
      brass: '#D4A24C',
      fish: '#4E82A8',
      fishBelly: '#D8E7F0',
      fin: '#E07A5F',
      ice: '#D8F1FA',
      glow: '#FF9E2C',
      stencil: '#2B1B10'
    },
    salt_driftwood: {
      wood: '#8A847A',
      woodDark: '#5E5A53',
      rope: '#B8A88A',
      iron: '#343A42',
      brass: '#C49A48',
      fish: '#3D7A8A',
      fishBelly: '#D5E5EC',
      fin: '#D68C59',
      ice: '#CFEBF7',
      glow: '#FF9E2C',
      stencil: '#24272B'
    },
    market_pine: {
      wood: '#B98A54',
      woodDark: '#825B32',
      rope: '#D2BA8E',
      iron: '#434A54',
      brass: '#DFB054',
      fish: '#3B6EA5',
      fishBelly: '#E4EEF5',
      fin: '#E26D5A',
      ice: '#E0F4FC',
      glow: '#FFAE42',
      stencil: '#3A2512'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.harbor_cedar;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const baseW = boxWidth * S;
  const baseH = 0.38 * S;
  const baseD = 0.56 * S;
  const skidH = 0.042 * S;
  const wallT = 0.044 * S;
  const cavityD = baseH * 0.78;
  const lidThick = 0.032 * S;
  const battenH = 0.022 * S;
  const lidHingeY = skidH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const innerW = baseW - wallT * 2;
  const innerD = baseD - wallT * 2;
  const iceTopY = skidH + baseH - cavityD + 0.135 * S;
  const smoothVal = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, baseW, baseH, baseD, skidH, wallT, cavityD,
    lidThick, battenH, lidHingeY, lidHingeZ,
    innerW, innerD, iceTopY, fishCount, smoothVal
  });

  const matWood = makeMat('mat_box_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02,
    microTexture: true, microKind: 'wood', aoMode: 'warm'
  });
  const matWoodDark = makeMat('mat_box_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.72, metalness: 0.03,
    microTexture: true, microKind: 'wood', aoMode: 'warm'
  });
  const matRope = makeMat('mat_box_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.88, metalness: 0.0,
    microTexture: true, microKind: 'woven_basket'
  });
  const matIron = makeMat('mat_box_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_box_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matFish = makeMat('mat_fish_body', 'organic_skin', {
    color: pal.fish, roughness: 0.22, metalness: 0.26,
    microTexture: true, microKind: 'scales'
  });
  const matFishFin = makeMat('mat_fish_fin', 'organic_skin', {
    color: pal.fin, roughness: 0.34, metalness: 0.12
  });
  const matFishEye = makeMat('mat_fish_eye', 'glass_clear', {
    color: '#1A2029', roughness: 0.08, metalness: 0.18
  });
  const matIce = makeMat('mat_crushed_ice', 'glass_clear', {
    color: pal.ice, roughness: 0.14, metalness: 0.08
  });
  const matLanternGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#DDF2FA', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.38, depthWrite: false
  });
  const matLanternGlow = makeMat('mat_lantern_glow', 'emissive_core', {
    color: glowHex, roughness: 0.16, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.20,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.harbor_cedar;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_box_wood) matByName.mat_box_wood.color.set(p.wood);
    if (matByName.mat_box_wood_dark) matByName.mat_box_wood_dark.color.set(p.woodDark);
    if (matByName.mat_box_rope) matByName.mat_box_rope.color.set(p.rope);
    if (matByName.mat_box_iron) matByName.mat_box_iron.color.set(p.iron);
    if (matByName.mat_box_brass) matByName.mat_box_brass.color.set(p.brass);
    if (matByName.mat_fish_body) matByName.mat_fish_body.color.set(p.fish);
    if (matByName.mat_fish_fin) matByName.mat_fish_fin.color.set(p.fin);
    if (matByName.mat_crushed_ice) matByName.mat_crushed_ice.color.set(p.ice);
    if (matByName.mat_lantern_glow) {
      matByName.mat_lantern_glow.color.set(gHex);
      setDayEmissive(matByName.mat_lantern_glow, gHex, 0.20);
      setNightEmissive(matByName.mat_lantern_glow, gHex, 1.65);
    }
  });

  // --- Primary Base: Bottom Skids & Hollow Recessed Crate Body ---
  const skidGeo = makeRoundedBox(0.088 * S, L.skidH, L.baseD * 0.96, 0.010 * S, 2, L.smoothVal);
  for (const sx of [-1, 1]) {
    const skid = markNamedPart(makeMesh(`box_skid_${sx > 0 ? 'l' : 'r'}`, skidGeo, matWoodDark));
    skid.position.set(sx * (L.baseW * 0.5 - 0.085 * S), L.skidH * 0.5, 0);
    animGroup.add(skid);
  }
  skidGeo.dispose();

  const bodyGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallT, L.cavityD, 0.012 * S, { upAxis: '+y' });
  const bodyMesh = markNamedPart(makeMesh('fish_box_body', bodyGeo, matWood));
  bodyMesh.position.set(0, L.skidH + L.baseH * 0.5, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // --- Secondary Exterior Plank Relief (Front, Back, and Both Sides) ---
  const plankCount = 3;
  const plankH = (L.baseH - 0.044 * S) / plankCount;
  const frontPlankGeo = makeRoundedBox(L.baseW - 0.092 * S, plankH * 0.86, 0.016 * S, 0.005 * S, 1, L.smoothVal);
  const sidePlankGeo = makeRoundedBox(0.016 * S, plankH * 0.86, L.baseD - 0.092 * S, 0.005 * S, 1, L.smoothVal);

  for (let i = 0; i < plankCount; i++) {
    const py = L.skidH + 0.022 * S + plankH * (i + 0.5);
    for (const sz of [-1, 1]) {
      const plank = makeMesh(`box_plank_${sz > 0 ? 'f' : 'b'}_${i + 1}`, frontPlankGeo, matWood);
      plank.position.set(0, py, sz * (L.baseD * 0.5 + 0.004 * S));
      plank.rotation.z = (rand() - 0.5) * 0.012;
      animGroup.add(plank);
    }
    for (const sx of [-1, 1]) {
      const sPlank = makeMesh(`box_plank_${sx > 0 ? 'l' : 'r'}_${i + 1}`, sidePlankGeo, matWood);
      sPlank.position.set(sx * (L.baseW * 0.5 + 0.004 * S), py, 0);
      sPlank.rotation.x = (rand() - 0.5) * 0.012;
      animGroup.add(sPlank);
    }
  }
  frontPlankGeo.dispose();
  sidePlankGeo.dispose();

  // --- Corner Posts, Forged Iron Corner Brackets & Domed Brass Rivets ---
  const cornerPostGeo = makeRoundedBox(0.056 * S, L.baseH + 0.010 * S, 0.056 * S, 0.010 * S, 2, L.smoothVal);
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.042 * S, 0.068 * S, 0.008 * S, 1, 2.8));
  const rRivet = 0.0095 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const cx = sx * (L.baseW * 0.5 - 0.014 * S);
      const cz = sz * (L.baseD * 0.5 - 0.014 * S);

      const post = makeMesh(`box_corner_post_${tag}`, cornerPostGeo, matWoodDark);
      post.position.set(cx, L.skidH + L.baseH * 0.5, cz);
      animGroup.add(post);

      for (const [bi, by] of [[1, L.skidH + 0.052 * S], [2, L.lidHingeY - 0.046 * S]]) {
        const brk = makeMesh(`box_bracket_${tag}_${bi}`, bracketGeo, matIron);
        brk.position.set(cx, by, cz);
        animGroup.add(brk);

        const rivF = makeMesh(`box_rivet_z_${tag}_${bi}`, rivetGeo, matBrass);
        rivF.position.set(cx, by, cz + sz * (0.034 * S));
        animGroup.add(rivF);

        const rivS = makeMesh(`box_rivet_x_${tag}_${bi}`, rivetGeo, matBrass);
        rivS.position.set(cx + sx * (0.034 * S), by, cz);
        animGroup.add(rivS);
      }
    }
  }
  cornerPostGeo.dispose();
  bracketGeo.dispose();

  // --- Woven Rope Side Handles & Eye-Bolts ---
  const rBolt = 0.014 * S;
  const boltGeo = new THREE.TorusGeometry(rBolt, 0.0045 * S, 6, 12);
  const handleY = L.skidH + L.baseH * 0.64;
  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const wallX = sx * (L.baseW * 0.5 + 0.010 * S);
    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`box_handle_bolt_${sideTag}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matIron);
      bolt.position.set(wallX, handleY, sz * 0.115 * S);
      animGroup.add(bolt);
    }
    const ropePts = [
      [wallX, handleY, -0.115 * S],
      [wallX + sx * 0.026 * S, handleY - 0.042 * S, -0.068 * S],
      [wallX + sx * 0.034 * S, handleY - 0.062 * S, 0],
      [wallX + sx * 0.026 * S, handleY - 0.042 * S, 0.068 * S],
      [wallX, handleY, 0.115 * S]
    ];
    const ropeGeo = makeTaperedTube(ropePts, 0.0115 * S, 14, 8, { capEnds: true });
    const rope = markNamedPart(makeMesh(`box_rope_handle_${sideTag}`, ropeGeo, matRope));
    animGroup.add(rope);
    ropeGeo.dispose();
  }
  boltGeo.dispose();

  // --- Front Latch Plate & Harbor Market Stencil Decals (Front + Back) ---
  const latchPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.042 * S, 0.034 * S], [0.042 * S, 0.034 * S], [0.036 * S, -0.046 * S], [0, -0.062 * S], [-0.036 * S, -0.046 * S]],
    0.018 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const latchPlate = markNamedPart(makeMesh('box_latch_plate', latchPlateGeo, matIron));
  latchPlate.position.set(0, L.lidHingeY - 0.045 * S, L.baseD * 0.5 + 0.014 * S);
  animGroup.add(latchPlate);
  latchPlateGeo.dispose();

  const latchPinGeo = new THREE.CylinderGeometry(0.010 * S, 0.010 * S, 0.026 * S, 10);
  const latchPin = makeMesh('box_latch_pin', latchPinGeo, matBrass);
  latchPin.rotation.x = Math.PI * 0.5;
  latchPin.position.set(0, L.lidHingeY - 0.048 * S, L.baseD * 0.5 + 0.028 * S);
  animGroup.add(latchPin);
  latchPinGeo.dispose();

  const matFrontStencil = makeCanvasDecal('mat_box_front_stencil', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.stencil;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = pal.stencil;
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('FRESH CATCH', w * 0.5, h * 0.36, w - 44);
    ctx2d.beginPath();
    ctx2d.ellipse(w * 0.46, h * 0.72, 34, 14, 0, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.46 + 26, h * 0.72);
    ctx2d.lineTo(w * 0.46 + 48, h * 0.58);
    ctx2d.lineTo(w * 0.46 + 48, h * 0.86);
    ctx2d.closePath();
    ctx2d.fill();
  }, { width: 256, height: 128, roughness: 0.78, metalness: 0.02 });
  mountSurfaceDecal('box_front_stencil', bodyMesh, matFrontStencil, [0.34 * S, 0.16 * S], {
    face: '+z',
    offsetUV: [0, -0.055 * S],
    surfaceOffset: 0.016 * S,
    parent: animGroup
  });

  const matRearStencil = makeCanvasDecal('mat_box_rear_stencil', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.stencil;
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.fillStyle = pal.stencil;
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PIER 04 · SEAFOOD', w * 0.5, h * 0.50, w - 44);
  }, { width: 256, height: 128, roughness: 0.78, metalness: 0.02 });
  mountSurfaceDecal('box_rear_stencil', bodyMesh, matRearStencil, [0.36 * S, 0.14 * S], {
    face: '-z',
    offsetUV: [0, -0.02 * S],
    surfaceOffset: 0.016 * S,
    parent: animGroup
  });

  // --- Interior Crushed Ice Bed & Sculpted Fish Catch (fishCount: 0..6) ---
  if (L.fishCount > 0) {
    const iceBedGeo = makeSmoothBlob(L.innerW * 0.44, {
      wSeg: 14, hSeg: 10, amp: 0.06, freq: 3.4,
      scaleX: 1.02, scaleY: 0.24, scaleZ: (L.innerD / L.innerW) * 0.94, seed: 11
    });
    const iceBed = markNamedPart(makeMesh('box_ice_bed', iceBedGeo, matIce));
    iceBed.position.set(0, L.iceTopY - 0.026 * S, 0);
    animGroup.add(iceBed);
    iceBedGeo.dispose();

    const iceChunkGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0)));
    for (let ci = 0; ci < 7; ci++) {
      const cx = (rand() - 0.5) * (L.innerW * 0.72);
      const cz = (rand() - 0.5) * (L.innerD * 0.68);
      const chunk = makeMesh(`box_ice_chunk_${ci + 1}`, iceChunkGeo, matIce, false);
      chunk.position.set(cx, L.iceTopY + 0.008 * S, cz);
      chunk.rotation.set(rand() * 1.4, rand() * 3.1, rand() * 1.2);
      chunk.scale.set(0.85 + rand() * 0.5, 0.55 + rand() * 0.35, 0.85 + rand() * 0.5);
      animGroup.add(chunk);
    }
    iceChunkGeo.dispose();

    const fishLen = Math.min(L.innerD * 0.78, 0.34 * S);
    const fishBodyGeo = makeLoftSurface(
      [
        [0, 0, -fishLen * 0.50],
        [0, 0.004 * S, -fishLen * 0.22],
        [0, 0.008 * S, 0.02 * fishLen],
        [0, 0.004 * S, fishLen * 0.28],
        [0, 0, fishLen * 0.50]
      ],
      [
        { t: 0.0, profile: 'circle', scaleX: 0.011 * S, scaleY: 0.016 * S },
        { t: 0.28, profile: 'circle', scaleX: 0.024 * S, scaleY: 0.044 * S },
        { t: 0.58, profile: 'circle', scaleX: 0.032 * S, scaleY: 0.056 * S },
        { t: 0.84, profile: 'circle', scaleX: 0.025 * S, scaleY: 0.042 * S },
        { t: 1.0, profile: 'circle', scaleX: 0.009 * S, scaleY: 0.014 * S }
      ],
      { tubularSeg: 10, radialSeg: 10, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true }
    );

    const tailFinGeo = makeBeveledExtrude(
      [[0, 0], [-0.068 * S, 0.052 * S], [-0.042 * S, 0], [-0.068 * S, -0.052 * S]],
      0.008 * S, 0.002 * S, { axis: 'x', bevelSegments: 1 }
    );
    const dorsalFinGeo = makeBeveledExtrude(
      [[-0.055 * S, 0], [0.045 * S, 0.008 * S], [0.015 * S, 0.036 * S], [-0.042 * S, 0.028 * S]],
      0.008 * S, 0.002 * S, { axis: 'x', bevelSegments: 1 }
    );
    const pecFinGeo = makeBeveledExtrude(
      [[0, 0], [-0.038 * S, -0.014 * S], [-0.012 * S, -0.026 * S]],
      0.006 * S, 0.0015 * S, { axis: 'y', bevelSegments: 1 }
    );
    const rEye = 0.0085 * S;
    const fishEyeGeo = new THREE.SphereGeometry(rEye, 8, 6);

    const spanX = L.innerW - 0.14 * S;
    for (let fi = 0; fi < L.fishCount; fi++) {
      const frac = L.fishCount === 1 ? 0 : (fi / (L.fishCount - 1)) - 0.5;
      const fx = frac * spanX;
      const fz = ((fi % 2 === 0 ? 1 : -1) * 0.026 * S) + (rand() - 0.5) * 0.018 * S;
      const fy = L.iceTopY + 0.036 * S + (fi % 2) * 0.010 * S;
      const flipDir = fi % 2 === 0 ? 1 : -1;

      const fishGroup = new THREE.Group();
      fishGroup.name = `fish_catch_${fi + 1}`;
      fishGroup.position.set(fx, fy, fz);
      fishGroup.rotation.set(
        (rand() - 0.5) * 0.10,
        (flipDir > 0 ? 0.14 : Math.PI - 0.14) + (rand() - 0.5) * 0.18,
        (Math.PI * 0.5 - 0.34) * (fi % 2 === 0 ? 1 : -1)
      );

      const fBody = makeMesh(`fish_body_${fi + 1}`, fishBodyGeo, matFish);
      fishGroup.add(fBody);

      const fTail = makeMesh(`fish_tail_${fi + 1}`, tailFinGeo, matFishFin);
      fTail.position.set(0, 0, -fishLen * 0.46);
      fishGroup.add(fTail);

      const fDorsal = makeMesh(`fish_dorsal_${fi + 1}`, dorsalFinGeo, matFishFin);
      fDorsal.position.set(0, 0.044 * S, 0.01 * fishLen);
      fishGroup.add(fDorsal);

      for (const es of [-1, 1]) {
        const fPec = makeMesh(`fish_pec_${fi + 1}_${es > 0 ? 'l' : 'r'}`, pecFinGeo, matFishFin);
        fPec.position.set(es * 0.024 * S, -0.012 * S, fishLen * 0.16);
        fPec.rotation.z = es * 0.35;
        fishGroup.add(fPec);

        const fEye = makeMesh(`fish_eye_${fi + 1}_${es > 0 ? 'l' : 'r'}`, fishEyeGeo, matFishEye, false);
        fEye.position.set(es * 0.018 * S, 0.012 * S, fishLen * 0.34);
        fishGroup.add(fEye);
      }
      animGroup.add(fishGroup);
    }
    fishBodyGeo.dispose();
    tailFinGeo.dispose();
    dorsalFinGeo.dispose();
    pecFinGeo.dispose();
    fishEyeGeo.dispose();
  }

  // --- Hinged Slatted Wooden Lid (Zeroed lid_pivot -> lid_open_offset) ---
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

  const battenGeo = makeRoundedBox(0.056 * S, L.battenH, L.baseD * 0.88, 0.006 * S, 1, L.smoothVal);
  for (const [bi, bx] of [[1, -L.baseW * 0.33], [2, L.baseW * 0.33]]) {
    const batten = makeMesh(`lid_batten_${bi}`, battenGeo, matWoodDark);
    batten.position.set(bx, L.battenH * 0.5, L.baseD * 0.5);
    lidOffset.add(batten);
  }
  battenGeo.dispose();

  const slatCount = 4;
  const slatGap = 0.014 * S;
  const slatD = (L.baseD + 0.024 * S - slatGap * (slatCount - 1)) / slatCount;
  const slatGeo = makeRoundedBox(L.baseW + 0.028 * S, L.lidThick, slatD, 0.008 * S, 2, L.smoothVal);
  for (let si = 0; si < slatCount; si++) {
    const sz = -0.012 * S + slatD * 0.5 + si * (slatD + slatGap);
    const slat = markNamedPart(makeMesh(`lid_slat_${si + 1}`, slatGeo, matWood));
    slat.position.set(0, L.battenH + L.lidThick * 0.5, sz);
    lidOffset.add(slat);
  }
  slatGeo.dispose();

  const hingeStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.014 * S, 0.16 * S, 0.004 * S, 1, 2.8));
  const hingeKnuckleGeo = new THREE.CylinderGeometry(0.014 * S, 0.014 * S, 0.052 * S, 10);
  for (const [hi, hx] of [[1, -L.baseW * 0.30], [2, L.baseW * 0.30]]) {
    const strap = makeMesh(`lid_hinge_strap_${hi}`, hingeStrapGeo, matIron);
    strap.position.set(hx, L.battenH + L.lidThick + 0.004 * S, 0.08 * S);
    lidOffset.add(strap);

    const knuckle = makeMesh(`lid_hinge_pin_${hi}`, hingeKnuckleGeo, matBrass);
    knuckle.rotation.z = Math.PI * 0.5;
    knuckle.position.set(hx, 0.004 * S, 0);
    lidOffset.add(knuckle);

    const hRivet = makeMesh(`lid_hinge_rivet_${hi}`, rivetGeo, matBrass);
    hRivet.position.set(hx, L.battenH + L.lidThick + 0.012 * S, 0.13 * S);
    lidOffset.add(hRivet);
  }
  hingeStrapGeo.dispose();
  hingeKnuckleGeo.dispose();
  rivetGeo.dispose();

  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.088 * S, 0.016 * S, 0.005 * S, 1, 2.8));
  const hasp = markNamedPart(makeMesh('lid_latch_hasp', haspGeo, matIron));
  hasp.position.set(0, 0.002 * S, L.baseD + 0.020 * S);
  lidOffset.add(hasp);
  haspGeo.dispose();

  // --- Hero Asymmetry: Cozy Brass Dockside Lantern Mounted on Right Wall ---
  const lanX = -(L.baseW * 0.5 + 0.082 * S);
  const lanTopY = L.lidHingeY - 0.068 * S;
  const bracketPts = [
    [-L.baseW * 0.5 + 0.012 * S, lanTopY - 0.045 * S, 0.095 * S],
    [-L.baseW * 0.5 - 0.042 * S, lanTopY + 0.012 * S, 0.095 * S],
    [lanX, lanTopY + 0.018 * S, 0.095 * S],
    [lanX, lanTopY - 0.004 * S, 0.095 * S]
  ];
  const lanBracketGeo = makeTaperedTube(bracketPts, 0.009 * S, 12, 8, { capEnds: true });
  const lanBracket = markNamedPart(makeMesh('lantern_wall_bracket', lanBracketGeo, matIron));
  animGroup.add(lanBracket);
  lanBracketGeo.dispose();

  const lanBaseGeo = bakeConvexEdgeHighlight(new THREE.CylinderGeometry(0.048 * S, 0.056 * S, 0.036 * S, 12));
  const lanBase = markNamedPart(makeMesh('lantern_base', lanBaseGeo, matBrass));
  lanBase.position.set(lanX, lanTopY - 0.138 * S, 0.095 * S);
  animGroup.add(lanBase);
  lanBaseGeo.dispose();

  const lanCapGeo = bakeConvexEdgeHighlight(new THREE.CylinderGeometry(0.022 * S, 0.050 * S, 0.034 * S, 12));
  const lanCap = makeMesh('lantern_cap', lanCapGeo, matBrass);
  lanCap.position.set(lanX, lanTopY - 0.026 * S, 0.095 * S);
  animGroup.add(lanCap);
  lanCapGeo.dispose();

  const lanGlassGeo = new THREE.CylinderGeometry(0.036 * S, 0.038 * S, 0.088 * S, 12);
  const lanGlass = makeMesh('lantern_glass', lanGlassGeo, matLanternGlass, false);
  lanGlass.position.set(lanX, lanTopY - 0.082 * S, 0.095 * S);
  animGroup.add(lanGlass);
  lanGlassGeo.dispose();

  const lanFlameGeo = makeSmoothBlob(0.018 * S, { wSeg: 8, hSeg: 6, amp: 0.08, freq: 2.5, scaleX: 0.8, scaleY: 1.45, scaleZ: 0.8, seed: 5 });
  const lanFlame = markNamedPart(makeMesh('lantern_flame_core', lanFlameGeo, matLanternGlow, false));
  lanFlame.position.set(lanX, lanTopY - 0.086 * S, 0.095 * S);
  animGroup.add(lanFlame);
  lanFlameGeo.dispose();

  for (const lz of [-1, 1]) {
    makeStrutBetween(
      `lantern_cage_strut_${lz > 0 ? 'f' : 'b'}`,
      [lanX, lanTopY - 0.125 * S, 0.095 * S + lz * 0.044 * S],
      [lanX, lanTopY - 0.036 * S, 0.095 * S + lz * 0.042 * S],
      0.0045 * S, matIron, { embed: 0.008 * S, radialSeg: 6, parent: animGroup }
    );
  }

  // --- Sockets & Analytical Collider ---
  addSocket('interior_socket', animGroup, [0, L.iceTopY + 0.04 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.battenH + L.lidThick, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.baseW * 0.5 + 0.03 * S, handleY, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_wooden_fish_box',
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