// Asset: katana_sword | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: handheld_weapon | Rig: handheld_showcase | Style: vinyl_chibi
// Chunky 5-layer samurai katana with sculptedito-wrapped tsuka, ornate tsuba, habaki collar, faceted sori blade, and skinned pommel tassel.

export const meta = {
    id: 'katana_sword',
    name: 'Samurai Katana Sword',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.60, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core'],
    sceneTags: ['weapon', 'sword', 'katana', 'samurai', 'assassin', 'feudal_japan', 'vinyl_chibi'],
    region: ['east_asia'],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeLength: { type: 'number', group: 'proportion', default: 0.82, min: 0.64, max: 0.98, step: 0.04 },
        guardWidth: { type: 'number', group: 'proportion', default: 0.22, min: 0.16, max: 0.30, step: 0.02 },
        hasPommelTassel: { type: 'boolean', group: 'structure', default: true },
        hasBladeRunes: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Crimson Shogun Katana',
            values: { rarity: 'legendary', accentColor: '', bladeLength: 0.82, guardWidth: 0.22, hasPommelTassel: true, hasBladeRunes: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Shinobi Wakizashi',
            values: { rarity: 'rare', accentColor: '', bladeLength: 0.64, guardWidth: 0.16, hasPommelTassel: false, hasBladeRunes: false, nightMode: false, scale: 0.88 }
        },
        grand_max: {
            label: 'Imperial Odachi Greatblade',
            values: { rarity: 'legendary', accentColor: '', bladeLength: 0.98, guardWidth: 0.30, hasPommelTassel: true, hasBladeRunes: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Kitsune Spirit Blade',
            values: { rarity: 'epic', accentColor: '#00E5FF', bladeLength: 0.86, guardWidth: 0.24, hasPommelTassel: true, hasBladeRunes: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Ronin Heavy Tachi',
            values: { rarity: 'epic', accentColor: '#FF9E2C', bladeLength: 0.76, guardWidth: 0.28, hasPommelTassel: false, hasBladeRunes: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['samurai_ronin_warrior', 'shinobi_kunai_dagger', 'oni_demon_mask', 'feudal_weapon_rack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeRoundedBox, makeRecessedPanel, makeFaceted, makeSkinnedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeLength = clamp(options.bladeLength, 0.64, 0.98, 0.82);
    const guardWidth = clamp(options.guardWidth, 0.16, 0.30, 0.22);
    const hasPommelTassel = options.hasPommelTassel !== undefined ? Boolean(options.hasPommelTassel) : true;
    const hasBladeRunes = options.hasBladeRunes !== undefined ? Boolean(options.hasBladeRunes) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, bladeLength, guardWidth, hasPommelTassel, hasBladeRunes, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: {
            blade: '#C8D4E0', spine: '#3A414A', guard: '#525964', brass: '#8E99A8',
            grip: '#2E333B', samegawa: '#EEF5FB', tassel: '#2F6FD6', glow: '#00E5FF'
        },
        epic: {
            blade: '#DCE4F0', spine: '#2D2638', guard: '#483A64', brass: '#D4A24C',
            grip: '#3A243B', samegawa: '#FFF6E5', tassel: '#FF3B6B', glow: '#FF3B6B'
        },
        legendary: {
            blade: '#E4ECF4', spine: '#2E333B', guard: '#D4A24C', brass: '#D4A24C',
            grip: '#C93B4B', samegawa: '#FFF6E5', tassel: '#C93B4B', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rGrip: 0.026 * S,
        gripLen: 0.28 * S,
        guardW: guardWidth * S,
        guardH: 0.032 * S,
        guardThickX: 0.095 * S,
        habakiH: 0.078 * S,
        habakiW: 0.118 * S,
        habakiThickX: 0.056 * S,
        bladeLen: bladeLength * S,
        bladeWBase: 0.112 * S,
        bladeWMid: 0.124 * S,
        bladeWTip: 0.098 * S,
        bladeThickX: 0.044 * S,
        soriCurveZ: -0.054 * S,
        hasPommelTassel,
        hasBladeRunes
    });

    const matBlade = makeMat('mat_katana_blade', 'metal_hardware', {
        color: pal.blade, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matSpine = makeMat('mat_katana_spine', 'primary_surface', {
        color: pal.spine, roughness: 0.38, metalness: 0.50, hdrMetalness: 0.80
    });
    const matGuard = makeMat('mat_katana_guard', 'metal_hardware', {
        color: pal.guard, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_katana_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matGrip = makeMat('mat_katana_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.74, metalness: 0.04, microKind: 'leather'
    });
    const matSamegawa = makeMat('mat_katana_samegawa', 'organic_skin', {
        color: pal.samegawa, roughness: 0.68, metalness: 0.03, microKind: 'scales'
    });
    const matTassel = makeMat('mat_katana_tassel', 'cloth_accent', {
        color: pal.tassel, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_katana_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_katana_blade) matByName.mat_katana_blade.color.set(p.blade);
        if (matByName.mat_katana_spine) matByName.mat_katana_spine.color.set(p.spine);
        if (matByName.mat_katana_guard) matByName.mat_katana_guard.color.set(p.guard);
        if (matByName.mat_katana_brass) matByName.mat_katana_brass.color.set(p.brass);
        if (matByName.mat_katana_grip) matByName.mat_katana_grip.color.set(p.grip);
        if (matByName.mat_katana_samegawa) matByName.mat_katana_samegawa.color.set(p.samegawa);
        if (matByName.mat_katana_tassel) matByName.mat_katana_tassel.color.set(p.tassel);
        if (matByName.mat_katana_gem) {
            matByName.mat_katana_gem.color.set(g);
            setDayEmissive(matByName.mat_katana_gem, g, 0.38);
            setNightEmissive(matByName.mat_katana_gem, g, 1.50);
        }
    });

    // Layer 4: Sculpted Tsuka (Grip), Samegawa Side Panels, Kashira Pommel & Menuki Ornaments
    const gripRes = buildSculptedWeaponGrip(
        { grip: matGrip, metal: matGuard, gem: matGem },
        { scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral', name: 'tsuka_grip' }
    );
    animGroup.add(markNamedPart(gripRes.group));

    // Exposed ray-skin (Samegawa) under-panels along left/right grip flanks
    const samegawaGeo = bakeConvexEdgeHighlight(
        makeRoundedBox(L.rGrip * 2.18, L.gripLen * 0.72, L.rGrip * 0.92, 0.008 * S, 2, 2.4),
        0.10
    );
    const samegawaMesh = markNamedPart(makeMesh('tsuka_samegawa_core', samegawaGeo, matSamegawa));
    samegawaMesh.position.set(0, 0, 0);
    animGroup.add(samegawaMesh);
    samegawaGeo.dispose();

    // Sculpted Kashira (pommel cap) & Fuchi (upper hilt collar)
    const kashiraGeo = bakeConvexEdgeHighlight(
        makeRoundedBox(L.rGrip * 2.45, 0.044 * S, L.rGrip * 2.65, 0.012 * S, 2, 2.5),
        0.14
    );
    const kashiraMesh = markNamedPart(makeMesh('tsuka_kashira_cap', kashiraGeo, matSpine));
    kashiraMesh.position.set(0, gripRes.pommelBottomY + 0.012 * S, 0);
    animGroup.add(kashiraMesh);
    kashiraGeo.dispose();

    const fuchiY = gripRes.topY + 0.006 * S;
    const fuchiGeo = bakeConvexEdgeHighlight(
        makeRoundedBox(L.rGrip * 2.55, 0.038 * S, L.rGrip * 2.85, 0.010 * S, 2, 2.5),
        0.14
    );
    const fuchiMesh = markNamedPart(makeMesh('tsuka_fuchi_collar', fuchiGeo, matSpine));
    fuchiMesh.position.set(0, fuchiY, 0);
    animGroup.add(fuchiMesh);
    fuchiGeo.dispose();

    // Traditional Menuki dragon/flower medallions and Mekugi bamboo/brass pegs on +/-X grip faces
    const menukiGeo = bakeConvexEdgeHighlight(
        makeRoundedBox(0.014 * S, 0.042 * S, 0.024 * S, 0.005 * S, 2, 2.4),
        0.14
    );
    const mekugiGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
    for (const [idx, sx] of [-1, 1].entries()) {
        const tag = sx > 0 ? 'l' : 'r';
        const menuki = makeMesh(`tsuka_menuki_${tag}`, menukiGeo, matBrass);
        menuki.position.set(sx * (L.rGrip * 1.06), (idx === 0 ? 0.028 : -0.024) * S, 0.004 * S);
        animGroup.add(menuki);

        const mekugi = makeMesh(`tsuka_mekugi_pin_${tag}`, mekugiGeo, matBrass);
        mekugi.position.set(sx * (L.rGrip * 1.08), 0.068 * S, -0.004 * S);
        animGroup.add(mekugi);
    }
    menukiGeo.dispose();
    mekugiGeo.dispose();

    // Layer 3: Oversized Sculpted Tsuba (Handguard) + Seppa Washers + Habaki Collar
    const guardY = fuchiY + 0.028 * S;
    const hw = L.guardW * 0.5;
    // Axis 'x' maps 2D (u, v) -> 3D (-w, v, u), so u is Z (guard span) and v is Y (guard thickness)
    const tsubaPts = [
        [-hw, -L.guardH * 0.42],
        [-hw * 0.82, -L.guardH * 0.55],
        [-hw * 0.28, -L.guardH * 0.48],
        [0, -L.guardH * 0.58],
        [hw * 0.28, -L.guardH * 0.48],
        [hw * 0.82, -L.guardH * 0.55],
        [hw, -L.guardH * 0.42],
        [hw * 1.04, L.guardH * 0.36],
        [hw * 0.76, L.guardH * 0.62],
        [hw * 0.30, L.guardH * 0.46],
        [0, L.guardH * 0.56],
        [-hw * 0.30, L.guardH * 0.46],
        [-hw * 0.76, L.guardH * 0.62],
        [-hw * 1.04, L.guardH * 0.36]
    ];
    const tsubaGeo = bakeConvexEdgeHighlight(
        makeBeveledExtrude(tsubaPts, L.guardThickX, 0.009 * S, {
            axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2
        }),
        0.15
    );
    const tsubaMesh = markNamedPart(makeMesh('katana_tsuba_guard', tsubaGeo, matGuard));
    tsubaMesh.position.set(0, guardY, 0);
    animGroup.add(tsubaMesh);
    tsubaGeo.dispose();

    // Tsuba inner dark iron plate + fore/aftlobed bumpers
    const seppaGeo = bakeConvexEdgeHighlight(
        makeRoundedBox(L.habakiThickX * 1.24, 0.022 * S, L.habakiW * 1.22, 0.006 * S, 2, 2.4),
        0.12
    );
    const seppaMesh = markNamedPart(makeMesh('katana_seppa_washer', seppaGeo, matBrass));
    seppaMesh.position.set(0, guardY + L.guardH * 0.45, 0);
    animGroup.add(seppaMesh);
    seppaGeo.dispose();

    const lobeGeo = bakeConvexEdgeHighlight(
        makeRoundedBox(L.guardThickX * 0.76, L.guardH * 1.28, 0.042 * S, 0.010 * S, 2, 2.5),
        0.14
    );
    for (const sz of [-1, 1]) {
        const lobe = makeMesh(`tsuba_rim_lobe_${sz > 0 ? 'f' : 'b'}`, lobeGeo, matSpine);
        lobe.position.set(0, guardY + 0.004 * S, sz * (hw - 0.014 * S));
        animGroup.add(lobe);
    }
    lobeGeo.dispose();

    // Habaki (Chunky Wedge Blade Collar above Tsuba)
    const habakiY = guardY + L.guardH * 0.52 + L.habakiH * 0.48;
    const habakiGeo = bakeConvexEdgeHighlight(
        makeRoundedBox(L.habakiThickX, L.habakiH, L.habakiW, 0.012 * S, {
            segments: 2, smoothness: 2.5, taper: 0.88, taperAnchor: 'bottom'
        }),
        0.15
    );
    const habakiMesh = markNamedPart(makeMesh('katana_habaki_collar', habakiGeo, matBrass));
    habakiMesh.position.set(0, habakiY, 0);
    animGroup.add(habakiMesh);
    habakiGeo.dispose();

    // Layer 5: Asymmetric Clan Crest Decal on Habaki & Energy Gem Core in Tsuba
    const crestMat = makeCanvasDecal('mat_katana_clan_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.spine;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(16, 16, w - 32, h - 32);

        // Traditional triple-tomoe / shogun mon crest
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.28, 0, Math.PI * 2);
        ctx2d.fill();

        ctx2d.fillStyle = pal.spine;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.12, 0, Math.PI * 2);
        ctx2d.fill();

        ctx2d.fillStyle = pal.brass;
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('武', w * 0.5, h * 0.5, w * 0.5);
    }, { width: 512, height: 512, roughness: 0.26, metalness: 0.34 });

    mountSurfaceDecal(
        'katana_habaki_crest_decal',
        habakiMesh,
        crestMat,
        [0.054 * S, 0.058 * S],
        { face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup }
    );

    // Core Pivot & Faceted Spirit Gem embedded in Tsuba Heart
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, guardY + 0.004 * S, 0], {
        role: 'energy_core',
        order: 'XYZ',
        axes: ['y'],
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0)), 0.16);
    const gemMesh = makeMesh('katana_spirit_gem', gemGeo, matGem, false);
    gemMesh.scale.set(1.55, 0.85, 0.85);
    corePivot.add(gemMesh);
    gemGeo.dispose();

    // Layer 1 & Layer 2: Curved Single-Edged Sori Blade (+Z Cutting Ha Edge, -Z Dark Mune Spine, Kissaki Tip)
    const bladeBaseY = habakiY + L.habakiH * 0.42;
    const bLen = L.bladeLen;
    const w0 = L.bladeWBase * 0.5;
    const wMid = L.bladeWMid * 0.5;
    const wTip = L.bladeWTip * 0.5;
    const sori = L.soriCurveZ; // Negative Z curves back toward the spine (-Z), keeping cutting edge on +Z

    // Outer razor cutting blade (Ha & Shinogi bevels)
    // Axis 'x' extrudes 2D (u, v) -> 3D (-x, y=v, z=u)
    const bladePts = [
        [-w0 * 0.88, 0],
        [w0, 0],
        [wMid + sori * 0.22, bLen * 0.32],
        [wMid * 1.04 + sori * 0.58, bLen * 0.66],
        [wTip + sori * 0.88, bLen * 0.88],
        // Kissaki (geometric chisel tip at +Y)
        [sori * 1.05 - wTip * 0.42, bLen],
        [-wTip * 0.92 + sori * 0.90, bLen * 0.90],
        [-wMid * 0.92 + sori * 0.58, bLen * 0.64],
        [-wMid * 0.88 + sori * 0.22, bLen * 0.30]
    ];
    const bladeGeo = bakeConvexEdgeHighlight(
        makeBeveledExtrude(bladePts, L.bladeThickX, 0.011 * S, {
            axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2
        }),
        0.16
    );
    const bladeMesh = markNamedPart(makeMesh('katana_blade_edge', bladeGeo, matBlade));
    bladeMesh.position.set(0, bladeBaseY, 0);
    animGroup.add(bladeMesh);
    bladeGeo.dispose();

    // Layer 1: Dark Metallic Mune Spine Backing Reinforcement (-Z back of blade, thicker X to prevent coplanarity)
    const spinePts = [
        [-w0 * 0.96, -0.008 * S],
        [-w0 * 0.18, -0.008 * S],
        [-wMid * 0.16 + sori * 0.22, bLen * 0.32],
        [-wMid * 0.20 + sori * 0.58, bLen * 0.64],
        [-wTip * 0.32 + sori * 0.88, bLen * 0.86],
        [-wTip * 0.95 + sori * 0.92, bLen * 0.89],
        [-wMid * 0.98 + sori * 0.58, bLen * 0.64],
        [-wMid * 0.94 + sori * 0.22, bLen * 0.30]
    ];
    const spineGeo = bakeConvexEdgeHighlight(
        makeBeveledExtrude(spinePts, L.bladeThickX * 1.22, 0.007 * S, {
            axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2
        }),
        0.15
    );
    const spineMesh = markNamedPart(makeMesh('katana_mune_spine', spineGeo, matSpine));
    spineMesh.position.set(0, bladeBaseY, 0);
    animGroup.add(spineMesh);
    spineGeo.dispose();

    // Bo-Hi (Recessed Blood Fuller Groove along lower blade flank)
    const fullerH = bLen * 0.52;
    const fullerGeo = bakeConvexEdgeHighlight(
        makeRecessedPanel(
            L.bladeThickX * 1.28,
            fullerH,
            0.030 * S,
            0.005 * S,
            0.007 * S,
            0.003 * S,
            { upAxis: '+x' }
        ),
        0.12
    );
    const fullerMesh = markNamedPart(makeMesh('katana_bohi_fuller', fullerGeo, matSpine));
    fullerMesh.position.set(0, bladeBaseY + fullerH * 0.52 + 0.018 * S, sori * 0.18 - 0.012 * S);
    fullerMesh.rotation.x = -0.055;
    animGroup.add(fullerMesh);
    fullerGeo.dispose();

    // Optional Glowing Hamon / Spirit Runes along the spine-fuller channel (structure knob)
    if (L.hasBladeRunes || roleProfile.enableEnergyCore) {
        const runeGeo = bakeConvexEdgeHighlight(
            makeFaceted(new THREE.OctahedronGeometry(0.013 * S, 0)),
            0.14
        );
        const runeFracs = [0.18, 0.36, 0.54, 0.72];
        for (const [idx, u] of runeFracs.entries()) {
            const ry = bladeBaseY + bLen * u;
            const rz = sori * (u * u) - 0.006 * S;
            const runeNode = makeMesh(`katana_blade_rune_${idx + 1}`, runeGeo, matGem, false);
            runeNode.position.set(0, ry, rz);
            runeNode.scale.set(2.1, 1.35, 0.65);
            animGroup.add(runeNode);
        }
        runeGeo.dispose();
    }

    // Optional Skinned Pommel Silk Tassel (Sarute ring + 3-bone ribbon tassel <= 0.16m)
    if (L.hasPommelTassel) {
        const saruteY = gripRes.pommelBottomY - 0.008 * S;
        const saruteGeo = bakeConvexEdgeHighlight(
            makeRoundedBox(0.022 * S, 0.024 * S, 0.036 * S, 0.007 * S, 2, 2.4),
            0.12
        );
        const saruteLoop = markNamedPart(makeMesh('katana_sarute_ring', saruteGeo, matBrass));
        saruteLoop.position.set(0, saruteY, 0);
        animGroup.add(saruteLoop);
        saruteGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, saruteY - 0.006 * S, 0], {
            role: 'cloth_chain',
            kind: 'skinned_bone',
            order: 'XYZ',
            axes: ['x', 'z'],
            limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube(
            'katana_silk_tassel',
            [
                [0, 0, 0],
                [0.007 * S, -0.065 * S, -0.012 * S],
                [0.012 * S, -0.138 * S, -0.022 * S]
            ],
            [0.015 * S, 0.022 * S, 0.009 * S],
            matTassel,
            {
                boneCount: 3,
                bonePrefix: 'tassel',
                parent: tasselPivot,
                profile: 'ribbon',
                aspect: 0.24
            }
        );
        for (const b of tassel.bones) {
            registerJoint(b, {
                role: 'cloth_chain',
                kind: 'skinned_bone',
                order: 'XYZ',
                axes: ['x', 'z'],
                limitsDeg: { x: [-35, 35], z: [-35, 35] }
            });
        }
    }

    // Hardware Contracts: Grip at [0,0,0], Offhand Two-Handed Grip, and Tip Trail Socket
    const tipZ = sori * 1.05 - wTip * 0.42;
    const tipY = bladeBaseY + bLen;
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, -0.088 * S, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, tipY, tipZ], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });

    addAutoCollider(animGroup, {
        name: 'col_katana_main',
        type: 'capsule',
        axis: 'y',
        parentNode: animGroup,
        layer: 'equipment'
    });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}