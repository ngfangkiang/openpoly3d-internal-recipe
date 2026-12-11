// Asset: four_tine_pitchfork | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl-chibi 4-tine farm pitchfork with contoured ash shaft, riveted forged yoke, and curved faceted steel tines.

export const meta = {
    id: 'four_tine_pitchfork',
    name: 'Four-Tine Pitchfork',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'farm_tool', 'energy_core'],
    sceneTags: ['weapon', 'tool', 'pitchfork', 'farm', 'agriculture', 'polearm', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        finish: { type: 'select', group: 'style', default: 'harvest_iron', options: ['harvest_iron', 'gilded_barn', 'midnight_forge'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shaftLength: { type: 'number', group: 'proportion', default: 1.08, min: 0.84, max: 1.28, step: 0.08 },
        headWidth: { type: 'number', group: 'proportion', default: 0.38, min: 0.28, max: 0.48, step: 0.04 },
        hasReinforceBraces: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Harvest Iron Pitchfork', values: { finish: 'harvest_iron', accentColor: '', shaftLength: 1.08, headWidth: 0.38, hasReinforceBraces: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Garden Hand Fork', values: { finish: 'harvest_iron', accentColor: '', shaftLength: 0.84, headWidth: 0.28, hasReinforceBraces: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Grand Hay Pitchfork', values: { finish: 'gilded_barn', accentColor: '', shaftLength: 1.28, headWidth: 0.48, hasReinforceBraces: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Hearth-Ember Pitchfork', values: { finish: 'midnight_forge', accentColor: '#FF9E2C', shaftLength: 1.12, headWidth: 0.40, hasReinforceBraces: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wide Threshing Fork', values: { finish: 'gilded_barn', accentColor: '#56A846', shaftLength: 0.96, headWidth: 0.44, hasReinforceBraces: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['wooden_hay_bale', 'rustic_wooden_wheelbarrow', 'farmhand_straw_hat', 'forged_harvest_scythe'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeStrutBetween, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeLatheProfile, makeBeveledExtrude, makeRoundedBox,
        makeTaperedTube, makeFaceted, makeSkinnedTube, wrapRibbonOnSurface,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const finish = pick(options.finish, ['harvest_iron', 'gilded_barn', 'midnight_forge'], 'harvest_iron');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shaftLength = clamp(options.shaftLength, 0.84, 1.28, 1.08);
    const headWidth = clamp(options.headWidth, 0.28, 0.48, 0.38);
    const hasReinforceBraces = options.hasReinforceBraces !== undefined ? Boolean(options.hasReinforceBraces) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ finish, accentColor, shaftLength, headWidth, hasReinforceBraces, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({
        id: meta.id, name: meta.name, sceneTags: meta.sceneTags,
        rarity: finish === 'gilded_barn' ? 'epic' : 'rare'
    });

    const PALETTES = {
        harvest_iron: { wood: '#9C6B3F', iron: '#3A414A', tine: '#B8C4D0', brass: '#D4A24C', grip: '#5A3A22', cord: '#C93B4B', glow: '#FF9E2C' },
        gilded_barn: { wood: '#8A5830', iron: '#4B433C', tine: '#D4DCE4', brass: '#E2B45A', grip: '#4E2F1E', cord: '#3B8C5A', glow: '#FFD166' },
        midnight_forge: { wood: '#5E4230', iron: '#2A303A', tine: '#9AA8B8', brass: '#B68642', grip: '#3A2824', cord: '#2F6FD6', glow: '#FF9E2C' }
    };
    const pal = PALETTES[finish] || PALETTES.harvest_iron;
    const glowHex = resolveHex(accentColor, pal.glow);

    const shaftScaled = shaftLength * S;
    const bottomY = -shaftScaled * 0.46;
    const topShaftY = shaftScaled * 0.54;
    const ferruleTopY = topShaftY + 0.115 * S;
    const crossbarY = ferruleTopY + 0.022 * S;
    const tineLen = (0.36 + (headWidth - 0.28) * 0.45) * S;

    const L = strictLayout({
        S,
        shaftLen: shaftScaled,
        bottomY,
        topShaftY,
        offhandY: Math.max(bottomY + 0.14 * S, -0.30 * S),
        rShaft: 0.023 * S,
        rPommel: 0.032 * S,
        rFerruleBot: 0.031 * S,
        rFerruleTop: 0.037 * S,
        ferruleTopY,
        crossbarY,
        headW: headWidth * S,
        halfHeadW: headWidth * 0.5 * S,
        crossbarThickX: 0.052 * S,
        crossbarH: 0.044 * S,
        tineLen,
        rTineBase: 0.0155 * S,
        rTineMid: 0.012 * S,
        rTineTip: 0.0048 * S,
        tineScoopMidX: -0.024 * S,
        tineTipX: 0.052 * S,
        tineTipY: crossbarY + tineLen + 0.028 * S
    });

    const matWood = makeMat('mat_pf_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.03, microKind: 'wood', weathering: roleProfile.weatheringPreset
    });
    const matIron = makeMat('mat_pf_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.86, weathering: roleProfile.weatheringPreset
    });
    const matTine = makeMat('mat_pf_tine', 'metal_hardware', {
        color: pal.tine, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
    });
    const matBrass = makeMat('mat_pf_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.90
    });
    const matGrip = makeMat('mat_pf_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matCord = makeMat('mat_pf_cord', 'cloth_accent', {
        color: pal.cord, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_pf_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.finish] || PALETTES.harvest_iron;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pf_wood) matByName.mat_pf_wood.color.set(p.wood);
        if (matByName.mat_pf_iron) matByName.mat_pf_iron.color.set(p.iron);
        if (matByName.mat_pf_tine) matByName.mat_pf_tine.color.set(p.tine);
        if (matByName.mat_pf_brass) matByName.mat_pf_brass.color.set(p.brass);
        if (matByName.mat_pf_grip) matByName.mat_pf_grip.color.set(p.grip);
        if (matByName.mat_pf_cord) matByName.mat_pf_cord.color.set(p.cord);
        if (matByName.mat_pf_gem) {
            matByName.mat_pf_gem.color.set(g);
            setDayEmissive(matByName.mat_pf_gem, g, 0.22);
            setNightEmissive(matByName.mat_pf_gem, g, 1.35);
        }
    });

    // 1. Contoured Ash-Wood Shaft (watertight lathe profile)
    const shaftGeo = makeLatheProfile([
        [0, L.bottomY + 0.015 * S],
        [L.rShaft * 0.94, L.bottomY + 0.02 * S],
        [L.rShaft * 1.04, L.offhandY],
        [L.rShaft * 0.96, L.offhandY * 0.45],
        [L.rShaft * 1.05, 0],
        [L.rShaft * 0.96, L.topShaftY * 0.55],
        [L.rShaft * 1.12, L.topShaftY + 0.02 * S],
        [0, L.topShaftY + 0.025 * S]
    ], 16);
    const shaftMesh = markNamedPart(makeMesh('pitchfork_shaft', shaftGeo, matWood));
    animGroup.add(shaftMesh);
    shaftGeo.dispose();

    // 2. Chunky Sculpted Pommel Cap & Butt Rivet
    const pommelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.bottomY - 0.052 * S],
        [L.rPommel * 0.62, L.bottomY - 0.048 * S],
        [L.rPommel * 1.08, L.bottomY - 0.026 * S],
        [L.rPommel * 0.95, L.bottomY + 0.008 * S],
        [L.rShaft * 1.16, L.bottomY + 0.045 * S],
        [L.rShaft * 1.08, L.bottomY + 0.068 * S],
        [0, L.bottomY + 0.068 * S]
    ], 16), 0.12);
    const pommelMesh = markNamedPart(makeMesh('pitchfork_pommel_cap', pommelGeo, matIron));
    animGroup.add(pommelMesh);
    pommelGeo.dispose();

    const pommelStudGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);
    const pommelStud = makeMesh('pitchfork_pommel_stud', pommelStudGeo, matBrass);
    pommelStud.position.set(0, L.bottomY - 0.050 * S, 0);
    animGroup.add(pommelStud);
    pommelStudGeo.dispose();

    // 3. Dual Spiral Leather Grips (Main at y=0, Offhand at L.offhandY) + Brass Binding Rings
    const ringGeo = new THREE.TorusGeometry(L.rShaft * 1.16, 0.0065 * S, 8, 16);
    const gripConfigs = [
        { tag: 'main', yCenter: 0, halfSpan: 0.095 * S, turns: 5.0 },
        { tag: 'offhand', yCenter: L.offhandY, halfSpan: 0.072 * S, turns: 4.0 }
    ];
    for (const gc of gripConfigs) {
        const wrapGeo = wrapRibbonOnSurface(L.rShaft * 1.04, gc.yCenter - gc.halfSpan, gc.yCenter + gc.halfSpan, {
            turns: gc.turns, samples: 44, thickness: 0.0055 * S, width: 0.022 * S, embed: 0.0018 * S, profile: 'strap'
        });
        const wrapMesh = markNamedPart(makeMesh(`grip_${gc.tag}_wrap`, wrapGeo, matGrip));
        animGroup.add(wrapMesh);
        wrapGeo.dispose();

        for (const [idx, dir] of [-1, 1].entries()) {
            const ring = makeMesh(`grip_${gc.tag}_ring_${idx === 0 ? 'bot' : 'top'}`, ringGeo, matBrass);
            ring.rotation.x = Math.PI * 0.5;
            ring.position.set(0, gc.yCenter + dir * (gc.halfSpan + 0.006 * S), 0);
            animGroup.add(ring);
        }
    }
    ringGeo.dispose();

    // 4. Forged Iron Socket Ferrule, Clamping Collar, Rivets & Brand Stamp Decal
    const ferruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.topShaftY - 0.068 * S],
        [L.rFerruleBot * 0.92, L.topShaftY - 0.068 * S],
        [L.rFerruleBot * 1.06, L.topShaftY - 0.048 * S],
        [L.rFerruleBot * 0.98, L.topShaftY + 0.01 * S],
        [L.rFerruleTop * 1.08, L.topShaftY + 0.072 * S],
        [L.rFerruleTop * 1.24, L.ferruleTopY - 0.012 * S],
        [L.rFerruleTop * 1.02, L.ferruleTopY + 0.014 * S],
        [0, L.ferruleTopY + 0.014 * S]
    ], 12), 0.14);
    const ferruleMesh = markNamedPart(makeMesh('pitchfork_socket_ferrule', ferruleGeo, matIron));
    animGroup.add(ferruleMesh);
    ferruleGeo.dispose();

    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rFerruleTop * 2.24, 0.064 * S, L.rFerruleTop * 2.18, 0.011 * S, 2, 2.5));
    const collarMesh = markNamedPart(makeMesh('pitchfork_neck_collar', collarGeo, matIron));
    collarMesh.position.set(0, L.topShaftY + 0.025 * S, 0);
    animGroup.add(collarMesh);
    collarGeo.dispose();

    const stampMat = makeCanvasDecal('mat_pf_brand_stamp', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.iron;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = pal.brass;
        for (const xFrac of [0.30, 0.43, 0.57, 0.70]) {
            ctx2d.fillRect(w * xFrac - 5, h * 0.22, 10, h * 0.36);
        }
        ctx2d.fillRect(w * 0.26, h * 0.54, w * 0.48, 12);
        ctx2d.fillRect(w * 0.46, h * 0.58, w * 0.08, h * 0.24);
    }, { width: 256, height: 256, roughness: 0.32, metalness: 0.42 });
    mountSurfaceDecal('pitchfork_collar_emblem', collarMesh, stampMat, [0.048 * S, 0.048 * S], {
        face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const rivetGeo = new THREE.SphereGeometry(0.0095 * S, 8, 6);
    for (const sx of [-1, 1]) {
        for (const [ryIdx, yOff] of [-0.042 * S, 0.078 * S].entries()) {
            const riv = makeMesh(`ferrule_rivet_${sx > 0 ? 'f' : 'b'}_${ryIdx}`, rivetGeo, matBrass);
            riv.position.set(sx * (L.rFerruleTop * 0.96), L.topShaftY + yOff, 0);
            animGroup.add(riv);
        }
    }

    // 5. Sculpted Arched Forged Crossbar Yoke (spreads across Z, extruded along X)
    const hw = L.halfHeadW;
    const crossbarGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hw * 0.96, 0.036 * S],
        [-hw * 0.88, -0.006 * S],
        [-hw * 0.48, -0.026 * S],
        [0, -0.034 * S],
        [hw * 0.48, -0.026 * S],
        [hw * 0.88, -0.006 * S],
        [hw * 0.96, 0.036 * S],
        [hw * 0.78, 0.052 * S],
        [hw * 0.36, 0.028 * S],
        [0, 0.042 * S],
        [-hw * 0.36, 0.028 * S],
        [-hw * 0.78, 0.052 * S]
    ], L.crossbarThickX, 0.010 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.15);
    const crossbarMesh = markNamedPart(makeMesh('pitchfork_crossbar_yoke', crossbarGeo, matIron));
    crossbarMesh.position.set(0, L.crossbarY, 0);
    animGroup.add(crossbarMesh);
    crossbarGeo.dispose();

    const bossGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.crossbarThickX * 1.18, 0.072 * S, 0.084 * S, 0.014 * S, 2, 2.5));
    const bossMesh = markNamedPart(makeMesh('pitchfork_yoke_boss', bossGeo, matBrass));
    bossMesh.position.set(0, L.crossbarY + 0.006 * S, 0);
    animGroup.add(bossMesh);
    bossGeo.dispose();

    for (const sz of [-1, 1]) {
        for (const sx of [-1, 1]) {
            const yokeRiv = makeMesh(`yoke_rivet_${sx > 0 ? 'f' : 'b'}_${sz > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
            yokeRiv.position.set(sx * (L.crossbarThickX * 0.50), L.crossbarY + 0.006 * S, sz * (hw * 0.52));
            animGroup.add(yokeRiv);
        }
    }
    rivetGeo.dispose();

    // 6. Standard core_pivot Focal Hearth-Ember Gem Set into Yoke Center
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.crossbarY + 0.006 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0)));
    corePivot.add(makeMesh('pitchfork_hearth_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    // 7. Four Curved, Faceted Forged Steel Tines + Root Collars
    const tineCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.018 * S],
        [L.rTineBase * 1.42, -0.014 * S],
        [L.rTineBase * 1.54, 0.004 * S],
        [L.rTineBase * 1.24, 0.024 * S],
        [0, 0.024 * S]
    ], 10), 0.12);

    const tineFracs = [-1.0, -0.333, 0.333, 1.0];
    const tineMeshes = [];
    for (const [idx, zFrac] of tineFracs.entries()) {
        const isOuter = Math.abs(zFrac) > 0.6;
        const zRoot = zFrac * hw * (isOuter ? 0.88 : 0.94);
        const zTarget = zFrac * hw * (isOuter ? 1.04 : 0.96);
        const yRoot = L.crossbarY + (isOuter ? 0.024 * S : 0.012 * S);
        const lenHere = L.tineLen * (isOuter ? 0.97 : 1.02);

        const collar = makeMesh(`tine_collar_${idx + 1}`, tineCollarGeo, matBrass);
        collar.position.set(0, yRoot + 0.008 * S, zRoot);
        animGroup.add(collar);

        const pts = [
            [0, yRoot - 0.014 * S, zRoot],
            [L.tineScoopMidX * 0.45, yRoot + lenHere * 0.16, zRoot + (zTarget - zRoot) * 0.65],
            [L.tineScoopMidX, yRoot + lenHere * 0.44, zTarget],
            [L.tineScoopMidX * 0.25, yRoot + lenHere * 0.74, zTarget * 0.985],
            [L.tineTipX, yRoot + lenHere, zTarget * 0.96]
        ];
        const radii = [L.rTineBase, L.rTineBase * 0.90, L.rTineMid, L.rTineMid * 0.72, L.rTineTip];
        const tineGeo = bakeConvexEdgeHighlight(makeTaperedTube(pts, radii, 18, 6, {
            profile: 'rect', aspect: 0.78, normalHint: [1, 0, 0], capEnds: true
        }), 0.16);
        const tineMesh = markNamedPart(makeMesh(`pitchfork_tine_${idx + 1}`, tineGeo, matTine));
        animGroup.add(tineMesh);
        tineMeshes.push(tineMesh);
        tineGeo.dispose();
    }
    tineCollarGeo.dispose();

    // 8. Optional Structure: Forged Diagonal Shoulder Braces, Asymmetric Harvest Tie & Skinned Pommel Hang Cord
    if (hasReinforceBraces) {
        const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.032 * S, 0.038 * S, 0.008 * S, 2, 2.5));
        for (const sz of [-1, 1]) {
            const pA = [0, L.topShaftY - 0.036 * S, sz * (L.rFerruleBot * 0.86)];
            const pB = [0, L.crossbarY - 0.006 * S, sz * (hw * 0.72)];
            const brace = markNamedPart(makeStrutBetween(
                `pitchfork_brace_${sz > 0 ? 'l' : 'r'}`, pA, pB, [0.0095 * S, 0.0085 * S], matIron,
                { embed: 0.016 * S, radialSeg: 8, parent: animGroup }
            ));
            const lug = makeMesh(`pitchfork_brace_lug_${sz > 0 ? 'l' : 'r'}`, lugGeo, matBrass);
            lug.position.set(0, L.crossbarY - 0.012 * S, sz * (hw * 0.72));
            animGroup.add(lug);
            void brace;
        }
        lugGeo.dispose();

        // Asymmetric harvest-cloth tie wrapped just below the ferrule
        const tieGeo = wrapRibbonOnSurface(L.rShaft * 1.08, L.topShaftY - 0.125 * S, L.topShaftY - 0.078 * S, {
            turns: 2.5, samples: 28, thickness: 0.006 * S, width: 0.018 * S, embed: 0.0015 * S, profile: 'ribbon'
        });
        const tieMesh = makeMesh('pitchfork_harvest_tie', tieGeo, matCord);
        animGroup.add(tieMesh);
        tieGeo.dispose();

        const knotGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.022 * S, 0.026 * S, 0.008 * S, 2, 2.4));
        const knotMesh = makeMesh('pitchfork_harvest_knot', knotGeo, matCord);
        knotMesh.position.set(L.rShaft * 1.18, L.topShaftY - 0.102 * S, 0.012 * S);
        knotMesh.rotation.set(0.18, 0.25, -0.22);
        animGroup.add(knotMesh);
        knotGeo.dispose();

        const loopGeo = new THREE.TorusGeometry(0.020 * S, 0.0055 * S, 6, 12);
        const pommelLoop = makeMesh('pitchfork_pommel_ring', loopGeo, matBrass);
        pommelLoop.position.set(0, L.bottomY - 0.062 * S, 0);
        animGroup.add(pommelLoop);
        loopGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, L.bottomY - 0.068 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const cordTassel = makeSkinnedTube('pitchfork_hang_cord', [
            [0, 0, 0],
            [0.010 * S, -0.062 * S, -0.008 * S],
            [0.016 * S, -0.132 * S, -0.014 * S]
        ], [0.013 * S, 0.019 * S, 0.007 * S], matCord, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.28
        });
        for (const b of cordTassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    // 9. Standard Sockets & Tight Dual Colliders
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, L.offhandY, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [L.tineTipX, L.tineTipY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });

    addAutoCollider([shaftMesh, pommelMesh, ferruleMesh], {
        name: 'col_pitchfork_shaft', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment'
    });
    addAutoCollider([crossbarMesh, ...tineMeshes], {
        name: 'col_pitchfork_head', type: 'box', parentNode: animGroup, layer: 'equipment'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}