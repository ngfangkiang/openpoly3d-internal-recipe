// Asset: alien_flora_bush | Pack: alien_exoplanet | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi bioluminescent exoplanet shrub with layered foliage cushions,
// curved succulent fronds, asymmetric spore-lantern stalks, and basalt crystal cluster.

export const meta = {
    id: 'alien_flora_bush',
    name: 'Alien Flora Bush',
    pack: 'alien_exoplanet',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.85, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['ground_scatter', 'bioluminescent_night', 'foliage_sway'],
    sceneTags: ['alien', 'flora', 'bush', 'exoplanet', 'bioluminescent', 'scifi_nature', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'biolum_teal', options: ['biolum_teal', 'nebula_violet', 'crimson_spore'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        foliageSpread: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.15 },
        canopyTiers: { type: 'integer', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasSporeLanterns: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.15 }
    },
    presets: {
        default_hero: {
            label: 'Biolum Teal Bush',
            values: { colorway: 'biolum_teal', accentColor: '', foliageSpread: 1.0, canopyTiers: 3, hasSporeLanterns: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Sprout',
            values: { colorway: 'biolum_teal', accentColor: '', foliageSpread: 0.75, canopyTiers: 2, hasSporeLanterns: false, nightMode: false, scale: 0.75 }
        },
        grand_max: {
            label: 'Grand Nebula Thicket',
            values: { colorway: 'nebula_violet', accentColor: '', foliageSpread: 1.35, canopyTiers: 4, hasSporeLanterns: true, nightMode: false, scale: 1.35 }
        },
        night_or_state: {
            label: 'Midnight Glow Shrub',
            values: { colorway: 'biolum_teal', accentColor: '#00E5FF', foliageSpread: 1.15, canopyTiers: 3, hasSporeLanterns: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Crimson Frond Cluster',
            values: { colorway: 'crimson_spore', accentColor: '#FF9E2C', foliageSpread: 1.2, canopyTiers: 4, hasSporeLanterns: false, nightMode: false, scale: 0.9 }
        }
    },
    relatedAssets: ['alien_spore_tree', 'alien_crystal_cluster', 'alien_mushroom_lamp', 'exoplanet_basalt_arch'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile, mountPivotAtLocal,
        makeMat, makeMesh, makeSmoothBlob, makeTaperedTube, makeLatheProfile,
        makeCurvedPatch, makeFaceted, bakeConvexEdgeHighlight, makeImplicitBlob,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['biolum_teal', 'nebula_violet', 'crimson_spore'], 'biolum_teal');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const foliageSpread = clamp(options.foliageSpread, 0.75, 1.35, 1.0);
    const canopyTiers = clampInt(options.canopyTiers, 2, 4, 3);
    const hasSporeLanterns = options.hasSporeLanterns !== undefined ? Boolean(options.hasSporeLanterns) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.75, 1.35, 1.0);

    setAppliedOptions({ colorway, accentColor, foliageSpread, canopyTiers, hasSporeLanterns, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        biolum_teal: {
            soil: '#3D3B4F',
            bark: '#4A3654',
            foliage: '#1E8A8A',
            frond: '#36B8A6',
            crystal: '#4FD6FF',
            glow: '#00E5FF'
        },
        nebula_violet: {
            soil: '#3B3448',
            bark: '#533459',
            foliage: '#6B3FA0',
            frond: '#9D5BD2',
            crystal: '#D67BFF',
            glow: '#FF3B6B'
        },
        crimson_spore: {
            soil: '#46373B',
            bark: '#5E3830',
            foliage: '#A8384B',
            frond: '#D95F43',
            crystal: '#FFB347',
            glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.biolum_teal;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        spread: foliageSpread,
        tiers: canopyTiers,
        moundRx: 0.48 * foliageSpread * S,
        moundRy: 0.16 * S,
        moundRz: 0.45 * foliageSpread * S,
        moundY: 0.10 * S,
        rootBaseY: 0.13 * S,
        crownPivotY: 0.16 * S,
        bushH: (0.48 + canopyTiers * 0.11) * S,
        rCore: 0.24 * foliageSpread * S,
        rLobe: 0.19 * foliageSpread * S,
        rFrondW: 0.18 * S,
        frondLen: 0.36 * foliageSpread * S,
        lanternH: (0.72 + canopyTiers * 0.08) * S,
        rPod: 0.085 * S
    });

    const matSoil = makeMat('mat_alien_soil', 'stone_mineral', {
        color: pal.soil,
        roughness: 0.90,
        metalness: 0.02,
        microKind: 'stone',
        aoMode: 'cool',
        aoBottom: 0.50
    });
    const matBark = makeMat('mat_alien_bark', 'wood_natural', {
        color: pal.bark,
        roughness: 0.76,
        metalness: 0.04,
        microKind: 'bark',
        aoMode: 'warm',
        aoBottom: 0.52
    });
    const matFoliage = makeMat('mat_alien_foliage', 'primary_surface', {
        color: pal.foliage,
        roughness: Math.min(0.52, Math.max(0.40, roleProfile?.roughnessLadder?.foliageOrCloth ?? 0.44)),
        metalness: 0.06,
        microKind: 'scales',
        aoMode: 'warm',
        aoBottom: 0.56
    });
    const matFrond = makeMat('mat_alien_frond', 'secondary_trim', {
        color: pal.frond,
        roughness: 0.46,
        metalness: 0.08,
        microKind: 'hide_wrinkle',
        aoMode: 'warm',
        aoBottom: 0.58
    });
    const matCrystal = makeMat('mat_alien_crystal', 'glass_clear', {
        color: pal.crystal,
        roughness: 0.14,
        metalness: 0.28,
        hdrMetalness: 0.42,
        hdrClearcoat: 0.85,
        hdrClearcoatRoughness: 0.10,
        transparent: true,
        opacity: 0.84,
        depthWrite: false
    });
    const matGlow = makeMat('mat_alien_biolum', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    registerMaterialEffect(matGlow, { pulseHz: 0.65, pulseAmpRange: [0.75, 1.25] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.biolum_teal;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_alien_soil) matByName.mat_alien_soil.color.set(p.soil);
        if (matByName.mat_alien_bark) matByName.mat_alien_bark.color.set(p.bark);
        if (matByName.mat_alien_foliage) matByName.mat_alien_foliage.color.set(p.foliage);
        if (matByName.mat_alien_frond) matByName.mat_alien_frond.color.set(p.frond);
        if (matByName.mat_alien_crystal) matByName.mat_alien_crystal.color.set(p.crystal);
        if (matByName.mat_alien_biolum) {
            matByName.mat_alien_biolum.color.set(g);
            setDayEmissive(matByName.mat_alien_biolum, g, 0.35);
            setNightEmissive(matByName.mat_alien_biolum, g, 1.55);
        }
    });

    // 1. Porous Exoplanet Basalt & Soil Mound Plinth
    const moundGeo = makeImplicitBlob([
        { op: 'add', pos: [0, L.moundY, 0], rx: L.moundRx, ry: L.moundRy, rz: L.moundRz },
        { op: 'add', pos: [L.moundRx * 0.42, L.moundY * 0.85, L.moundRz * 0.25], rx: L.moundRx * 0.55, ry: L.moundRy * 0.82, rz: L.moundRz * 0.52 },
        { op: 'add', pos: [-L.moundRx * 0.38, L.moundY * 0.88, -L.moundRz * 0.30], rx: L.moundRx * 0.58, ry: L.moundRy * 0.85, rz: L.moundRz * 0.50 },
        { op: 'sub', pos: [L.moundRx * 0.28, L.moundY + L.moundRy * 0.65, -L.moundRz * 0.18], r: 0.09 * S }
    ], { resolution: 20, blend: 0.12 * S, noiseAmp: 0.022 * S, noiseFreq: 3.4, seed: 19 });
    const moundMesh = markNamedPart(makeMesh('alien_soil_mound', moundGeo, matSoil));
    animGroup.add(moundMesh);

    const pebbleAngles = [0.42, 1.85, 3.18, 4.92];
    for (let i = 0; i < pebbleAngles.length; i++) {
        const ang = pebbleAngles[i];
        const dist = L.moundRx * (0.76 + (i % 2) * 0.12);
        const rPeb = (0.065 + (i % 3) * 0.018) * S;
        const pebGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(rPeb, {
            wSeg: 7, hSeg: 6, amp: 0.14, scaleX: 1.25, scaleY: 0.68, scaleZ: 1.05, seed: 30 + i * 7
        })));
        const peb = makeMesh(`basalt_pebble_${i + 1}`, pebGeo, matSoil);
        peb.position.set(Math.cos(ang) * dist, rPeb * 0.42, Math.sin(ang) * dist * 0.92);
        peb.rotation.set((rand() - 0.5) * 0.12, ang + 0.5, (rand() - 0.5) * 0.12);
        animGroup.add(peb);
    }

    // 2. Swaying Foliage Crown Pivot (Zeroed Rest Pose)
    const canopyPivot = mountPivotAtLocal('canopy_crown_pivot', animGroup, [0, L.crownPivotY, 0], {
        role: 'foliage_sway',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x', 'z'],
        limitsDeg: { x: [-8, 8], z: [-8, 8] },
        idleMotion: { swayAmpDeg: 2.2, swayHz: 0.45 }
    });

    // Flared Alien Root Crown & Woody Stems (embedded into mound)
    const rootBulbGeo = makeLatheProfile([
        [0, -0.08 * S],
        [0.16 * S, -0.06 * S],
        [0.14 * S, 0.03 * S],
        [0.10 * S, 0.12 * S],
        [0.075 * S, 0.22 * S],
        [0, 0.24 * S]
    ], 12);
    const rootBulb = markNamedPart(makeMesh('alien_root_crown', rootBulbGeo, matBark));
    canopyPivot.add(rootBulb);

    const rootArmCount = 4;
    for (let i = 0; i < rootArmCount; i++) {
        const ang = (i / rootArmCount) * Math.PI * 2 + 0.35;
        const cA = Math.cos(ang);
        const sA = Math.sin(ang);
        const rReach = L.moundRx * 0.68;
        const rootGeo = makeTaperedTube([
            [cA * 0.05 * S, 0.06 * S, sA * 0.05 * S],
            [cA * rReach * 0.52, 0.05 * S, sA * rReach * 0.52],
            [cA * rReach * 0.88, -0.01 * S, sA * rReach * 0.88],
            [cA * rReach, -0.07 * S, sA * rReach]
        ], [0.052 * S, 0.042 * S, 0.030 * S, 0.018 * S], 10, 7);
        const rootArm = makeMesh(`alien_root_tendril_${i + 1}`, rootGeo, matBark);
        canopyPivot.add(rootArm);
    }

    // 3. Layered Plump Vinyl-Chibi Foliage Cushions (Primary Massing)
    const coreGeo = makeSmoothBlob(L.rCore, {
        wSeg: 14, hSeg: 11, amp: 0.09, freq: 2.6,
        scaleX: 1.15, scaleY: 0.82, scaleZ: 1.08, seed: 101
    });
    const coreBush = markNamedPart(makeMesh('foliage_cushion_core', coreGeo, matFoliage));
    coreBush.position.set(0, 0.22 * S, 0);
    canopyPivot.add(coreBush);

    const tierConfigs = [
        { count: 5, y: 0.16 * S, rad: L.rCore * 0.92, rBlob: L.rLobe * 0.98, scaleY: 0.72, phase: 0.2 },
        { count: 4, y: 0.31 * S, rad: L.rCore * 0.66, rBlob: L.rLobe * 0.86, scaleY: 0.78, phase: 0.85 },
        { count: 3, y: 0.44 * S, rad: L.rCore * 0.34, rBlob: L.rLobe * 0.72, scaleY: 0.84, phase: 1.4 },
        { count: 1, y: 0.54 * S, rad: 0.03 * S, rBlob: L.rLobe * 0.62, scaleY: 0.88, phase: 0.0 }
    ];

    let cushionIdx = 0;
    let berryIdx = 0;
    for (let t = 0; t < L.tiers; t++) {
        const cfg = tierConfigs[t];
        for (let i = 0; i < cfg.count; i++) {
            cushionIdx++;
            const ang = cfg.phase + (i / Math.max(1, cfg.count)) * Math.PI * 2;
            const radialJitter = 1 + (rand() - 0.5) * 0.14;
            const cx = Math.cos(ang) * cfg.rad * radialJitter;
            const cz = Math.sin(ang) * cfg.rad * radialJitter * 0.95;
            const cy = cfg.y + (rand() - 0.5) * 0.03 * S;
            const lobeGeo = makeSmoothBlob(cfg.rBlob, {
                wSeg: 11, hSeg: 9, amp: 0.11, freq: 2.8,
                scaleX: 1.12, scaleY: cfg.scaleY, scaleZ: 1.04, seed: 200 + cushionIdx * 13
            });
            const lobe = makeMesh(`foliage_cushion_${cushionIdx}`, lobeGeo, t % 2 === 1 ? matFrond : matFoliage);
            lobe.position.set(cx, cy, cz);
            lobe.rotation.set((rand() - 0.5) * 0.14, ang, (rand() - 0.5) * 0.14);
            canopyPivot.add(lobe);

            // Tertiary bioluminescent spore pearls tucked into outer cushions
            if (i % 2 === 0 && t < 3) {
                berryIdx++;
                const rBerry = 0.026 * S;
                const berryGeo = makeSmoothBlob(rBerry, { wSeg: 8, hSeg: 7, amp: 0.05, scaleY: 1.15, seed: 300 + berryIdx });
                const berry = makeMesh(`biolum_spore_pearl_${berryIdx}`, berryGeo, matGlow, false);
                berry.position.set(
                    cx + Math.cos(ang) * cfg.rBlob * 0.78,
                    cy + cfg.rBlob * cfg.scaleY * 0.42,
                    cz + Math.sin(ang) * cfg.rBlob * 0.78
                );
                canopyPivot.add(berry);
            }
        }
    }

    // 4. Radiating Sculpted Alien Succulent Fronds (360-degree & top-down silhouette)
    const frondCount = 4 + L.tiers;
    const frondGeo = makeCurvedPatch(L.rFrondW, L.frondLen, 0.024 * S, 0.26, 0.34, { segX: 6, segY: 8, oval: 0.78 });
    for (let i = 0; i < frondCount; i++) {
        const ang = (i / frondCount) * Math.PI * 2 + 0.18;
        const isUpper = i % 2 === 1;
        const rMount = L.rCore * (isUpper ? 0.62 : 0.78);
        const yMount = (isUpper ? 0.26 : 0.11) * S;
        const frond = makeMesh(`alien_frond_${i + 1}`, frondGeo, isUpper ? matFrond : matFoliage);
        frond.position.set(Math.cos(ang) * rMount, yMount, Math.sin(ang) * rMount);
        frond.rotation.order = 'YXZ';
        frond.rotation.y = Math.atan2(Math.cos(ang), Math.sin(ang));
        frond.rotation.x = isUpper ? 0.68 : 1.02 + (rand() - 0.5) * 0.10;
        frond.rotation.z = (rand() - 0.5) * 0.12;
        canopyPivot.add(frond);
    }
    frondGeo.dispose();

    // 5. Hero Asymmetric Accents: Arching Bioluminescent Spore-Lantern Stalks & Crystal Cluster
    if (hasSporeLanterns) {
        const stalkSpecs = [
            {
                name: 'hero_spore_stalk_main',
                pts: [
                    [0.06 * S, 0.10 * S, 0.05 * S],
                    [0.24 * S, L.lanternH * 0.42, 0.16 * S],
                    [0.36 * S, L.lanternH * 0.76, 0.24 * S],
                    [0.32 * S, L.lanternH * 0.92, 0.28 * S],
                    [0.25 * S, L.lanternH * 0.84, 0.31 * S]
                ],
                radii: [0.036 * S, 0.028 * S, 0.022 * S, 0.018 * S, 0.015 * S],
                rPodScale: 1.0
            },
            {
                name: 'hero_spore_stalk_side',
                pts: [
                    [-0.05 * S, 0.10 * S, 0.06 * S],
                    [-0.22 * S, L.lanternH * 0.36, 0.14 * S],
                    [-0.31 * S, L.lanternH * 0.62, 0.19 * S],
                    [-0.26 * S, L.lanternH * 0.68, 0.23 * S]
                ],
                radii: [0.028 * S, 0.022 * S, 0.017 * S, 0.013 * S],
                rPodScale: 0.76
            }
        ];

        for (let s = 0; s < stalkSpecs.length; s++) {
            const sp = stalkSpecs[s];
            const stalkMesh = markNamedPart(makeMesh(sp.name, makeTaperedTube(sp.pts, sp.radii, 14, 8), matBark));
            canopyPivot.add(stalkMesh);

            const tip = sp.pts[sp.pts.length - 1];
            const rP = L.rPod * sp.rPodScale;

            // Ribbed calyx cap cradling the glowing spore pod
            const calyxGeo = makeLatheProfile([
                [0, rP * 1.15],
                [rP * 0.42, rP * 1.08],
                [rP * 0.96, rP * 0.62],
                [rP * 1.12, rP * 0.12],
                [rP * 0.82, -rP * 0.05],
                [0, 0]
            ], 10);
            const calyx = makeMesh(`spore_calyx_${s + 1}`, calyxGeo, matFrond);
            calyx.position.set(tip[0], tip[1] - rP * 0.25, tip[2]);
            canopyPivot.add(calyx);

            // Bioluminescent hanging spore pod
            const podGeo = makeLatheProfile([
                [0, -rP * 1.12],
                [rP * 0.56, -rP * 0.72],
                [rP * 0.82, -rP * 0.10],
                [rP * 0.62, rP * 0.45],
                [0, rP * 0.60]
            ], 10);
            const pod = markNamedPart(makeMesh(`spore_lantern_pod_${s + 1}`, podGeo, matGlow, false));
            pod.position.set(tip[0], tip[1] - rP * 0.48, tip[2]);
            canopyPivot.add(pod);
        }

        // Counter-balancing rear-left faceted exoplanet crystal cluster seated in basalt mound
        const crystalSpecs = [
            { x: -L.moundRx * 0.52, z: -L.moundRz * 0.44, h: 0.30 * S, r: 0.052 * S, tiltX: -0.22, tiltZ: 0.28 },
            { x: -L.moundRx * 0.66, z: -L.moundRz * 0.28, h: 0.21 * S, r: 0.040 * S, tiltX: -0.10, tiltZ: 0.42 },
            { x: -L.moundRx * 0.36, z: -L.moundRz * 0.56, h: 0.18 * S, r: 0.036 * S, tiltX: -0.34, tiltZ: 0.12 }
        ];
        for (let c = 0; c < crystalSpecs.length; c++) {
            const cs = crystalSpecs[c];
            const cryGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
                [0, -0.04 * S],
                [cs.r * 0.92, -0.02 * S],
                [cs.r, cs.h * 0.62],
                [cs.r * 0.55, cs.h * 0.86],
                [0, cs.h]
            ], 6)));
            const cry = markNamedPart(makeMesh(`alien_crystal_${c + 1}`, cryGeo, matCrystal));
            cry.position.set(cs.x, L.moundY * 0.72, cs.z);
            cry.rotation.set(cs.tiltX, c * 0.85, cs.tiltZ);
            animGroup.add(cry);
        }
    }

    // 6. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, 0, L.moundRz + 0.14 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('top_stack', canopyPivot, [0, L.bushH - L.crownPivotY + 0.06 * S, 0], [0, 0, 0], { accepts: ['vfx_status', 'pickup'] });

    addAutoCollider(moundMesh, { name: 'col_alien_bush_mound', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(canopyPivot, { name: 'col_alien_bush_canopy', type: 'sphere', parentNode: canopyPivot, layer: 'foliage' });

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