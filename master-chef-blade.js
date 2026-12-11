// Asset: master_chef_blade | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl-chibi culinary hero blade with full-tang wood handle, brass bolster, recessed fuller, ember core & skinned tassel.

export const meta = {
    id: 'master_chef_blade',
    name: 'Master Chef Blade',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'culinary_tool', 'energy_core'],
    sceneTags: ['weapon', 'blade', 'chef', 'knife', 'cleaver', 'culinary', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        finish: { type: 'select', group: 'style', default: 'damascus', options: ['damascus', 'copper_forge', 'obsidian_wok'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeLength: { type: 'number', group: 'proportion', default: 0.72, min: 0.56, max: 0.88, step: 0.08 },
        bladeWidth: { type: 'number', group: 'proportion', default: 0.19, min: 0.15, max: 0.25, step: 0.02 },
        hasPommelTassel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Master Santoku', values: { finish: 'damascus', accentColor: '', bladeLength: 0.72, bladeWidth: 0.19, hasPommelTassel: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Petty Prep Knife', values: { finish: 'copper_forge', accentColor: '', bladeLength: 0.56, bladeWidth: 0.15, hasPommelTassel: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Grand Iron Cleaver', values: { finish: 'damascus', accentColor: '#FF9E2C', bladeLength: 0.88, bladeWidth: 0.25, hasPommelTassel: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Searing Ember Blade', values: { finish: 'obsidian_wok', accentColor: '#FF6B00', bladeLength: 0.76, bladeWidth: 0.21, hasPommelTassel: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Heavy Butcher Chopper', values: { finish: 'copper_forge', accentColor: '#00E5FF', bladeLength: 0.64, bladeWidth: 0.25, hasPommelTassel: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['butcher_cleaver_axe', 'iron_skillet_shield', 'culinary_spice_pouch', 'master_chef_hero'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeBeveledExtrude, makeRoundedBox,
        makeLatheProfile, makeRecessedPanel, makeTaperedTube, makeFaceted,
        makeSkinnedTube, wrapRibbonOnSurface, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const finish = pick(options.finish, ['damascus', 'copper_forge', 'obsidian_wok'], 'damascus');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeLength = clamp(options.bladeLength, 0.56, 0.88, 0.72);
    const bladeWidth = clamp(options.bladeWidth, 0.15, 0.25, 0.19);
    const hasPommelTassel = options.hasPommelTassel !== undefined ? Boolean(options.hasPommelTassel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ finish, accentColor, bladeLength, bladeWidth, hasPommelTassel, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({
        id: meta.id, name: meta.name, sceneTags: meta.sceneTags,
        rarity: finish === 'obsidian_wok' ? 'epic' : 'legendary'
    });

    const PALETTES = {
        damascus: {
            blade: '#CFD9E3', edge: '#E6EEF5', core: '#3A414A', bolster: '#D4A24C',
            wood: '#8C5830', wrap: '#5A3A22', tassel: '#C93B4B', glow: '#FF9E2C'
        },
        copper_forge: {
            blade: '#C4CCD4', edge: '#E2E8EE', core: '#473D38', bolster: '#C97B4B',
            wood: '#6E4726', wrap: '#3E2B22', tassel: '#2E6F40', glow: '#FFB74D'
        },
        obsidian_wok: {
            blade: '#545D6A', edge: '#B8C4D0', core: '#262B33', bolster: '#B88940',
            wood: '#4A3326', wrap: '#2C2420', tassel: '#D94B2B', glow: '#FF6B00'
        }
    };
    const pal = PALETTES[finish] || PALETTES.damascus;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gripLen: 0.24 * S,
        gripW: 0.044 * S,
        gripD: 0.056 * S,
        rGrip: 0.026 * S,
        rPommel: 0.036 * S,
        pommelH: 0.048 * S,
        bolsterY: 0.132 * S,
        bolsterH: 0.068 * S,
        bolsterThickX: 0.058 * S,
        bladeLen: bladeLength * S,
        bladeW: bladeWidth * S,
        bladeThickX: 0.034 * S,
        spineZ: -0.038 * S,
        rRivet: 0.011 * S,
        rEyelet: 0.022 * S
    });

    const matBlade = makeMat('mat_blade_steel', 'metal_hardware', {
        color: pal.blade, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92,
        weathering: roleProfile.weatheringPreset
    });
    const matEdge = makeMat('mat_blade_edge', 'metal_hardware', {
        color: pal.edge, roughness: 0.16, metalness: 0.58, hdrMetalness: 0.95
    });
    const matCore = makeMat('mat_forged_core', 'metal_hardware', {
        color: pal.core, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.80,
        microKind: 'metal'
    });
    const matBolster = makeMat('mat_bolster_brass', 'metal_hardware', {
        color: pal.bolster, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
    });
    const matWood = makeMat('mat_handle_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood'
    });
    const matWrap = makeMat('mat_grip_wrap', 'secondary_trim', {
        color: pal.wrap, roughness: 0.78, metalness: 0.02, microKind: 'leather'
    });
    const matTassel = makeMat('mat_tassel_cloth', 'cloth_accent', {
        color: pal.tassel, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matEmber = makeMat('mat_ember_core', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.finish] || PALETTES.damascus;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_blade_steel) matByName.mat_blade_steel.color.set(p.blade);
        if (matByName.mat_blade_edge) matByName.mat_blade_edge.color.set(p.edge);
        if (matByName.mat_forged_core) matByName.mat_forged_core.color.set(p.core);
        if (matByName.mat_bolster_brass) matByName.mat_bolster_brass.color.set(p.bolster);
        if (matByName.mat_handle_wood) matByName.mat_handle_wood.color.set(p.wood);
        if (matByName.mat_grip_wrap) matByName.mat_grip_wrap.color.set(p.wrap);
        if (matByName.mat_tassel_cloth) matByName.mat_tassel_cloth.color.set(p.tassel);
        if (matByName.mat_ember_core) {
            matByName.mat_ember_core.color.set(g);
            setDayEmissive(matByName.mat_ember_core, g, 0.30);
            setNightEmissive(matByName.mat_ember_core, g, 1.45);
        }
    });

    // 1. Ergonomic Full-Tang Chef Handle (centered on grip [0, 0, 0])
    const tangGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        L.gripW * 0.42, L.gripLen + 0.03 * S, L.gripD * 1.06, 0.008 * S, 2, 2.4
    ), 0.10);
    const tangMesh = markNamedPart(makeMesh('handle_full_tang', tangGeo, matCore));
    tangMesh.position.set(0, 0, 0);
    animGroup.add(tangMesh);
    tangGeo.dispose();

    const scaleProfile = [
        [-L.gripD * 0.44, -L.gripLen * 0.50],
        [L.gripD * 0.48, -L.gripLen * 0.48],
        [L.gripD * 0.38, -L.gripLen * 0.06],
        [L.gripD * 0.44, L.gripLen * 0.48],
        [-L.gripD * 0.42, L.gripLen * 0.48],
        [-L.gripD * 0.48, 0]
    ];
    const scaleGeo = makeBeveledExtrude(scaleProfile, L.gripW * 0.44, 0.009 * S, {
        axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2
    });
    for (const sx of [-1, 1]) {
        const sideTag = sx > 0 ? 'l' : 'r';
        const scaleMesh = markNamedPart(makeMesh(`handle_wood_scale_${sideTag}`, scaleGeo, matWood));
        scaleMesh.position.set(sx * (L.gripW * 0.30), 0, 0);
        animGroup.add(scaleMesh);
    }
    scaleGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    const rivetYs = [-0.072 * S, 0.0, 0.072 * S];
    for (const [idx, ry] of rivetYs.entries()) {
        for (const sx of [-1, 1]) {
            const riv = makeMesh(`handle_rivet_${idx + 1}_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBolster);
            riv.scale.set(0.65, 1.0, 1.0);
            riv.position.set(sx * (L.gripW * 0.50), ry, 0);
            animGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    const wrapGeo = wrapRibbonOnSurface(
        () => L.rGrip * 1.16,
        L.gripLen * 0.24, L.gripLen * 0.46,
        { turns: 2.5, samples: 40, thickness: 0.006 * S, width: 0.016 * S, embed: 0.002 * S, profile: 'strap' }
    );
    const wrapMesh = markNamedPart(makeMesh('handle_cord_wrap', wrapGeo, matWrap));
    animGroup.add(wrapMesh);
    wrapGeo.dispose();

    const pommelTopY = -L.gripLen * 0.48;
    const pommelBotY = pommelTopY - L.pommelH;
    const pommelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rPommel * 0.72, 0.004 * S],
        [L.rPommel * 1.02, L.pommelH * 0.36],
        [L.rPommel * 0.94, L.pommelH * 0.78],
        [L.rGrip * 0.96, L.pommelH],
        [0, L.pommelH]
    ], 16, [0.82, 1.0, 1.12]), 0.14);
    const pommelMesh = markNamedPart(makeMesh('handle_pommel_cap', pommelGeo, matBolster));
    pommelMesh.position.set(0, pommelBotY, 0);
    animGroup.add(pommelMesh);
    pommelGeo.dispose();

    const pommelStudGeo = makeRoundedBox(L.rPommel * 0.9, 0.016 * S, L.rPommel * 1.1, 0.006 * S, 2, 2.4);
    const pommelStud = makeMesh('handle_pommel_stud', pommelStudGeo, matCore);
    pommelStud.position.set(0, pommelBotY + 0.004 * S, 0);
    animGroup.add(pommelStud);
    pommelStudGeo.dispose();

    // 2. Sculpted Oversized Culinary Bolster & Finger Guard
    const ferruleGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        L.bolsterThickX * 0.92, 0.024 * S, L.gripD * 1.16, 0.008 * S, 2, 2.4
    ), 0.12);
    const ferruleMesh = markNamedPart(makeMesh('bolster_ferrule', ferruleGeo, matCore));
    ferruleMesh.position.set(0, L.bolsterY - 0.024 * S, 0);
    animGroup.add(ferruleMesh);
    ferruleGeo.dispose();

    const heelZ = L.spineZ + L.bladeW;
    const bolsterGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [L.spineZ - 0.014 * S, -0.024 * S],
        [L.gripD * 0.56, -0.026 * S],
        [heelZ * 0.74, 0.006 * S],
        [heelZ * 0.86, 0.038 * S],
        [L.spineZ - 0.018 * S, 0.044 * S],
        [L.spineZ - 0.024 * S, 0.010 * S]
    ], L.bolsterThickX, 0.010 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.15);
    const bolsterMesh = markNamedPart(makeMesh('weapon_bolster', bolsterGeo, matBolster));
    bolsterMesh.position.set(0, L.bolsterY, 0);
    animGroup.add(bolsterMesh);
    bolsterGeo.dispose();

    const choilGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        L.bolsterThickX * 0.76, 0.036 * S, 0.042 * S, 0.010 * S, 2, 2.5
    ), 0.12);
    const choilMesh = makeMesh('bolster_finger_guard', choilGeo, matCore);
    choilMesh.position.set(0, L.bolsterY + 0.018 * S, heelZ * 0.68);
    animGroup.add(choilMesh);
    choilGeo.dispose();

    // 3. Layered Hero Chef Blade (Primary Forged Body + Honed Edge + Spine Ridge + Recessed Fullers + Hanging Eyelet)
    const bladeBaseY = L.bolsterY + 0.028 * S;
    const bLen = L.bladeLen;
    const spineBackZ = L.spineZ;
    const edgeFrontZ = heelZ;

    const spineCoreGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [spineBackZ - 0.006 * S, 0],
        [spineBackZ + L.bladeW * 0.34, 0],
        [spineBackZ + L.bladeW * 0.32, bLen * 0.74],
        [spineBackZ + L.bladeW * 0.18, bLen * 0.94],
        [spineBackZ + 0.012 * S, bLen * 0.97],
        [spineBackZ - 0.004 * S, bLen * 0.78]
    ], L.bladeThickX * 1.12, 0.006 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.12);
    const spineCoreMesh = markNamedPart(makeMesh('blade_kurouchi_spine', spineCoreGeo, matCore));
    spineCoreMesh.position.set(0, bladeBaseY, 0);
    animGroup.add(spineCoreMesh);
    spineCoreGeo.dispose();

    const bladeProfile = [
        [spineBackZ + 0.004 * S, 0],
        [edgeFrontZ - 0.014 * S, 0.004 * S],
        [edgeFrontZ - 0.010 * S, bLen * 0.44],
        [edgeFrontZ - 0.026 * S, bLen * 0.72],
        [spineBackZ + L.bladeW * 0.46, bLen * 0.91],
        [spineBackZ + L.bladeW * 0.16, bLen * 0.99],
        [spineBackZ + 0.006 * S, bLen * 0.96]
    ];
    const bladeBodyGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        bladeProfile, L.bladeThickX, 0.008 * S, { axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 2 }
    ), 0.16);
    const bladeBodyMesh = markNamedPart(makeMesh('blade_primary_body', bladeBodyGeo, matBlade));
    bladeBodyMesh.position.set(0, bladeBaseY, 0);
    animGroup.add(bladeBodyMesh);
    bladeBodyGeo.dispose();

    const edgeBevelProfile = [
        [edgeFrontZ - 0.036 * S, 0.002 * S],
        [edgeFrontZ + 0.008 * S, 0.006 * S],
        [edgeFrontZ + 0.010 * S, bLen * 0.46],
        [edgeFrontZ - 0.010 * S, bLen * 0.75],
        [spineBackZ + L.bladeW * 0.50, bLen * 0.93],
        [spineBackZ + L.bladeW * 0.18, bLen * 1.01],
        [spineBackZ + L.bladeW * 0.14, bLen * 0.96],
        [edgeFrontZ - 0.040 * S, bLen * 0.68]
    ];
    const edgeBevelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        edgeBevelProfile, L.bladeThickX * 0.52, 0.005 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }
    ), 0.20);
    const edgeBevelMesh = markNamedPart(makeMesh('blade_honed_edge', edgeBevelGeo, matEdge));
    edgeBevelMesh.position.set(0, bladeBaseY, 0);
    animGroup.add(edgeBevelMesh);
    edgeBevelGeo.dispose();

    const spineRibGeo = makeTaperedTube([
        [0, bladeBaseY + 0.01 * S, spineBackZ - 0.006 * S],
        [0, bladeBaseY + bLen * 0.48, spineBackZ - 0.007 * S],
        [0, bladeBaseY + bLen * 0.88, spineBackZ + 0.004 * S]
    ], [0.014 * S, 0.012 * S, 0.007 * S], 14, 8, { profile: 'd_trim', normalHint: [0, 0, -1] });
    const spineRibMesh = markNamedPart(makeMesh('blade_spine_rib', spineRibGeo, matBolster));
    animGroup.add(spineRibMesh);
    spineRibGeo.dispose();

    // Recessed Fullers & Heat Inlays on both +X and -X flanks
    const fullerH = bLen * 0.50;
    const fullerZ = spineBackZ + L.bladeW * 0.44;
    const fullerY = bladeBaseY + bLen * 0.42;
    const fullerDepthX = 0.014 * S;
    for (const sx of [-1, 1]) {
        const sideTag = sx > 0 ? 'l' : 'r';
        const fullerGeo = makeRecessedPanel(
            fullerDepthX, fullerH, 0.034 * S, 0.007 * S, 0.007 * S, 0.003 * S,
            { upAxis: sx > 0 ? '+x' : '-x' }
        );
        const fullerMesh = markNamedPart(makeMesh(`blade_fuller_${sideTag}`, fullerGeo, matCore));
        fullerMesh.position.set(sx * (L.bladeThickX * 0.50 + 0.002 * S), fullerY, fullerZ);
        animGroup.add(fullerMesh);
        fullerGeo.dispose();

        if (roleProfile.enableEnergyCore || nightMode) {
            const inlayGeo = makeRoundedBox(0.005 * S, fullerH * 0.82, 0.010 * S, 0.002 * S, 2, 2.2);
            const inlayMesh = makeMesh(`blade_heat_inlay_${sideTag}`, inlayGeo, matEmber, false);
            inlayMesh.position.set(sx * (L.bladeThickX * 0.50 + 0.004 * S), fullerY, fullerZ);
            animGroup.add(inlayMesh);
            inlayGeo.dispose();
        }
    }

    // Granton Air-Pocket Flutes along the lower cutting belly (+X and -X)
    const dimpleGeo = makeRoundedBox(0.008 * S, 0.048 * S, 0.018 * S, 0.004 * S, 2, 2.4);
    for (let i = 0; i < 3; i++) {
        const dy = bladeBaseY + bLen * (0.20 + i * 0.19);
        const dz = edgeFrontZ - 0.056 * S - i * 0.004 * S;
        for (const sx of [-1, 1]) {
            const dimple = makeMesh(`blade_granton_${i + 1}_${sx > 0 ? 'l' : 'r'}`, dimpleGeo, matCore);
            dimple.position.set(sx * (L.bladeThickX * 0.50 + 0.001 * S), dy, dz);
            animGroup.add(dimple);
        }
    }
    dimpleGeo.dispose();

    // Culinary Hanging Eyelet near upper tip
    const eyeletGeo = new THREE.TorusGeometry(L.rEyelet, 0.007 * S, 8, 16);
    const eyeletMesh = markNamedPart(makeMesh('blade_hang_eyelet', eyeletGeo, matBolster));
    eyeletMesh.rotation.y = Math.PI * 0.5;
    eyeletMesh.position.set(0, bladeBaseY + bLen * 0.84, spineBackZ + L.bladeW * 0.28);
    animGroup.add(eyeletMesh);
    eyeletGeo.dispose();

    // 4. Artisan Maker Stamp Decal & Hearth Ember Core Pivot
    const stampMat = makeCanvasDecal('mat_chef_stamp', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#262B33';
        ctx2d.beginPath();
        ctx2d.roundRect(14, 14, w - 28, h - 28, 28);
        ctx2d.fill();
        ctx2d.strokeStyle = pal.bolster;
        ctx2d.lineWidth = 10;
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.50, h * 0.18);
        ctx2d.quadraticCurveTo(w * 0.78, h * 0.48, w * 0.50, h * 0.82);
        ctx2d.quadraticCurveTo(w * 0.22, h * 0.48, w * 0.50, h * 0.18);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('CHEF', w * 0.50, h * 0.54, w * 0.68);
    }, { width: 256, height: 256, roughness: 0.30, metalness: 0.25 });
    mountSurfaceDecal('blade_maker_stamp', bolsterMesh, stampMat, [0.044 * S, 0.044 * S], {
        face: '+x', surfaceOffset: 0.0045 * S, offsetUV: [0, 0.008 * S], parent: animGroup
    });

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.bolsterY + 0.012 * S, spineBackZ - 0.008 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0)), 0.16);
    corePivot.add(makeMesh('chef_hearth_ember', coreGemGeo, matEmber, false));
    coreGemGeo.dispose();

    // 5. Optional Skinned Culinary Pommel Tassel
    if (hasPommelTassel) {
        const ringGeo = new THREE.TorusGeometry(0.019 * S, 0.0055 * S, 6, 12);
        const pommelRing = makeMesh('pommel_tassel_ring', ringGeo, matBolster);
        pommelRing.position.set(0, pommelBotY - 0.012 * S, 0);
        animGroup.add(pommelRing);
        ringGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, pommelBotY - 0.016 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('chef_cord_tassel', [
            [0, 0, 0],
            [0.007 * S, -0.068 * S, -0.010 * S],
            [0.012 * S, -0.142 * S, -0.016 * S]
        ], [0.014 * S, 0.022 * S, 0.007 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
        });
        for (const b of tassel.bones) {
            registerJoint(b, {
                role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
                limitsDeg: { x: [-35, 35], z: [-35, 35] }
            });
        }
    }

    // 6. Standard Hardware Sockets & Physics Collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, bladeBaseY + bLen * 1.01, spineBackZ + L.bladeW * 0.18], [0, 0, 0], {
        accepts: ['vfx_muzzle', 'vfx_trail']
    });
    addAutoCollider(animGroup, { name: 'col_chef_blade_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}