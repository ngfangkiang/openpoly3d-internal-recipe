// Asset: sand_dollar_white | Pack: boardgame_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'sand_dollar_white',
    name: 'Sand Dollar White',
    pack: 'boardgame_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.16, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'boardgame_token'],
    sceneTags: ['coin', 'relic', 'beach', 'shell', 'token', 'boardgame', 'marine', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        thickness: { type: 'number', group: 'proportion', default: 0.048, min: 0.035, max: 0.075, step: 0.005 },
        diameter: { type: 'number', group: 'proportion', default: 0.28, min: 0.22, max: 0.36, step: 0.02 },
        petalSlots: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Ivory Sand Dollar', values: { rarity: 'epic', accentColor: '', thickness: 0.048, diameter: 0.28, petalSlots: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Flat Fossil Shell', values: { rarity: 'rare', accentColor: '', thickness: 0.035, diameter: 0.22, petalSlots: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Emperor Sand Dollar', values: { rarity: 'legendary', accentColor: '', thickness: 0.075, diameter: 0.36, petalSlots: true, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Glow Biolum Dollar', values: { rarity: 'epic', accentColor: '#00E5FF', thickness: 0.052, diameter: 0.28, petalSlots: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Sunken Pearl Fossil', values: { rarity: 'legendary', accentColor: '#FF3B6B', thickness: 0.060, diameter: 0.30, petalSlots: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['pearl_shell_relic', 'coral_reef_plinth', 'golden_vinyl_diver', 'sea_urchin_obstacle'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeLatheProfile, makeRoundedBox, makeSmoothBlob,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    // Parse options
    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const thickness = clamp(options.thickness, 0.035, 0.075, 0.048);
    const diameter = clamp(options.diameter, 0.22, 0.36, 0.28);
    const petalSlots = options.petalSlots !== undefined ? Boolean(options.petalSlots) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, thickness, diameter, petalSlots, nightMode, scale: S });

    // Design-system Palettes
    const PALETTES = {
        rare: { shell: '#F6F0E5', core: '#A09686', trim: '#8E99A8' },
        epic: { shell: '#FFF9F0', core: '#C2B8A3', trim: '#D4A24C' },
        legendary: { shell: '#FFFFFA', core: '#E6DCC8', trim: '#E6B84C' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const coreGlow = resolveHex(accentColor, '#E2C285');

    // Layout configuration
    const L = strictLayout({
        S,
        rShell: (diameter * 0.5) * S,
        thick: thickness * S,
        yCenter: (thickness * 0.5) * S
    });

    // PBR Materials (Warm Peach vinyl AO ladder)
    const matShell = makeMat('mat_shell_body', 'organic_skin', {
        color: pal.shell,
        roughness: 0.84,
        metalness: 0.02,
        aoMode: 'warm',
        aoAxis: 'radial_y'
    });

    const matCoreGlow = makeMat('mat_core_glow', 'emissive_core', {
        color: coreGlow,
        roughness: 0.30,
        metalness: 0.10,
        emissive: coreGlow,
        emissiveIntensity: nightMode ? 1.50 : 0.20,
        dayEmissive: coreGlow,
        dayEmissiveIntensity: 0.20,
        nightEmissive: coreGlow,
        nightEmissiveIntensity: 1.50,
        nightUseAccent: true
    });

    const matMetallicTrim = makeMat('mat_metallic_trim', 'metal_hardware', {
        color: pal.trim,
        roughness: 0.24,
        metalness: 0.58,
        hdrMetalness: 0.88
    });

    // Style updater implementation
    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const cg = rHex(applied.accentColor, '#E2C285');
        if (matByName.mat_shell_body) matByName.mat_shell_body.color.set(p.shell);
        if (matByName.mat_metallic_trim) matByName.mat_metallic_trim.color.set(p.trim);
        if (matByName.mat_core_glow) {
            matByName.mat_core_glow.color.set(cg);
            setDayEmissive(matByName.mat_core_glow, cg, 0.20);
            setNightEmissive(matByName.mat_core_glow, cg, 1.50);
        }
    });

    // Outer Beveled Disk (Lathe profile for maximum topological compliance)
    const shellGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rShell * 0.50, L.thick * 0.05],
        [L.rShell * 0.86, L.thick * 0.22],
        [L.rShell * 0.98, L.thick * 0.50],
        [L.rShell * 0.86, L.thick * 0.78],
        [L.rShell * 0.50, L.thick * 0.95],
        [0, L.thick]
    ], 24));
    animGroup.add(markNamedPart(makeMesh('dollar_shell_disk', shellGeo, matShell)));
    shellGeo.dispose();

    // Central Flower Motif (Embossed starfish detail)
    const centerNode = makeMesh('dollar_center_core', makeLatheProfile([
        [0, L.thick * 0.40],
        [L.rShell * 0.12, L.thick * 0.42],
        [L.rShell * 0.16, L.thick * 0.50],
        [L.rShell * 0.12, L.thick * 0.58],
        [0, L.thick * 0.60]
    ], 16), matCoreGlow);
    animGroup.add(centerNode);

    // Five-petal flower details (3D Embossed elements)
    const petalGeo = makeSmoothBlob(0.008 * S, { scaleX: 3.5, scaleY: 1.0, scaleZ: 1.2 });
    for (let i = 0; i < 5; i++) {
        const ang = (i * Math.PI * 2) / 5;
        const dist = L.rShell * 0.26;
        
        const topPetal = makeMesh(`dollar_top_petal_${i + 1}`, petalGeo, matShell);
        topPetal.position.set(Math.cos(ang) * dist, L.thick * 0.86, Math.sin(ang) * dist);
        topPetal.rotation.y = -ang;
        topPetal.rotation.z = 0.08; // Subtle tilt outwards
        animGroup.add(topPetal);

        const botPetal = makeMesh(`dollar_bot_petal_${i + 1}`, petalGeo, matShell);
        botPetal.position.set(Math.cos(ang) * dist, L.thick * 0.14, Math.sin(ang) * dist);
        botPetal.rotation.y = -ang;
        botPetal.rotation.z = -0.08;
        animGroup.add(botPetal);
    }
    petalGeo.dispose();

    // 5 Petal-shaped slots / perforations (Represented via metallic core trims)
    if (petalSlots) {
        const slotGeo = makeRoundedBox(0.012 * S, L.thick * 1.06, 0.048 * S, 0.004 * S, 1, 2.0);
        for (let i = 0; i < 5; i++) {
            const ang = ((i + 0.5) * Math.PI * 2) / 5;
            const dist = L.rShell * 0.52;

            const slotInfill = makeMesh(`dollar_petal_slot_${i + 1}`, slotGeo, matMetallicTrim);
            slotInfill.position.set(Math.cos(ang) * dist, L.yCenter, Math.sin(ang) * dist);
            slotInfill.rotation.y = -ang;
            animGroup.add(slotInfill);
        }
        slotGeo.dispose();
    }

    // Interactive Sockets and Colliders
    addSocket('pickup_center', animGroup, [0, L.yCenter, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_sand_dollar', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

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