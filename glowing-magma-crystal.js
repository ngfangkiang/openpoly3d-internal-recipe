// Asset: glowing_magma_crystal | Pack: volcanic_lava | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi volcanic basalt crater with faceted glowing magma crystal cluster,
// obsidian containment prongs, pulsing molten veins, and volcanic rune tablet.

export const meta = {
    id: 'glowing_magma_crystal',
    name: 'Glowing Magma Crystal',
    pack: 'volcanic_lava',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['glowing_core', 'mineral_cluster', 'equippable_sockets'],
    sceneTags: ['crystal', 'magma', 'volcanic', 'lava', 'nature', 'cluster', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'molten_amber', options: ['molten_amber', 'crimson_obsidian', 'azure_sulfur'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        spireHeight: { type: 'number', group: 'proportion', default: 1.55, min: 1.15, max: 2.05, step: 0.15 },
        shardCount: { type: 'number', group: 'structure', default: 6, min: 3, max: 9, step: 1 },
        hasObsidianCage: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Molten Amber Spire', values: { colorway: 'molten_amber', accentColor: '', spireHeight: 1.55, shardCount: 6, hasObsidianCage: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Young Magma Outcrop', values: { colorway: 'molten_amber', accentColor: '', spireHeight: 1.15, shardCount: 3, hasObsidianCage: false, nightMode: false, scale: 0.8 } },
        grand_max: { label: 'Obsidian Caldera Crown', values: { colorway: 'crimson_obsidian', accentColor: '', spireHeight: 2.05, shardCount: 9, hasObsidianCage: true, nightMode: false, scale: 1.25 } },
        night_or_state: { label: 'Erupting Night Core', values: { colorway: 'crimson_obsidian', accentColor: '#FF6A00', spireHeight: 1.70, shardCount: 7, hasObsidianCage: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Azure Sulfur Cluster', values: { colorway: 'azure_sulfur', accentColor: '#00E5FF', spireHeight: 1.85, shardCount: 5, hasObsidianCage: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['obsidian_basalt_pillar', 'lava_geyser_vent', 'volcanic_rune_altar', 'molten_core_lantern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal,
        registerStyleUpdater, registerMaterialEffect,
        makeLatheProfile, makeImplicitBlob, makeSmoothBlob, makeRoundedBox, makeRecessedPanel, makeTaperedTube,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        inferWorldTerrainRoleProfile, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['molten_amber', 'crimson_obsidian', 'azure_sulfur'], 'molten_amber');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const spireHeight = clamp(options.spireHeight, 1.15, 2.05, 1.55);
    const shardCount = clampInt(options.shardCount, 3, 9, 6);
    const hasObsidianCage = options.hasObsidianCage !== undefined ? Boolean(options.hasObsidianCage) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, spireHeight, shardCount, hasObsidianCage, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        molten_amber: {
            basalt: '#3F424A', obsidian: '#25272E', ash: '#524B4A',
            crystal: '#D9481E', crystalGlow: '#FF7B24', magma: '#FF9E2C', metal: '#A87C43'
        },
        crimson_obsidian: {
            basalt: '#35343C', obsidian: '#1E1D24', ash: '#4A4146',
            crystal: '#B81F3A', crystalGlow: '#FF3B5C', magma: '#FF5A24', metal: '#8C6A4A'
        },
        azure_sulfur: {
            basalt: '#3B444E', obsidian: '#202832', ash: '#4A5259',
            crystal: '#1C8BB8', crystalGlow: '#2BE0FF', magma: '#00E5FF', metal: '#9AA8B5'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.molten_amber;
    const magmaHex = resolveHex(accentColor, pal.magma);
    const crystalGlowHex = resolveHex(accentColor, pal.crystalGlow);

    const L = strictLayout({
        S,
        rMound: 0.92 * S,
        moundH: 0.30 * S,
        rPool: 0.44 * S,
        spireH: spireHeight * S,
        rSpire: 0.27 * S,
        twinH: spireHeight * 0.68 * S,
        rTwin: 0.16 * S,
        rShardRing: 0.56 * S,
        rBoulderRing: 0.72 * S,
        shardCount,
        hasObsidianCage: hasObsidianCage ? 1 : 0
    });

    const matBasalt = makeMat('mat_volcanic_basalt', 'stone_mineral', {
        color: pal.basalt, roughness: 0.88, metalness: 0.04, microKind: 'stone',
        aoBottom: 0.48, weathering: roleProfile.weatheringPreset
    });
    const matAsh = makeMat('mat_volcanic_ash', 'stone_mineral', {
        color: pal.ash, roughness: 0.90, metalness: 0.02, microKind: 'stone',
        aoBottom: 0.46
    });
    const matObsidian = makeMat('mat_obsidian_crust', 'secondary_trim', {
        color: pal.obsidian, roughness: 0.34, metalness: 0.22, hdrMetalness: 0.52,
        microKind: 'stone', aoBottom: 0.55
    });
    const matCrystal = makeMat('mat_magma_crystal_body', 'primary_surface', {
        color: pal.crystal, roughness: 0.14, metalness: 0.16,
        hdrClearcoat: 0.75, hdrClearcoatRoughness: 0.12,
        emissive: crystalGlowHex, emissiveIntensity: nightMode ? 0.34 : 0.10,
        dayEmissive: crystalGlowHex, dayEmissiveIntensity: 0.10,
        nightEmissive: crystalGlowHex, nightEmissiveIntensity: 0.34, nightUseAccent: true,
        aoBottom: 0.58
    });
    const matMagma = makeMat('mat_magma_core_glow', 'emissive_core', {
        color: magmaHex, roughness: 0.12, metalness: 0.05,
        emissive: magmaHex, emissiveIntensity: nightMode ? 1.55 : 0.72,
        dayEmissive: magmaHex, dayEmissiveIntensity: 0.72,
        nightEmissive: magmaHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    registerMaterialEffect(matMagma, { pulseHz: 0.65, pulseAmpRange: [0.84, 1.18] });

    const matMetal = makeMat('mat_forged_bronze_clamp', 'metal_hardware', {
        color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, microKind: 'metal'
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.molten_amber;
        const mHex = rHex(applied.accentColor, p.magma);
        const cGlow = rHex(applied.accentColor, p.crystalGlow);
        if (matByName.mat_volcanic_basalt) matByName.mat_volcanic_basalt.color.set(p.basalt);
        if (matByName.mat_volcanic_ash) matByName.mat_volcanic_ash.color.set(p.ash);
        if (matByName.mat_obsidian_crust) matByName.mat_obsidian_crust.color.set(p.obsidian);
        if (matByName.mat_forged_bronze_clamp) matByName.mat_forged_bronze_clamp.color.set(p.metal);
        if (matByName.mat_magma_crystal_body) {
            matByName.mat_magma_crystal_body.color.set(p.crystal);
            setDayEmissive(matByName.mat_magma_crystal_body, cGlow, 0.10);
            setNightEmissive(matByName.mat_magma_crystal_body, cGlow, 0.34);
        }
        if (matByName.mat_magma_core_glow) {
            matByName.mat_magma_core_glow.color.set(mHex);
            setDayEmissive(matByName.mat_magma_core_glow, mHex, 0.72);
            setNightEmissive(matByName.mat_magma_core_glow, mHex, 1.55);
        }
    });

    const baseGroup = makeGroup('volcanic_base_group');
    animGroup.add(baseGroup);

    const moundProfile = [
        [0, 0],
        [L.rMound, 0],
        [L.rMound * 0.96, L.moundH * 0.32],
        [L.rMound * 0.82, L.moundH * 0.78],
        [L.rMound * 0.62, L.moundH],
        [L.rPool * 1.05, L.moundH * 0.92],
        [L.rPool * 0.85, L.moundH * 0.68],
        [0, L.moundH * 0.66]
    ];
    const moundGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile(moundProfile, 12, [1.06, 1.0, 0.95]), true), 0.14);
    const moundMesh = markNamedPart(makeMesh('volcanic_ash_mound', moundGeo, matAsh));
    baseGroup.add(moundMesh);

    const poolProfile = [
        [0, L.moundH * 0.68],
        [L.rPool * 0.92, L.moundH * 0.68],
        [L.rPool * 0.86, L.moundH * 0.82],
        [L.rPool * 0.45, L.moundH * 0.85],
        [0, L.moundH * 0.86]
    ];
    const poolGeo = makeLatheProfile(poolProfile, 14, [1.02, 1.0, 0.96]);
    const poolMesh = markNamedPart(makeMesh('magma_crater_pool', poolGeo, matMagma, false));
    baseGroup.add(poolMesh);

    const rockGeoA = bakeConvexEdgeHighlight(makeFaceted(makeImplicitBlob([
        { op: 'add', pos: [0, 0, 0], r: 0.24 * S },
        { op: 'add', pos: [0.11 * S, -0.04 * S, 0.06 * S], r: 0.18 * S },
        { op: 'add', pos: [-0.09 * S, 0.08 * S, -0.05 * S], r: 0.16 * S },
        { op: 'sub', pos: [0.08 * S, 0.12 * S, 0.14 * S], r: 0.10 * S }
    ], { resolution: 14, blend: 0.09 * S, noiseAmp: 0.025 * S, seed: 17 }), true), 0.16);

    const rockGeoB = bakeConvexEdgeHighlight(makeFaceted(makeImplicitBlob([
        { op: 'add', pos: [0, 0, 0], r: 0.22 * S },
        { op: 'add', pos: [-0.10 * S, 0.06 * S, 0.08 * S], r: 0.17 * S },
        { op: 'add', pos: [0.10 * S, -0.03 * S, -0.08 * S], r: 0.15 * S },
        { op: 'sub', pos: [-0.12 * S, -0.06 * S, -0.10 * S], r: 0.09 * S }
    ], { resolution: 14, blend: 0.08 * S, noiseAmp: 0.025 * S, seed: 41 }), true), 0.16);

    for (let i = 0; i < 5; i++) {
        const ang = (i / 5) * Math.PI * 2 + 0.28 + (rand() - 0.5) * 0.22;
        const dist = L.rBoulderRing * (0.86 + (i % 2) * 0.14);
        const rx = Math.cos(ang) * dist;
        const rz = Math.sin(ang) * dist;
        const sc = 0.85 + rand() * 0.35;
        const boulder = makeMesh(`basalt_boulder_${i + 1}`, i % 2 === 0 ? rockGeoA : rockGeoB, matBasalt);
        boulder.position.set(rx, 0.19 * S * sc, rz);
        boulder.rotation.set((rand() - 0.5) * 0.16, ang + rand() * 1.4, (rand() - 0.5) * 0.16);
        boulder.scale.set(sc * 1.08, sc * 0.92, sc);
        baseGroup.add(boulder);
    }
    rockGeoA.dispose();
    rockGeoB.dispose();

    const pebbleGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.085 * S, { wSeg: 7, hSeg: 5, amp: 0.16, scaleX: 1.25, scaleY: 0.72, scaleZ: 1.05, seed: 73 }), true), 0.15);
    const pebbleCoords = [
        [0.84 * S, 0.36 * S, 1.0],
        [-0.82 * S, 0.42 * S, 0.85],
        [0.64 * S, -0.74 * S, 1.1],
        [-0.70 * S, -0.66 * S, 0.92]
    ];
    for (let i = 0; i < pebbleCoords.length; i++) {
        const [px, pz, ps] = pebbleCoords[i];
        const peb = makeMesh(`obsidian_pebble_${i + 1}`, pebbleGeo, matObsidian);
        peb.position.set(px, 0.055 * S * ps, pz);
        peb.rotation.set(0.08 * (i - 1.5), i * 1.35, -0.06 * (i - 1.5));
        peb.scale.setScalar(ps);
        baseGroup.add(peb);
    }
    pebbleGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.moundH * 0.72, 0], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 0, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    });

    const makeCrystalGeo = (h, rBase, rShoulder, tipFrac) => {
        const pts = [
            [0, -0.08 * S],
            [rBase * 0.82, -0.08 * S],
            [rBase, h * 0.14],
            [rShoulder, h * tipFrac],
            [rShoulder * 0.42, h * (tipFrac + (1 - tipFrac) * 0.62)],
            [0, h]
        ];
        return bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile(pts, 6, [1.0, 1.0, 0.92]), true), 0.24);
    };

    const heroGeo = makeCrystalGeo(L.spireH, L.rSpire * 0.92, L.rSpire * 1.12, 0.74);
    const heroSpire = markNamedPart(makeMesh('hero_magma_spire', heroGeo, matCrystal));
    heroSpire.rotation.set(0.03, 0.22, -0.04);
    corePivot.add(heroSpire);

    const heartCollarGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0],
        [L.rSpire * 1.24, 0],
        [L.rSpire * 1.16, 0.14 * S],
        [L.rSpire * 0.98, 0.22 * S],
        [0, 0.20 * S]
    ], 6), true), 0.18);
    const heartCollar = markNamedPart(makeMesh('obsidian_spire_collar', heartCollarGeo, matObsidian));
    heartCollar.position.set(0, -0.02 * S, 0);
    corePivot.add(heartCollar);

    for (let v = 0; v < 3; v++) {
        const va = (v / 3) * Math.PI * 2 + 0.35;
        const r0 = L.rSpire * 0.95;
        const r1 = L.rSpire * 1.09;
        const r2 = L.rSpire * 0.82;
        const veinPts = [
            [Math.cos(va) * r0, 0.06 * S, Math.sin(va) * r0 * 0.92],
            [Math.cos(va + 0.16) * r1, L.spireH * 0.34, Math.sin(va + 0.16) * r1 * 0.92],
            [Math.cos(va - 0.10) * r1 * 0.96, L.spireH * 0.62, Math.sin(va - 0.10) * r1 * 0.88],
            [Math.cos(va + 0.06) * r2 * 0.72, L.spireH * 0.82, Math.sin(va + 0.06) * r2 * 0.66]
        ];
        const veinGeo = makeTaperedTube(veinPts, [0.024 * S, 0.020 * S, 0.015 * S, 0.008 * S], 10, 5, { profile: 'blade_lock', capEnds: true });
        const vein = makeMesh(`spire_magma_vein_${v + 1}`, veinGeo, matMagma, false);
        corePivot.add(vein);
    }

    const twinGeo = makeCrystalGeo(L.twinH, L.rTwin * 0.90, L.rTwin * 1.08, 0.72);
    const twinSpire = markNamedPart(makeMesh('hero_twin_spire', twinGeo, matCrystal));
    twinSpire.position.set(L.rSpire * 0.86, -0.02 * S, -L.rSpire * 0.42);
    twinSpire.rotation.set(-0.18, 0.65, -0.28);
    corePivot.add(twinSpire);

    const shardBaseGeo = makeCrystalGeo(0.76 * S, 0.105 * S, 0.125 * S, 0.72);
    const shardGlowRingGeo = makeLatheProfile([
        [0, 0], [0.145 * S, 0], [0.13 * S, 0.055 * S], [0, 0.055 * S]
    ], 6);
    for (let i = 0; i < L.shardCount; i++) {
        const ang = (i / L.shardCount) * Math.PI * 2 + 0.52 + (rand() - 0.5) * 0.18;
        const rDist = L.rShardRing * (0.72 + (i % 3) * 0.12);
        const hScale = 0.62 + (i % 3) * 0.24 + rand() * 0.16;
        const wScale = 0.78 + rand() * 0.34;
        const tilt = 0.32 + (i % 2) * 0.16 + rand() * 0.10;
        const shard = makeMesh(`satellite_crystal_${i + 1}`, shardBaseGeo, matCrystal);
        const sx = Math.cos(ang) * rDist;
        const sz = Math.sin(ang) * rDist;
        shard.position.set(sx, L.moundH * 0.62, sz);
        shard.rotation.order = 'YXZ';
        shard.rotation.set(tilt, Math.atan2(sx, sz), (rand() - 0.5) * 0.14);
        shard.scale.set(wScale, hScale, wScale);
        animGroup.add(shard);

        if (i % 2 === 0) {
            const rootGlow = makeMesh(`shard_magma_root_${i + 1}`, shardGlowRingGeo, matMagma, false);
            rootGlow.position.set(sx, L.moundH * 0.64, sz);
            rootGlow.scale.set(wScale * 0.92, 1.0, wScale * 0.92);
            animGroup.add(rootGlow);
        }
    }
    shardBaseGeo.dispose();
    shardGlowRingGeo.dispose();

    const runeTablet = markNamedPart(makeMesh('volcanic_rune_tablet', makeRecessedPanel(0.38 * S, 0.34 * S, 0.12 * S, 0.045 * S, 0.032 * S, 0.014 * S), matObsidian));
    runeTablet.position.set(-0.34 * S, L.moundH * 0.66, L.rBoulderRing * 0.94);
    runeTablet.rotation.set(-0.22, -0.34, 0.04);
    baseGroup.add(runeTablet);

    const runeDecalMat = makeCanvasDecal('mat_volcanic_rune_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1C191F';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = magmaHex;
        ctx2d.lineWidth = w * 0.042;
        ctx2d.lineJoin = 'round';
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.14);
        ctx2d.lineTo(w * 0.80, h * 0.52);
        ctx2d.lineTo(w * 0.5, h * 0.86);
        ctx2d.lineTo(w * 0.20, h * 0.52);
        ctx2d.closePath();
        ctx2d.stroke();
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.28);
        ctx2d.lineTo(w * 0.5, h * 0.72);
        ctx2d.moveTo(w * 0.34, h * 0.50);
        ctx2d.lineTo(w * 0.66, h * 0.50);
        ctx2d.stroke();
        ctx2d.fillStyle = '#FFE4A0';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.075, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 512, height: 512, roughness: 0.24, metalness: 0.15,
        dayEmissive: magmaHex, dayEmissiveIntensity: 0.45,
        nightEmissive: magmaHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    mountSurfaceDecal('volcanic_rune_sigil', runeTablet, runeDecalMat, [0.24 * S, 0.22 * S], {
        face: '+z', insideRecess: true, surfaceOffset: 0.0045 * S, parent: runeTablet
    });

    if (hasObsidianCage) {
        const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.07 * S, 0.11 * S, 0.018 * S, 2, 2.4));
        const emberGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, -0.09 * S], [0.042 * S, 0], [0, 0.11 * S]
        ], 5), true), 0.22);

        for (let k = 0; k < 3; k++) {
            const ka = (k / 3) * Math.PI * 2 + 0.85;
            const ca = Math.cos(ka), sa = Math.sin(ka);
            const prongPts = [
                [ca * L.rBoulderRing * 0.88, L.moundH * 0.42, sa * L.rBoulderRing * 0.88],
                [ca * L.rPool * 1.18, L.moundH + L.spireH * 0.22, sa * L.rPool * 1.18],
                [ca * L.rSpire * 1.48, L.moundH + L.spireH * 0.46, sa * L.rSpire * 1.48],
                [ca * L.rSpire * 1.24, L.moundH + L.spireH * 0.62, sa * L.rSpire * 1.24]
            ];
            const prongGeo = makeFaceted(makeTaperedTube(prongPts, [0.068 * S, 0.056 * S, 0.042 * S, 0.018 * S], 10, 6, { profile: 'rect', capEnds: true }), true);
            const prong = markNamedPart(makeMesh(`obsidian_cage_prong_${k + 1}`, prongGeo, matObsidian));
            animGroup.add(prong);

            const clampMesh = makeMesh(`bronze_prong_clamp_${k + 1}`, clampGeo, matMetal);
            clampMesh.position.set(ca * L.rPool * 1.16, L.moundH + L.spireH * 0.23, sa * L.rPool * 1.16);
            clampMesh.rotation.y = -ka;
            animGroup.add(clampMesh);

            const lavaVeinPts = [
                [ca * L.rPool * 0.72, L.moundH * 0.84, sa * L.rPool * 0.72],
                [ca * L.rMound * 0.68, L.moundH * 0.88, sa * L.rMound * 0.68],
                [ca * L.rMound * 0.86, L.moundH * 0.46, sa * L.rMound * 0.86],
                [ca * L.rMound * 0.94, L.moundH * 0.14, sa * L.rMound * 0.94]
            ];
            const lavaVeinGeo = makeTaperedTube(lavaVeinPts, [0.032 * S, 0.026 * S, 0.020 * S, 0.012 * S], 9, 5, { profile: 'strap', capEnds: true });
            const lavaVein = makeMesh(`ground_magma_vein_${k + 1}`, lavaVeinGeo, matMagma, false);
            baseGroup.add(lavaVein);

            const emberAng = ka + 0.55;
            const emberR = L.rSpire * 1.85;
            const ember = makeMesh(`floating_ember_shard_${k + 1}`, emberGeo, matMagma, false);
            ember.position.set(Math.cos(emberAng) * emberR, L.moundH + L.spireH * (0.76 + k * 0.08), Math.sin(emberAng) * emberR);
            ember.rotation.set(0.28 * (k - 1), emberAng, -0.22 * (k - 1));
            ember.userData.allowFloat = true;
            corePivot.add(ember);
        }
        clampGeo.dispose();
        emberGeo.dispose();
    }

    addSocket('vfx_emitter', corePivot, [0, L.spireH + 0.08 * S, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_trail'] });
    addSocket('front_entry', animGroup, [0, 0, L.rMound + 0.16 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(baseGroup, { name: 'col_volcanic_base', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(corePivot, { name: 'col_magma_spire', type: 'capsule', parentNode: corePivot, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}