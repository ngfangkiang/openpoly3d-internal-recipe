// Asset: organic_brood_nest | Pack: alien_exoplanet | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi alien organic brood nest with porous implicit-blob hive dome,
// chitinous rib arches, incubating egg clusters, pulsing bio-core, and asymmetric spore spire.

export const meta = {
    id: 'organic_brood_nest',
    name: 'Organic Brood Nest',
    pack: 'alien_exoplanet',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'floor',
        clearanceRadius: 2.35,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['organic_structure', 'bioluminescent_core', 'spawner_nest', 'equippable_sockets'],
    sceneTags: ['alien', 'organic', 'brood_nest', 'hive', 'exoplanet', 'bioluminescent', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'abyssal_chitin',
            options: ['abyssal_chitin', 'venom_mycelium', 'magma_hive']
        },
        accentColor: { type: 'color', group: 'style', default: '' },
        nestSpread: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 },
        eggClusterCount: { type: 'number', group: 'structure', default: 5, min: 3, max: 7, step: 1 },
        hasSporeSpire: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Abyssal Brood Nest',
            values: { colorway: 'abyssal_chitin', accentColor: '', nestSpread: 1.0, eggClusterCount: 5, hasSporeSpire: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Dormant Clutch',
            values: { colorway: 'abyssal_chitin', accentColor: '', nestSpread: 0.85, eggClusterCount: 3, hasSporeSpire: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Overgrown Hive',
            values: { colorway: 'venom_mycelium', accentColor: '', nestSpread: 1.2, eggClusterCount: 7, hasSporeSpire: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Bioluminescent Night',
            values: { colorway: 'magma_hive', accentColor: '#FF5E2B', nestSpread: 1.05, eggClusterCount: 6, hasSporeSpire: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Wide Mycelium Mound',
            values: { colorway: 'venom_mycelium', accentColor: '#00E5FF', nestSpread: 1.15, eggClusterCount: 4, hasSporeSpire: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['alien_spore_stalk', 'chitin_hatchling_egg', 'exoplanet_crystal_outcrop', 'bio_acid_pool_vent'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        makeGroup, mountPivotAtLocal,
        makeMat, makeMesh, makeRoundedBox, makeSmoothBlob, makeImplicitBlob,
        makeLatheProfile, makeTaperedTube, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider,
        inferWorldTerrainRoleProfile,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['abyssal_chitin', 'venom_mycelium', 'magma_hive'], 'abyssal_chitin');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const nestSpread = clamp(options.nestSpread, 0.8, 1.25, 1.0);
    const eggClusterCount = clampInt(options.eggClusterCount, 3, 7, 5);
    const hasSporeSpire = options.hasSporeSpire !== undefined ? Boolean(options.hasSporeSpire) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, nestSpread, eggClusterCount, hasSporeSpire, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        abyssal_chitin: {
            creep: '#3A3248',
            chitin: '#52406B',
            membrane: '#9B5E6F',
            horn: '#C9B29B',
            egg: '#D8EBD8',
            throat: '#24182E',
            glow: '#00E5FF'
        },
        venom_mycelium: {
            creep: '#353F33',
            chitin: '#345847',
            membrane: '#7E7442',
            horn: '#CFC39A',
            egg: '#E2EFC2',
            throat: '#1B2920',
            glow: '#9EFF2E'
        },
        magma_hive: {
            creep: '#3B3236',
            chitin: '#543A40',
            membrane: '#9C4D3B',
            horn: '#D4B092',
            egg: '#F2D7BC',
            throat: '#261518',
            glow: '#FF6E2B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.abyssal_chitin;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        spread: nestSpread,
        eggClusterCount,
        hasSporeSpire: hasSporeSpire ? 1 : 0,
        rMound: 1.85 * nestSpread * S,
        moundH: 0.34 * S,
        rDome: 1.08 * S,
        domeH: 1.78 * S,
        ventY: 1.86 * S,
        rVent: 0.42 * S,
        coreY: 1.82 * S,
        rCore: 0.24 * S,
        rEggRing: 1.34 * nestSpread * S,
        eggH: 0.52 * S,
        rEgg: 0.21 * S,
        spireX: 0.98 * nestSpread * S,
        spireZ: -0.64 * nestSpread * S,
        spireH: 2.58 * S
    });

    const matCreep = makeMat('mat_nest_creep', 'stone_mineral', {
        color: pal.creep,
        roughness: 0.88,
        metalness: 0.02,
        microKind: 'hide_wrinkle',
        weathering: roleProfile.weatheringPreset
    });
    const matChitin = makeMat('mat_nest_chitin', 'primary_surface', {
        color: pal.chitin,
        roughness: 0.44,
        metalness: 0.08,
        microKind: 'scales',
        weathering: 'subtle'
    });
    const matMembrane = makeMat('mat_nest_membrane', 'organic_skin', {
        color: pal.membrane,
        roughness: 0.56,
        metalness: 0.04,
        microKind: 'hide_wrinkle'
    });
    const matHorn = makeMat('mat_nest_horn', 'secondary_trim', {
        color: pal.horn,
        roughness: 0.34,
        metalness: 0.14,
        microKind: 'horn_bone'
    });
    const matEgg = makeMat('mat_nest_egg', 'organic_skin', {
        color: pal.egg,
        roughness: 0.14,
        metalness: 0.06,
        clearcoat: 0.55,
        clearcoatRoughness: 0.16,
        surfaceFinish: 'glossy'
    });
    const matThroat = makeMat('mat_nest_throat', 'stone_mineral', {
        color: pal.throat,
        roughness: 0.90,
        metalness: 0.02
    });
    const matBioGlow = makeMat('mat_nest_bio_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.05,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.38,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    registerMaterialEffect(matBioGlow, { pulseHz: 0.65, pulseAmpRange: [0.82, 1.32] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.abyssal_chitin;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_nest_creep) matByName.mat_nest_creep.color.set(p.creep);
        if (matByName.mat_nest_chitin) matByName.mat_nest_chitin.color.set(p.chitin);
        if (matByName.mat_nest_membrane) matByName.mat_nest_membrane.color.set(p.membrane);
        if (matByName.mat_nest_horn) matByName.mat_nest_horn.color.set(p.horn);
        if (matByName.mat_nest_egg) matByName.mat_nest_egg.color.set(p.egg);
        if (matByName.mat_nest_throat) matByName.mat_nest_throat.color.set(p.throat);
        if (matByName.mat_nest_bio_glow) {
            matByName.mat_nest_bio_glow.color.set(g);
            setDayEmissive(matByName.mat_nest_bio_glow, g, 0.38);
            setNightEmissive(matByName.mat_nest_bio_glow, g, 1.55);
        }
    });

    // 1. Primary: Grounded Bio-Creep Plinth & Organic Cushion Base
    const baseProfile = [
        [0, 0],
        [L.rMound * 0.96, 0],
        [L.rMound * 1.02, L.moundH * 0.28],
        [L.rMound * 0.92, L.moundH * 0.72],
        [L.rMound * 0.68, L.moundH * 0.96],
        [L.rMound * 0.32, L.moundH * 1.04],
        [0, L.moundH * 1.05]
    ];
    const creepPlinth = markNamedPart(makeMesh(
        'nest_creep_plinth',
        makeLatheProfile(baseProfile, lodSeg(22, 14)),
        matCreep
    ));
    animGroup.add(creepPlinth);

    const rimRockGeo = makeSmoothBlob(0.32 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.35, scaleY: 0.56, scaleZ: 1.05, seed: 17 });
    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2 + 0.28;
        const rPos = L.rMound * (0.78 + (i % 2) * 0.08);
        const rim = makeMesh(`nest_creep_lobe_${i + 1}`, rimRockGeo, i % 2 === 0 ? matCreep : matMembrane);
        rim.position.set(Math.cos(ang) * rPos, L.moundH * 0.42, Math.sin(ang) * rPos);
        rim.rotation.set((rand() - 0.5) * 0.08, ang, (rand() - 0.5) * 0.08);
        animGroup.add(rim);
    }
    rimRockGeo.dispose();

    // 2. Primary: Sculpted Porous Brood Hive Dome (Implicit Metaball Volume)
    const domeGeo = makeImplicitBlob([
        { op: 'add', pos: [0, 0.72 * S, 0], rx: L.rDome * 1.02, ry: 0.86 * S, rz: L.rDome * 0.98 },
        { op: 'add', pos: [0, 1.32 * S, -0.04 * S], rx: L.rDome * 0.72, ry: 0.68 * S, rz: L.rDome * 0.72 },
        { op: 'add', pos: [-0.46 * S, 0.52 * S, 0.32 * S], rx: 0.54 * S, ry: 0.48 * S, rz: 0.52 * S },
        { op: 'add', pos: [0.48 * S, 0.54 * S, 0.28 * S], rx: 0.52 * S, ry: 0.46 * S, rz: 0.50 * S },
        { op: 'add', pos: [0.08 * S, 0.56 * S, -0.54 * S], rx: 0.62 * S, ry: 0.56 * S, rz: 0.56 * S },
        { op: 'sub', pos: [0, 0.64 * S, L.rDome * 0.88], r: 0.46 * S, k: 0.14 },
        { op: 'sub', pos: [0, L.ventY + 0.16 * S, 0], r: L.rVent * 0.92, k: 0.12 }
    ], { resolution: lodSeg(22, 16), blend: 0.22 * S, noiseAmp: 0.032 * S, noiseFreq: 3.1, creaseAO: 0.38, seed: 42 });
    const hiveDome = markNamedPart(makeMesh('nest_hive_dome', domeGeo, matChitin));
    hiveDome.position.set(0, L.moundH * 0.58, 0);
    animGroup.add(hiveDome);

    // Dark recessed brood entrance throat (+Z alcove)
    const throatMesh = markNamedPart(makeMesh(
        'nest_entry_throat',
        makeSmoothBlob(0.36 * S, { wSeg: 12, hSeg: 10, amp: 0.05, scaleX: 1.08, scaleY: 1.15, scaleZ: 0.62, seed: 9 }),
        matThroat
    ));
    throatMesh.position.set(0, L.moundH + 0.48 * S, L.rDome * 0.62);
    animGroup.add(throatMesh);

    // Sculpted chitinous brow arch & decal crest above front entrance
    const browPlate = markNamedPart(makeMesh(
        'nest_front_brow_plate',
        bakeConvexEdgeHighlight(makeRoundedBox(0.62 * S, 0.38 * S, 0.22 * S, 0.07 * S, 2, 2.4, 0.86)),
        matHorn
    ));
    browPlate.position.set(0, L.moundH + 1.12 * S, L.rDome * 0.72);
    browPlate.rotation.x = -0.24;
    animGroup.add(browPlate);

    const sigilDecalMat = makeCanvasDecal('mat_nest_bio_sigil', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.44;
        ctx2d.fillStyle = pal.throat;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
        ctx2d.fill();

        ctx2d.strokeStyle = pal.horn;
        ctx2d.lineWidth = w * 0.045;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r * 0.86, 0, Math.PI * 2);
        ctx2d.stroke();

        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = w * 0.032;
        for (let i = 0; i < 6; i++) {
            const a = (i / 6) * Math.PI * 2 - Math.PI * 0.5;
            ctx2d.beginPath();
            ctx2d.moveTo(cx + Math.cos(a) * r * 0.24, cy + Math.sin(a) * r * 0.24);
            ctx2d.lineTo(cx + Math.cos(a) * r * 0.68, cy + Math.sin(a) * r * 0.68);
            ctx2d.stroke();
            ctx2d.fillStyle = glowHex;
            ctx2d.beginPath();
            ctx2d.arc(cx + Math.cos(a) * r * 0.68, cy + Math.sin(a) * r * 0.68, w * 0.038, 0, Math.PI * 2);
            ctx2d.fill();
        }
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r * 0.22, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 512,
        height: 512,
        clipCircle: true,
        roughness: 0.26,
        metalness: 0.12,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.25,
        nightUseAccent: true
    });
    mountSurfaceDecal('nest_brow_sigil', browPlate, sigilDecalMat, [0.28 * S, 0.28 * S], {
        face: '+z',
        shape: 'circle',
        surfaceOffset: 0.0045,
        parent: animGroup
    });

    // 3. Secondary: Crown Chimney Vent Collar & Pulsing Bio-Core Pivot
    const ventProfile = [
        [0, 0],
        [L.rVent * 1.18, 0],
        [L.rVent * 1.24, 0.12 * S],
        [L.rVent * 1.06, 0.26 * S],
        [L.rVent * 1.18, 0.36 * S],
        [L.rVent * 0.88, 0.40 * S],
        [L.rVent * 0.68, 0.28 * S],
        [L.rVent * 0.62, 0.08 * S],
        [0, 0.06 * S]
    ];
    const crownVent = markNamedPart(makeMesh(
        'nest_crown_vent',
        makeLatheProfile(ventProfile, lodSeg(20, 12)),
        matMembrane
    ));
    crownVent.position.set(0, L.ventY - 0.12 * S, -0.02 * S);
    animGroup.add(crownVent);

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY + 0.14 * S, -0.02 * S], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        idleMotion: { spinRpm: 8, spinAxis: 'y', bobAmpMeters: 0.028 * S, bobHz: 0.7 }
    });
    const coreNucleus = markNamedPart(makeMesh(
        'brood_core_nucleus',
        makeSmoothBlob(L.rCore, { wSeg: 14, hSeg: 12, amp: 0.12, scaleX: 1.0, scaleY: 1.18, scaleZ: 1.0, seed: 31 }),
        matBioGlow,
        false
    ));
    corePivot.add(coreNucleus);

    // 4. Secondary: 5 Curved Chitin Carapace Ribs & Buttress Root Tendrils
    const ribAngles = [-2.52, -1.58, -0.68, 0.68, 1.58, 2.52];
    for (let i = 0; i < ribAngles.length; i++) {
        const a = ribAngles[i];
        const ca = Math.cos(a);
        const sa = Math.sin(a);
        const rOuter = L.rMound * 0.90;
        const rMid = L.rDome * 1.04;
        const rTop = L.rVent * 1.06;
        const pts = [
            [sa * rOuter, L.moundH * 0.24, ca * rOuter],
            [sa * (rMid * 1.12), L.moundH + 0.42 * S, ca * (rMid * 1.12)],
            [sa * (rMid * 0.92), L.moundH + 1.08 * S, ca * (rMid * 0.92)],
            [sa * rTop, L.ventY + 0.08 * S, ca * rTop]
        ];
        const ribMesh = markNamedPart(makeMesh(
            `nest_carapace_rib_${i + 1}`,
            makeTaperedTube(pts, [0.13 * S, 0.15 * S, 0.11 * S, 0.065 * S], lodSeg(14, 10), lodSeg(8, 6), {
                profile: 'd_trim',
                aspect: 1.28,
                normalHint: [sa, 0.35, ca]
            }),
            i % 2 === 0 ? matHorn : matChitin
        ));
        animGroup.add(ribMesh);
    }

    // 5. Structure Knob: Incubating Brood Egg Clusters (adds/removes meshes dynamically)
    const eggProfile = [
        [0, 0],
        [L.rEgg * 0.62, 0.03 * S],
        [L.rEgg * 0.98, L.eggH * 0.30],
        [L.rEgg * 1.0, L.eggH * 0.56],
        [L.rEgg * 0.78, L.eggH * 0.82],
        [L.rEgg * 0.42, L.eggH * 0.96],
        [0, L.eggH]
    ];
    const eggGeo = makeLatheProfile(eggProfile, lodSeg(14, 10));
    const calyxProfile = [
        [0, 0],
        [L.rEgg * 1.24, 0],
        [L.rEgg * 1.32, 0.10 * S],
        [L.rEgg * 1.08, 0.20 * S],
        [L.rEgg * 0.82, 0.15 * S],
        [0, 0.10 * S]
    ];
    const calyxGeo = makeLatheProfile(calyxProfile, lodSeg(12, 8));
    const capGeo = makeSmoothBlob(L.rEgg * 0.36, { wSeg: 10, hSeg: 8, amp: 0.06, scaleX: 1.0, scaleY: 0.65, scaleZ: 1.0, seed: 7 });

    const eggAnglesAll = [-0.54, 0.54, -1.24, 1.24, -2.12, 2.12, 3.14];
    for (let i = 0; i < L.eggClusterCount; i++) {
        const ang = eggAnglesAll[i];
        const rRing = L.rEggRing * (0.94 + (i % 2) * 0.08);
        const ex = Math.sin(ang) * rRing;
        const ez = Math.cos(ang) * rRing;
        const eggScale = 0.90 + (i % 3) * 0.11;
        const tiltOut = 0.16 + (i % 2) * 0.08;

        const calyx = makeMesh(`brood_egg_calyx_${i + 1}`, calyxGeo, matMembrane);
        calyx.position.set(ex, L.moundH * 0.64, ez);
        calyx.scale.setScalar(eggScale);
        animGroup.add(calyx);

        const eggPod = markNamedPart(makeMesh(`brood_egg_pod_${i + 1}`, eggGeo, matEgg));
        eggPod.position.set(ex, L.moundH * 0.74, ez);
        eggPod.scale.setScalar(eggScale);
        eggPod.rotation.set(Math.cos(ang) * tiltOut, ang, -Math.sin(ang) * tiltOut);
        animGroup.add(eggPod);

        const eggCap = makeMesh(`brood_egg_node_${i + 1}`, capGeo, matBioGlow, false);
        const capH = L.eggH * eggScale * 0.90;
        eggCap.position.set(
            ex + Math.sin(ang) * Math.sin(tiltOut) * capH,
            L.moundH * 0.74 + Math.cos(tiltOut) * capH,
            ez + Math.cos(ang) * Math.sin(tiltOut) * capH
        );
        animGroup.add(eggCap);
    }
    eggGeo.dispose();
    calyxGeo.dispose();
    capGeo.dispose();

    // 6. Tertiary: Back-3/4 & Top-Down Dorsal Pustules & Chitin Spines
    const pustuleGeo = makeSmoothBlob(0.14 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.12, scaleY: 0.76, scaleZ: 1.12, seed: 55 });
    const pustuleSpots = [
        [-0.74 * S, L.moundH + 0.88 * S, -0.58 * S, 1.15],
        [-0.36 * S, L.moundH + 1.18 * S, -0.78 * S, 0.95],
        [0.42 * S, L.moundH + 1.06 * S, -0.74 * S, 1.05],
        [-0.86 * S, L.moundH + 0.56 * S, 0.24 * S, 0.92],
        [0.82 * S, L.moundH + 0.62 * S, 0.34 * S, 1.02]
    ];
    for (let i = 0; i < pustuleSpots.length; i++) {
        const [px, py, pz, ps] = pustuleSpots[i];
        const pMesh = makeMesh(`nest_dorsal_pustule_${i + 1}`, pustuleGeo, i % 2 === 0 ? matMembrane : matHorn);
        pMesh.position.set(px, py, pz);
        pMesh.scale.setScalar(ps);
        pMesh.rotation.set((rand() - 0.5) * 0.12, rand() * Math.PI, (rand() - 0.5) * 0.12);
        animGroup.add(pMesh);
    }
    pustuleGeo.dispose();

    // 7. Hero Asymmetric Accent (Structure Knob): Towering Bio-Spore Spire + Tendril Bridge
    let spireGroup = null;
    if (hasSporeSpire) {
        spireGroup = makeGroup('nest_spore_spire_group');
        animGroup.add(spireGroup);

        const spirePts = [
            [L.spireX, L.moundH * 0.50, L.spireZ],
            [L.spireX * 1.08, L.moundH + 0.78 * S, L.spireZ * 1.06],
            [L.spireX * 0.94, L.moundH + 1.56 * S, L.spireZ * 0.94],
            [L.spireX * 0.76, L.spireH, L.spireZ * 0.78]
        ];
        const spireStalk = markNamedPart(makeMesh(
            'nest_spore_spire_stalk',
            makeTaperedTube(spirePts, [0.34 * S, 0.24 * S, 0.16 * S, 0.11 * S], lodSeg(14, 10), lodSeg(10, 6)),
            matChitin
        ));
        spireGroup.add(spireStalk);

        const sacBulb = markNamedPart(makeMesh(
            'nest_spore_sac_bulb',
            makeSmoothBlob(0.28 * S, { wSeg: 14, hSeg: 12, amp: 0.10, scaleX: 1.05, scaleY: 1.24, scaleZ: 1.05, seed: 88 }),
            matBioGlow,
            false
        ));
        sacBulb.position.set(L.spireX * 0.76, L.spireH + 0.14 * S, L.spireZ * 0.78);
        spireGroup.add(sacBulb);

        const finGeo = makeRoundedBox(0.08 * S, 0.42 * S, 0.24 * S, 0.025 * S, 2, 2.4, 0.72);
        for (let f = 0; f < 3; f++) {
            const fa = (f / 3) * Math.PI * 2 + 0.4;
            const fin = makeMesh(`nest_spire_fin_${f + 1}`, finGeo, matHorn);
            fin.position.set(
                L.spireX * 0.76 + Math.cos(fa) * 0.22 * S,
                L.spireH - 0.08 * S,
                L.spireZ * 0.78 + Math.sin(fa) * 0.22 * S
            );
            fin.rotation.set(0, -fa + Math.PI * 0.5, 0.34);
            spireGroup.add(fin);
        }
        finGeo.dispose();

        // Organic tendril bridge anchoring spore spire back into main hive dome
        makeStrutBetween(
            'nest_spire_tendril_bridge',
            [L.spireX * 0.94, L.moundH + 1.32 * S, L.spireZ * 0.94],
            [0.36 * S, L.moundH + 1.18 * S, -0.34 * S],
            [0.085 * S, 0.065 * S],
            matMembrane,
            { parent: spireGroup, embed: 0.06 * S, radialSeg: 8 }
        );
    }

    // 8. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.moundH, L.rMound * 0.92], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });
    addSocket('roof_mount', animGroup, [0, L.ventY + 0.32 * S, -0.02 * S], [0, 0, 0], {
        accepts: ['vfx_status', 'prop_small']
    });
    addSocket('vfx_exhaust', animGroup, [0, L.ventY + 0.26 * S, -0.02 * S], [0, 0, 0], {
        accepts: ['vfx_status', 'vfx_breath']
    });

    addAutoCollider(creepPlinth, { name: 'col_nest_base', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider([hiveDome, crownVent], { name: 'col_nest_dome', type: 'sphere', parentNode: animGroup, layer: 'architecture' });
    if (spireGroup) {
        addAutoCollider(spireGroup, { name: 'col_spore_spire', type: 'capsule', parentNode: animGroup, layer: 'foliage' });
    }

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