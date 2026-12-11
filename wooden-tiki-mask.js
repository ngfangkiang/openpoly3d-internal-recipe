// Asset: wooden_tiki_mask | Pack: southeast_asia | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'wooden_tiki_mask',
    name: 'Wooden Tiki Mask',
    pack: 'southeast_asia',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'wearable_cosmetic_prop'],
    sceneTags: ['mask', 'tiki', 'tribal', 'wood', 'southeast_asia', 'relic', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 24, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'rare', options: ['common', 'rare', 'epic'] },
        woodGrainStyle: { type: 'select', group: 'style', default: 'warm_teak', options: ['warm_teak', 'weathered_jungle', 'burnt_charcoal'] },
        hornSize: { type: 'number', group: 'structure', default: 0.65, min: 0.0, max: 1.0, step: 0.1 },
        jawStyle: { type: 'select', group: 'structure', default: 'fangs', options: ['flat_teeth', 'fangs', 'tusked'] },
        nightGlow: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Teak Chieftain Shield', values: { rarity: 'rare', woodGrainStyle: 'warm_teak', hornSize: 0.65, jawStyle: 'fangs', nightGlow: false, scale: 1.0 } },
        compact_min: { label: 'Simple Wooden Totem', values: { rarity: 'common', woodGrainStyle: 'warm_teak', hornSize: 0.0, jawStyle: 'flat_teeth', nightGlow: false, scale: 0.85 } },
        grand_max: { label: 'Ancient Horned Idol', values: { rarity: 'epic', woodGrainStyle: 'weathered_jungle', hornSize: 1.0, jawStyle: 'tusked', nightGlow: false, scale: 1.20 } },
        night_or_state: { label: 'Spectral Shaman Mask', values: { rarity: 'epic', woodGrainStyle: 'burnt_charcoal', hornSize: 0.80, jawStyle: 'fangs', nightGlow: true, scale: 1.0 } },
        alt_silhouette: { label: 'Cursed Jungle Mask', values: { rarity: 'rare', woodGrainStyle: 'burnt_charcoal', hornSize: 0.40, jawStyle: 'tusked', nightGlow: false, scale: 1.05 } }
    },
    relatedAssets: ['tribal_curved_dagger', 'voodoo_totem_altar', 'shaman_skull_scepter', 'southeast_asia_shrine_gate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox, makeBeveledExtrude,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['common', 'rare', 'epic'], 'rare');
    const woodGrainStyle = pick(options.woodGrainStyle, ['warm_teak', 'weathered_jungle', 'burnt_charcoal'], 'warm_teak');
    const hornSize = clamp(options.hornSize, 0.0, 1.0, 0.65);
    const jawStyle = pick(options.jawStyle, ['flat_teeth', 'fangs', 'tusked'], 'fangs');
    const nightGlow = Boolean(options.nightGlow);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ rarity, woodGrainStyle, hornSize, jawStyle, nightGlow, scale: S });

    const WOOD_PALETTES = {
        warm_teak: { primary: '#8E5330', backing: '#58301B', trim: '#D68936', gem: '#2CD4A2' },
        weathered_jungle: { primary: '#5A624E', backing: '#3E4437', trim: '#AD7B47', gem: '#2F81F7' },
        burnt_charcoal: { primary: '#2D3133', backing: '#181B1C', trim: '#C93B4B', gem: '#FF9E2C' }
    };
    const pal = WOOD_PALETTES[woodGrainStyle] || WOOD_PALETTES.warm_teak;

    const L = strictLayout({
        S,
        maskW: 0.28 * S,
        maskH: 0.44 * S,
        maskD: 0.06 * S,
        hornRadius: 0.025 * S,
        hornLen: 0.16 * S * hornSize,
        tuskOffset: 0.10 * S
    });

    const matWoodMain = makeMat('mat_tiki_wood', 'wood_natural', {
        color: pal.primary, roughness: 0.76, metalness: 0.04, microKind: 'bark',
        aoMode: 'warm', aoAxis: 'y', aoBottom: 0, aoTop: L.maskH
    });
    const matWoodDark = makeMat('mat_tiki_dark', 'wood_natural', {
        color: pal.backing, roughness: 0.84, metalness: 0.02, microKind: 'wood'
    });
    const matPaintAccent = makeMat('mat_tiki_trim', 'cloth_accent', {
        color: pal.trim, roughness: 0.65, metalness: 0.0
    });
    const matGemGlow = makeMat('mat_tiki_glow', 'emissive_core', {
        color: pal.gem, roughness: 0.18, metalness: 0.25,
        emissive: pal.gem, emissiveIntensity: nightGlow ? 1.65 : 0.25,
        dayEmissive: pal.gem, dayEmissiveIntensity: 0.25,
        nightEmissive: pal.gem, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const wp = WOOD_PALETTES[applied.woodGrainStyle] || WOOD_PALETTES.warm_teak;
        if (matByName.mat_tiki_wood) matByName.mat_tiki_wood.color.set(wp.primary);
        if (matByName.mat_tiki_dark) matByName.mat_tiki_dark.color.set(wp.backing);
        if (matByName.mat_tiki_trim) matByName.mat_tiki_trim.color.set(wp.trim);
        if (matByName.mat_tiki_glow) {
            matByName.mat_tiki_glow.color.set(wp.gem);
            setDayEmissive(matByName.mat_tiki_glow, wp.gem, 0.25);
            setNightEmissive(matByName.mat_tiki_glow, wp.gem, 1.65);
        }
    });

    // 1. Primary Mask Backing Shield Structure (Curved tribal shield base)
    const baseCurve = [];
    const pointsCount = 14;
    for (let i = 0; i <= pointsCount; i++) {
        const t = i / pointsCount;
        const y = t * L.maskH;
        const radFactor = Math.sin(t * Math.PI);
        const w = (L.maskW * 0.40) + (L.maskW * 0.12) * radFactor;
        baseCurve.push([w, y]);
    }
    const leftShieldSide = baseCurve.map(([w, y]) => [-w, y]);
    const rightShieldSide = [...baseCurve].reverse().map(([w, y]) => [w, y]);
    const shieldHull2D = [...leftShieldSide, ...rightShieldSide];

    const shieldBaseGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(shieldHull2D, L.maskD, 0.008 * S, {
        axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 3, creaseDeg: 35
    }));
    const shieldMesh = makeMesh('tiki_backing_shield', shieldBaseGeo, matWoodDark);
    shieldMesh.position.set(0, 0, -L.maskD * 0.5);
    animGroup.add(markNamedPart(shieldMesh));

    // 2. Sculpted Central Noseguard Plate & Cheeks (Layered Relief)
    const facePlate2D = [
        [-0.015 * S, L.maskH * 0.90], [-0.035 * S, L.maskH * 0.72],
        [-0.065 * S, L.maskH * 0.46], [-0.022 * S, L.maskH * 0.35],
        [0.0, L.maskH * 0.22],
        [0.022 * S, L.maskH * 0.35], [0.065 * S, L.maskH * 0.46],
        [0.035 * S, L.maskH * 0.72], [0.015 * S, L.maskH * 0.90]
    ];
    const noseguardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(facePlate2D, L.maskD * 0.75, 0.006 * S, {
        axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 2
    }));
    const noseguardMesh = makeMesh('tiki_noseguard_relief', noseguardGeo, matWoodMain);
    noseguardMesh.position.set(0, 0, L.maskD * 0.25);
    animGroup.add(noseguardMesh);

    // 3. Piercing Totemic Eyes (Glowing core gems)
    const eyeBaseGeo = new THREE.CylinderGeometry(0.032 * S, 0.024 * S, 0.015 * S, 12);
    eyeBaseGeo.rotateX(Math.PI * 0.5);
    const eyeRingGeo = bakeConvexEdgeHighlight(eyeBaseGeo);

    const eyeL = makeMesh('tiki_eye_l_rim', eyeRingGeo, matPaintAccent);
    eyeL.position.set(-L.maskW * 0.22, L.maskH * 0.62, L.maskD * 0.5);
    animGroup.add(eyeL);

    const eyeR = makeMesh('tiki_eye_r_rim', eyeRingGeo, matPaintAccent);
    eyeR.position.set(L.maskW * 0.22, L.maskH * 0.62, L.maskD * 0.5);
    animGroup.add(eyeR);

    const gemGeo = new THREE.SphereGeometry(0.018 * S, 8, 8);
    gemGeo.scale(1.0, 1.0, 0.5);
    const gemL = makeMesh('tiki_eye_l_gem', gemGeo, matGemGlow, false);
    gemL.position.set(-L.maskW * 0.22, L.maskH * 0.62, L.maskD * 0.52);
    animGroup.add(gemL);

    const gemR = makeMesh('tiki_eye_r_gem', gemGeo, matGemGlow, false);
    gemR.position.set(L.maskW * 0.22, L.maskH * 0.62, L.maskD * 0.52);
    animGroup.add(gemR);

    // 4. Aggressive Brow Overhang (Asymmetric stylized wood-carved brow line)
    const brow2D = [
        [-L.maskW * 0.38, L.maskH * 0.72], [-L.maskW * 0.16, L.maskH * 0.75],
        [0.0, L.maskH * 0.70], [L.maskW * 0.16, L.maskH * 0.75],
        [L.maskW * 0.38, L.maskH * 0.72], [L.maskW * 0.28, L.maskH * 0.68],
        [0.0, L.maskH * 0.64], [-L.maskW * 0.28, L.maskH * 0.68]
    ];
    const browGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(brow2D, L.maskD * 0.60, 0.005 * S, {
        axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 2
    }));
    const browMesh = makeMesh('tiki_brow_overhang', browGeo, matWoodMain);
    browMesh.position.set(0, 0, L.maskD * 0.40);
    // Asymmetrical structural touch representing manual tribal woodcraft
    browMesh.rotation.set(0.0, 0.0, 0.03); 
    animGroup.add(browMesh);

    // 5. Tribal Horns structure (Flares outwards and sweeps fwd)
    if (hornSize > 0.05) {
        for (const side of [-1, 1]) {
            const hornPts = [];
            const sideLabel = side === -1 ? 'l' : 'r';
            const baseAngle = side === -1 ? Math.PI : 0.0;
            const originX = side * L.maskW * 0.35;
            const originY = L.maskH * 0.88;

            for (let j = 0; j <= 5; j++) {
                const u = j / 5;
                const angle = baseAngle + (side * 0.45 * Math.PI * u);
                const r = L.hornRadius * (1.0 - u * 0.82);
                const x = originX + Math.cos(angle) * (L.hornLen * u);
                const y = originY + Math.sin(angle) * (L.hornLen * u);
                // Sweeps slightly forward to frame the front face
                const z = -L.maskD * 0.15 + Math.sin(u * Math.PI * 0.5) * (0.04 * S);
                hornPts.push([x, y, z]);
            }
            const hornGeo = makeTaperedTube(hornPts, L.hornRadius, 12, 6, { profile: 'round' });
            animGroup.add(makeMesh(`tiki_horn_${sideLabel}`, hornGeo, matPaintAccent));
            hornGeo.dispose();
        }
    }

    // 6. Sculpted Tribal Mouth and Jaw Accessories
    const mouthBack2D = [
        [-L.maskW * 0.25, L.maskH * 0.34], [-L.maskW * 0.12, L.maskH * 0.24],
        [L.maskW * 0.12, L.maskH * 0.24], [L.maskW * 0.25, L.maskH * 0.34],
        [L.maskW * 0.18, L.maskH * 0.18], [0.0, L.maskH * 0.12],
        [-L.maskW * 0.18, L.maskH * 0.18]
    ];
    const mouthBaseGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(mouthBack2D, L.maskD * 0.50, 0.005 * S, {
        axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 2
    }));
    const mouthBaseMesh = makeMesh('tiki_mouth_plate', mouthBaseGeo, matWoodMain);
    mouthBaseMesh.position.set(0, 0, L.maskD * 0.35);
    animGroup.add(mouthBaseMesh);

    // Decorative tribal fangs/teeth setup (Structure variations)
    if (jawStyle === 'fangs') {
        // Double fangs on sides flanking center
        for (const side of [-1, 1]) {
            const label = side === -1 ? 'l' : 'r';
            const fangPts = [
                [side * L.maskW * 0.14, L.maskH * 0.28, L.maskD * 0.55],
                [side * L.maskW * 0.14, L.maskH * 0.22, L.maskD * 0.58],
                [side * L.maskW * 0.16, L.maskH * 0.10, L.maskD * 0.62]
            ];
            const fangGeo = makeTaperedTube(fangPts, 0.015 * S, 6, 6, { profile: 'round' });
            animGroup.add(makeMesh(`tiki_jaw_fang_${label}`, fangGeo, matPaintAccent));
            fangGeo.dispose();
        }
    } else if (jawStyle === 'tusked') {
        // Exaggerated lower jaw wild tusks curving upward
        for (const side of [-1, 1]) {
            const label = side === -1 ? 'l' : 'r';
            const tuskPts = [
                [side * L.maskW * 0.18, L.maskH * 0.16, L.maskD * 0.55],
                [side * L.maskW * 0.26, L.maskH * 0.22, L.maskD * 0.58],
                [side * L.maskW * 0.32, L.maskH * 0.38, L.maskD * 0.62]
            ];
            const tuskGeo = makeTaperedTube(tuskPts, 0.016 * S, 8, 6, { profile: 'round' });
            animGroup.add(makeMesh(`tiki_jaw_tusk_${label}`, tuskGeo, matPaintAccent));
            tuskGeo.dispose();
        }
    } else {
        // Flat teeth plates
        const toothPts = [
            [-L.maskW * 0.10, L.maskH * 0.24, L.maskD * 0.55],
            [-L.maskW * 0.05, L.maskH * 0.24, L.maskD * 0.55],
            [0.0, L.maskH * 0.24, L.maskD * 0.55],
            [L.maskW * 0.05, L.maskH * 0.24, L.maskD * 0.55],
            [L.maskW * 0.10, L.maskH * 0.24, L.maskD * 0.55]
        ];
        toothPts.forEach((pos, idx) => {
            const tooth = makeMesh(`tiki_jaw_flat_tooth_${idx + 1}`, makeRoundedBox(0.02 * S, 0.03 * S, 0.012 * S, 0.003 * S, 1, 2.5), matPaintAccent);
            tooth.position.set(pos[0], pos[1], pos[2]);
            animGroup.add(tooth);
        });
    }

    // 7. Micro Ornamentations (Teak wood cheek ridges & chin runic markings)
    const chinReliefGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.06 * S, 0.06 * S, 0.015 * S, 0.005 * S, 1, 2.3));
    const chinRelief = makeMesh('tiki_chin_emblem', chinReliefGeo, matPaintAccent);
    chinRelief.position.set(0, L.maskH * 0.08, L.maskD * 0.45);
    animGroup.add(chinRelief);

    // Standard sockets & colliders
    addSocket('pickup_center', animGroup, [0, L.maskH * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_tiki_mask_hull', type: 'box', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}