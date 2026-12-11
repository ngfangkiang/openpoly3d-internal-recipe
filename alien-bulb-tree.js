// Asset: alien_bulb_tree | Pack: alien_exoplanet | OpenPoly3D V1.0 Recipe
// Vinyl-chibi bioluminescent alien bulb tree with flared roots, layered spore crown & asymmetric hanging pods.
// Rig: static_diorama | Pivot: bottom-center | Align: bottom-only

export const meta = {
    id: 'alien_bulb_tree',
    name: 'Alien Bulb Tree',
    pack: 'alien_exoplanet',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.3, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['bioluminescent_flora', 'night_glow', 'equippable_sockets'],
    sceneTags: ['alien', 'tree', 'bulb', 'bioluminescent', 'exoplanet', 'flora', 'nature', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'biolum_teal', options: ['biolum_teal', 'magenta_nebula', 'amber_spore'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        trunkHeight: { type: 'number', group: 'proportion', default: 3.2, min: 2.4, max: 4.0, step: 0.4 },
        bulbTierCount: { type: 'number', group: 'structure', default: 5, min: 3, max: 6, step: 1 },
        hasHangingPods: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Biolum Teal Bulb Tree', values: { colorway: 'biolum_teal', accentColor: '', trunkHeight: 3.2, bulbTierCount: 5, hasHangingPods: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Young Sapling Bulb', values: { colorway: 'biolum_teal', accentColor: '', trunkHeight: 2.4, bulbTierCount: 3, hasHangingPods: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Elder Nebula Canopy', values: { colorway: 'magenta_nebula', accentColor: '', trunkHeight: 4.0, bulbTierCount: 6, hasHangingPods: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Nocturnal Spore Glow', values: { colorway: 'biolum_teal', accentColor: '#00E5FF', trunkHeight: 3.4, bulbTierCount: 5, hasHangingPods: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Amber Desert Bulb', values: { colorway: 'amber_spore', accentColor: '#FF9E2C', trunkHeight: 2.8, bulbTierCount: 4, hasHangingPods: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['alien_crystal_cluster', 'exoplanet_spore_pod', 'biolum_fungal_arch', 'alien_rover_beacon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        seed, rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile, makeMat, makeMesh,
        makeRoundedBox, makeLatheProfile, makeSmoothBlob, makeTaperedTube,
        makeFaceted, makeStrutBetween, makeBranchingTree,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['biolum_teal', 'magenta_nebula', 'amber_spore'], 'biolum_teal');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const trunkHeight = clamp(options.trunkHeight, 2.4, 4.0, 3.2);
    const bulbTierCount = clampInt(options.bulbTierCount, 3, 6, 5);
    const hasHangingPods = options.hasHangingPods !== undefined ? Boolean(options.hasHangingPods) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, trunkHeight, bulbTierCount, hasHangingPods, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'nature_structure', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        biolum_teal: {
            bark: '#3B2F4A', soil: '#524964', calyx: '#2B8E88',
            bulb: '#52DFC8', fungus: '#6E5AA8', crystal: '#7CF2FF',
            ring: '#C79B52', glow: '#00E5FF'
        },
        magenta_nebula: {
            bark: '#35263F', soil: '#4C3D58', calyx: '#8D367B',
            bulb: '#E566A8', fungus: '#5C448C', crystal: '#FF8AD4',
            ring: '#D4A24C', glow: '#FF3B6B'
        },
        amber_spore: {
            bark: '#4A362C', soil: '#63534A', calyx: '#9E5B2E',
            bulb: '#EFA648', fungus: '#6F7A38', crystal: '#FFD27A',
            ring: '#B88940', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.biolum_teal;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rPlinth: 1.68 * S,
        plinthH: 0.34 * S,
        trunkBaseY: 0.28 * S,
        trunkH: trunkHeight * S,
        rTrunk: (0.28 + (trunkHeight - 2.4) * 0.03) * S,
        bulbTierCount,
        hasHangingPods,
        rHeroBulb: 0.66 * S,
        heroBulbH: 1.12 * S,
        rTipBulb: 0.34 * S,
        rPod: 0.14 * S
    });

    const matBark = makeMat('mat_alien_bark', 'wood_natural', {
        color: pal.bark, roughness: 0.88, metalness: 0.04,
        microKind: roleProfile.primaryMicroKind || 'bark', aoMode: 'cool'
    });
    const matSoil = makeMat('mat_alien_soil', 'stone_mineral', {
        color: pal.soil, roughness: 0.90, metalness: 0.02, microKind: 'stone'
    });
    const matCalyx = makeMat('mat_alien_calyx', 'primary_surface', {
        color: pal.calyx, roughness: 0.46, metalness: 0.06, aoMode: 'warm'
    });
    const matBulb = makeMat('mat_alien_bulb', 'organic_skin', {
        color: pal.bulb, roughness: 0.26, metalness: 0.08,
        clearcoat: 0.35, clearcoatRoughness: 0.18, aoMode: 'warm'
    });
    const matFungus = makeMat('mat_alien_fungus', 'cloth_accent', {
        color: pal.fungus, roughness: 0.78, metalness: 0.02, aoMode: 'warm'
    });
    const matRing = makeMat('mat_alien_ring', 'metal_hardware', {
        color: pal.ring, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.86
    });
    const matCrystal = makeMat('mat_alien_crystal', 'glass_clear', {
        color: pal.crystal, roughness: 0.12, metalness: 0.16, hdrMetalness: 0.34,
        transparent: true, opacity: 0.82, depthWrite: false, side: THREE.FrontSide
    });
    const matCore = makeMat('mat_alien_core', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    registerMaterialEffect(matCore, { pulseHz: 0.45, pulseAmpRange: [0.84, 1.16] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.biolum_teal;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_alien_bark) matByName.mat_alien_bark.color.set(p.bark);
        if (matByName.mat_alien_soil) matByName.mat_alien_soil.color.set(p.soil);
        if (matByName.mat_alien_calyx) matByName.mat_alien_calyx.color.set(p.calyx);
        if (matByName.mat_alien_bulb) matByName.mat_alien_bulb.color.set(p.bulb);
        if (matByName.mat_alien_fungus) matByName.mat_alien_fungus.color.set(p.fungus);
        if (matByName.mat_alien_ring) matByName.mat_alien_ring.color.set(p.ring);
        if (matByName.mat_alien_crystal) matByName.mat_alien_crystal.color.set(p.crystal);
        if (matByName.mat_alien_core) {
            matByName.mat_alien_core.color.set(g);
            setDayEmissive(matByName.mat_alien_core, g, 0.28);
            setNightEmissive(matByName.mat_alien_core, g, 1.55);
        }
    });

    // 1. Stepped exoplanet diorama plinth (bottom strictly at y = 0)
    const plinthGeo = makeLatheProfile([
        [0, 0],
        [L.rPlinth * 0.96, 0],
        [L.rPlinth, L.plinthH * 0.34],
        [L.rPlinth * 0.92, L.plinthH * 0.72],
        [L.rPlinth * 0.78, L.plinthH * 0.96],
        [0, L.plinthH]
    ], 16);
    const plinth = markNamedPart(makeMesh('exo_plinth_base', plinthGeo, matSoil));
    animGroup.add(plinth);

    const mossPadGeo = makeLatheProfile([
        [0, 0],
        [L.rPlinth * 0.72, 0],
        [L.rPlinth * 0.68, 0.08 * S],
        [L.rPlinth * 0.45, 0.14 * S],
        [0, 0.16 * S]
    ], 14);
    const mossPad = markNamedPart(makeMesh('exo_moss_mound', mossPadGeo, matFungus));
    mossPad.position.set(0, L.plinthH - 0.03 * S, 0);
    animGroup.add(mossPad);

    // 2. Branching alien trunk with 1.65x root flare
    const tree = makeBranchingTree('alien_bulb_trunk', matBark, {
        trunkHeight: L.trunkH,
        baseRadius: L.rTrunk,
        rootFlare: 1.65,
        branchCount: L.bulbTierCount,
        subBranches: 2,
        lean: 0.08,
        seed
    });
    markNamedPart(tree.trunkMesh);
    tree.group.position.set(0, L.trunkBaseY, 0);
    animGroup.add(tree.group);

    // Sculpted buttress root tendons bridging lower trunk into plinth
    for (let i = 0; i < 4; i++) {
        const ang = (i / 4) * Math.PI * 2 + 0.42 + (rand() - 0.5) * 0.25;
        const rMid = L.rPlinth * 0.38;
        const rOut = L.rPlinth * 0.64;
        const rootPts = [
            [Math.cos(ang) * L.rTrunk * 0.55, L.trunkBaseY + 0.62 * S, Math.sin(ang) * L.rTrunk * 0.55],
            [Math.cos(ang) * rMid, L.plinthH + 0.26 * S, Math.sin(ang) * rMid],
            [Math.cos(ang) * rOut, L.plinthH - 0.04 * S, Math.sin(ang) * rOut]
        ];
        const rootMesh = makeMesh(
            `alien_buttress_root_${i + 1}`,
            makeTaperedTube(rootPts, [L.rTrunk * 0.44, L.rTrunk * 0.34, L.rTrunk * 0.18], 8, 7),
            matBark
        );
        animGroup.add(rootMesh);
    }

    // Chitin bark collar rings around lower trunk
    for (const [ci, cy, cr] of [[1, 0.72 * S, L.rTrunk * 1.12], [2, 1.38 * S, L.rTrunk * 0.96]]) {
        const collarGeo = makeLatheProfile([
            [0, 0], [cr * 0.94, 0], [cr * 1.08, 0.05 * S],
            [cr * 1.04, 0.11 * S], [cr * 0.88, 0.14 * S], [0, 0.14 * S]
        ], 12);
        const collar = makeMesh(`trunk_chitin_ring_${ci}`, collarGeo, matRing);
        collar.position.set(0, cy, 0);
        collar.rotation.set((rand() - 0.5) * 0.12, 0, (rand() - 0.5) * 0.12);
        tree.group.add(collar);
    }

    // 3. Hero Apex Alien Bulb Crown (parented in tree.group at canopyCenter)
    const cx = tree.canopyCenter[0];
    const cy = tree.canopyCenter[1] + 0.08 * S;
    const cz = tree.canopyCenter[2];

    makeStrutBetween(
        'hero_crown_neck_bridge',
        [0, L.trunkH * 0.82, 0],
        [cx, cy + 0.06 * S, cz],
        [L.rTrunk * 0.62, L.rTrunk * 0.48],
        matBark,
        { parent: tree.group, embed: 0.04 * S, radialSeg: 8 }
    );

    const calyxCupGeo = makeLatheProfile([
        [0, 0],
        [L.rHeroBulb * 0.34, 0.02 * S],
        [L.rHeroBulb * 0.84, 0.24 * S],
        [L.rHeroBulb * 0.98, 0.46 * S],
        [L.rHeroBulb * 0.76, 0.52 * S],
        [0, 0.40 * S]
    ], 14);
    const calyxCup = markNamedPart(makeMesh('hero_calyx_cup', calyxCupGeo, matCalyx));
    calyxCup.position.set(cx, cy - 0.12 * S, cz);
    tree.group.add(calyxCup);

    const heroBulbGeo = makeLatheProfile([
        [0, 0],
        [L.rHeroBulb * 0.54, 0.06 * S],
        [L.rHeroBulb * 0.96, 0.30 * S],
        [L.rHeroBulb * 1.0, 0.56 * S],
        [L.rHeroBulb * 0.76, 0.84 * S],
        [L.rHeroBulb * 0.38, 1.02 * S],
        [0, L.heroBulbH]
    ], 16);
    const heroBulb = markNamedPart(makeMesh('hero_apex_bulb', heroBulbGeo, matBulb));
    heroBulb.position.set(cx, cy + 0.04 * S, cz);
    tree.group.add(heroBulb);

    const apexCollarGeo = makeLatheProfile([
        [0, 0], [0.22 * S, 0], [0.26 * S, 0.05 * S], [0.19 * S, 0.10 * S], [0, 0.10 * S]
    ], 12);
    const apexCollar = makeMesh('hero_apex_collar', apexCollarGeo, matRing);
    apexCollar.position.set(cx, cy + L.heroBulbH - 0.06 * S, cz);
    tree.group.add(apexCollar);

    const apexCore = markNamedPart(makeMesh(
        'hero_apex_core',
        makeSmoothBlob(0.18 * S, { wSeg: 10, hSeg: 8, amp: 0.06, scaleX: 1.0, scaleY: 1.18, scaleZ: 1.0 }),
        matCore,
        false
    ));
    apexCore.position.set(cx, cy + L.heroBulbH + 0.10 * S, cz);
    tree.group.add(apexCore);

    // 6 radial cupped calyx petals framing hero bulb (strong top-down & 3/4 silhouette)
    const petalGeo = makeSmoothBlob(0.28 * S, { wSeg: 9, hSeg: 7, amp: 0.08, scaleX: 0.78, scaleY: 1.45, scaleZ: 0.38 });
    for (let p = 0; p < 6; p++) {
        const pang = (p / 6) * Math.PI * 2 + 0.26;
        const petal = makeMesh(`hero_calyx_petal_${p + 1}`, petalGeo, matCalyx);
        petal.position.set(
            cx + Math.cos(pang) * L.rHeroBulb * 0.78,
            cy + 0.38 * S,
            cz + Math.sin(pang) * L.rHeroBulb * 0.78
        );
        petal.rotation.set(0, -pang + Math.PI * 0.5, 0);
        petal.rotateX(0.46);
        tree.group.add(petal);
    }
    petalGeo.dispose();

    // 4. Branch-Tip Bulbs & Cloud-Puff Spore Canopies
    const tipBulbGeo = makeLatheProfile([
        [0, 0],
        [L.rTipBulb * 0.55, 0.05 * S],
        [L.rTipBulb * 1.0, 0.24 * S],
        [L.rTipBulb * 0.82, 0.46 * S],
        [L.rTipBulb * 0.34, 0.62 * S],
        [0, 0.68 * S]
    ], 12);
    const tipCollarGeo = makeLatheProfile([
        [0, 0], [0.15 * S, 0], [0.22 * S, 0.08 * S], [0.16 * S, 0.14 * S], [0, 0.14 * S]
    ], 10);
    const tipCoreGeo = makeSmoothBlob(0.085 * S, { wSeg: 8, hSeg: 6, amp: 0.05 });
    const puffGeo = makeSmoothBlob(0.38 * S, { wSeg: 10, hSeg: 8, amp: 0.10, scaleX: 1.24, scaleY: 0.76, scaleZ: 1.18 });

    const maxTips = Math.min(tree.branchTips.length, L.bulbTierCount + 4);
    for (let i = 0; i < maxTips; i++) {
        const tip = tree.branchTips[i];
        const tx = tip.pos[0];
        const ty = tip.pos[1];
        const tz = tip.pos[2];

        const collar = makeMesh(`branch_tip_collar_${i + 1}`, tipCollarGeo, matCalyx);
        collar.position.set(tx, ty - 0.05 * S, tz);
        tree.group.add(collar);

        if (i % 2 === 0) {
            const bMesh = makeMesh(`branch_alien_bulb_${i + 1}`, tipBulbGeo, matBulb);
            bMesh.position.set(tx, ty + 0.02 * S, tz);
            bMesh.rotation.set((rand() - 0.5) * 0.22, rand() * Math.PI * 2, (rand() - 0.5) * 0.22);
            const bScale = 0.82 + (i % 3) * 0.14;
            bMesh.scale.set(bScale, bScale, bScale);
            tree.group.add(bMesh);

            const pip = makeMesh(`branch_bulb_pip_${i + 1}`, tipCoreGeo, matCore, false);
            pip.position.set(tx, ty + 0.02 * S + 0.68 * S * bScale, tz);
            tree.group.add(pip);
        } else {
            const puff = makeMesh(`branch_spore_puff_${i + 1}`, puffGeo, matCalyx);
            puff.position.set(tx, ty + 0.18 * S, tz);
            puff.rotation.set((rand() - 0.5) * 0.14, rand() * Math.PI * 2, (rand() - 0.5) * 0.14);
            const pScale = 0.86 + (i % 2) * 0.18;
            puff.scale.set(pScale, pScale, pScale);
            tree.group.add(puff);
        }
    }
    tipBulbGeo.dispose(); tipCollarGeo.dispose(); tipCoreGeo.dispose(); puffGeo.dispose();

    // 5. Structure Knob: Asymmetric Hanging Lantern Pods, Bracket Fungi & Exo-Crystals
    if (L.hasHangingPods) {
        const podHoodGeo = makeLatheProfile([
            [0, 0], [L.rPod * 1.12, 0.02 * S], [L.rPod * 0.92, 0.09 * S], [0, 0.12 * S]
        ], 10);
        const podBodyGeo = makeLatheProfile([
            [0, 0], [L.rPod * 0.42, 0.04 * S], [L.rPod * 0.96, 0.15 * S],
            [L.rPod * 0.82, 0.26 * S], [0, 0.30 * S]
        ], 10);

        const podCount = Math.min(3, maxTips);
        for (let h = 0; h < podCount; h++) {
            const tip = tree.branchTips[h];
            const hangLen = (0.64 + h * 0.16) * S;
            const swayX = (h === 0 ? 0.14 : h === 1 ? -0.12 : 0.08) * S;
            const swayZ = (h === 2 ? -0.14 : 0.10) * S;
            const vinePts = [
                [tip.pos[0], tip.pos[1] + 0.02 * S, tip.pos[2]],
                [tip.pos[0] + swayX * 0.6, tip.pos[1] - hangLen * 0.52, tip.pos[2] + swayZ * 0.6],
                [tip.pos[0] + swayX, tip.pos[1] - hangLen, tip.pos[2] + swayZ]
            ];
            const vine = markNamedPart(makeMesh(
                `hanging_vine_${h + 1}`,
                makeTaperedTube(vinePts, [0.036 * S, 0.026 * S, 0.022 * S], 8, 6),
                matBark
            ));
            tree.group.add(vine);

            const endX = vinePts[2][0];
            const endY = vinePts[2][1];
            const endZ = vinePts[2][2];
            const hood = makeMesh(`hanging_pod_hood_${h + 1}`, podHoodGeo, matRing);
            hood.position.set(endX, endY - 0.06 * S, endZ);
            const pod = markNamedPart(makeMesh(`hanging_lantern_pod_${h + 1}`, podBodyGeo, matCore, false));
            pod.position.set(endX, endY - 0.34 * S, endZ);
            tree.group.add(hood, pod);
        }
        podHoodGeo.dispose(); podBodyGeo.dispose();

        // Asymmetric bracket fungi shelves on -X side of lower trunk
        const shelfGeo = makeSmoothBlob(0.24 * S, { wSeg: 10, hSeg: 6, amp: 0.09, scaleX: 1.25, scaleY: 0.34, scaleZ: 1.05 });
        for (const [fi, fy, fang, fsc] of [
            [1, 0.88 * S, Math.PI * 0.88, 1.05],
            [2, 1.18 * S, Math.PI * 1.08, 0.82],
            [3, 1.46 * S, Math.PI * 0.95, 0.66]
        ]) {
            const shelf = makeMesh(`trunk_bracket_fungus_${fi}`, shelfGeo, matFungus);
            shelf.position.set(
                Math.cos(fang) * (L.rTrunk * 0.88),
                L.trunkBaseY + fy,
                Math.sin(fang) * (L.rTrunk * 0.88)
            );
            shelf.scale.set(fsc, fsc, fsc);
            shelf.rotation.set(0.08, -fang, -0.06);
            animGroup.add(shelf);
        }
        shelfGeo.dispose();

        // Asymmetric faceted exo-crystal cluster seated strictly inside plinth footprint
        for (const [ki, kx, kz, kh, kr, kTiltX, kTiltZ] of [
            [1, -0.82 * S, 0.44 * S, 0.62 * S, 0.13 * S, 0.16, 0.18],
            [2, -0.66 * S, 0.56 * S, 0.44 * S, 0.10 * S, -0.14, 0.24],
            [3, -0.92 * S, 0.28 * S, 0.36 * S, 0.085 * S, 0.22, -0.16]
        ]) {
            const rawCrys = makeLatheProfile([
                [0, 0], [kr, 0.04 * S], [kr * 0.88, kh * 0.72], [0, kh]
            ], 6);
            const crysGeo = makeFaceted(rawCrys, true);
            const crys = makeMesh(`exo_crystal_shard_${ki}`, crysGeo, matCrystal, false);
            crys.position.set(kx, L.plinthH - 0.04 * S, kz);
            crys.rotation.set(kTiltX, ki * 1.1, kTiltZ);
            animGroup.add(crys);
        }
    }

    // 6. Grounded Plinth Boulders, Mini Sprouts & 512px Exo-Botanical Specimen Marker
    const rockGeo = makeSmoothBlob(0.24 * S, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.25, scaleY: 0.72, scaleZ: 1.05 });
    for (const [ri, rx, rz, rsc] of [
        [1, 0.96 * S, -0.58 * S, 1.0],
        [2, -0.86 * S, -0.74 * S, 0.88],
        [3, 0.24 * S, -1.04 * S, 0.76],
        [4, -0.44 * S, 0.92 * S, 0.82]
    ]) {
        const rock = makeMesh(`plinth_regolith_rock_${ri}`, rockGeo, matSoil);
        rock.position.set(rx, L.plinthH + 0.02 * S, rz);
        rock.scale.set(rsc, rsc, rsc);
        rock.rotation.set((rand() - 0.5) * 0.16, rand() * Math.PI * 2, (rand() - 0.5) * 0.16);
        animGroup.add(rock);
    }
    rockGeo.dispose();

    const miniSproutGeo = makeLatheProfile([
        [0, 0], [0.06 * S, 0], [0.14 * S, 0.12 * S], [0.11 * S, 0.24 * S], [0, 0.30 * S]
    ], 10);
    for (const [si, sx, sz, ssc] of [[1, 0.82 * S, 0.52 * S, 1.0], [2, -0.18 * S, -0.86 * S, 0.85]]) {
        const sprout = makeMesh(`ground_sprout_bulb_${si}`, miniSproutGeo, matBulb);
        sprout.position.set(sx, L.plinthH - 0.02 * S, sz);
        sprout.scale.set(ssc, ssc, ssc);
        sprout.rotation.set((rand() - 0.5) * 0.18, 0, (rand() - 0.5) * 0.18);
        animGroup.add(sprout);
    }
    miniSproutGeo.dispose();

    // Chunky Exo-Botanical Field Marker with 512px circular specimen glyph decal
    const markerStone = markNamedPart(makeMesh(
        'exo_specimen_marker',
        makeRoundedBox(0.46 * S, 0.44 * S, 0.18 * S, 0.04 * S, 2, 2.45, 0.90),
        matSoil
    ));
    markerStone.position.set(0.58 * S, L.plinthH + 0.16 * S, 0.84 * S);
    markerStone.rotation.y = 0.28;
    animGroup.add(markerStone);

    const glyphDecalMat = makeCanvasDecal('mat_alien_glyph_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#251D34';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2);
        ctx2d.fill();

        ctx2d.strokeStyle = pal.ring;
        ctx2d.lineWidth = w * 0.045;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();

        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = w * 0.032;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.44, w * 0.18, 0, Math.PI * 2);
        ctx2d.stroke();

        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.62);
        ctx2d.lineTo(w * 0.5, h * 0.80);
        ctx2d.moveTo(w * 0.34, h * 0.72);
        ctx2d.quadraticCurveTo(w * 0.5, h * 0.64, w * 0.66, h * 0.72);
        ctx2d.stroke();

        ctx2d.fillStyle = pal.bulb;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.44, w * 0.07, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 512, height: 512, roughness: 0.32, metalness: 0.14, clipCircle: true });

    mountSurfaceDecal('exo_marker_glyph', markerStone, glyphDecalMat, [0.28 * S, 0.28 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.008 * S, parent: animGroup
    });

    // 7. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, L.rPlinth * 0.84], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('canopy_perch', animGroup, [cx, L.trunkBaseY + cy + L.heroBulbH + 0.18 * S, cz], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });

    addAutoCollider(plinth, { name: 'col_plinth_base', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addCollider({
        name: 'col_tree_trunk',
        type: 'capsule',
        parentNode: animGroup,
        center: [0, L.trunkBaseY + L.trunkH * 0.5, 0],
        radius: L.rTrunk * 1.18,
        height: L.trunkH,
        axis: 'y',
        layer: 'foliage'
    });
    addCollider({
        name: 'col_tree_canopy',
        type: 'sphere',
        parentNode: animGroup,
        center: [cx, L.trunkBaseY + cy + 0.36 * S, cz],
        radius: Math.max(0.95 * S, tree.canopyRadius * 0.85),
        layer: 'foliage'
    });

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