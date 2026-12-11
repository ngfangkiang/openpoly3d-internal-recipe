// Asset: shrunken_head_charm | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Description: A premium, hand-sculpted shrunken head charm collectible pickup.
// Features organic leather stitching, dreadlock twine braids, and brass ritual hardware.

export const meta = {
    id: 'shrunken_head_charm',
    name: 'Shrunken Head Charm',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.16, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'wearable_accessory'],
    sceneTags: ['voodoo', 'charm', 'relic', 'loot', 'fantasy', 'jungle', 'tribal', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'rare', options: ['common', 'rare', 'epic'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        hairLength: { type: 'number', group: 'proportion', default: 0.65, min: 0.40, max: 0.90, step: 0.05 },
        hasNoseRing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Witch Doctor Relic', values: { rarity: 'rare', accentColor: '', hairLength: 0.65, hasNoseRing: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Mini Juju Charm', values: { rarity: 'common', accentColor: '', hairLength: 0.40, hasNoseRing: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Chieftain Cursed Relic', values: { rarity: 'epic', accentColor: '', hairLength: 0.85, hasNoseRing: true, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Spectral Glow Charm', values: { rarity: 'epic', accentColor: '#00E5FF', hairLength: 0.70, hasNoseRing: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Shaman Braided Head', values: { rarity: 'rare', accentColor: '#FF3B6B', hairLength: 0.90, hasNoseRing: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['stylized_treasure_chest', 'golden_vinyl_ranger', 'voodoo_ritual_mask', 'spectral_mojo_staff'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox, makeSmoothBlob,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['common', 'rare', 'epic'], 'rare');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const hairLength = clamp(options.hairLength, 0.40, 0.90, 0.65);
    const hasNoseRing = options.hasNoseRing !== undefined ? Boolean(options.hasNoseRing) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, hairLength, hasNoseRing, nightMode, scale: S });

    const PALETTES = {
        common: { skin: '#5C4A3E', hair: '#1A1817', stitch: '#CCCCCC', hardware: '#7D7068', glow: '#3A3A3A' },
        rare: { skin: '#4B3621', hair: '#1E140F', stitch: '#E2C285', hardware: '#D4A24C', glow: '#00E5FF' },
        epic: { skin: '#352315', hair: '#110D0A', stitch: '#FF3B6B', hardware: '#FF9E2C', glow: '#FF3B6B' }
    };
    const pal = PALETTES[rarity] || PALETTES.rare;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        headRadius: 0.08 * S,
        headH: 0.17 * S,
        hairH: 0.22 * S * hairLength,
        stitchW: 0.003 * S,
        hardwareSize: 0.016 * S
    });

    const matSkin = makeMat('mat_charm_skin', 'organic_skin', { color: pal.skin, roughness: 0.82, metalness: 0.05, microKind: 'leather' });
    const matHair = makeMat('mat_charm_hair', 'cloth_accent', { color: pal.hair, roughness: 0.72, metalness: 0.02 });
    const matStitch = makeMat('mat_charm_stitch', 'cloth_accent', { color: pal.stitch, roughness: 0.90, metalness: 0.0 });
    const matHardware = makeMat('mat_charm_hardware', 'metal_hardware', { color: pal.hardware, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.85 });
    const matGlow = makeMat('mat_charm_glow', 'emissive_core', {
        color: glowHex, roughness: 0.15, metalness: 0.02,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.60 : 0.40,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.40, nightEmissive: glowHex, nightEmissiveIntensity: 1.60, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.rare;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_charm_skin) matByName.mat_charm_skin.color.set(p.skin);
        if (matByName.mat_charm_hair) matByName.mat_charm_hair.color.set(p.hair);
        if (matByName.mat_charm_stitch) matByName.mat_charm_stitch.color.set(p.stitch);
        if (matByName.mat_charm_hardware) matByName.mat_charm_hardware.color.set(p.hardware);
        if (matByName.mat_charm_glow) {
            matByName.mat_charm_glow.color.set(g);
            setDayEmissive(matByName.mat_charm_glow, g, 0.40);
            setNightEmissive(matByName.mat_charm_glow, g, 1.60);
        }
    });

    // --- Main Shrunken Head Base Mesh (Deformed, organic bulbous sculpt) ---
    const headGeo = makeSmoothBlob(L.headRadius, {
        wSeg: 16,
        hSeg: 12,
        amp: 0.008 * S,
        freq: 2.2,
        scaleX: 0.95,
        scaleY: 1.15,
        scaleZ: 1.05,
        seed: 42
    });
    const headMesh = makeMesh('charm_head_base', headGeo, matSkin);
    headMesh.position.set(0, L.headH * 0.5, 0);
    animGroup.add(markNamedPart(headMesh));
    headGeo.dispose();

    // --- Shrunken/Sewn Eyes & Lips Details ---
    // Stitched Left Eye
    const eyeLMesh = makeMesh('charm_eye_stitch_l', makeRoundedBox(L.headRadius * 0.38, 0.006 * S, 0.006 * S, 0.002 * S, 1, 2.15), matStitch);
    eyeLMesh.position.set(-L.headRadius * 0.44, L.headH * 0.55, L.headRadius * 0.84);
    eyeLMesh.rotation.set(0.12, -0.25, 0.15);
    animGroup.add(eyeLMesh);

    // Stitched Right Eye
    const eyeRMesh = makeMesh('charm_eye_stitch_r', makeRoundedBox(L.headRadius * 0.38, 0.006 * S, 0.006 * S, 0.002 * S, 1, 2.15), matStitch);
    eyeRMesh.position.set(L.headRadius * 0.44, L.headH * 0.55, L.headRadius * 0.84);
    eyeRMesh.rotation.set(0.12, 0.25, -0.15);
    animGroup.add(eyeRMesh);

    // Stitched Mouth Seams (Classic shrunken head heavy cross-stitching)
    const mouthLineGeo = makeRoundedBox(L.headRadius * 0.65, 0.008 * S, 0.010 * S, 0.003 * S, 1, 2.15);
    const mouthLine = makeMesh('charm_mouth_line', mouthLineGeo, matStitch);
    mouthLine.position.set(0, L.headH * 0.28, L.headRadius * 0.85);
    mouthLine.rotation.set(0.08, 0, 0);
    animGroup.add(mouthLine);
    mouthLineGeo.dispose();

    // Vertically sewn mouth stitches (stitching loop)
    for (let i = 0; i < 4; i++) {
        const offset = (i - 1.5) * 0.016 * S;
        const vStitch = makeMesh(`charm_mouth_v_stitch_${i}`, makeRoundedBox(0.005 * S, 0.026 * S, 0.006 * S, 0.001 * S, 1, 2.15), matStitch);
        vStitch.position.set(offset, L.headH * 0.28, L.headRadius * 0.86);
        vStitch.rotation.set(0.1, 0, (Math.random() - 0.5) * 0.12);
        animGroup.add(vStitch);
    }

    // --- Dreadlock Twine Hair & Top Braids ---
    // Scalp top-knot hair cap
    const topKnotGeo = makeLatheProfile([
        [0, L.headH * 0.90], [L.headRadius * 0.45, L.headH * 0.90],
        [L.headRadius * 0.65, L.headH * 0.98], [0, L.headH * 1.05]
    ], 12);
    animGroup.add(makeMesh('charm_scalp_hair', topKnotGeo, matHair));
    topKnotGeo.dispose();

    // Braided lock dropping from the crown
    const lockPoints1 = [
        [0, L.headH * 0.96, -L.headRadius * 0.1],
        [-0.02 * S, L.headH * 0.82, -L.headRadius * 0.4],
        [-0.05 * S, L.headH * 0.55, -L.headRadius * 0.7],
        [-0.04 * S, L.headH * 0.25, -L.headRadius * 0.9]
    ];
    const lockGeo1 = makeTaperedTube(lockPoints1, [0.018 * S, 0.012 * S, 0.008 * S], 8, 5, { profile: 'round' });
    animGroup.add(makeMesh('charm_braided_lock_1', lockGeo1, matHair));
    lockGeo1.dispose();

    const lockPoints2 = [
        [0, L.headH * 0.96, -L.headRadius * 0.1],
        [0.03 * S, L.headH * 0.78, -L.headRadius * 0.4],
        [0.06 * S, L.headH * 0.48, -L.headRadius * 0.7],
        [0.05 * S, L.headH * 0.15, -L.headRadius * 0.9]
    ];
    const lockGeo2 = makeTaperedTube(lockPoints2, [0.018 * S, 0.012 * S, 0.008 * S], 8, 5, { profile: 'round' });
    animGroup.add(makeMesh('charm_braided_lock_2', lockGeo2, matHair));
    lockGeo2.dispose();

    // --- Shaman Ritual Hardware Features ---
    // Hanging bead & feather decoration
    const cordPoints = [
        [0, L.headH * 0.98, 0],
        [0.05 * S, L.headH * 1.04, 0.05 * S],
        [0.09 * S, L.headH * 1.15, 0.08 * S]
    ];
    const cordGeo = makeTaperedTube(cordPoints, 0.004 * S, 6, 4, { profile: 'round' });
    animGroup.add(makeMesh('charm_suspension_cord', cordGeo, matStitch));
    cordGeo.dispose();

    // Top loop hanger (ritual brass ring)
    const hangerRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0.024 * S, L.headH * 1.15], [0.034 * S, L.headH * 1.14],
        [0.034 * S, L.headH * 1.20], [0.024 * S, L.headH * 1.21]
    ], 12));
    const hangerRing = makeMesh('charm_top_ring', hangerRingGeo, matHardware);
    hangerRing.position.set(0.09 * S, 0, 0.08 * S);
    animGroup.add(hangerRing);
    hangerRingGeo.dispose();

    // Nose Piercing Ring (Asymmetrical, ritual nose ornament)
    if (hasNoseRing) {
        const noseRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0.012 * S, -0.005 * S], [0.018 * S, -0.005 * S],
            [0.018 * S, 0.005 * S], [0.012 * S, 0.005 * S]
        ], 10));
        const noseRing = makeMesh('charm_nose_ring', noseRingGeo, matHardware);
        noseRing.position.set(0, L.headH * 0.42, L.headRadius * 1.02);
        noseRing.rotation.set(0.2, 0.4, 0.6);
        animGroup.add(noseRing);
        noseRingGeo.dispose();
    }

    // --- Emissive Magical Runes & Hollow Eyes Shadowing ---
    // Floating spectral particles
    const emberGeo = new THREE.SphereGeometry(0.006 * S, 6, 4);
    for (const [ei, ex, ey, ez, es] of [
        [1, -0.045, 0.58, 0.085, 1.0],
        [2, 0.052, 0.44, 0.092, 0.85],
        [3, -0.012, 0.28, 0.088, 0.75]
    ]) {
        const glowPart = makeMesh(`charm_spectral_glow_${ei}`, emberGeo, matGlow, false);
        glowPart.position.set(ex * S, L.headH * ey, L.headRadius * ez);
        glowPart.scale.setScalar(es);
        animGroup.add(glowPart);
    }
    emberGeo.dispose();

    // Add classic ritual bone piercing (Horizontal wood/bone peg through the ears)
    const bonePegPoints = [
        [-L.headRadius * 1.34, L.headH * 0.5, 0],
        [L.headRadius * 1.34, L.headH * 0.5, 0]
    ];
    const bonePegGeo = makeTaperedTube(bonePegPoints, [0.006 * S, 0.010 * S, 0.006 * S], 6, 5, { profile: 'round' });
    animGroup.add(makeMesh('charm_bone_ear_piercing', bonePegGeo, matHardware));
    bonePegGeo.dispose();

    // --- Sockets & Colliders Setup ---
    addSocket('pickup_center', animGroup, [0, L.headH * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_charm_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}