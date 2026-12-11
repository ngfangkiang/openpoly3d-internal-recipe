// Asset: brass_rings | Pack: loot_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'brass_rings',
    name: 'Brass Rings',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.20, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'currency_valuable'],
    sceneTags: ['coins', 'currency', 'gold', 'brass', 'rings', 'treasure', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 28, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'common', options: ['common', 'uncommon', 'rare'] },
        ringCount: { type: 'number', group: 'structure', default: 5, min: 3, max: 8, step: 1 },
        ringThickness: { type: 'number', group: 'proportion', default: 0.016, min: 0.012, max: 0.024, step: 0.002 },
        hasLeatherCord: { type: 'boolean', group: 'structure', default: true },
        glowIntensity: { type: 'number', group: 'state', default: 0.40, min: 0.0, max: 1.5, step: 0.10 },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Scattered Brass Rings', values: { rarity: 'common', ringCount: 5, ringThickness: 0.016, hasLeatherCord: true, glowIntensity: 0.40, scale: 1.0 } },
        compact_min: { label: 'Small Pile', values: { rarity: 'common', ringCount: 3, ringThickness: 0.012, hasLeatherCord: false, glowIntensity: 0.0, scale: 0.80 } },
        grand_max: { label: 'Treasure Stack', values: { rarity: 'rare', ringCount: 8, ringThickness: 0.022, hasLeatherCord: true, glowIntensity: 0.80, scale: 1.20 } },
        night_or_state: { label: 'Luminous Cursed Rings', values: { rarity: 'rare', ringCount: 6, ringThickness: 0.018, hasLeatherCord: true, glowIntensity: 1.30, scale: 1.0 } },
        alt_silhouette: { label: 'Polished Brass Hoops', values: { rarity: 'uncommon', ringCount: 4, ringThickness: 0.020, hasLeatherCord: false, glowIntensity: 0.20, scale: 1.0 } }
    },
    relatedAssets: ['stylized_treasure_chest', 'golden_elixir_flask', 'ancient_coins_stack', 'brass_keyring_prop'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['common', 'uncommon', 'rare'], 'common');
    const ringCount = clamp(options.ringCount, 3, 8, 5);
    const ringThickness = clamp(options.ringThickness, 0.012, 0.024, 0.016);
    const hasLeatherCord = options.hasLeatherCord !== undefined ? Boolean(options.hasLeatherCord) : true;
    const glowIntensity = clamp(options.glowIntensity, 0.0, 1.5, 0.40);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rarity, ringCount, ringThickness, hasLeatherCord, glowIntensity, scale: S });

    // Rarity and metallic variations
    const PALETTES = {
        common: { brass: '#C59A4E', leather: '#5C3E21', glow: '#FF9E2C', roughness: 0.28 },
        uncommon: { brass: '#D4A24C', leather: '#4A2F1B', glow: '#00E5FF', roughness: 0.22 },
        rare: { brass: '#E2B755', leather: '#3B1F0E', glow: '#FF3B6B', roughness: 0.16 }
    };
    const pal = PALETTES[rarity] || PALETTES.common;

    const L = strictLayout({
        S,
        ringOuterR: 0.09 * S,
        ringInnerR: 0.06 * S,
        thick: ringThickness * S,
        cordR: 0.006 * S
    });

    // Material definitions
    const matBrass = makeMat('mat_brass_metallic', 'metal_hardware', {
        color: pal.brass,
        roughness: pal.roughness,
        metalness: 0.58,
        hdrMetalness: 0.92,
        surfaceFinish: 'satin'
    });

    const matLeather = makeMat('mat_cord_leather', 'cloth_accent', {
        color: pal.leather,
        roughness: 0.72,
        metalness: 0.04,
        microKind: 'leather'
    });

    const matGlow = makeMat('mat_rune_glow', 'emissive_core', {
        color: pal.glow,
        roughness: 0.10,
        metalness: 0.20,
        emissive: pal.glow,
        emissiveIntensity: glowIntensity,
        dayEmissive: pal.glow,
        dayEmissiveIntensity: glowIntensity * 0.4,
        nightEmissive: pal.glow,
        nightEmissiveIntensity: glowIntensity * 1.5,
        nightUseAccent: true
    });

    // Register Dynamic Style Updater
    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
        const p = PALETTES[applied.rarity] || PALETTES.common;
        const currentIntensity = Number(applied.glowIntensity || 0.40);
        
        if (matByName.mat_brass_metallic) {
            matByName.mat_brass_metallic.color.set(p.brass);
            setBasePbr(matByName.mat_brass_metallic, { roughness: p.roughness });
        }
        if (matByName.mat_cord_leather) {
            matByName.mat_cord_leather.color.set(p.leather);
        }
        if (matByName.mat_rune_glow) {
            matByName.mat_rune_glow.color.set(p.glow);
            setDayEmissive(matByName.mat_rune_glow, p.glow, currentIntensity * 0.4);
            setNightEmissive(matByName.mat_rune_glow, p.glow, currentIntensity * 1.5);
        }
    });

    // Procedural creation of one individual Brass Ring
    const buildRingGeometry = (outerR, innerR, thickness) => {
        const rMid = (outerR + innerR) * 0.5;
        const rDiff = (outerR - innerR) * 0.5;
        const pts = [];
        const segments = 12;
        
        for (let i = 0; i <= segments; i++) {
            const angle = (i / segments) * Math.PI * 2;
            const x = Math.cos(angle) * rDiff;
            const y = Math.sin(angle) * (thickness * 0.5);
            pts.push([rMid + x, y]);
        }
        return makeLatheProfile(pts, 18);
    };

    const ringGeo = buildRingGeometry(L.ringOuterR, L.ringInnerR, L.thick);

    // Dynamic placement of rings (asymmetrical pile/stack)
    const ringPositions = [
        { pos: [0.0, 0.008 * S, 0.0], rot: [Math.PI * 0.5, 0.0, 0.0] }, // Flat base ring
        { pos: [0.015 * S, 0.018 * S, 0.01 * S], rot: [Math.PI * 0.46, 0.08, 0.12] }, // Slightly tilted
        { pos: [-0.01 * S, 0.032 * S, -0.015 * S], rot: [Math.PI * 0.52, -0.05, -0.08] }, // Rotated stack
        { pos: [0.005 * S, 0.046 * S, 0.005 * S], rot: [Math.PI * 0.48, 0.04, 0.22] },
        { pos: [-0.02 * S, 0.058 * S, 0.02 * S], rot: [Math.PI * 0.45, -0.12, -0.15] },
        { pos: [0.025 * S, 0.070 * S, -0.01 * S], rot: [Math.PI * 0.53, 0.15, 0.05] },
        { pos: [-0.005 * S, 0.082 * S, -0.025 * S], rot: [Math.PI * 0.47, -0.06, 0.18] },
        { pos: [0.01 * S, 0.094 * S, 0.015 * S], rot: [Math.PI * 0.51, 0.09, -0.10] }
    ];

    // Instantiate required amount of rings based on ringCount parameter
    for (let i = 0; i < ringCount; i++) {
        const ringMesh = makeMesh(`brass_ring_${i + 1}`, ringGeo, matBrass);
        const config = ringPositions[i % ringPositions.length];
        
        ringMesh.position.set(config.pos[0], config.pos[1], config.pos[2]);
        ringMesh.rotation.set(config.rot[0], config.rot[1], config.rot[2]);
        animGroup.add(markNamedPart(ringMesh));

        // Add small decorative glowing arcane runes along the outer edge of the epic/rare tiers
        if (rarity !== 'common' && (i === 0 || i === Math.floor(ringCount * 0.5) || i === ringCount - 1)) {
            const runeGeo = new THREE.BoxGeometry(0.012 * S, 0.006 * S, 0.004 * S);
            const runeMesh = makeMesh(`rune_glow_ring_${i + 1}`, runeGeo, matGlow, false);
            
            // Align rune on outer circumference edge of the ring
            runeMesh.position.set(config.pos[0] + Math.cos(i) * L.ringOuterR, config.pos[1] + 0.005 * S, config.pos[2] + Math.sin(i) * L.ringOuterR);
            runeMesh.rotation.set(config.rot[0], config.rot[1] + i, config.rot[2]);
            animGroup.add(runeMesh);
        }
    }

    // Leather Cord securing the pile together
    if (hasLeatherCord) {
        const cordPts = [];
        const pileHeight = (0.012 + ringCount * 0.014) * S;
        
        // Loop binding wrap around the rings
        for (let i = 0; i <= 16; i++) {
            const angle = (i / 16) * Math.PI * 2;
            const rOffset = (L.ringInnerR * 1.1) + Math.sin(angle * 4) * (0.005 * S);
            const x = Math.cos(angle) * rOffset;
            const z = Math.sin(angle) * rOffset;
            const y = (pileHeight * 0.4) + Math.cos(angle * 2) * (pileHeight * 0.25);
            cordPts.push([x, y, z]);
        }
        
        const cordGeo = makeTaperedTube(cordPts, L.cordR, 18, 6, { profile: 'round' });
        animGroup.add(makeMesh('leather_binding_cord', cordGeo, matLeather));
        cordGeo.dispose();

        // Decorative hanging leather tag / strap knot
        const knotGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.024 * S, 0.014 * S, 0.004 * S, 1, 2.5));
        const knotMesh = makeMesh('cord_binding_knot', knotGeo, matLeather);
        knotMesh.position.set(L.ringInnerR, pileHeight * 0.5, 0.0);
        animGroup.add(knotMesh);
        knotGeo.dispose();
    }

    ringGeo.dispose();

    // Setup interactable socket and structural automatic colliders
    const calcCenterY = (0.008 + ringCount * 0.007) * S;
    addSocket('pickup_center', animGroup, [0, calcCenterY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_rings_bound', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}