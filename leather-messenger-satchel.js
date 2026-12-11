// Asset: leather_messenger_satchel | Pack: detective_mystery_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'leather_messenger_satchel',
    name: 'Leather Messenger Satchel',
    pack: 'detective_mystery_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.32, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'inventory_storage'],
    sceneTags: ['bag', 'satchel', 'case', 'leather', 'mystery', 'detective', 'loot', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'uncommon', options: ['common', 'uncommon', 'rare', 'epic'] },
        leatherColor: { type: 'color', group: 'style', default: '' },
        width: { type: 'number', group: 'proportion', default: 0.34, min: 0.28, max: 0.42, step: 0.02 },
        hasFrontPouch: { type: 'boolean', group: 'structure', default: true },
        hasHangingTag: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Detective Satchel', values: { rarity: 'uncommon', leatherColor: '', width: 0.34, hasFrontPouch: true, hasHangingTag: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Pouch', values: { rarity: 'common', leatherColor: '#8B5A32', width: 0.28, hasFrontPouch: false, hasHangingTag: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Explorer Pack', values: { rarity: 'rare', leatherColor: '#5A3A22', width: 0.42, hasFrontPouch: true, hasHangingTag: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Cryptid Specimen Bag', values: { rarity: 'epic', leatherColor: '#20242B', width: 0.36, hasFrontPouch: true, hasHangingTag: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Ranger Field Case', values: { rarity: 'epic', leatherColor: '#2E503B', width: 0.34, hasFrontPouch: false, hasHangingTag: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['vintage_magnifying_glass', 'detective_journal', 'brass_combination_lock', 'worn_trenchcoat_accessory'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeTaperedTube, makeRoundedBox, makeLatheProfile,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['common', 'uncommon', 'rare', 'epic'], 'uncommon');
    const leatherColor = typeof options.leatherColor === 'string' ? options.leatherColor.trim() : '';
    const W = clamp(options.width, 0.28, 0.42, 0.34);
    const hasFrontPouch = options.hasFrontPouch !== undefined ? Boolean(options.hasFrontPouch) : true;
    const hasHangingTag = options.hasHangingTag !== undefined ? Boolean(options.hasHangingTag) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.2, 1.0);

    setAppliedOptions({ rarity, leatherColor, width: W, hasFrontPouch, hasHangingTag, nightMode, scale: S });

    const PALETTES = {
        common: { leather: '#8E6445', metal: '#8E99A8', trim: '#6B4A32', light: '#000000' },
        uncommon: { leather: '#5A3A22', metal: '#D4A24C', trim: '#3B2414', light: '#000000' },
        rare: { leather: '#3B5E54', metal: '#E6B84C', trim: '#223832', light: '#00E5FF' },
        epic: { leather: '#2E2730', metal: '#FF3B6B', trim: '#1C181F', light: '#FF3B6B' }
    };
    const pal = PALETTES[rarity] || PALETTES.uncommon;
    const mainLeatherHex = resolveHex(leatherColor, pal.leather);

    const L = strictLayout({
        S,
        width: W * S,
        height: 0.26 * S,
        depth: 0.16 * S,
        bevelR: 0.024 * S,
        hardwareR: 0.009 * S
    });

    // PBR Materials Setup with Micro-Textures & AO Tints
    const matLeatherMain = makeMat('mat_satchel_leather_main', 'primary_surface', {
        color: mainLeatherHex, roughness: 0.72, metalness: 0.04,
        microKind: 'leather', aoMode: 'warm', aoAxis: 'y'
    });
    const matLeatherTrim = makeMat('mat_satchel_leather_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.68, metalness: 0.05,
        microKind: 'leather', aoMode: 'warm'
    });
    const matMetal = makeMat('mat_satchel_hardware', 'metal_hardware', {
        color: pal.metal, roughness: 0.28, metalness: 0.55,
        hdrMetalness: 0.92, hdrClearcoat: 0.6, hdrClearcoatRoughness: 0.2
    });
    const matTagPaper = makeMat('mat_satchel_tag_paper', 'cloth_accent', {
        color: '#E2C285', roughness: 0.88, metalness: 0.0, aoMode: 'warm'
    });
    const matGlow = makeMat('mat_satchel_glow', 'emissive_core', {
        color: pal.light, roughness: 0.15, metalness: 0.1,
        emissive: pal.light, emissiveIntensity: nightMode ? 1.6 : 0.0,
        dayEmissive: pal.light, dayEmissiveIntensity: 0.0,
        nightEmissive: pal.light, nightEmissiveIntensity: nightMode ? 1.6 : 0.0,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.uncommon;
        const mainColor = rHex(applied.leatherColor, p.leather);
        if (matByName.mat_satchel_leather_main) matByName.mat_satchel_leather_main.color.set(mainColor);
        if (matByName.mat_satchel_leather_trim) matByName.mat_satchel_leather_trim.color.set(p.trim);
        if (matByName.mat_satchel_hardware) matByName.mat_satchel_hardware.color.set(p.metal);
        if (matByName.mat_satchel_glow) {
            matByName.mat_satchel_glow.color.set(p.light);
            setNightEmissive(matByName.mat_satchel_glow, p.light, applied.nightMode ? 1.6 : 0.0);
        }
    });

    // --- GEOMETRY CONSTRUCTION ---

    // Primary Mass: Main Satchel Body (Chunky Rounded Box)
    const bodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.width, L.height, L.depth, L.bevelR, { smoothness: 2.5 }));
    const bodyMesh = markNamedPart(makeMesh('satchel_main_body', bodyGeo, matLeatherMain));
    bodyMesh.position.y = L.height * 0.5; // Sit perfectly on the ground plane
    animGroup.add(bodyMesh);
    bodyGeo.dispose();

    // Secondary Trim: Folded Overlap Front Flap
    const flapW = L.width * 1.025;
    const flapH = L.height * 1.05;
    const flapD = L.depth * 1.05;
    const flapGeo = bakeConvexEdgeHighlight(makeRoundedBox(flapW, flapH, flapD, L.bevelR * 1.1, {
        smoothness: 2.5,
        taper: 0.94,
        taperAnchor: 'bottom'
    }));
    const flapMesh = makeMesh('satchel_front_flap', flapGeo, matLeatherTrim);
    // Positioned slightly forward and up to wrap around top, front, and partial sides
    flapMesh.position.set(0, L.height * 0.56, -L.depth * 0.08);
    animGroup.add(flapMesh);
    flapGeo.dispose();

    // Optional Front Pocket / Pouch Structure
    if (hasFrontPouch) {
        const pouchW = L.width * 0.76;
        const pouchH = L.height * 0.56;
        const pouchD = L.depth * 0.28;
        const pouchGeo = bakeConvexEdgeHighlight(makeRoundedBox(pouchW, pouchH, pouchD, L.bevelR * 0.8, { smoothness: 2.3 }));
        const pouchMesh = makeMesh('satchel_front_pouch', pouchGeo, matLeatherMain);
        pouchMesh.position.set(0, pouchH * 0.5 + 0.012 * S, L.depth * 0.5 + pouchD * 0.42);
        animGroup.add(pouchMesh);
        pouchGeo.dispose();
    }

    // Tertiary: Leather Straps & Metal Buckles
    // 2x Horizontal straps running from back to front clasp
    const strapThick = 0.006 * S;
    const strapWidth = 0.024 * S;
    const strapLength = L.height * 0.94;
    const strapGeo = makeRoundedBox(strapWidth, strapLength, strapThick, 0.002 * S, { smoothness: 2.0 });

    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(strapWidth * 1.5, strapWidth * 1.5, 0.008 * S, 0.003 * S, { smoothness: 2.2 }));

    const strapOffset = L.width * 0.28;
    for (let i = 0; i < 2; i++) {
        const sign = i === 0 ? -1 : 1;
        const xPos = strapOffset * sign;

        // Vertical strap mesh conformed to the flap face
        const strap = makeMesh(`satchel_strap_${i + 1}`, strapGeo, matLeatherTrim);
        strap.position.set(xPos, L.height * 0.48, L.depth * 0.52);
        animGroup.add(strap);

        // Solid metal buckle accent
        const buckle = makeMesh(`satchel_buckle_${i + 1}`, buckleGeo, matMetal);
        buckle.position.set(xPos, L.height * 0.24, L.depth * 0.53 + strapThick);
        animGroup.add(buckle);
    }
    strapGeo.dispose();
    buckleGeo.dispose();

    // Top Strap Handle (Chunky arched ribbon)
    const handlePoints = [];
    const handleW = L.width * 0.42;
    for (let k = 0; k <= 8; k++) {
        const t = k / 8;
        const angle = t * Math.PI;
        const hX = Math.cos(angle) * handleW * 0.5;
        const hY = L.height + 0.012 * S + Math.sin(angle) * 0.048 * S;
        const hZ = -L.depth * 0.04;
        handlePoints.push([hX, hY, hZ]);
    }
    const handleGeo = makeTaperedTube(handlePoints, 0.010 * S, 12, 6, { profile: 'strap' });
    const handleMesh = makeMesh('satchel_top_handle', handleGeo, matLeatherTrim);
    animGroup.add(handleMesh);
    handleGeo.dispose();

    // Heavy Metal D-Rings on Left & Right Sides (Strap Anchors)
    const dRingGeo = makeLatheProfile([
        [0.02 * S, -0.004 * S], [0.03 * S, -0.004 * S],
        [0.03 * S, 0.004 * S], [0.02 * S, 0.004 * S]
    ], 10);
    for (let i = 0; i < 2; i++) {
        const sign = i === 0 ? -1 : 1;
        const ring = makeMesh(`satchel_d_ring_${i + 1}`, dRingGeo, matMetal);
        ring.rotation.x = Math.PI * 0.5;
        ring.rotation.z = Math.PI * 0.5;
        ring.position.set(L.width * 0.51 * sign, L.height * 0.65, 0);
        animGroup.add(ring);
    }
    dRingGeo.dispose();

    // Asymmetric Hanging Detective / Luggage Tag (Offset narrative element)
    if (hasHangingTag) {
        const tagPoints = [
            [-L.width * 0.22, L.height * 0.72, L.depth * 0.53],
            [-L.width * 0.26, L.height * 0.52, L.depth * 0.58],
            [-L.width * 0.30, L.height * 0.32, L.depth * 0.62]
        ];
        const tagStringGeo = makeTaperedTube(tagPoints, 0.002 * S, 8, 4, { profile: 'round' });
        const tagStringMesh = makeMesh('satchel_tag_string', tagStringGeo, matLeatherTrim);
        animGroup.add(tagStringMesh);
        tagStringGeo.dispose();

        const labelGeo = makeRoundedBox(0.046 * S, 0.076 * S, 0.006 * S, 0.003 * S, { smoothness: 2.2 });
        const labelMesh = makeMesh('satchel_tag_label', labelGeo, matTagPaper);
        labelMesh.position.set(-L.width * 0.30, L.height * 0.32, L.depth * 0.62);
        labelMesh.rotation.set(0.18, 0.12, -0.25); // Slanted, natural hanging angle
        animGroup.add(labelMesh);
        labelGeo.dispose();
    }

    // Specimen / Glow Decal Badge in the middle of flap (Focal spot)
    const badgeGeo = makeLatheProfile([
        [0, 0], [0.024 * S, 0], [0.024 * S, 0.004 * S], [0, 0.006 * S]
    ], 12);
    const badgeMesh = makeMesh('satchel_emissive_crest', badgeGeo, matGlow);
    badgeMesh.position.set(0, L.height * 0.62, L.depth * 0.515);
    badgeMesh.rotation.x = Math.PI * 0.5;
    animGroup.add(badgeMesh);
    badgeGeo.dispose();

    // Standard Socket Tag & Auto Collider
    addSocket('pickup_center', animGroup, [0, L.height * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_satchel_main', type: 'box', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}