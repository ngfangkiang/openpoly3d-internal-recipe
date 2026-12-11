// Asset: double_bladed_stonesword_key | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl-chibi twin-bladed carved stone relic key with bronze crossguards, key-bit wards, and imbued seal core.

export const meta = {
    id: 'double_bladed_stonesword_key',
    name: 'Double-Bladed Stonesword Key',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core', 'key_relic'],
    sceneTags: ['weapon', 'sword', 'key', 'stonesword', 'twinblade', 'stone', 'relic', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        stoneVariant: { type: 'select', group: 'style', default: 'weathered_basalt', options: ['weathered_basalt', 'imbued_amethyst', 'gilded_relic'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeLength: { type: 'number', group: 'proportion', default: 0.48, min: 0.36, max: 0.62, step: 0.04 },
        guardWidth: { type: 'number', group: 'proportion', default: 0.32, min: 0.24, max: 0.42, step: 0.04 },
        hasKeyBowArch: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Stonesword Relic Key', values: { stoneVariant: 'weathered_basalt', accentColor: '', bladeLength: 0.48, guardWidth: 0.32, hasKeyBowArch: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Crypt Twin-Key', values: { stoneVariant: 'weathered_basalt', accentColor: '', bladeLength: 0.36, guardWidth: 0.24, hasKeyBowArch: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Sovereign Keyblade', values: { stoneVariant: 'gilded_relic', accentColor: '', bladeLength: 0.62, guardWidth: 0.42, hasKeyBowArch: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Imbued Seal Key', values: { stoneVariant: 'imbued_amethyst', accentColor: '#00E5FF', bladeLength: 0.52, guardWidth: 0.34, hasKeyBowArch: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Heavy Wardbreaker', values: { stoneVariant: 'gilded_relic', accentColor: '#FF9E2C', bladeLength: 0.44, guardWidth: 0.40, hasKeyBowArch: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['imp_seal_statue_pedestal', 'runic_fog_gate_arch', 'ancient_crypt_treasure_chest', 'stone_gargoyle_guardian'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeLatheProfile, wrapRibbonOnSurface,
        makeDiamondBlade, makeBeveledExtrude, makeRoundedBox, makeTaperedTube,
        makeFaceted, makeSkinnedTube, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const stoneVariant = pick(options.stoneVariant, ['weathered_basalt', 'imbued_amethyst', 'gilded_relic'], 'weathered_basalt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeLength = clamp(options.bladeLength, 0.36, 0.62, 0.48);
    const guardWidth = clamp(options.guardWidth, 0.24, 0.42, 0.32);
    const hasKeyBowArch = options.hasKeyBowArch !== undefined ? Boolean(options.hasKeyBowArch) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ stoneVariant, accentColor, bladeLength, guardWidth, hasKeyBowArch, nightMode, scale: S });

    const rarityMap = { weathered_basalt: 'rare', imbued_amethyst: 'epic', gilded_relic: 'legendary' };
    const roleProfile = inferEquipmentRoleProfile({
        id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity: rarityMap[stoneVariant] || 'rare'
    });

    const PALETTES = {
        weathered_basalt: {
            stone: '#7A828E', core: '#464D58', bronze: '#B89054', iron: '#3A414A',
            grip: '#5A3A22', ribbon: '#3B6E8C', glow: '#66E0FF'
        },
        imbued_amethyst: {
            stone: '#6B6A7E', core: '#353248', bronze: '#9E88B8', iron: '#2C2A38',
            grip: '#3E2A3C', ribbon: '#6E3B8C', glow: '#B86BFF'
        },
        gilded_relic: {
            stone: '#908A7E', core: '#4E483E', bronze: '#D4A24C', iron: '#3D3832',
            grip: '#6B3E24', ribbon: '#B83B48', glow: '#FFAE38'
        }
    };
    const pal = PALETTES[stoneVariant] || PALETTES.weathered_basalt;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gripHalf: 0.145 * S,
        rGrip: 0.025 * S,
        guardW: guardWidth * S,
        guardThickX: 0.064 * S,
        guardY: 0.181 * S,
        bladeLenTop: bladeLength * S,
        bladeLenBot: bladeLength * 0.92 * S,
        bladeStartY: 0.268 * S,
        bladeWBase: 0.132 * S,
        bladeWShoulder: 0.156 * S,
        bladeThickX: 0.048 * S,
        rCore: 0.036 * S,
        rRivet: 0.011 * S,
        rBowTube: 0.015 * S,
        hasKeyBowArch
    });

    const matStone = makeMat('mat_ssk_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.86, metalness: 0.04, microKind: 'stone', weathering: 'subtle'
    });
    const matCore = makeMat('mat_ssk_core', 'stone_mineral', {
        color: pal.core, roughness: 0.88, metalness: 0.04, microKind: 'stone'
    });
    const matBronze = makeMat('mat_ssk_bronze', 'metal_hardware', {
        color: pal.bronze, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
    });
    const matIron = makeMat('mat_ssk_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
    });
    const matGrip = makeMat('mat_ssk_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.74, metalness: 0.04, microKind: 'leather'
    });
    const matRibbon = makeMat('mat_ssk_ribbon', 'cloth_accent', {
        color: pal.ribbon, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_ssk_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.stoneVariant] || PALETTES.weathered_basalt;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ssk_stone) matByName.mat_ssk_stone.color.set(p.stone);
        if (matByName.mat_ssk_core) matByName.mat_ssk_core.color.set(p.core);
        if (matByName.mat_ssk_bronze) matByName.mat_ssk_bronze.color.set(p.bronze);
        if (matByName.mat_ssk_iron) matByName.mat_ssk_iron.color.set(p.iron);
        if (matByName.mat_ssk_grip) matByName.mat_ssk_grip.color.set(p.grip);
        if (matByName.mat_ssk_ribbon) matByName.mat_ssk_ribbon.color.set(p.ribbon);
        if (matByName.mat_ssk_gem) {
            matByName.mat_ssk_gem.color.set(g);
            setDayEmissive(matByName.mat_ssk_gem, g, 0.35);
            setNightEmissive(matByName.mat_ssk_gem, g, 1.45);
        }
    });

    // 1. Central Wrapped Grip (centered strictly at y = 0)
    const gripProfile = [
        [0, -L.gripHalf - 0.014 * S],
        [L.rGrip * 1.15, -L.gripHalf - 0.014 * S],
        [L.rGrip * 1.05, -L.gripHalf * 0.72],
        [L.rGrip * 0.94, -L.gripHalf * 0.32],
        [L.rGrip * 1.08, 0],
        [L.rGrip * 0.94, L.gripHalf * 0.32],
        [L.rGrip * 1.05, L.gripHalf * 0.72],
        [L.rGrip * 1.15, L.gripHalf + 0.014 * S],
        [0, L.gripHalf + 0.014 * S]
    ];
    const gripCoreGeo = makeLatheProfile(gripProfile, 14);
    animGroup.add(markNamedPart(makeMesh('grip_core', gripCoreGeo, matGrip)));
    gripCoreGeo.dispose();

    const wrapGeo = wrapRibbonOnSurface(
        (y) => L.rGrip * (0.98 + 0.08 * Math.cos((y / L.gripHalf) * Math.PI)),
        -L.gripHalf * 0.82, L.gripHalf * 0.82,
        { turns: 6.5, samples: 44, thickness: 0.0055 * S, width: 0.018 * S, embed: 0.0015 * S, profile: 'strap' }
    );
    animGroup.add(makeMesh('grip_leather_wrap', wrapGeo, matGrip));
    wrapGeo.dispose();

    const centerBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.016 * S], [L.rGrip * 1.24, -0.016 * S], [L.rGrip * 1.36, -0.007 * S],
        [L.rGrip * 1.36, 0.007 * S], [L.rGrip * 1.24, 0.016 * S], [0, 0.016 * S]
    ], 12), 0.12);
    animGroup.add(makeMesh('grip_center_band', centerBandGeo, matIron));
    centerBandGeo.dispose();

    const ferruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.022 * S], [L.rGrip * 1.34, -0.022 * S], [L.rGrip * 1.56, 0],
        [L.rGrip * 1.48, 0.022 * S], [0, 0.022 * S]
    ], 12), 0.14);
    for (const sy of [1, -1]) {
        const fer = makeMesh(`grip_ferrule_${sy > 0 ? 'top' : 'bot'}`, ferruleGeo, matBronze);
        fer.position.set(0, sy * (L.gripHalf - 0.002 * S), 0);
        if (sy < 0) fer.rotation.z = Math.PI;
        animGroup.add(fer);
    }
    ferruleGeo.dispose();

    // 2. Twin Sculpted Crossguards & Ricasso Blocks
    const hw = L.guardW * 0.5;
    const guardPts = [
        [-hw, 0.022 * S], [-hw * 0.68, -0.026 * S], [0, -0.042 * S],
        [hw * 0.68, -0.026 * S], [hw, 0.022 * S], [hw * 0.88, 0.052 * S],
        [hw * 0.34, 0.036 * S], [0, 0.056 * S], [-hw * 0.34, 0.036 * S], [-hw * 0.88, 0.052 * S]
    ];
    const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(guardPts, L.guardThickX, 0.011 * S, {
        axis: 'x', cornerRadius: 0.011 * S, bevelSegments: 2
    }), 0.14);
    const ricassoGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        L.guardThickX * 0.84, 0.105 * S, L.bladeWBase * 1.12, 0.013 * S, 2, 2.5
    ), 0.12);
    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        L.guardThickX * 0.72, 0.046 * S, 0.044 * S, 0.011 * S, 2, 2.5
    ), 0.12);
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

    let ricassoTop = null;
    for (const sy of [1, -1]) {
        const tagY = sy > 0 ? 'top' : 'bot';
        const gMesh = markNamedPart(makeMesh(`crossguard_${tagY}`, guardGeo, matBronze));
        gMesh.position.set(0, sy * L.guardY, 0);
        if (sy < 0) gMesh.rotation.z = Math.PI;
        animGroup.add(gMesh);

        const ric = markNamedPart(makeMesh(`ricasso_${tagY}`, ricassoGeo, matCore));
        ric.position.set(0, sy * (L.guardY + 0.068 * S), 0);
        animGroup.add(ric);
        if (sy > 0) ricassoTop = ric;

        for (const sz of [-1, 1]) {
            const cap = makeMesh(`guard_cap_${tagY}_${sz > 0 ? 'f' : 'b'}`, capGeo, matIron);
            cap.position.set(0, sy * (L.guardY + 0.026 * S), sz * (hw - 0.010 * S));
            animGroup.add(cap);
            for (const sx of [-1, 1]) {
                const riv = makeMesh(`guard_rivet_${tagY}_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matIron);
                riv.position.set(sx * (L.guardThickX * 0.48), sy * (L.guardY + 0.008 * S), sz * (hw * 0.56));
                animGroup.add(riv);
            }
        }
    }
    guardGeo.dispose();
    ricassoGeo.dispose();
    capGeo.dispose();
    rivetGeo.dispose();

    // 3. Carved Stone Rune Medallions (Both +X and -X Ricasso Faces)
    const runeMat = makeCanvasDecal('mat_ssk_rune_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = pal.core;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = pal.bronze;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.41, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.lineCap = 'round';
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.18);
        ctx2d.lineTo(w * 0.5, h * 0.82);
        ctx2d.moveTo(w * 0.30, h * 0.36);
        ctx2d.lineTo(w * 0.5, h * 0.22);
        ctx2d.lineTo(w * 0.70, h * 0.36);
        ctx2d.moveTo(w * 0.34, h * 0.62);
        ctx2d.lineTo(w * 0.66, h * 0.62);
        ctx2d.stroke();
    }, {
        width: 256, height: 256, clipCircle: true, roughness: 0.38, metalness: 0.18,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.95 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });
    if (ricassoTop) {
        mountSurfaceDecal('ricasso_rune_l', ricassoTop, runeMat, [0.072 * S, 0.072 * S], {
            face: '+x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
        });
        mountSurfaceDecal('ricasso_rune_r', ricassoTop, runeMat, [0.072 * S, 0.072 * S], {
            face: '-x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
        });
    }

    // 4. Imbued Energy Core Crystal on Upper Crossguard
    const bezelGeo = new THREE.TorusGeometry(L.rCore * 1.18, 0.009 * S, 8, 16);
    const bezelMesh = makeMesh('core_bezel_ring', bezelGeo, matIron);
    bezelMesh.position.set(0, L.guardY + 0.006 * S, 0);
    bezelMesh.rotation.y = Math.PI * 0.5;
    animGroup.add(bezelMesh);
    bezelGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.guardY + 0.006 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)), 0.16);
    corePivot.add(makeMesh('stonesword_core_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    // 5. Dual Faceted Stone Blades (+Y Primary & -Y Secondary) + Key-Bit Ward Teeth
    const buildStoneBladeSide = (sideTag, dirY, bladeLen) => {
        const bladeGeo = bakeConvexEdgeHighlight(
            makeDiamondBlade(bladeLen, L.bladeWBase, L.bladeWShoulder, L.bladeThickX, 0.24),
            0.15
        );
        const bladeMesh = markNamedPart(makeMesh(`stone_blade_${sideTag}`, bladeGeo, matStone));
        bladeMesh.position.set(0, dirY * L.bladeStartY, 0);
        if (dirY < 0) bladeMesh.rotation.x = Math.PI;
        animGroup.add(bladeMesh);
        bladeGeo.dispose();

        const fullerLen = bladeLen * 0.58;
        const fullerGeo = bakeConvexEdgeHighlight(makeRoundedBox(
            L.bladeThickX * 0.72, fullerLen, 0.026 * S, 0.006 * S, 2, 2.4
        ), 0.10);
        const fuller = makeMesh(`blade_fuller_${sideTag}`, fullerGeo, matCore);
        fuller.position.set(0, dirY * (L.bladeStartY + fullerLen * 0.5 + 0.02 * S), 0);
        animGroup.add(fuller);
        fullerGeo.dispose();

        if (roleProfile.enableEnergyCore || nightMode) {
            const runeBarGeo = makeRoundedBox(
                L.bladeThickX * 0.80, fullerLen * 0.68, 0.010 * S, 0.003 * S, 2, 2.3
            );
            const runeBar = makeMesh(`blade_rune_vein_${sideTag}`, runeBarGeo, matGem, false);
            runeBar.position.set(0, dirY * (L.bladeStartY + fullerLen * 0.5 + 0.02 * S), 0);
            animGroup.add(runeBar);
            runeBarGeo.dispose();
        }

        // Bronze key-ward collar near blade midpoint
        const collarY = dirY * (L.bladeStartY + bladeLen * 0.34);
        const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(
            L.bladeThickX * 1.18, 0.032 * S, L.bladeWShoulder * 1.08, 0.008 * S, 2, 2.5
        ), 0.14);
        const collar = makeMesh(`blade_key_collar_${sideTag}`, collarGeo, matBronze);
        collar.position.set(0, collarY, 0);
        animGroup.add(collar);
        collarGeo.dispose();

        // Asymmetric sculpted stone key-bit teeth (top blade teeth +Z, bottom blade teeth -Z)
        const dirZ = dirY;
        const tooth1Pts = [
            [0, -0.026 * S], [0.072 * S, -0.022 * S], [0.072 * S, 0.022 * S],
            [0.036 * S, 0.026 * S], [0, 0.026 * S]
        ];
        const tooth2Pts = [
            [0, -0.022 * S], [0.056 * S, -0.018 * S], [0.056 * S, 0.018 * S], [0, 0.022 * S]
        ];
        const t1Geo = bakeConvexEdgeHighlight(makeBeveledExtrude(tooth1Pts, L.bladeThickX * 0.66, 0.007 * S, {
            axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2
        }), 0.14);
        const t2Geo = bakeConvexEdgeHighlight(makeBeveledExtrude(tooth2Pts, L.bladeThickX * 0.66, 0.007 * S, {
            axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2
        }), 0.14);

        const t1 = markNamedPart(makeMesh(`key_tooth_${sideTag}_primary`, t1Geo, matStone));
        t1.position.set(0, dirY * (L.bladeStartY + bladeLen * 0.56), dirZ * (L.bladeWShoulder * 0.34));
        if (dirZ < 0) t1.rotation.y = Math.PI;
        animGroup.add(t1);

        const t2 = makeMesh(`key_tooth_${sideTag}_secondary`, t2Geo, matStone);
        t2.position.set(0, dirY * (L.bladeStartY + bladeLen * 0.70), dirZ * (L.bladeWShoulder * 0.30));
        if (dirZ < 0) t2.rotation.y = Math.PI;
        animGroup.add(t2);

        const counterLug = makeMesh(`key_counter_lug_${sideTag}`, t2Geo, matBronze);
        counterLug.position.set(0, dirY * (L.bladeStartY + bladeLen * 0.62), -dirZ * (L.bladeWShoulder * 0.30));
        counterLug.scale.set(0.92, 0.78, 0.62);
        if (dirZ > 0) counterLug.rotation.y = Math.PI;
        animGroup.add(counterLug);

        t1Geo.dispose();
        t2Geo.dispose();
    };

    buildStoneBladeSide('top', 1, L.bladeLenTop);
    buildStoneBladeSide('bot', -1, L.bladeLenBot);

    // 6. Optional Ornate Key-Bow Guard Arches & Skinned Seal Ribbon (Structure Knob)
    if (L.hasKeyBowArch) {
        for (const sz of [1, -1]) {
            const bowPts = [
                [0, L.guardY + 0.008 * S, sz * (hw * 0.72)],
                [0, L.guardY * 0.58, sz * (hw * 1.02)],
                [0, 0, sz * (hw * 1.08)],
                [0, -L.guardY * 0.58, sz * (hw * 1.02)],
                [0, -L.guardY - 0.008 * S, sz * (hw * 0.72)]
            ];
            const bowGeo = bakeConvexEdgeHighlight(makeTaperedTube(
                bowPts, [L.rBowTube, L.rBowTube * 1.25, L.rBowTube * 1.45, L.rBowTube * 1.25, L.rBowTube],
                18, 10, { profile: 'd_trim', normalHint: [0, 0, sz] }
            ), 0.14);
            animGroup.add(markNamedPart(makeMesh(`key_bow_arch_${sz > 0 ? 'f' : 'b'}`, bowGeo, matBronze)));
            bowGeo.dispose();

            const bossGeo = bakeConvexEdgeHighlight(makeRoundedBox(
                L.rBowTube * 2.4, 0.044 * S, 0.036 * S, 0.009 * S, 2, 2.4
            ), 0.12);
            const boss = makeMesh(`key_bow_boss_${sz > 0 ? 'f' : 'b'}`, bossGeo, matStone);
            boss.position.set(0, 0, sz * (hw * 1.08));
            animGroup.add(boss);
            bossGeo.dispose();
        }

        const ringGeo = new THREE.TorusGeometry(0.020 * S, 0.0055 * S, 6, 12);
        const sealRing = makeMesh('seal_ribbon_ring', ringGeo, matIron);
        sealRing.position.set(0, -L.guardY - 0.028 * S, -hw * 0.76);
        animGroup.add(sealRing);
        ringGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, -L.guardY - 0.034 * S, -hw * 0.76], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const sealRibbon = makeSkinnedTube('seal_cloth_ribbon', [
            [0, 0, 0], [0.008 * S, -0.065 * S, -0.014 * S], [0.014 * S, -0.135 * S, -0.022 * S]
        ], [0.015 * S, 0.022 * S, 0.008 * S], matRibbon, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.22
        });
        for (const b of sealRibbon.bones) {
            registerJoint(b, {
                role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
                limitsDeg: { x: [-35, 35], z: [-35, 35] }
            });
        }
    }

    // 7. Standard Sockets & Physics Collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, -L.gripHalf * 0.62, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, L.bladeStartY + L.bladeLenTop, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_stonesword_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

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