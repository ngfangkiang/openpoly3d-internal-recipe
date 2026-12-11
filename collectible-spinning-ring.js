// Asset: collectible_spinning_ring | Pack: powerup_pickup_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (powerup_relic) | Rig: handheld_showcase (ring_1_pivot + core_pivot + ring_2_pivot)
// Palette: 60% Brushed Gold/Silver/Rose | 30% Matte Stone & Satin Enamel | 10% Faceted Gem & Emissive Core

export const meta = {
    id: 'collectible_spinning_ring',
    name: 'Collectible Spinning Ring',
    pack: 'powerup_pickup_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.30, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'score_ring', 'spinning_powerup'],
    sceneTags: ['ring', 'collectible', 'powerup', 'pickup', 'spinning', 'coin', 'arcade', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        ringThickness: { type: 'number', group: 'proportion', default: 1.0, min: 0.78, max: 1.25, step: 0.05 },
        hasCrownCrest: { type: 'boolean', group: 'structure', default: true },
        hasOrbitHalo: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Golden Hero Ring',
            values: { rarity: 'legendary', accentColor: '', ringThickness: 1.0, hasCrownCrest: true, hasOrbitHalo: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Classic Arcade Ring',
            values: { rarity: 'rare', accentColor: '', ringThickness: 0.80, hasCrownCrest: false, hasOrbitHalo: false, nightMode: false, scale: 0.82 }
        },
        grand_max: {
            label: 'Grand Sovereign Ring',
            values: { rarity: 'legendary', accentColor: '', ringThickness: 1.20, hasCrownCrest: true, hasOrbitHalo: true, nightMode: false, scale: 1.22 }
        },
        night_or_state: {
            label: 'Neon Pulse Ring',
            values: { rarity: 'epic', accentColor: '#00E5FF', ringThickness: 1.05, hasCrownCrest: true, hasOrbitHalo: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Orbiting Relic Ring',
            values: { rarity: 'epic', accentColor: '#FF3B6B', ringThickness: 0.90, hasCrownCrest: false, hasOrbitHalo: true, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['powerup_star_badge', 'turbo_speed_crystal', 'arcade_extra_life_heart', 'floating_shield_orb'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, lodSeg, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
        makeBeveledExtrude, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, mountPivotAtLocal, makeOffsetGroup,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const ringThickness = clamp(options.ringThickness, 0.78, 1.25, 1.0);
    const hasCrownCrest = options.hasCrownCrest !== undefined ? Boolean(options.hasCrownCrest) : true;
    const hasOrbitHalo = options.hasOrbitHalo !== undefined ? Boolean(options.hasOrbitHalo) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, ringThickness, hasCrownCrest, hasOrbitHalo, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        rarity
    });

    const PALETTES = {
        rare: { ring: '#B8C4D0', enamel: '#2F6FD6', hardware: '#4A5568', gem: '#38BDF8', core: '#00E5FF' },
        epic: { ring: '#D9A7EB', enamel: '#5B3A8C', hardware: '#4C3B63', gem: '#C084FC', core: '#D946EF' },
        legendary: { ring: '#F2BC46', enamel: '#B84B28', hardware: '#8A5B22', gem: '#FF5E7E', core: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const coreHex = resolveHex(accentColor, pal.core);
    const gemHex = resolveHex(accentColor, pal.gem);

    const rRingMajor = 0.168 * S;
    const rTube = 0.032 * S * ringThickness;
    const rRingOuterMax = rRingMajor + rTube * 1.32 + (hasCrownCrest ? 0.048 * S : 0.012 * S);

    const L = strictLayout({
        S,
        ringThickness,
        rPlinth: 0.148 * S,
        plinthH: 0.044 * S,
        rEmitter: 0.092 * S,
        rRingMajor,
        rTube,
        rRingOuterMax,
        ringCenterY: 0.295 * S,
        rCoreCrystal: 0.046 * S,
        rOrbitHalo: rRingOuterMax + 0.038 * S
    });

    const matStone = makeMat('mat_plinth_stone', 'stone_mineral', {
        color: '#464D59', roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matRingGold = makeMat('mat_ring_gold', 'primary_surface', {
        color: pal.ring, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92, aoAxis: 'uniform'
    });
    const matEnamel = makeMat('mat_ring_enamel', 'secondary_trim', {
        color: pal.enamel, roughness: 0.46, metalness: 0.08, aoAxis: 'uniform'
    });
    const matHardware = makeMat('mat_ring_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.88, aoAxis: 'uniform'
    });
    const matGem = makeMat('mat_ring_gem', 'glass_clear', {
        color: gemHex, roughness: 0.10, metalness: 0.18, clearcoat: 0.85, aoAxis: 'uniform'
    });
    const matCore = makeMat('mat_ring_core', 'emissive_core', {
        color: coreHex, roughness: 0.14, metalness: 0.06, aoAxis: 'uniform',
        emissive: coreHex, emissiveIntensity: nightMode ? 1.55 : 0.45,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.45,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matEmblemDecal = makeCanvasDecal('mat_emitter_emblem', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#FFF6E5';
        ctx.lineWidth = w * 0.035;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.41, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = coreHex;
        ctx.lineWidth = w * 0.024;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.30, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        for (let i = 0; i < 8; i++) {
            const a = (i * Math.PI) / 4;
            const rad = i % 2 === 0 ? w * 0.24 : w * 0.10;
            const px = cx + Math.cos(a) * rad;
            const py = cy + Math.sin(a) * rad;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fill();
    }, {
        size: 256, clipCircle: true, transparent: true, roughness: 0.22, metalness: 0.05,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.25 : 0.30,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.30,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const cHex = rHex(applied.accentColor, p.core);
        const gHex = rHex(applied.accentColor, p.gem);
        if (matByName.mat_ring_gold) matByName.mat_ring_gold.color.set(p.ring);
        if (matByName.mat_ring_enamel) matByName.mat_ring_enamel.color.set(p.enamel);
        if (matByName.mat_ring_hardware) matByName.mat_ring_hardware.color.set(p.hardware);
        if (matByName.mat_ring_gem) matByName.mat_ring_gem.color.set(gHex);
        if (matByName.mat_ring_core) {
            matByName.mat_ring_core.color.set(cHex);
            setDayEmissive(matByName.mat_ring_core, cHex, 0.45);
            setNightEmissive(matByName.mat_ring_core, cHex, 1.55);
        }
        if (matByName.mat_emitter_emblem) {
            setDayEmissive(matByName.mat_emitter_emblem, cHex, 0.30);
            setNightEmissive(matByName.mat_emitter_emblem, cHex, 1.25);
        }
    });

    const markFloat = (mesh) => {
        mesh.userData.allowFloat = true;
        return mesh;
    };

    // ---- 1. Grounded Magnetic Emitter Plinth (y = 0) ----
    const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rPlinth * 0.96, 0],
        [L.rPlinth, L.plinthH * 0.25],
        [L.rPlinth * 0.90, L.plinthH * 0.85],
        [L.rPlinth * 0.82, L.plinthH],
        [L.rEmitter * 1.06, L.plinthH],
        [L.rEmitter * 0.98, L.plinthH * 0.56],
        [0, L.plinthH * 0.56]
    ], lodSeg(20, 12)));
    animGroup.add(markNamedPart(makeMesh('plinth_stone_pad', plinthGeo, matStone)));
    plinthGeo.dispose();

    const plinthTrimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rPlinth * 0.86, L.plinthH * 0.32],
        [L.rPlinth * 1.04, L.plinthH * 0.38],
        [L.rPlinth * 1.02, L.plinthH * 0.68],
        [L.rPlinth * 0.84, L.plinthH * 0.72]
    ], lodSeg(20, 12)));
    animGroup.add(makeMesh('plinth_brass_trim', plinthTrimGeo, matRingGold));
    plinthTrimGeo.dispose();

    const dishGeo = makeLatheProfile([
        [0, L.plinthH * 0.54],
        [L.rEmitter * 1.02, L.plinthH * 0.54],
        [L.rEmitter * 1.06, L.plinthH * 0.94],
        [L.rEmitter * 0.92, L.plinthH * 0.94],
        [L.rEmitter * 0.88, L.plinthH * 0.64],
        [0, L.plinthH * 0.64]
    ], lodSeg(18, 12));
    animGroup.add(makeMesh('plinth_recessed_dish', dishGeo, matHardware));
    dishGeo.dispose();

    const emitterCoreGeo = makeLatheProfile([
        [0, L.plinthH * 0.62],
        [L.rEmitter * 0.86, L.plinthH * 0.62],
        [L.rEmitter * 0.82, L.plinthH * 0.80],
        [0, L.plinthH * 0.80]
    ], lodSeg(18, 12));
    const emitterCoreMesh = markNamedPart(makeMesh('plinth_emitter_core', emitterCoreGeo, matCore, false));
    animGroup.add(emitterCoreMesh);
    emitterCoreGeo.dispose();

    mountSurfaceDecal('plinth_emblem_decal', emitterCoreMesh, matEmblemDecal, [L.rEmitter * 1.48, L.rEmitter * 1.48], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });

    const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.026 * S, 0.040 * S, 0.008 * S, 2, 2.3));
    for (let i = 0; i < 4; i++) {
        const ang = (i * 0.5 + 0.25) * Math.PI;
        const foot = makeMesh(`plinth_foot_${i + 1}`, footGeo, matHardware);
        foot.position.set(Math.cos(ang) * L.rPlinth * 0.88, 0.013 * S, Math.sin(ang) * L.rPlinth * 0.88);
        foot.rotation.y = -ang + Math.PI * 0.5;
        animGroup.add(foot);
    }
    footGeo.dispose();

    // ---- 2. Primary Spinning Collectible Ring (ring_1_pivot) ----
    const ring1Pivot = mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.ringCenterY, 0], {
        role: 'vfx_spinner',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 36, spinAxis: 'y', bobAmpMeters: 0.025, bobHz: 0.9 }
    });

    const loopPts = (radius, count) => {
        const pts = [];
        for (let i = 0; i < count; i++) {
            const a = (i / count) * Math.PI * 2;
            pts.push([Math.cos(a) * radius, Math.sin(a) * radius, 0]);
        }
        return pts;
    };

    const hoopSeg = lodSeg(36, 20);
    const hoopGeo = bakeConvexEdgeHighlight(makeTaperedTube(
        loopPts(L.rRingMajor, 24),
        L.rTube,
        hoopSeg,
        lodSeg(12, 8),
        { closed: true, profile: 'd_trim', aspect: 1.22, ridge: 0.30, normalHint: [0, 0, 1] }
    ));
    ring1Pivot.add(markNamedPart(markFloat(makeMesh('collectible_hoop_main', hoopGeo, matRingGold))));
    hoopGeo.dispose();

    const innerLinerGeo = makeTaperedTube(
        loopPts(L.rRingMajor - L.rTube * 0.72, 24),
        L.rTube * 0.42,
        hoopSeg,
        lodSeg(8, 6),
        { closed: true, profile: 'round', normalHint: [0, 0, 1] }
    );
    ring1Pivot.add(markFloat(makeMesh('collectible_hoop_inner_liner', innerLinerGeo, matEnamel)));
    innerLinerGeo.dispose();

    const outerRidgeGeo = bakeConvexEdgeHighlight(makeTaperedTube(
        loopPts(L.rRingMajor + L.rTube * 0.80, 24),
        L.rTube * 0.30,
        hoopSeg,
        lodSeg(8, 6),
        { closed: true, profile: 'rect', aspect: 0.85, normalHint: [0, 0, 1] }
    ));
    ring1Pivot.add(markFloat(makeMesh('collectible_hoop_outer_ridge', outerRidgeGeo, matHardware)));
    outerRidgeGeo.dispose();

    const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        L.rTube * 1.42,
        L.rTube * 2.55,
        L.rTube * 2.35,
        0.007 * S,
        2,
        2.35
    ));
    for (let i = 0; i < 4; i++) {
        const a = i * Math.PI * 0.5;
        const clasp = markFloat(makeMesh(`ring_cardinal_clasp_${i + 1}`, claspGeo, matHardware));
        clasp.position.set(Math.cos(a) * L.rRingMajor, Math.sin(a) * L.rRingMajor, 0);
        clasp.rotation.z = a + Math.PI * 0.5;
        ring1Pivot.add(clasp);
    }
    claspGeo.dispose();

    const studGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.017 * S * ringThickness, 0)));
    for (let i = 0; i < 4; i++) {
        const a = (i * 0.5 + 0.25) * Math.PI;
        const stud = markFloat(makeMesh(`ring_diagonal_stud_${i + 1}`, studGeo, matGem));
        stud.position.set(Math.cos(a) * (L.rRingMajor + L.rTube * 0.92), Math.sin(a) * (L.rRingMajor + L.rTube * 0.92), 0);
        stud.rotation.z = a;
        ring1Pivot.add(stud);
    }
    studGeo.dispose();

    // ---- 3. Structure Knob: Crown Crest & Wing Fins ----
    if (hasCrownCrest) {
        const crownBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(
            0.072 * S, 0.036 * S, 0.058 * S, 0.008 * S, 2, 2.3, 1.18
        ));
        const crownBezel = markNamedPart(markFloat(makeMesh('ring_crown_bezel', crownBezelGeo, matRingGold)));
        crownBezel.position.set(0, L.rRingMajor + L.rTube * 1.12, 0);
        ring1Pivot.add(crownBezel);
        crownBezelGeo.dispose();

        const crownGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.034 * S, 0)));
        crownGemGeo.scale(0.88, 1.28, 0.72);
        const crownGem = markNamedPart(markFloat(makeMesh('ring_crown_gem', crownGemGeo, matGem)));
        crownGem.position.set(0, L.rRingMajor + L.rTube * 1.12 + 0.034 * S, 0);
        ring1Pivot.add(crownGem);
        crownGemGeo.dispose();

        const wingPts = [
            [0, -0.026 * S],
            [0.056 * S, 0.010 * S],
            [0.068 * S, 0.034 * S],
            [0.022 * S, 0.024 * S],
            [0, 0.012 * S]
        ];
        const wingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(wingPts, 0.018 * S, 0.004 * S, {
            axis: 'z', bevelSegments: 2, smoothBevel: true
        }));
        for (const [sideTag, sgn] of [['l', 1], ['r', -1]]) {
            const wing = markFloat(makeMesh(`ring_wing_fin_${sideTag}`, wingGeo, matRingGold));
            wing.position.set(sgn * (L.rRingMajor + L.rTube * 0.78), 0, 0);
            if (sgn < 0) wing.rotation.y = Math.PI;
            ring1Pivot.add(wing);
        }
        wingGeo.dispose();

        const sideGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.015 * S, 0)));
        sideGemGeo.scale(1.0, 1.0, 0.55);
        let gemIdx = 1;
        for (const sgnX of [1, -1]) {
            for (const sgnZ of [1, -1]) {
                const sGem = markFloat(makeMesh(`ring_clasp_gem_${gemIdx++}`, sideGemGeo, matGem));
                sGem.position.set(sgnX * L.rRingMajor, 0, sgnZ * (L.rTube * 1.18));
                ring1Pivot.add(sGem);
            }
        }
        sideGemGeo.dispose();

        const finialGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.020 * S, 0)));
        finialGeo.scale(0.82, 1.35, 0.82);
        const finial = markFloat(makeMesh('ring_lower_finial', finialGeo, matRingGold));
        finial.position.set(0, -(L.rRingMajor + L.rTube * 1.24), 0);
        ring1Pivot.add(finial);
        finialGeo.dispose();
    }

    // ---- 4. Structure Knob: Central Energy Core & Tilted Orbit Halo ----
    if (hasOrbitHalo) {
        const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.ringCenterY, 0], {
            role: 'energy_core',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: -24, spinAxis: 'y', bobAmpMeters: 0.018, bobHz: 1.2 }
        });

        const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCoreCrystal, 0)));
        coreGeo.scale(0.85, 1.38, 0.85);
        corePivot.add(markNamedPart(markFloat(makeMesh('core_star_crystal', coreGeo, matCore, false))));
        coreGeo.dispose();

        const coreBandPts = [];
        for (let i = 0; i < 16; i++) {
            const a = (i / 16) * Math.PI * 2;
            coreBandPts.push([Math.cos(a) * L.rCoreCrystal * 1.25, 0, Math.sin(a) * L.rCoreCrystal * 1.25]);
        }
        const coreBandGeo = makeTaperedTube(coreBandPts, 0.007 * S, lodSeg(20, 12), 6, { closed: true, profile: 'round' });
        const coreBand = markFloat(makeMesh('core_gimbal_band', coreBandGeo, matRingGold));
        coreBand.rotation.set(0.32, 0, 0.24);
        corePivot.add(coreBand);
        coreBandGeo.dispose();

        const ring2Pivot = mountPivotAtLocal('ring_2_pivot', animGroup, [0, L.ringCenterY, 0], {
            role: 'vfx_spinner',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: -28, spinAxis: 'y', bobAmpMeters: 0.020, bobHz: 0.8 }
        });
        const haloOffset = makeOffsetGroup(ring2Pivot, 'orbit_halo_offset', { rot: [0.36, 0, -0.24], pos: [0, 0, 0] });

        const haloPts = [];
        for (let i = 0; i < 24; i++) {
            const a = (i / 24) * Math.PI * 2;
            haloPts.push([Math.cos(a) * L.rOrbitHalo, 0, Math.sin(a) * L.rOrbitHalo]);
        }
        const haloGeo = makeTaperedTube(haloPts, 0.0075 * S, lodSeg(32, 18), 6, { closed: true, profile: 'round' });
        haloOffset.add(markNamedPart(markFloat(makeMesh('orbit_halo_band', haloGeo, matCore, false))));
        haloGeo.dispose();

        const pipGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0)));
        pipGeo.scale(0.75, 1.35, 0.75);
        for (let i = 0; i < 4; i++) {
            const a = i * Math.PI * 0.5;
            const pip = markFloat(makeMesh(`orbit_spark_pip_${i + 1}`, pipGeo, matCore, false));
            pip.position.set(Math.cos(a) * L.rOrbitHalo, 0, Math.sin(a) * L.rOrbitHalo);
            haloOffset.add(pip);
        }
        pipGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.ringCenterY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_ring_pickup_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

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