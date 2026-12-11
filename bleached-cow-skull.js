// Asset: bleached_cow_skull | Pack: ground_scatter | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'bleached_cow_skull',
    name: 'Bleached Cow Skull',
    pack: 'ground_scatter',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'prop_obstacle'],
    sceneTags: ['skull', 'desert', 'scatter', 'arid', 'bones', 'cow', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'common', options: ['common', 'ancient', 'mythic'] },
        hornCurvature: { type: 'number', group: 'proportion', default: 1.0, min: 0.6, max: 1.4, step: 0.1 },
        jawWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.3, step: 0.1 },
        hasCracks: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Arid Cow Skull', values: { rarity: 'common', hornCurvature: 1.0, jawWidth: 1.0, hasCracks: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Small Fossilized Head', values: { rarity: 'common', hornCurvature: 0.7, jawWidth: 0.8, hasCracks: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Giant Bull Skull', values: { rarity: 'mythic', hornCurvature: 1.3, jawWidth: 1.25, hasCracks: true, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Spectral Glow Relic', values: { rarity: 'mythic', hornCurvature: 1.1, jawWidth: 1.0, hasCracks: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Short Horned Steer', values: { rarity: 'ancient', hornCurvature: 0.6, jawWidth: 1.1, hasCracks: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['arid_desert_cactus', 'weathered_ribcage', 'desert_tumbleweed', 'ancient_tombstone'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['common', 'ancient', 'mythic'], 'common');
    const hornCurvature = clamp(options.hornCurvature, 0.6, 1.4, 1.0);
    const jawWidth = clamp(options.jawWidth, 0.8, 1.3, 1.0);
    const hasCracks = options.hasCracks !== undefined ? Boolean(options.hasCracks) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.2, 1.0);

    setAppliedOptions({ rarity, hornCurvature, jawWidth, hasCracks, nightMode, scale: S });

    // Stylized Warm Palette
    const PALETTES = {
        common: { bone: '#EEE2D5', horn: '#52433B', eyeGlow: '#000000' },
        ancient: { bone: '#D5C4B1', horn: '#382D26', eyeGlow: '#FF9E2C' },
        mythic: { bone: '#EBF4F6', horn: '#2C3A47', eyeGlow: '#00E5FF' }
    };
    const pal = PALETTES[rarity] || PALETTES.common;

    const L = strictLayout({
        S,
        skullW: 0.17 * S * jawWidth,
        skullH: 0.15 * S,
        skullL: 0.28 * S,
        hornR: 0.032 * S,
        hornSpan: 0.24 * S * hornCurvature
    });

    // PBR Roughness & Material Setup
    const matBone = makeMat('mat_skull_bone', 'stone_mineral', { color: pal.bone, roughness: 0.88, metalness: 0.02, microKind: 'horn_bone' });
    const matHorn = makeMat('mat_skull_horn', 'organic_skin', { color: pal.horn, roughness: 0.74, metalness: 0.05, microKind: 'horn_bone' });
    const matGlow = makeMat('mat_eye_glow', 'emissive_core', {
        color: pal.eyeGlow, roughness: 0.15, metalness: 0.1,
        emissive: pal.eyeGlow, emissiveIntensity: nightMode ? 1.6 : 0.0,
        dayEmissive: pal.eyeGlow, dayEmissiveIntensity: 0.0, nightEmissive: pal.eyeGlow, nightEmissiveIntensity: 1.6, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.common;
        if (matByName.mat_skull_bone) matByName.mat_skull_bone.color.set(p.bone);
        if (matByName.mat_skull_horn) matByName.mat_skull_horn.color.set(p.horn);
        if (matByName.mat_eye_glow) {
            matByName.mat_eye_glow.color.set(p.eyeGlow);
            setDayEmissive(matByName.mat_eye_glow, p.eyeGlow, 0.0);
            setNightEmissive(matByName.mat_eye_glow, p.eyeGlow, 1.6);
        }
    });

    // 1. Primary Skull Crown/Cranium
    const craniumGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.skullW * 1.1, L.skullH, L.skullL * 0.5, 0.04 * S, 2, 2.5));
    const craniumMesh = makeMesh('skull_cranium', craniumGeo, matBone);
    craniumMesh.position.set(0, L.skullH * 0.45, -L.skullL * 0.1);
    animGroup.add(markNamedPart(craniumMesh));
    craniumGeo.dispose();

    // 2. Tapered Snout/Nose structure
    const snoutGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.skullW * 0.72, L.skullH * 0.7, L.skullL * 0.54, 0.03 * S, 2, 2.5));
    const snoutMesh = makeMesh('skull_snout', snoutGeo, matBone);
    snoutMesh.position.set(0, L.skullH * 0.28, L.skullL * 0.32);
    snoutMesh.rotation.x = 0.12; // Slanted downward snout
    animGroup.add(markNamedPart(snoutMesh));
    snoutGeo.dispose();

    // 3. Stylized Eye Socket Bay Cavities (Deep Recesses)
    const eyeSocketGeo = new THREE.CylinderGeometry(0.038 * S, 0.032 * S, 0.024 * S, 12, 1);
    eyeSocketGeo.rotateX(Math.PI * 0.5);

    for (let i = 0; i < 2; i++) {
        const dir = i === 0 ? 1 : -1;
        const socketMesh = makeMesh(`eye_socket_${i === 0 ? 'r' : 'l'}`, eyeSocketGeo, matBone);
        socketMesh.position.set(dir * L.skullW * 0.52, L.skullH * 0.42, L.skullL * 0.14);
        socketMesh.rotation.y = dir * 0.18;
        animGroup.add(socketMesh);

        // Sub-tier Glowing Iris (or deep shadow)
        const glowGeo = new THREE.SphereGeometry(0.016 * S, 8, 6);
        const glowMesh = makeMesh(`eye_glow_${i === 0 ? 'r' : 'l'}`, glowGeo, matGlow);
        glowMesh.position.set(dir * L.skullW * 0.52, L.skullH * 0.42, L.skullL * 0.15);
        animGroup.add(glowMesh);
        glowGeo.dispose();
    }
    eyeSocketGeo.dispose();

    // 4. Heavy Curved Horns (Symmetric Pair with curvature options)
    for (let i = 0; i < 2; i++) {
        const dir = i === 0 ? 1 : -1;
        const hornPts = [];
        const segCount = 6;
        for (let k = 0; k <= segCount; k++) {
            const t = k / segCount;
            // Arc sweeping outward, back, and slightly upward
            const angle = t * Math.PI * 0.45;
            const x = dir * (L.skullW * 0.55 + L.hornSpan * Math.sin(angle));
            const y = L.skullH * 0.5 + L.hornSpan * 0.58 * (1 - Math.cos(angle)) * hornCurvature;
            const z = -L.skullL * 0.15 - L.hornSpan * 0.4 * t;
            hornPts.push([x, y, z]);
        }
        const hornGeo = makeTaperedTube(hornPts, L.hornR, 10, 8, { profile: 'circle' });
        animGroup.add(makeMesh(`horn_${i === 0 ? 'r' : 'l'}`, hornGeo, matHorn));
        hornGeo.dispose();
    }

    // 5. Forehead Ridge / Cracks Detail (V1.1 structural highlights)
    if (hasCracks) {
        const crackGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.01 * S, 0.04 * S, 0.08 * S, 0.003 * S, 1, 2.5));
        const crack = makeMesh('skull_forehead_crack', crackGeo, matHorn);
        crack.position.set(0, L.skullH * 0.9, L.skullL * 0.05);
        crack.rotation.x = -0.15;
        animGroup.add(crack);
        crackGeo.dispose();
    }

    // Placements & Auto Colliders
    addSocket('pickup_center', animGroup, [0, L.skullH * 0.4, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_skull_base', type: 'capsule', axis: 'z', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}