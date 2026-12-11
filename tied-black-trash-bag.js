// Asset: tied_black_trash_bag | Pack: loot_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'tied_black_trash_bag',
    name: 'Tied Black Trash Bag',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'destructible_prop'],
    sceneTags: ['trash', 'bag', 'waste', 'clutter', 'garbage', 'vinyl_chibi', 'loot'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'common', options: ['common', 'rare', 'epic'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bulgeFactor: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 },
        tieStyle: { type: 'select', group: 'structure', default: 'rabbit_ears', options: ['rabbit_ears', 'plastic_loop'] },
        leakageState: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Standard Garbage Bag', values: { rarity: 'common', accentColor: '', bulgeFactor: 1.0, tieStyle: 'rabbit_ears', leakageState: false, scale: 1.0 } },
        compact_min: { label: 'Small Waste Bag', values: { rarity: 'common', accentColor: '', bulgeFactor: 0.8, tieStyle: 'plastic_loop', leakageState: false, scale: 0.80 } },
        grand_max: { label: 'Stuffed Industrial Bag', values: { rarity: 'epic', accentColor: '', bulgeFactor: 1.2, tieStyle: 'rabbit_ears', leakageState: false, scale: 1.20 } },
        night_or_state: { label: 'Glowing Radioactive Waste', values: { rarity: 'epic', accentColor: '#00E5FF', bulgeFactor: 1.1, tieStyle: 'rabbit_ears', leakageState: true, scale: 1.0 } },
        alt_silhouette: { label: 'Toxic Spill Bag', values: { rarity: 'rare', accentColor: '#3B8C5A', bulgeFactor: 1.0, tieStyle: 'plastic_loop', leakageState: true, scale: 1.0 } }
    },
    relatedAssets: ['stylized_treasure_chest', 'waste_disposal_bin', 'hazardous_waste_barrel', 'garbage_dump_clutter'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeRoundedBox,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['common', 'rare', 'epic'], 'common');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bulgeFactor = clamp(options.bulgeFactor, 0.8, 1.25, 1.0);
    const tieStyle = pick(options.tieStyle, ['rabbit_ears', 'plastic_loop'], 'rabbit_ears');
    const leakageState = Boolean(options.leakageState);
    const S = clamp(options.scale, 0.8, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, bulgeFactor, tieStyle, leakageState, scale: S });

    // Design-coherent palettes
    const PALETTES = {
        common: { base: '#25292F', tie: '#1B1E22', accent: '#D4A24C' },
        rare: { base: '#1C2623', tie: '#4A8C5D', accent: '#56A846' },
        epic: { base: '#2A1F30', tie: '#FF3B6B', accent: '#FF3B6B' }
    };
    const pal = PALETTES[rarity] || PALETTES.common;
    const tieHex = resolveHex(accentColor, pal.tie);

    const L = strictLayout({
        S,
        baseR: 0.16 * S * bulgeFactor,
        height: 0.38 * S,
        neckY: 0.31 * S,
        neckR: 0.046 * S,
        puckerH: 0.08 * S
    });

    // Asset materials conforming to the PBR Ladder
    const matBag = makeMat('mat_trash_bag', 'primary_surface', {
        color: pal.base,
        roughness: 0.34,
        metalness: 0.08,
        microKind: 'rubber',
        normalScale: 0.45
    });

    const matTie = makeMat('mat_trash_tie', 'secondary_trim', {
        color: tieHex,
        roughness: 0.42,
        metalness: 0.05,
        microKind: 'leather'
    });

    const matGlow = makeMat('mat_toxic_glow', 'emissive_core', {
        color: tieHex,
        roughness: 0.22,
        metalness: 0.10,
        emissive: tieHex,
        emissiveIntensity: leakageState ? 1.60 : 0.0,
        dayEmissive: tieHex,
        dayEmissiveIntensity: leakageState ? 0.40 : 0.0,
        nightEmissive: tieHex,
        nightEmissiveIntensity: leakageState ? 1.80 : 0.0,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.common;
        const tieCol = rHex(applied.accentColor, p.tie);
        if (matByName.mat_trash_bag) {
            matByName.mat_trash_bag.color.set(p.base);
        }
        if (matByName.mat_trash_tie) {
            matByName.mat_trash_tie.color.set(tieCol);
        }
        if (matByName.mat_toxic_glow) {
            matByName.mat_toxic_glow.color.set(tieCol);
            setDayEmissive(matByName.mat_toxic_glow, tieCol, applied.leakageState ? 0.40 : 0.0);
            setNightEmissive(matByName.mat_toxic_glow, tieCol, applied.leakageState ? 1.80 : 0.0);
        }
    });

    // Primary Bulging Bag Core Geometry (watertight lathe profile)
    const bagGeo = makeLatheProfile([
        [0, 0],
        [L.baseR * 0.72, 0],
        [L.baseR, L.height * 0.15],
        [L.baseR * 1.15, L.height * 0.42],
        [L.baseR * 0.98, L.height * 0.70],
        [L.neckR, L.neckY],
        [L.neckR * 1.25, L.neckY + L.puckerH * 0.42],
        [L.neckR * 0.55, L.neckY + L.puckerH],
        [0, L.neckY + L.puckerH * 0.95]
    ], 16);
    animGroup.add(markNamedPart(makeMesh('bag_core', bagGeo, matBag)));
    bagGeo.dispose();

    // Secondary Asymmetric organic bumps (chibi stylistic direction)
    const bumpGeo = makeSmoothBlob(0.062 * S, { wSeg: 8, hSeg: 8, amp: 0.008 * S, freq: 2 });
    const bump1 = makeMesh('bag_organic_bump_l', bumpGeo, matBag);
    bump1.position.set(-L.baseR * 0.76, L.height * 0.32, L.baseR * 0.45);
    bump1.rotation.set(0.1, 0, 0.4);
    animGroup.add(bump1);

    const bump2 = makeMesh('bag_organic_bump_r', bumpGeo, matBag);
    bump2.position.set(L.baseR * 0.65, L.height * 0.22, -L.baseR * 0.60);
    bump2.rotation.set(-0.2, 0.5, -0.15);
    animGroup.add(bump2);
    bumpGeo.dispose();

    // Tied neck band / Cinch collar
    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.neckR * 0.88, L.neckY - 0.010 * S],
        [L.neckR * 1.18, L.neckY - 0.005 * S],
        [L.neckR * 1.18, L.neckY + 0.008 * S],
        [L.neckR * 0.88, L.neckY + 0.012 * S]
    ], 14));
    animGroup.add(makeMesh('bag_neck_cinch', collarGeo, matTie));
    collarGeo.dispose();

    // Top structures (Tied Ears / rabbit ears or plastic loops)
    if (tieStyle === 'rabbit_ears') {
        const leftEarPts = [
            [-0.012 * S, L.neckY, 0],
            [-0.024 * S, L.neckY + 0.04 * S, 0.018 * S],
            [-0.056 * S, L.neckY + 0.088 * S, 0.046 * S],
            [-0.068 * S, L.neckY + 0.12 * S, 0.038 * S],
            [-0.042 * S, L.neckY + 0.13 * S, 0.012 * S],
            [-0.010 * S, L.neckY + 0.04 * S, 0]
        ];
        const leftEarGeo = makeTaperedTube(leftEarPts, [0.012 * S, 0.018 * S, 0.022 * S, 0.015 * S, 0.008 * S, 0.005 * S], 8, 6, { profile: 'strap' });
        const leftEarMesh = makeMesh('bag_tie_ear_l', leftEarGeo, matTie);
        animGroup.add(leftEarMesh);
        leftEarGeo.dispose();

        const rightEarPts = [
            [0.010 * S, L.neckY, 0],
            [0.030 * S, L.neckY + 0.05 * S, -0.012 * S],
            [0.068 * S, L.neckY + 0.096 * S, -0.032 * S],
            [0.085 * S, L.neckY + 0.11 * S, -0.024 * S],
            [0.055 * S, L.neckY + 0.125 * S, -0.008 * S],
            [0.008 * S, L.neckY + 0.04 * S, 0]
        ];
        const rightEarGeo = makeTaperedTube(rightEarPts, [0.012 * S, 0.016 * S, 0.020 * S, 0.014 * S, 0.008 * S, 0.005 * S], 8, 6, { profile: 'strap' });
        const rightEarMesh = makeMesh('bag_tie_ear_r', rightEarGeo, matTie);
        animGroup.add(rightEarMesh);
        rightEarGeo.dispose();
    } else {
        // Plastic Loop style handles
        const loopPts = [];
        for (let i = 0; i <= 8; i++) {
            const angle = (i / 8) * Math.PI;
            const x = Math.cos(angle) * 0.05 * S;
            const y = L.neckY + Math.sin(angle) * 0.068 * S;
            loopPts.push([x, y, 0]);
        }
        const loopGeo = makeTaperedTube(loopPts, 0.007 * S, 10, 6, { profile: 'round' });
        const loop1 = makeMesh('bag_tie_loop_front', loopGeo, matTie);
        loop1.rotation.set(0.12, 0.2, 0);
        animGroup.add(loop1);

        const loop2 = makeMesh('bag_tie_loop_back', loopGeo, matTie);
        loop2.rotation.set(-0.12, -0.2, 0);
        animGroup.add(loop2);
        loopGeo.dispose();
    }

    // Optional toxic sludge leak detailing floor contact point
    if (leakageState) {
        const puddleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0.002 * S],
            [L.baseR * 0.65, 0.002 * S],
            [L.baseR * 1.35, 0.004 * S],
            [L.baseR * 1.45, 0.001 * S],
            [0, 0]
        ], 14));
        const puddleMesh = makeMesh('toxic_leak_puddle', puddleGeo, matGlow, false);
        puddleMesh.position.set(0.015 * S, 0, 0.01 * S);
        animGroup.add(puddleMesh);
        puddleGeo.dispose();

        // Droplet on side of bag
        const dropPts = [
            [0, L.height * 0.35, 0],
            [0.002 * S, L.height * 0.28, 0.002 * S],
            [0.008 * S, L.height * 0.20, 0.006 * S],
            [0.004 * S, L.height * 0.12, 0.008 * S],
            [0, L.height * 0.08, 0.005 * S]
        ];
        const dropGeo = makeTaperedTube(dropPts, [0.002 * S, 0.004 * S, 0.007 * S, 0.006 * S, 0.002 * S], 6, 5, { profile: 'round' });
        const dropMesh = makeMesh('toxic_drop_trail', dropGeo, matGlow, false);
        dropMesh.position.set(L.baseR * 0.80, 0, L.baseR * 0.40);
        dropMesh.rotation.set(0, 0.4, 0);
        animGroup.add(dropMesh);
        dropGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.height * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_trash_bag', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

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