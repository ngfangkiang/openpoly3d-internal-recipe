// Asset: velvet_gem_pouch | Pack: loot_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'velvet_gem_pouch',
    name: 'Velvet Gem Pouch',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'inventory_bag'],
    sceneTags: ['pouch', 'bag', 'loot', 'pickup', 'gold', 'gem', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        gemCount: { type: 'number', group: 'structure', default: 3, min: 1, max: 5, step: 1 },
        pouchFullness: { type: 'number', group: 'proportion', default: 0.75, min: 0.50, max: 1.0, step: 0.10 },
        hasDrawstringBeads: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Velvet Amethyst Pouch', values: { rarity: 'epic', accentColor: '', gemCount: 3, pouchFullness: 0.75, hasDrawstringBeads: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Small Leather Purse', values: { rarity: 'rare', accentColor: '', gemCount: 1, pouchFullness: 0.50, hasDrawstringBeads: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Grand Emperor Gem Sack', values: { rarity: 'legendary', accentColor: '', gemCount: 5, pouchFullness: 1.0, hasDrawstringBeads: true, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Glowstone Night Sack', values: { rarity: 'epic', accentColor: '#00E5FF', gemCount: 3, pouchFullness: 0.80, hasDrawstringBeads: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Ruby Velvet Purse', values: { rarity: 'legendary', accentColor: '#FF3B6B', gemCount: 4, pouchFullness: 0.70, hasDrawstringBeads: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['stylized_treasure_chest', 'golden_elixir_flask', 'coin_purse_chibi', 'gilded_gemstone_cluster'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const gemCount = Math.floor(clamp(options.gemCount, 1, 5, 3));
    const pouchFullness = clamp(options.pouchFullness, 0.50, 1.0, 0.75);
    const hasDrawstringBeads = options.hasDrawstringBeads !== undefined ? Boolean(options.hasDrawstringBeads) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, gemCount, pouchFullness, hasDrawstringBeads, nightMode, scale: S });

    const PALETTES = {
        rare: { velvet: '#1F53A3', rope: '#D8C3A5', gem: '#00E5FF', hardware: '#B8C4D0' },
        epic: { velvet: '#6C3FA3', rope: '#E2C285', gem: '#FF3B6B', hardware: '#D4A24C' },
        legendary: { velvet: '#A31F34', rope: '#FFF6E5', gem: '#FFD700', hardware: '#E6B84C' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const gemHex = resolveHex(accentColor, pal.gem);

    const L = strictLayout({
        S,
        rBase: 0.12 * S * pouchFullness,
        rNeck: 0.05 * S,
        rLip: 0.09 * S,
        pouchH: 0.26 * S,
        gemSize: 0.03 * S
    });

    const matVelvet = makeMat('mat_velvet_body', 'primary_surface', { color: pal.velvet, roughness: 0.85, metalness: 0.04, microKind: 'cloth_fold' });
    const matRope = makeMat('mat_velvet_rope', 'cloth_accent', { color: pal.rope, roughness: 0.78, metalness: 0.0, microKind: 'rubber' });
    const matHardware = makeMat('mat_velvet_hardware', 'metal_hardware', { color: pal.hardware, roughness: 0.28, metalness: 0.58, hdrMetalness: 0.90 });
    const matGem = makeMat('mat_velvet_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.40,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.60 : 0.40,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.40, nightEmissive: gemHex, nightEmissiveIntensity: 1.60, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_velvet_body) matByName.mat_velvet_body.color.set(p.velvet);
        if (matByName.mat_velvet_rope) matByName.mat_velvet_rope.color.set(p.rope);
        if (matByName.mat_velvet_hardware) matByName.mat_velvet_hardware.color.set(p.hardware);
        if (matByName.mat_velvet_gem) {
            matByName.mat_velvet_gem.color.set(g);
            setDayEmissive(matByName.mat_velvet_gem, g, 0.40);
            setNightEmissive(matByName.mat_velvet_gem, g, 1.60);
        }
    });

    // 1. Pouch Main Body Profile (chunky, rounded base & cinched neck)
    const pouchGeo = makeLatheProfile([
        [0, 0],
        [L.rBase * 0.75, 0],
        [L.rBase, L.pouchH * 0.38],
        [L.rBase * 0.90, L.pouchH * 0.68],
        [L.rNeck, L.pouchH * 0.82],
        [L.rLip, L.pouchH],
        [0, L.pouchH]
    ], 18);
    animGroup.add(markNamedPart(makeMesh('velvet_pouch_body', pouchGeo, matVelvet)));
    pouchGeo.dispose();

    // 2. Cinched Tie Ribbon / Rope Around Neck
    const ropeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rNeck * 0.96, L.pouchH * 0.80],
        [L.rNeck * 1.25, L.pouchH * 0.81],
        [L.rNeck * 1.25, L.pouchH * 0.83],
        [L.rNeck * 0.96, L.pouchH * 0.84]
    ], 14));
    animGroup.add(makeMesh('velvet_pouch_rope_collar', ropeGeo, matRope));
    ropeGeo.dispose();

    // 3. Hanging Drawstring Ends
    const ropeHangingLeft = [
        [L.rNeck * 1.15, L.pouchH * 0.82, 0.02 * S],
        [L.rNeck * 1.35, L.pouchH * 0.60, 0.05 * S],
        [L.rNeck * 1.45, L.pouchH * 0.40, 0.08 * S]
    ];
    const ropeHangingRight = [
        [L.rNeck * 1.15, L.pouchH * 0.82, -0.02 * S],
        [L.rNeck * 1.40, L.pouchH * 0.58, -0.04 * S],
        [L.rNeck * 1.55, L.pouchH * 0.36, -0.06 * S]
    ];

    const leftRopeGeo = makeTaperedTube(ropeHangingLeft, 0.008 * S, 8, 4, { profile: 'strap' });
    animGroup.add(makeMesh('velvet_pouch_rope_left', leftRopeGeo, matRope));
    leftRopeGeo.dispose();

    const rightRopeGeo = makeTaperedTube(ropeHangingRight, 0.007 * S, 8, 4, { profile: 'strap' });
    animGroup.add(makeMesh('velvet_pouch_rope_right', rightRopeGeo, matRope));
    rightRopeGeo.dispose();

    // 4. Drawstring Beads / Tassels
    if (hasDrawstringBeads) {
        const beadGeo = new THREE.SphereGeometry(0.016 * S, 8, 6);
        
        const beadLeft = makeMesh('velvet_pouch_bead_l', beadGeo, matHardware);
        beadLeft.position.set(L.rNeck * 1.45, L.pouchH * 0.38, 0.08 * S);
        animGroup.add(beadLeft);

        const beadRight = makeMesh('velvet_pouch_bead_r', beadGeo, matHardware);
        beadRight.position.set(L.rNeck * 1.55, L.pouchH * 0.34, -0.06 * S);
        animGroup.add(beadRight);

        beadGeo.dispose();
    }

    // 5. Emerging Gemstones from the cinched open lip
    const gemGeo = new THREE.OctahedronGeometry(L.gemSize, 0); // Stylized low-poly diamond shape
    const gemCoords = [
        [0.0, L.pouchH + 0.005 * S, 0.0],
        [L.gemSize * 0.8, L.pouchH + 0.008 * S, L.gemSize * 0.4],
        [-L.gemSize * 0.7, L.pouchH + 0.004 * S, -L.gemSize * 0.6],
        [-L.gemSize * 0.2, L.pouchH + 0.012 * S, L.gemSize * 0.7],
        [L.gemSize * 0.6, L.pouchH + 0.002 * S, -L.gemSize * 0.5]
    ];

    for (let i = 0; i < gemCount; i++) {
        const coord = gemCoords[i];
        const gemMesh = makeMesh(`velvet_pouch_gem_${i + 1}`, gemGeo, matGem, false);
        gemMesh.position.set(coord[0], coord[1], coord[2]);
        gemMesh.rotation.set(0.2 * i, 0.5 * i, -0.3 * i);
        animGroup.add(gemMesh);
    }
    gemGeo.dispose();

    // 6. Gold Accent Emblem on center of Pouch
    const emblemGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.048 * S, 0.008 * S, 0.004 * S, 1, 2.0));
    const emblemMesh = makeMesh('velvet_pouch_emblem', emblemGeo, matHardware);
    emblemMesh.position.set(L.rBase * 0.90, L.pouchH * 0.38, 0);
    emblemMesh.rotation.y = Math.PI / 2;
    animGroup.add(emblemMesh);
    emblemGeo.dispose();

    // Adding metadata hooks & colliders
    addSocket('pickup_center', animGroup, [0, L.pouchH * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_pouch_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}