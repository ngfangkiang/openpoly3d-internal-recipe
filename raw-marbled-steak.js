// Asset: raw_marbled_steak | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Description: Sepotong daging stik marbling mentah (raw T-Bone/Ribeye) dengan tekstur marbling 3D, lemak sisi, dan tulang.

export const meta = {
    id: 'raw_marbled_steak',
    name: 'Raw Marbled Steak',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.25, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_food'],
    sceneTags: ['meat', 'steak', 'raw', 'marbled', 'wagyu', 'food', 'chibi_vinyl'],
    region: [],
    cameraPreset: { fov: 32, azimuthDeg: 42, elevationDeg: 28, fillRatio: 0.74 },
    parameters: {
        meatType: { type: 'select', group: 'style', default: 'wagyu', options: ['wagyu', 'standard', 'frozen'] },
        thickness: { type: 'number', group: 'proportion', default: 1.0, min: 0.6, max: 1.4, step: 0.1 },
        marblingRatio: { type: 'number', group: 'proportion', default: 0.8, min: 0.2, max: 1.2, step: 0.1 },
        hasBone: { type: 'boolean', group: 'structure', default: true },
        frozenMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.3, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'A5 Wagyu Ribeye', values: { meatType: 'wagyu', thickness: 1.0, marblingRatio: 0.8, hasBone: true, frozenMode: false, scale: 1.0 } },
        compact_min: { label: 'Standard Tenderloin Strip', values: { meatType: 'standard', thickness: 0.7, marblingRatio: 0.3, hasBone: false, frozenMode: false, scale: 0.85 } },
        grand_max: { label: 'Mega T-Bone Tomahawk', values: { meatType: 'wagyu', thickness: 1.3, marblingRatio: 1.1, hasBone: true, frozenMode: false, scale: 1.25 } },
        night_or_state: { label: 'Chilled Ice Steak', values: { meatType: 'frozen', thickness: 1.0, marblingRatio: 0.6, hasBone: true, frozenMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Lean Boneless Medallion', values: { meatType: 'standard', thickness: 1.2, marblingRatio: 0.4, hasBone: false, frozenMode: false, scale: 1.0 } }
    },
    relatedAssets: ['stylized_cooking_pot', 'chef_hat_accessory', 'food_rations_pack', 'camping_stove'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const meatType = pick(options.meatType, ['wagyu', 'standard', 'frozen'], 'wagyu');
    const thickness = clamp(options.thickness, 0.6, 1.4, 1.0);
    const marblingRatio = clamp(options.marblingRatio, 0.2, 1.2, 0.8);
    const hasBone = options.hasBone !== undefined ? Boolean(options.hasBone) : true;
    const frozenMode = Boolean(options.frozenMode);
    const S = clamp(options.scale, 0.8, 1.3, 1.0);

    setAppliedOptions({ meatType, thickness, marblingRatio, hasBone, frozenMode, scale: S });

    const PALETTES = {
        wagyu: { meat: '#C93B4B', fat: '#FFF6E5', bone: '#EEF5FB', ice: '#8FD3F4' },
        standard: { meat: '#9B2C2C', fat: '#F4E8D1', bone: '#E2E8F0', ice: '#8FD3F4' },
        frozen: { meat: '#A0525D', fat: '#E6EBF3', bone: '#D1D5DB', ice: '#BEE3F8' }
    };
    const pal = PALETTES[meatType] || PALETTES.wagyu;

    const L = strictLayout({
        S,
        thick: 0.06 * thickness * S,
        width: 0.26 * S,
        length: 0.20 * S,
        rBone: 0.024 * S
    });

    const matMeat = makeMat('mat_steak_meat', 'primary_surface', { color: pal.meat, roughness: 0.62, metalness: 0.04 });
    const matFat = makeMat('mat_steak_fat', 'secondary_trim', { color: pal.fat, roughness: 0.54, metalness: 0.02 });
    const matBone = makeMat('mat_steak_bone', 'stone_mineral', { color: pal.bone, roughness: 0.82, metalness: 0.0, microKind: 'horn_bone' });
    const matFrost = makeMat('mat_steak_frost', 'glass_clear', { color: pal.ice, roughness: 0.12, metalness: 0.25, transparent: true, opacity: 0.45, side: THREE.FrontSide, depthWrite: false });

    registerStyleUpdater((applied, { matByName }) => {
        const p = PALETTES[applied.meatType] || PALETTES.wagyu;
        if (matByName.mat_steak_meat) matByName.mat_steak_meat.color.set(applied.frozenMode ? PALETTES.frozen.meat : p.meat);
        if (matByName.mat_steak_fat) matByName.mat_steak_fat.color.set(applied.frozenMode ? PALETTES.frozen.fat : p.fat);
        if (matByName.mat_steak_bone) matByName.mat_steak_bone.color.set(applied.frozenMode ? PALETTES.frozen.bone : p.bone);
    });

    const baseShapeGeo = makeRoundedBox(L.width, L.thick, L.length, 0.028 * S, 2, 2.5);
    animGroup.add(markNamedPart(makeMesh('steak_meat_base', baseShapeGeo, matMeat, false)));
    baseShapeGeo.dispose();

    const fatRimPts = [];
    const steps = 16;
    for (let i = 0; i <= steps; i++) {
        const theta = (i / steps) * Math.PI * 0.9 + 0.05;
        const rx = (L.width * 0.51) * Math.cos(theta);
        const rz = (L.length * 0.51) * Math.sin(theta);
        fatRimPts.push([rx, 0, rz]);
    }
    const fatRimGeo = makeTaperedTube(fatRimPts, 0.015 * S, 12, 6, { profile: 'strap' });
    const fatRimMesh = makeMesh('steak_fat_rim', fatRimGeo, matFat);
    fatRimMesh.position.y = 0;
    animGroup.add(fatRimMesh);
    fatRimGeo.dispose();

    if (hasBone) {
        const boneCenterZ = L.length * 0.15;
        const bonePts = [
            [-L.width * 0.25, 0, boneCenterZ],
            [0, 0, boneCenterZ - 0.02 * S],
            [L.width * 0.25, 0, boneCenterZ]
        ];
        const boneGeo = makeTaperedTube(bonePts, L.rBone, 12, 6, { profile: 'round' });
        const boneMesh = makeMesh('steak_t_bone', boneGeo, matBone);
        boneMesh.position.y = 0.002 * S;
        animGroup.add(boneMesh);
        boneGeo.dispose();

        const boneCapGeo = new THREE.SphereGeometry(L.rBone * 1.15, 10, 8);
        for (const endX of [-L.width * 0.25, L.width * 0.25]) {
            const cap = makeMesh(`steak_bone_cap_${endX < 0 ? 'L' : 'R'}`, boneCapGeo, matBone);
            cap.position.set(endX, 0.002 * S, boneCenterZ);
            animGroup.add(cap);
        }
        boneCapGeo.dispose();
    }

    const marbleCount = Math.floor(8 * marblingRatio);
    const marbleGeo = new THREE.BoxGeometry(0.018 * S, 0.006 * S, 0.014 * S);
    for (let i = 0; i < marbleCount; i++) {
        const randX = (Math.sin(i * 1.54) * L.width * 0.32);
        const randZ = (Math.cos(i * 2.37) * L.length * 0.32);
        const rotY = (i * 0.45) % Math.PI;

        const stripe = makeMesh(`steak_marbling_${i + 1}`, marbleGeo, matFat);
        stripe.position.set(randX, L.thick * 0.5 + 0.0005 * S, randZ);
        stripe.rotation.y = rotY;
        animGroup.add(stripe);

        const stripeB = makeMesh(`steak_marbling_bot_${i + 1}`, marbleGeo, matFat);
        stripeB.position.set(randX, -L.thick * 0.5 - 0.0005 * S, randZ);
        stripeB.rotation.y = -rotY;
        animGroup.add(stripeB);
    }
    marbleGeo.dispose();

    if (frozenMode) {
        const frostShellGeo = makeRoundedBox(L.width + 0.008 * S, L.thick + 0.008 * S, L.length + 0.008 * S, 0.032 * S, 2, 2.5);
        const frostShell = makeMesh('steak_frost_shell', frostShellGeo, matFrost, false);
        animGroup.add(frostShell);
        frostShellGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.thick * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_steak_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}