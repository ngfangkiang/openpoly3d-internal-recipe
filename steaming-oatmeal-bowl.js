// Asset: steaming_oatmeal_bowl | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup | RigClass: handheld_showcase | Shading: hybrid

export const meta = {
    id: 'steaming_oatmeal_bowl',
    name: 'Steaming Oatmeal Bowl',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.22, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_food'],
    sceneTags: ['food', 'bowl', 'oatmeal', 'breakfast', 'cozy', 'steam', 'vfx', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'rare', options: ['common', 'rare', 'epic'] },
        bowlColor: { type: 'color', group: 'style', default: '' },
        oatFillRatio: { type: 'number', group: 'proportion', default: 0.78, min: 0.60, max: 0.90, step: 0.05 },
        hasSpoon: { type: 'boolean', group: 'structure', default: true },
        steamIntensity: { type: 'number', group: 'structure', default: 1.0, min: 0.0, max: 1.5, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Cozy Morning Oats', values: { rarity: 'rare', bowlColor: '', oatFillRatio: 0.78, hasSpoon: true, steamIntensity: 1.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Quick Little Cup', values: { rarity: 'common', bowlColor: '#56A846', oatFillRatio: 0.65, hasSpoon: false, steamIntensity: 0.5, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Grand Forest Feast', values: { rarity: 'epic', bowlColor: '#2F6FD6', oatFillRatio: 0.88, hasSpoon: true, steamIntensity: 1.3, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Luminous Moonlight Oats', values: { rarity: 'epic', bowlColor: '', oatFillRatio: 0.80, hasSpoon: true, steamIntensity: 1.5, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Simple Wooden porridge', values: { rarity: 'common', bowlColor: '#9C6B3F', oatFillRatio: 0.70, hasSpoon: true, steamIntensity: 0.0, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['wooden_dining_table', 'cozy_ceramic_mug', 'golden_elixir_flask', 'cozy_interior_fireplace'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
        bakeConvexEdgeHighlight, registerMaterialEffect, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset,
        makeVfxAlphaGradient, makeVolumetricShellPair, mountPivotAtLocal, makeFaceted
    } = K;

    const rarity = pick(options.rarity, ['common', 'rare', 'epic'], 'rare');
    const bowlColor = typeof options.bowlColor === 'string' ? options.bowlColor.trim() : '';
    const oatFillRatio = clamp(options.oatFillRatio, 0.60, 0.90, 0.78);
    const hasSpoon = options.hasSpoon !== undefined ? Boolean(options.hasSpoon) : true;
    const steamIntensity = clamp(options.steamIntensity, 0.0, 1.5, 1.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rarity, bowlColor, oatFillRatio, hasSpoon, steamIntensity, nightMode, scale: S });

    const PALETTES = {
        common: { bowl: '#EEF5FB', oat: '#FFF6E5', berry: '#C93B4B', rim: '#B8C4D0' },
        rare: { bowl: '#FFF6E5', oat: '#FFF6E5', berry: '#2F6FD6', rim: '#D4A24C' },
        epic: { bowl: '#F4C6A8', oat: '#EEF5FB', berry: '#FF3B6B', rim: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.rare;
    const bHex = resolveHex(bowlColor, pal.bowl);

    // Dimensi bersesuaian dengan Amiibo/Vinyl Chibi
    const L = strictLayout({
        S,
        bowlR: 0.18 * S,
        bowlH: 0.11 * S,
        oatH: 0.09 * S,
        rimT: 0.012 * S
    });

    // Master Materials
    const matBowl = makeMat('mat_oat_bowl', 'primary_surface', { color: bHex, roughness: 0.18, metalness: 0.04 });
    const matBowlRim = makeMat('mat_oat_bowl_rim', 'metal_hardware', { color: pal.rim, roughness: 0.28, metalness: 0.58, hdrMetalness: 0.90 });
    const matOat = makeMat('mat_oat_porridge', 'organic_skin', { color: pal.oat, roughness: 0.86, metalness: 0.0, microKind: 'hide_wrinkle' });
    const matBerry = makeMat('mat_oat_berry', 'primary_surface', { color: pal.berry, roughness: 0.22, metalness: 0.02 });
    const matSpoon = makeMat('mat_oat_spoon', 'metal_hardware', { color: '#B8C4D0', roughness: 0.22, metalness: 0.58, hdrMetalness: 0.90 });
    const matSpoonHandle = makeMat('mat_oat_spoon_wood', 'wood_natural', { color: '#9C6B3F', roughness: 0.75, metalness: 0.01 });

    // Steam VFX Materials
    const texSteam = makeVfxAlphaGradient('stylized_steam', { size: 128, wrap: 'repeat', steps: 4, colorRamp: ['#FFFFFF', '#EEF5FB', '#8FD3F4', '#525964'] });
    const matSteam = makeMat('mat_oat_steam', 'emissive_core', {
        color: '#FFFFFF', map: texSteam, alphaTest: 0.32, side: THREE.DoubleSide,
        roughness: 0.40, metalness: 0.0, transparent: true, opacity: 0.65 * (steamIntensity > 0 ? 1.0 : 0.0),
        emissive: nightMode ? '#00E5FF' : '#FFF6E5', emissiveIntensity: nightMode ? 1.40 : 0.60,
        dayEmissive: '#FFF6E5', dayEmissiveIntensity: 0.60, nightEmissive: '#00E5FF', nightEmissiveIntensity: 1.40, nightUseAccent: true
    });

    if (steamIntensity > 0) {
        registerMaterialEffect(matSteam, { scrollUV: [0, -0.65 * steamIntensity], pulseHz: 1.2, pulseAmpRange: [0.80, 1.20] });
    }

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.rare;
        const g = rHex(applied.bowlColor, p.bowl);
        if (matByName.mat_oat_bowl) matByName.mat_oat_bowl.color.set(g);
        if (matByName.mat_oat_bowl_rim) matByName.mat_oat_bowl_rim.color.set(p.rim);
        if (matByName.mat_oat_berry) matByName.mat_oat_berry.color.set(p.berry);
        if (matByName.mat_oat_steam) {
            const steamGlow = applied.nightMode ? '#00E5FF' : '#FFF6E5';
            setDayEmissive(matByName.mat_oat_steam, '#FFF6E5', 0.60);
            setNightEmissive(matByName.mat_oat_steam, '#00E5FF', 1.40);
        }
    });

    // 1. Mangkuk Seramik (Cute Chibi Silhouette)
    const bowlGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.bowlR * 0.45, 0], [L.bowlR * 0.50, 0.015 * S], [L.bowlR * 0.46, 0.015 * S],
        [L.bowlR * 0.55, 0.02 * S], [L.bowlR * 0.96, L.bowlH * 0.62], [L.bowlR, L.bowlH],
        [L.bowlR - L.rimT, L.bowlH], [L.bowlR - L.rimT * 1.5, L.bowlH - L.rimT], [0, L.bowlH - L.rimT * 2.2]
    ], 20));
    animGroup.add(markNamedPart(makeMesh('oatmeal_bowl_exterior', bowlGeo, matBowl)));
    bowlGeo.dispose();

    // Rerambut Rim Emas/Perak Mangkuk
    const rimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.bowlR - L.rimT * 1.05, L.bowlH - 0.002 * S], [L.bowlR + 0.002 * S, L.bowlH - 0.002 * S],
        [L.bowlR + 0.002 * S, L.bowlH + 0.008 * S], [L.bowlR - L.rimT * 1.05, L.bowlH + 0.008 * S]
    ], 20));
    animGroup.add(makeMesh('oatmeal_bowl_rim', rimGeo, matBowlRim));
    rimGeo.dispose();

    // Pemegang Mangkuk (Cute Ear Handles Asymmetric)
    const handleRightPts = [];
    for (let i = 0; i <= 6; i++) {
        const rad = (i / 6) * Math.PI - Math.PI * 0.5;
        const hY = L.bowlH * 0.58 + Math.sin(rad) * 0.028 * S;
        const hX = L.bowlR * 0.94 + Math.cos(rad) * 0.038 * S;
        handleRightPts.push([hX, hY, 0]);
    }
    const handleGeo = makeTaperedTube(handleRightPts, 0.012 * S, 8, 6, { profile: 'strap' });
    const rightHandle = makeMesh('oatmeal_bowl_handle_r', handleGeo, matBowl);
    animGroup.add(rightHandle);
    
    const leftHandle = rightHandle.clone();
    leftHandle.name = 'oatmeal_bowl_handle_l';
    leftHandle.scale.x = -1;
    animGroup.add(leftHandle);
    handleGeo.dispose();

    // 2. Bubur Porridge
    const oatFillY = L.bowlH * oatFillRatio;
    const oatSurfaceR = L.bowlR * 0.92;
    const oatGeo = makeLatheProfile([
        [0, oatFillY], [oatSurfaceR * 0.40, oatFillY], [oatSurfaceR * 0.68, oatFillY - 0.004 * S],
        [oatSurfaceR * 0.95, oatFillY - 0.012 * S], [oatSurfaceR * 0.95, L.bowlH * 0.35], [0, L.bowlH * 0.35]
    ], 16);
    animGroup.add(markNamedPart(makeMesh('oatmeal_porridge_surface', oatGeo, matOat)));
    oatGeo.dispose();

    // 3. Topping (Buah Beri / Strawberi / Pisang secara Chibi & Asimetrik)
    const berryGeo = makeFaceted(new THREE.IcosahedronGeometry(0.018 * S, 1));
    for (const [bi, bx, bz, bs] of [
        [1, 0.04 * S, 0.05 * S, 1.0],
        [2, -0.05 * S, 0.03 * S, 0.82],
        [3, 0.01 * S, 0.08 * S, 0.65],
        [4, 0.06 * S, -0.01 * S, 0.90]
    ]) {
        const berry = makeMesh(`oat_berry_topping_${bi}`, berryGeo, matBerry);
        berry.position.set(bx, oatFillY + 0.008 * S, bz);
        berry.rotation.set(0.12 * bi, 0.34 * bi, -0.08 * bi);
        animGroup.add(berry);
    }
    berryGeo.dispose();

    // Hirisan Pisang (Banana Slices)
    const bananaGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.032 * S, 0], [0.032 * S, 0.008 * S], [0, 0.008 * S]
    ], 10));
    for (let i = 0; i < 2; i++) {
        const slice = makeMesh(`oat_banana_slice_${i + 1}`, bananaGeo, matOat);
        slice.position.set(-0.06 * S, oatFillY, -0.04 * S + i * 0.04 * S);
        slice.rotation.set(0.15, 0.45 + i * 0.35, 0.12);
        animGroup.add(slice);
    }
    bananaGeo.dispose();

    // 4. Sudu Chibi (Cute Spoon)
    if (hasSpoon) {
        const spoonSpoonPivot = mountPivotAtLocal('spoon_pivot', animGroup, [0.08 * S, oatFillY - 0.01 * S, -0.06 * S], {
            role: 'handheld_showcase', order: 'XYZ', axes: ['x', 'y']
        });
        
        // Kepala Sudu
        const spoonHeadGeo = makeFaceted(new THREE.SphereGeometry(0.024 * S, 12, 8));
        spoonHeadGeo.scale(1.5, 0.5, 1.0); // Jadikan sudu leper
        const spoonHead = makeMesh('oat_spoon_head', spoonHeadGeo, matSpoon);
        spoonHead.position.set(0, 0.004 * S, 0);
        spoonHead.rotation.set(-0.25, -0.45, 0);
        spoonSpoonPivot.add(spoonHead);
        spoonHeadGeo.dispose();

        // Batang Pemegang Sudu
        const spoonHandlePts = [
            [0, 0.004 * S, 0],
            [0.06 * S, 0.05 * S, -0.06 * S],
            [0.11 * S, 0.09 * S, -0.11 * S]
        ];
        const spoonHandleGeo = makeTaperedTube(spoonHandlePts, 0.008 * S, 8, 6, { profile: 'round' });
        const spoonHandle = makeMesh('oat_spoon_handle', spoonHandleGeo, matSpoonHandle);
        spoonSpoonPivot.add(spoonHandle);
        spoonHandleGeo.dispose();
    }

    // 5. Kepulan Wap / Steam VFX (VFX Signifier Volumetric Method)
    if (steamIntensity > 0) {
        const steamPivot = mountPivotAtLocal('steam_vfx_pivot', animGroup, [0, oatFillY + 0.02 * S, 0], {
            role: 'vfx_bobber', kind: 'prismatic_slide', axes: ['y'], limitsMeters: { y: [-0.02, 0.02] },
            idleMotion: { spinRpm: 5 * steamIntensity, spinAxis: 'y', bobAmpMeters: 0.02 * steamIntensity, bobHz: 0.65 }
        });

        // 3 Helai Jalur Wap Menggunakan Flat/Conformed Strip Geometries
        const steamStripPts1 = [
            [0, 0, 0],
            [0.015 * S, 0.08 * S, 0.01 * S],
            [-0.012 * S, 0.16 * S, -0.015 * S],
            [0.02 * S, 0.25 * S, 0.02 * S]
        ];
        const steamStripGeo1 = makeTaperedTube(steamStripPts1, 0.022 * S, 6, 4, { profile: 'strap' });
        const steamMesh1 = makeMesh('oat_steam_helix_1', steamStripGeo1, matSteam, false);
        steamMesh1.userData.allowFloat = true;
        steamPivot.add(steamMesh1);
        steamStripGeo1.dispose();

        const steamStripPts2 = [
            [-0.03 * S, 0.01 * S, 0.02 * S],
            [-0.01 * S, 0.09 * S, -0.02 * S],
            [0.03 * S, 0.18 * S, 0.01 * S],
            [-0.02 * S, 0.28 * S, -0.03 * S]
        ];
        const steamStripGeo2 = makeTaperedTube(steamStripPts2, 0.018 * S, 6, 4, { profile: 'strap' });
        const steamMesh2 = makeMesh('oat_steam_helix_2', steamStripGeo2, matSteam, false);
        steamMesh2.userData.allowFloat = true;
        steamPivot.add(steamMesh2);
        steamStripGeo2.dispose();
    }

    // Sockets dan Pembungkus Collider Fizikal
    addSocket('food_spit', animGroup, [0, oatFillY, 0], [0, 0, 0], { accepts: ['garnish_vfx'] });
    addAutoCollider(animGroup, { name: 'col_bowl_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}