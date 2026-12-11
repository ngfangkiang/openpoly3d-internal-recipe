// Asset: seashell_spiral_conch | Pack: underwater | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'seashell_spiral_conch',
    name: 'Seashell Spiral Conch',
    pack: 'underwater',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.22, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'natural_treasure'],
    sceneTags: ['shell', 'conch', 'underwater', 'beach', 'spiral', 'loot', 'pickup', 'marine'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 45, elevationDeg: 28, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'rare', options: ['common', 'rare', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        spiralWhorls: { type: 'number', group: 'structure', default: 5, min: 4, max: 7, step: 1 },
        hasSpikes: { type: 'boolean', group: 'structure', default: true },
        pearlGlow: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.3, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Triton Spiral Conch', values: { rarity: 'rare', accentColor: '', spiralWhorls: 5, hasSpikes: true, pearlGlow: false, scale: 1.0 } },
        compact_min: { label: 'Cozy Hermit Shell', values: { rarity: 'common', accentColor: '', spiralWhorls: 4, hasSpikes: false, pearlGlow: false, scale: 0.80 } },
        grand_max: { label: 'Emperor Horn Conch', values: { rarity: 'legendary', accentColor: '', spiralWhorls: 7, hasSpikes: true, pearlGlow: false, scale: 1.25 } },
        night_or_state: { label: 'Abyssal Biolum Conch', values: { rarity: 'legendary', accentColor: '#00E5FF', spiralWhorls: 6, hasSpikes: true, pearlGlow: true, scale: 1.0 } },
        alt_silhouette: { label: 'Smooth Pearl Snail', values: { rarity: 'rare', accentColor: '#FF8A80', spiralWhorls: 5, hasSpikes: false, pearlGlow: false, scale: 1.0 } }
    },
    relatedAssets: ['abyssal_pearl_clam', 'coral_reef_pillar', 'poseidon_trident_relic', 'deepsea_treasure_urn'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeLatheProfile, makeRoundedBox,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['common', 'rare', 'legendary'], 'rare');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const spiralWhorls = clamp(options.spiralWhorls, 4, 7, 5);
    const hasSpikes = options.hasSpikes !== undefined ? Boolean(options.hasSpikes) : true;
    const pearlGlow = Boolean(options.pearlGlow);
    const S = clamp(options.scale, 0.8, 1.3, 1.0);

    setAppliedOptions({ rarity, accentColor, spiralWhorls, hasSpikes, pearlGlow, scale: S });

    // Master Palette Configurations
    const PALETTES = {
        common: { base: '#FFF6E5', inner: '#FFD1BA', metal: '#8E99A8' },
        rare: { base: '#F4C6A8', inner: '#FF8A80', metal: '#D4A24C' },
        legendary: { base: '#EEF5FB', inner: '#E0F7FA', metal: '#E6B84C' }
    };
    const pal = PALETTES[rarity] || PALETTES.rare;
    const innerHex = resolveHex(accentColor, pal.inner);

    // Dynamic scale layout parameters
    const L = strictLayout({
        S,
        shellHeight: 0.28 * S,
        maxWhorlRadius: 0.09 * S,
        apertureWidth: 0.12 * S,
        apertureHeight: 0.16 * S
    });

    // Material definitions
    const matShellOuter = makeMat('mat_conch_outer', 'organic_skin', {
        color: pal.base,
        roughness: 0.72,
        metalness: 0.05,
        microKind: 'scales' // Adds subtle organic micro-structure to the outer shell
    });

    const matShellInner = makeMat('mat_conch_inner', 'primary_surface', {
        color: innerHex,
        roughness: 0.16,
        metalness: 0.12,
        emissive: pearlGlow ? innerHex : '#000000',
        emissiveIntensity: pearlGlow ? 1.25 : 0.0,
        dayEmissive: innerHex,
        dayEmissiveIntensity: pearlGlow ? 0.35 : 0.0,
        nightEmissive: innerHex,
        nightEmissiveIntensity: pearlGlow ? 1.30 : 0.0,
        nightUseAccent: true
    });

    const matDecoMetal = makeMat('mat_conch_trim', 'metal_hardware', {
        color: pal.metal,
        roughness: 0.28,
        metalness: 0.58
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.rare;
        const clr = rHex(applied.accentColor, p.inner);
        
        if (matByName.mat_conch_outer) matByName.mat_conch_outer.color.set(p.base);
        if (matByName.mat_conch_trim) matByName.mat_conch_trim.color.set(p.metal);
        if (matByName.mat_conch_inner) {
            matByName.mat_conch_inner.color.set(clr);
            if (applied.pearlGlow) {
                setDayEmissive(matByName.mat_conch_inner, clr, 0.35);
                setNightEmissive(matByName.mat_conch_inner, clr, 1.30);
            } else {
                setDayEmissive(matByName.mat_conch_inner, '#000000', 0);
                setNightEmissive(matByName.mat_conch_inner, '#000000', 0);
            }
        }
    });

    // 1. Spire Whorls (Concentric spiraling bulbs climbing in Y and tapering in scale)
    const sphereGeo = new THREE.SphereGeometry(1.0, 16, 12);
    
    for (let i = 0; i < spiralWhorls; i++) {
        const t = i / (spiralWhorls - 1);
        // Golden ratio spiral positioning
        const angle = t * Math.PI * 4.5;
        const spiralRadius = L.maxWhorlRadius * Math.pow(0.55, t);
        const whorlY = (0.04 * S) + (L.shellHeight - 0.10 * S) * Math.pow(t, 1.4);
        const whorlScale = 0.08 * S * Math.pow(0.65, t);

        const whorlMesh = makeMesh(`conch_whorl_${i}`, sphereGeo, matShellOuter);
        whorlMesh.position.set(
            Math.cos(angle) * spiralRadius,
            whorlY,
            Math.sin(angle) * spiralRadius
        );
        whorlMesh.scale.set(whorlScale * 1.3, whorlScale * 1.1, whorlScale * 1.3);
        whorlMesh.rotation.set(0.1, angle, 0.15);
        animGroup.add(markNamedPart(whorlMesh));

        // 2. Decorative spikes on the shoulder ridges of the whorls
        if (hasSpikes && i > 0 && i < spiralWhorls - 1) {
            const spikeGeo = makeLatheProfile([
                [0, 0], [0.012 * S, 0], [0.005 * S, 0.024 * S], [0, 0.035 * S]
            ], 6);
            const spikeMesh = makeMesh(`conch_spike_${i}`, spikeGeo, matShellOuter);
            // Spikes pointing outwards from the shoulder of each whorl
            spikeMesh.position.copy(whorlMesh.position);
            spikeMesh.position.x += Math.cos(angle + 0.5) * whorlScale * 0.9;
            spikeMesh.position.z += Math.sin(angle + 0.5) * whorlScale * 0.9;
            spikeMesh.rotation.set(0, -angle - 0.5, 0.4);
            animGroup.add(spikeMesh);
            spikeGeo.dispose();
        }
    }
    sphereGeo.dispose();

    // 3. The Aperture & Flared Outer Lip (Main body of the conch at the bottom)
    const baseGeo = makeLatheProfile([
        [0, 0], [L.maxWhorlRadius, 0.01 * S], 
        [L.maxWhorlRadius * 1.25, 0.06 * S], 
        [L.maxWhorlRadius * 1.10, 0.12 * S],
        [L.maxWhorlRadius * 0.65, 0.16 * S], 
        [0, 0.17 * S]
    ], 16);
    const baseWhorl = makeMesh('conch_main_body', baseGeo, matShellOuter);
    baseWhorl.position.set(0, 0.02 * S, 0);
    animGroup.add(markNamedPart(baseWhorl));
    baseGeo.dispose();

    // 4. The Flared Aperture Opening & Glossy Pink/Coral interior lip
    const lipGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.apertureWidth * 0.65, 0],
        [L.apertureWidth, L.apertureHeight * 0.35],
        [L.apertureWidth * 0.82, L.apertureHeight * 0.75],
        [0.01 * S, L.apertureHeight]
    ], 12));
    
    // Position flared lip offset to the side and rotated forward to form the opening
    const lipMesh = makeMesh('conch_inner_aperture', lipGeo, matShellInner);
    lipMesh.position.set(L.maxWhorlRadius * 0.6, 0.01 * S, L.maxWhorlRadius * 0.55);
    lipMesh.rotation.set(0.2, 0.6, -0.45);
    animGroup.add(markNamedPart(lipMesh));
    lipGeo.dispose();

    // 5. Metal band/collar decoration accentuating the spiral nature (rarity indicator)
    const bandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.maxWhorlRadius * 0.96, 0], [L.maxWhorlRadius * 1.02, 0.005 * S],
        [L.maxWhorlRadius * 1.02, 0.012 * S], [L.maxWhorlRadius * 0.96, 0.018 * S]
    ], 16));
    const metalBand = makeMesh('conch_metal_band', bandGeo, matDecoMetal);
    metalBand.position.set(0, 0.09 * S, 0);
    animGroup.add(metalBand);
    bandGeo.dispose();

    // 6. Natural growth lines / ridges using small layered details
    const ridgeGeo = makeLatheProfile([
        [L.maxWhorlRadius * 1.06, 0], [L.maxWhorlRadius * 1.08, 0.002 * S],
        [L.maxWhorlRadius * 1.06, 0.004 * S]
    ], 16);
    for (let r = 0; r < 3; r++) {
        const ridge = makeMesh(`conch_growth_ridge_${r}`, ridgeGeo, matShellOuter);
        ridge.position.set(0, (0.04 + r * 0.035) * S, 0);
        animGroup.add(ridge);
    }
    ridgeGeo.dispose();

    // 7. Ambient pearl/gem nestled inside the glossy shell opening (optional treasure element)
    if (rarity === 'legendary') {
        const pearlCoreGeo = new THREE.SphereGeometry(0.018 * S, 12, 10);
        const pearlCoreMesh = makeMesh('conch_pearl_treasure', pearlCoreGeo, matShellInner);
        pearlCoreMesh.position.set(L.maxWhorlRadius * 0.72, 0.06 * S, L.maxWhorlRadius * 0.78);
        animGroup.add(pearlCoreMesh);
        pearlCoreGeo.dispose();
    }

    // Interactive features & colliders
    addSocket('pickup_center', animGroup, [0, L.shellHeight * 0.45, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_conch_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}