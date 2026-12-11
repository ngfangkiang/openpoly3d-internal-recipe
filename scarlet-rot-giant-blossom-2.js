// Asset: scarlet_rot_giant_blossom | Pack: swamp_marsh | OpenPoly3D V1.0 Recipe
// Hero giant lotus-rot blossom diorama with layered cupped petals, gnarled roots, and bioluminescent spore core.
// Grounded on a circular rot-crust plinth with asymmetric juvenile bud, shelf fungi, and etched relic slab.

export const meta = {
    id: 'scarlet_rot_giant_blossom',
    name: 'Scarlet Rot Giant Blossom',
    pack: 'swamp_marsh',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['ambient_landmark', 'bioluminescent_night', 'equippable_sockets'],
    sceneTags: ['blossom', 'scarlet_rot', 'giant_flower', 'swamp', 'fantasy', 'fungi', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'aeonian_scarlet', options: ['aeonian_scarlet', 'crimson_blight', 'amber_spore'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bloomSpread: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 },
        petalLayers: { type: 'integer', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasSporeTendrils: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Aeonian Full Bloom', values: { colorway: 'aeonian_scarlet', accentColor: '', bloomSpread: 1.0, petalLayers: 3, hasSporeTendrils: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Young Rot Bud', values: { colorway: 'crimson_blight', accentColor: '', bloomSpread: 0.8, petalLayers: 2, hasSporeTendrils: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Colossal Sovereign Bloom', values: { colorway: 'aeonian_scarlet', accentColor: '#FF6B3D', bloomSpread: 1.25, petalLayers: 4, hasSporeTendrils: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Bioluminescent Spore Night', values: { colorway: 'amber_spore', accentColor: '#FF9E2C', bloomSpread: 1.05, petalLayers: 3, hasSporeTendrils: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Pruned Crown Blossom', values: { colorway: 'crimson_blight', accentColor: '#FF3B6B', bloomSpread: 1.15, petalLayers: 4, hasSporeTendrils: false, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['scarlet_rot_spore_pod', 'aeonian_ruin_pillar', 'rot_swamp_lantern_shrine', 'scarlet_knight_halberd'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal,
        makeLatheProfile, makeLoftSurface, makeTaperedTube, makeSmoothBlob, makeImplicitBlob, makeRoundedBox,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, registerMaterialEffect, inferWorldTerrainRoleProfile,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['aeonian_scarlet', 'crimson_blight', 'amber_spore'], 'aeonian_scarlet');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bloomSpread = clamp(options.bloomSpread, 0.8, 1.25, 1.0);
    const petalLayers = clampInt(options.petalLayers, 2, 4, 3);
    const hasSporeTendrils = options.hasSporeTendrils !== undefined ? Boolean(options.hasSporeTendrils) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bloomSpread, petalLayers, hasSporeTendrils, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        aeonian_scarlet: {
            soil: '#3E2B33', bark: '#5C392E', outerPetal: '#A82232', midPetal: '#D63D3B',
            innerPetal: '#EB7D5B', fungi: '#D9C3A3', pool: '#8F212B', glow: '#FF9E2C'
        },
        crimson_blight: {
            soil: '#36262F', bark: '#4B2D2C', outerPetal: '#8A182D', midPetal: '#BA2941',
            innerPetal: '#E0606E', fungi: '#CFC0B2', pool: '#73192C', glow: '#FF3B6B'
        },
        amber_spore: {
            soil: '#423128', bark: '#61412B', outerPetal: '#B33B24', midPetal: '#DB5E2C',
            innerPetal: '#F2A359', fungi: '#E3D0B1', pool: '#9E401C', glow: '#FFB838'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.aeonian_scarlet;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        bloomSpread,
        petalLayers,
        rPlinth: 2.15 * S,
        plinthH: 0.34 * S,
        rPool: 1.48 * S,
        poolY: 0.335 * S,
        rStalkBase: 0.72 * S,
        rCalyx: 0.96 * S,
        calyxBaseY: 0.30 * S,
        calyxTopY: 1.52 * S,
        rCore: 0.44 * S,
        rBud: 0.30 * S
    });

    const matSoil = makeMat('mat_rot_soil', 'stone_mineral', {
        color: pal.soil, roughness: 0.90, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matBark = makeMat('mat_rot_bark', 'wood_natural', {
        color: pal.bark, roughness: 0.78, metalness: 0.03, microKind: 'bark', weathering: 'subtle'
    });
    const matPetalOuter = makeMat('mat_petal_outer', 'primary_surface', {
        color: pal.outerPetal, roughness: 0.48, metalness: 0.04, microKind: 'cloth_fold'
    });
    const matPetalMid = makeMat('mat_petal_mid', 'cloth_accent', {
        color: pal.midPetal, roughness: 0.42, metalness: 0.05, microKind: 'cloth_fold'
    });
    const matPetalInner = makeMat('mat_petal_inner', 'organic_skin', {
        color: pal.innerPetal, roughness: 0.38, metalness: 0.04, microKind: 'hide_wrinkle'
    });
    const matFungi = makeMat('mat_fungi_trim', 'secondary_trim', {
        color: pal.fungi, roughness: 0.72, metalness: 0.03, microKind: 'horn_bone'
    });
    const matPool = makeMat('mat_rot_pool', 'glass_clear', {
        color: pal.pool, roughness: 0.14, metalness: 0.12, hdrClearcoat: 0.85, hdrClearcoatRoughness: 0.12
    });
    const matSporeGlow = makeMat('mat_emissive_spore', 'emissive_core', {
        color: glowHex, roughness: 0.18, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });
    registerMaterialEffect(matSporeGlow, { pulseHz: 0.65, pulseAmpRange: [0.85, 1.25] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.aeonian_scarlet;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_rot_soil) matByName.mat_rot_soil.color.set(p.soil);
        if (matByName.mat_rot_bark) matByName.mat_rot_bark.color.set(p.bark);
        if (matByName.mat_petal_outer) matByName.mat_petal_outer.color.set(p.outerPetal);
        if (matByName.mat_petal_mid) matByName.mat_petal_mid.color.set(p.midPetal);
        if (matByName.mat_petal_inner) matByName.mat_petal_inner.color.set(p.innerPetal);
        if (matByName.mat_fungi_trim) matByName.mat_fungi_trim.color.set(p.fungi);
        if (matByName.mat_rot_pool) matByName.mat_rot_pool.color.set(p.pool);
        if (matByName.mat_emissive_spore) {
            matByName.mat_emissive_spore.color.set(g);
            setDayEmissive(matByName.mat_emissive_spore, g, 0.32);
            setNightEmissive(matByName.mat_emissive_spore, g, 1.65);
        }
    });

    // 1. Grounded Rot-Crust Plinth & Viscous Rot Pool
    const plinthGeo = makeLatheProfile([
        [0, 0],
        [L.rPlinth * 0.94, 0],
        [L.rPlinth, 0.12 * S],
        [L.rPlinth * 0.96, L.plinthH * 0.85],
        [L.rPlinth * 0.86, L.plinthH],
        [L.rPool + 0.08 * S, L.plinthH + 0.02 * S],
        [L.rPool, L.plinthH - 0.04 * S],
        [0, L.plinthH - 0.04 * S]
    ], 24);
    const plinth = markNamedPart(makeMesh('rot_plinth_base', plinthGeo, matSoil));
    animGroup.add(plinth);
    plinthGeo.dispose();

    const poolGeo = makeLatheProfile([
        [0, L.poolY - 0.03 * S],
        [L.rPool * 0.96, L.poolY - 0.03 * S],
        [L.rPool * 0.98, L.poolY],
        [0, L.poolY]
    ], 20);
    const rotPool = markNamedPart(makeMesh('rot_sap_pool', poolGeo, matPool, false));
    animGroup.add(rotPool);
    poolGeo.dispose();

    // 2. Sculpted Bulbous Stalk & Calyx Receptacle
    const calyxGeo = makeLatheProfile([
        [0, L.calyxBaseY - 0.08 * S],
        [L.rStalkBase * 1.15, L.calyxBaseY - 0.06 * S],
        [L.rStalkBase * 0.92, L.calyxBaseY + 0.24 * S],
        [L.rStalkBase * 0.76, L.calyxBaseY + 0.56 * S],
        [L.rCalyx * 0.88, L.calyxTopY - 0.32 * S],
        [L.rCalyx * 1.04, L.calyxTopY - 0.08 * S],
        [L.rCalyx * 0.92, L.calyxTopY + 0.05 * S],
        [L.rCalyx * 0.64, L.calyxTopY - 0.16 * S],
        [0, L.calyxTopY - 0.22 * S]
    ], 22);
    const calyxMesh = markNamedPart(makeMesh('blossom_calyx_stalk', calyxGeo, matBark));
    animGroup.add(calyxMesh);
    calyxGeo.dispose();

    // Spiraling fibrous vine collars hugging the stalk
    for (let c = 0; c < 2; c++) {
        const pts = [];
        const baseAng = c * Math.PI + 0.4;
        for (let k = 0; k <= 10; k++) {
            const t = k / 10;
            const ang = baseAng + t * Math.PI * 1.35;
            const y = L.calyxBaseY + 0.14 * S + t * (L.calyxTopY - L.calyxBaseY - 0.26 * S);
            const r = (L.rStalkBase * (1 - t) + L.rCalyx * 0.96 * t) * (0.86 + 0.12 * Math.sin(t * Math.PI));
            pts.push([Math.cos(ang) * r, y, Math.sin(ang) * r]);
        }
        const vineGeo = makeTaperedTube(pts, [0.11 * S, 0.08 * S, 0.05 * S], 14, 7, { profile: 'round' });
        const vine = makeMesh(`stalk_vine_collar_${c}`, vineGeo, matBark);
        animGroup.add(vine);
        vineGeo.dispose();
    }

    // 3. Gnarled Flared Root Buttresses (6 asymmetric roots embedded into stalk & plinth)
    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2 + (rand() - 0.5) * 0.24;
        const reach = (1.32 + rand() * 0.42) * S;
        const archH = (0.38 + rand() * 0.18) * S;
        const cs = Math.cos(ang), sn = Math.sin(ang);
        const pts = [
            [cs * (L.rStalkBase * 0.45), L.calyxBaseY + 0.62 * S, sn * (L.rStalkBase * 0.45)],
            [cs * (L.rStalkBase * 0.98), L.calyxBaseY + archH, sn * (L.rStalkBase * 0.98)],
            [cs * (reach * 0.80), L.plinthH + 0.10 * S, sn * (reach * 0.80)],
            [cs * Math.min(reach, L.rPlinth * 0.84), L.plinthH - 0.10 * S, sn * Math.min(reach, L.rPlinth * 0.84)]
        ];
        const rootGeo = makeTaperedTube(pts, [0.22 * S, 0.17 * S, 0.13 * S, 0.07 * S], 12, 8, { profile: 'round' });
        const rootMesh = makeMesh(`rot_root_buttress_${i}`, rootGeo, matBark);
        animGroup.add(rootMesh);
        rootGeo.dispose();
    }

    // 4. Sculpted Cupped Petal Generator (3D Lotus/Aeonia Cross-Section Loft)
    const petalProfile = [
        [0.0, -0.18], [0.50, -0.10], [0.92, 0.06], [1.0, 0.16],
        [0.55, 0.04], [0.0, 0.01], [-0.55, 0.04], [-1.0, 0.16],
        [-0.92, 0.06], [-0.50, -0.10]
    ];

    function buildPetalGeo(len, halfW, thick, liftH, tipCurlY) {
        const path = [
            [0, 0, 0],
            [0, liftH * 0.34, len * 0.30],
            [0, liftH * 0.82, len * 0.66],
            [0, liftH + tipCurlY, len]
        ];
        const stations = [
            { t: 0.0, profile: petalProfile, scaleX: halfW * 0.30, scaleY: thick * 1.15 },
            { t: 0.28, profile: petalProfile, scaleX: halfW * 0.82, scaleY: thick * 1.0 },
            { t: 0.58, profile: petalProfile, scaleX: halfW * 1.0, scaleY: thick * 0.86 },
            { t: 0.84, profile: petalProfile, scaleX: halfW * 0.56, scaleY: thick * 0.64 },
            { t: 1.0, profile: petalProfile, scaleX: halfW * 0.12, scaleY: thick * 0.30 }
        ];
        return makeLoftSurface(path, stations, {
            tubularSeg: 8, radialSeg: 10, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
        });
    }

    // Recurved Outer Calyx Sepals (6 downward-cupped sepals beneath petals)
    const sepalGeo = buildPetalGeo(0.92 * S, 0.28 * S, 0.14 * S, -0.22 * S, -0.16 * S);
    for (let s = 0; s < 6; s++) {
        const ang = (s / 6) * Math.PI * 2 + 0.26;
        const sepal = makeMesh(`calyx_sepal_${s}`, sepalGeo, matBark);
        sepal.position.set(Math.sin(ang) * L.rCalyx * 0.72, L.calyxTopY - 0.16 * S, Math.cos(ang) * L.rCalyx * 0.72);
        sepal.rotation.set(0.18 + (rand() - 0.5) * 0.08, ang, (rand() - 0.5) * 0.08);
        animGroup.add(sepal);
    }
    sepalGeo.dispose();

    // 5. Layered Giant Scarlet Petals (2–4 Concentric Tiers)
    const tierConfigs = [
        { count: 7, mat: matPetalOuter, len: 1.88 * S * L.bloomSpread, halfW: 0.62 * S, thick: 0.18 * S, liftH: 0.52 * S, curlY: -0.24 * S, rAttach: L.rCalyx * 0.74, yOff: -0.06 * S, pitchBase: 0.08, phase: 0.0 },
        { count: 6, mat: matPetalMid, len: 1.62 * S * L.bloomSpread, halfW: 0.56 * S, thick: 0.16 * S, liftH: 0.96 * S, curlY: -0.10 * S, rAttach: L.rCalyx * 0.60, yOff: 0.02 * S, pitchBase: -0.06, phase: 0.45 },
        { count: 5, mat: matPetalInner, len: 1.32 * S * (0.85 + 0.15 * L.bloomSpread), halfW: 0.46 * S, thick: 0.14 * S, liftH: 1.24 * S, curlY: 0.06 * S, rAttach: L.rCalyx * 0.44, yOff: 0.06 * S, pitchBase: -0.18, phase: 0.18 },
        { count: 5, mat: matPetalInner, len: 1.02 * S, halfW: 0.36 * S, thick: 0.12 * S, liftH: 1.28 * S, curlY: 0.14 * S, rAttach: L.rCalyx * 0.30, yOff: 0.10 * S, pitchBase: -0.30, phase: 0.72 }
    ];

    const petalMeshes = [];
    for (let t = 0; t < L.petalLayers; t++) {
        const cfg = tierConfigs[t];
        const pGeo = buildPetalGeo(cfg.len, cfg.halfW, cfg.thick, cfg.liftH, cfg.curlY);
        for (let p = 0; p < cfg.count; p++) {
            const ang = cfg.phase + (p / cfg.count) * Math.PI * 2 + (rand() - 0.5) * 0.10;
            const petal = makeMesh(`blossom_petal_t${t}_${p}`, pGeo, cfg.mat);
            if (t === 0 && p === 0) markNamedPart(petal);
            if (t === 1 && p === 0) markNamedPart(petal);
            petal.position.set(
                Math.sin(ang) * cfg.rAttach,
                L.calyxTopY + cfg.yOff,
                Math.cos(ang) * cfg.rAttach
            );
            petal.rotation.set(
                cfg.pitchBase + (rand() - 0.5) * 0.09,
                ang,
                (rand() - 0.5) * 0.08
            );
            animGroup.add(petal);
            petalMeshes.push(petal);
        }
        pGeo.dispose();
    }

    // 6. Luminous Spore Ovary Dome & Arched Stamen Crown
    const ovaryGeo = makeLatheProfile([
        [0, L.calyxTopY - 0.26 * S],
        [L.rCore * 0.96, L.calyxTopY - 0.22 * S],
        [L.rCore * 1.08, L.calyxTopY + 0.04 * S],
        [L.rCore * 0.88, L.calyxTopY + 0.30 * S],
        [L.rCore * 0.44, L.calyxTopY + 0.46 * S],
        [0, L.calyxTopY + 0.50 * S]
    ], 18);
    const ovaryMesh = markNamedPart(makeMesh('blossom_spore_ovary', ovaryGeo, matPetalInner));
    animGroup.add(ovaryMesh);
    ovaryGeo.dispose();

    const antherGeo = makeSmoothBlob(0.085 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.0, scaleY: 1.32, scaleZ: 1.0 });
    const stamenCount = 6 + L.petalLayers;
    for (let st = 0; st < stamenCount; st++) {
        const ang = (st / stamenCount) * Math.PI * 2 + 0.2;
        const flareR = (0.48 + (st % 2) * 0.18) * S * L.bloomSpread;
        const tipH = L.calyxTopY + (0.72 + (st % 3) * 0.16) * S;
        const cs = Math.cos(ang), sn = Math.sin(ang);
        const fPts = [
            [cs * (L.rCore * 0.55), L.calyxTopY - 0.06 * S, sn * (L.rCore * 0.55)],
            [cs * (flareR * 0.72), L.calyxTopY + 0.44 * S, sn * (flareR * 0.72)],
            [cs * flareR, tipH, sn * flareR]
        ];
        const filGeo = makeTaperedTube(fPts, [0.042 * S, 0.028 * S, 0.022 * S], 10, 6, { profile: 'round' });
        const fil = makeMesh(`stamen_filament_${st}`, filGeo, matFungi);
        const anther = makeMesh(`stamen_anther_${st}`, antherGeo, matSporeGlow, false);
        anther.position.set(cs * flareR, tipH + 0.03 * S, sn * flareR);
        animGroup.add(fil, anther);
        filGeo.dispose();
    }
    antherGeo.dispose();

    // Rotating Bioluminescent Spore Core Pivot (Zeroed Rest Pose)
    const beaconCorePivot = mountPivotAtLocal('beacon_core', animGroup, [0, L.calyxTopY + 0.66 * S, 0], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 5, spinAxis: 'y', bobAmpMeters: 0.04, bobHz: 0.65 }
    });
    markNamedPart(beaconCorePivot);
    const coreOrbGeo = makeSmoothBlob(0.14 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.0, scaleY: 1.15, scaleZ: 1.0 });
    const coreMain = makeMesh('spore_core_seed', coreOrbGeo, matSporeGlow, false);
    coreMain.userData.allowFloat = true;
    beaconCorePivot.add(coreMain);
    coreOrbGeo.dispose();

    const moteGeo = makeSmoothBlob(0.055 * S, { wSeg: 8, hSeg: 6, amp: 0.10 });
    for (let m = 0; m < 4; m++) {
        const ang = (m / 4) * Math.PI * 2;
        const mote = makeMesh(`spore_halo_mote_${m}`, moteGeo, matSporeGlow, false);
        mote.position.set(Math.cos(ang) * 0.34 * S, (m % 2 === 0 ? 0.12 : -0.06) * S, Math.sin(ang) * 0.34 * S);
        mote.userData.allowFloat = true;
        beaconCorePivot.add(mote);
    }
    moteGeo.dispose();

    // 7. Always-On Hero Asymmetry: Side Juvenile Rot Bud (+X,+Z), Shelf Fungi (-X,-Z), Porous Boulders & Etched Relic Slab
    const budStalkPts = [
        [0.36 * S, L.calyxBaseY + 0.10 * S, 0.42 * S],
        [0.86 * S, L.calyxBaseY + 0.44 * S, 0.82 * S],
        [1.14 * S, L.calyxBaseY + 0.88 * S, 0.96 * S]
    ];
    const budStalkGeo = makeTaperedTube(budStalkPts, [0.16 * S, 0.12 * S, 0.09 * S], 10, 8, { profile: 'round' });
    const budStalk = markNamedPart(makeMesh('side_rot_bud_stalk', budStalkGeo, matBark));
    animGroup.add(budStalk);
    budStalkGeo.dispose();

    const budPetalGeo = buildPetalGeo(0.56 * S, 0.24 * S, 0.10 * S, 0.48 * S, 0.12 * S);
    for (let bp = 0; bp < 3; bp++) {
        const ang = (bp / 3) * Math.PI * 2 + 0.3;
        const bPetal = makeMesh(`side_rot_bud_petal_${bp}`, budPetalGeo, matPetalMid);
        bPetal.position.set(1.14 * S, L.calyxBaseY + 0.86 * S, 0.96 * S);
        bPetal.rotation.set(-0.34, ang, 0);
        animGroup.add(bPetal);
    }
    budPetalGeo.dispose();

    // Shelf Fungi Bracket Cluster on Back-Right Stalk (-X, -Z) for 360-degree Back-3/4 Polish
    const shelfGeo = makeSmoothBlob(0.30 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.35, scaleY: 0.32, scaleZ: 1.05 });
    for (const [si, sx, sy, sz, sc] of [
        [0, -0.58 * S, L.calyxBaseY + 0.42 * S, -0.44 * S, 1.0],
        [1, -0.48 * S, L.calyxBaseY + 0.68 * S, -0.52 * S, 0.78],
        [2, -0.66 * S, L.calyxBaseY + 0.86 * S, -0.32 * S, 0.62]
    ]) {
        const shelf = makeMesh(`stalk_shelf_fungus_${si}`, shelfGeo, matFungi);
        shelf.position.set(sx, sy, sz);
        shelf.scale.set(sc, sc, sc);
        shelf.rotation.set(0.08, -2.3 + si * 0.25, -0.10);
        animGroup.add(shelf);
    }
    shelfGeo.dispose();

    // Porous Rot-Encrusted Boulders via makeImplicitBlob (clamped inside plinth)
    const boulderGeo = makeImplicitBlob([
        { op: 'add', pos: [0, 0.18 * S, 0], r: 0.34 * S },
        { op: 'add', pos: [0.22 * S, 0.12 * S, 0.10 * S], r: 0.24 * S },
        { op: 'sub', pos: [0.06 * S, 0.30 * S, 0.24 * S], r: 0.12 * S },
        { op: 'sub', pos: [-0.20 * S, 0.22 * S, -0.14 * S], r: 0.11 * S }
    ], { resolution: 16, blend: 0.12 * S, noiseAmp: 0.025 * S, seed: 42 });
    for (const [bi, bx, bz, rotY, sc] of [
        [0, -1.28 * S, 0.92 * S, 0.6, 1.0],
        [1, 1.32 * S, -0.84 * S, 2.2, 0.86],
        [2, -0.42 * S, -1.42 * S, 3.8, 0.92]
    ]) {
        const rock = makeMesh(`rot_porous_boulder_${bi}`, boulderGeo, matSoil);
        rock.position.set(bx, L.plinthH - 0.08 * S, bz);
        rock.rotation.y = rotY;
        rock.scale.set(sc, sc, sc);
        animGroup.add(rock);
    }
    boulderGeo.dispose();

    // Weathered Relic Marker Slab on Front-Right Plinth + 512px Scarlet Sigil Decal
    const relicSlabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.54 * S, 0.72 * S, 0.18 * S, 0.04 * S, 2, 2.4, 0.88));
    const relicSlab = markNamedPart(makeMesh('aeonian_relic_slab', relicSlabGeo, matFungi));
    relicSlab.position.set(-0.88 * S, L.plinthH + 0.28 * S, 1.36 * S);
    relicSlab.rotation.set(-0.08, -0.36, 0.06);
    animGroup.add(relicSlab);
    relicSlabGeo.dispose();

    const sigilDecalMat = makeCanvasDecal('mat_rot_sigil_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'elven_filigree', {
            bgColor: pal.fungi, primaryColor: pal.outerPetal, accentColor: glowHex
        });
        ctx2d.strokeStyle = pal.outerPetal;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.26, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.09, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 512, height: 512, roughness: 0.45, metalness: 0.12 });
    mountSurfaceDecal('relic_slab_sigil', relicSlab, sigilDecalMat, [0.34 * S, 0.42 * S], {
        face: '+z', surfaceOffset: 0.006 * S, conformToSurface: 'auto', parent: relicSlab
    });

    // 8. Optional Spore Tendrils, Floating Spore Motes & Root Toadstools (Structure Toggle)
    if (hasSporeTendrils) {
        const tendrilBulbGeo = makeSmoothBlob(0.10 * S, { wSeg: 8, hSeg: 8, amp: 0.12 });
        for (let td = 0; td < 4; td++) {
            const ang = (td / 4) * Math.PI * 2 + 0.65;
            const cs = Math.cos(ang), sn = Math.sin(ang);
            const rMid = (1.18 + (td % 2) * 0.22) * S * L.bloomSpread;
            const rTip = (1.55 + (td % 2) * 0.18) * S * L.bloomSpread;
            const yTip = L.calyxTopY + (1.05 + (td % 2) * 0.32) * S;
            const tPts = [
                [cs * (L.rCalyx * 0.68), L.calyxTopY - 0.14 * S, sn * (L.rCalyx * 0.68)],
                [cs * rMid, L.calyxTopY + 0.54 * S, sn * rMid],
                [cs * rTip, yTip, sn * rTip]
            ];
            const tdGeo = makeTaperedTube(tPts, [0.068 * S, 0.044 * S, 0.026 * S], 12, 6, { profile: 'round' });
            const tendril = makeMesh(`rot_spore_tendril_${td}`, tdGeo, matBark);
            const bulb = makeMesh(`rot_tendril_bulb_${td}`, tendrilBulbGeo, matSporeGlow, false);
            bulb.position.set(cs * rTip, yTip + 0.04 * S, sn * rTip);
            animGroup.add(tendril, bulb);
            tdGeo.dispose();
        }
        tendrilBulbGeo.dispose();

        // Floating ambient spores above blossom crown
        const floatSporeGeo = makeSmoothBlob(0.065 * S, { wSeg: 8, hSeg: 6, amp: 0.10 });
        for (let fs = 0; fs < 5; fs++) {
            const ang = (fs / 5) * Math.PI * 2 + 0.3;
            const rad = (0.65 + (fs % 3) * 0.35) * S;
            const fy = L.calyxTopY + (1.15 + (fs % 3) * 0.36) * S;
            const sp = makeMesh(`floating_rot_spore_${fs}`, floatSporeGeo, matSporeGlow, false);
            sp.position.set(Math.cos(ang) * rad, fy, Math.sin(ang) * rad);
            sp.userData.allowFloat = true;
            animGroup.add(sp);
        }
        floatSporeGeo.dispose();

        // Satellite Rot Toadstools tucked inside plinth boundary
        const shroomStemGeo = makeLatheProfile([[0, 0], [0.06 * S, 0], [0.045 * S, 0.24 * S], [0, 0.26 * S]], 10);
        const shroomCapGeo = makeLatheProfile([[0, 0.20 * S], [0.22 * S, 0.20 * S], [0.20 * S, 0.30 * S], [0.10 * S, 0.36 * S], [0, 0.38 * S]], 14);
        for (const [mi, mx, mz, sc] of [
            [0, 0.44 * S, 1.44 * S, 1.0],
            [1, 0.76 * S, 1.32 * S, 0.72],
            [2, -1.42 * S, -0.46 * S, 0.88]
        ]) {
            const shroomGrp = makeGroup(`rot_toadstool_${mi}`);
            shroomGrp.position.set(mx, L.plinthH - 0.04 * S, mz);
            shroomGrp.scale.set(sc, sc, sc);
            shroomGrp.rotation.set((rand() - 0.5) * 0.16, rand() * Math.PI * 2, (rand() - 0.5) * 0.16);
            shroomGrp.add(
                makeMesh(`rot_toadstool_stem_${mi}`, shroomStemGeo, matFungi),
                makeMesh(`rot_toadstool_cap_${mi}`, shroomCapGeo, matPetalOuter)
            );
            animGroup.add(shroomGrp);
        }
        shroomStemGeo.dispose();
        shroomCapGeo.dispose();
    }

    // 9. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, L.rPlinth * 0.82], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, L.calyxTopY + 0.95 * S, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_impact'] });
    addSocket('core_emitter', beaconCorePivot, [0, 0.18 * S, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_trail'] });

    addAutoCollider(plinth, { name: 'col_rot_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(calyxMesh, { name: 'col_rot_stalk', type: 'capsule', parentNode: animGroup, layer: 'foliage' });
    addAutoCollider(petalMeshes, { name: 'col_rot_canopy', type: 'sphere', parentNode: animGroup, layer: 'foliage' });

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