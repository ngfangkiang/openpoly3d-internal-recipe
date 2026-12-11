// Asset: cracked_egg_shell | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup | RigClass: handheld_showcase | Shading: hybrid
// Concept: A beautifully sculpted G2 vinyl-chibi styled cracked egg shell, featuring 
// a glossy, glowing magical yolk yolk/elixir core nestled inside a weathered, matte, organic shell.

export const meta = {
    id: 'cracked_egg_shell',
    name: 'Cracked Egg Shell',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'crafting_resource'],
    sceneTags: ['loot', 'egg', 'shell', 'pickup', 'nature', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        yolkHeight: { type: 'number', group: 'proportion', default: 0.48, min: 0.35, max: 0.65, step: 0.05 },
        hasVines: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Arcane Dragon Egg', values: { rarity: 'epic', accentColor: '', yolkHeight: 0.48, hasVines: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Small Hatchling', values: { rarity: 'rare', accentColor: '', yolkHeight: 0.35, hasVines: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Grand Phoenix Shell', values: { rarity: 'legendary', accentColor: '', yolkHeight: 0.65, hasVines: true, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Bio-Luminescent Egg', values: { rarity: 'epic', accentColor: '#00E5FF', yolkHeight: 0.52, hasVines: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Bare Golden Nest', values: { rarity: 'legendary', accentColor: '#D4A24C', yolkHeight: 0.42, hasVines: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['stylized_treasure_chest', 'dragon_egg_incubator', 'nest_nature_diorama', 'mana_infused_nestling'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    // Parse options
    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const yolkHeight = clamp(options.yolkHeight, 0.35, 0.65, 0.48);
    const hasVines = options.hasVines !== undefined ? Boolean(options.hasVines) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, yolkHeight, hasVines, nightMode, scale: S });

    // Design-defined Palette and Theme Rarity Matrix
    const PALETTES = {
        rare: { shell: '#EEF5FB', yolk: '#FF9E2C', vine: '#56A846' }, // Forest egg
        epic: { shell: '#F4C6A8', yolk: '#FF3B6B', vine: '#2E6F40' }, // Wild beast/dragon egg
        legendary: { shell: '#FFF6E5', yolk: '#00E5FF', vine: '#7A828E' } // Primordial titan egg
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const yolkHex = resolveHex(accentColor, pal.yolk);

    const L = strictLayout({
        S,
        rBase: 0.16 * S,
        rBelly: 0.22 * S,
        shellHeight: 0.32 * S,
        yolkRad: 0.12 * S
    });

    // PBR Roughness Spread Enforced Target
    const matShell = makeMat('mat_egg_shell', 'stone_mineral', { 
        color: pal.shell, 
        roughness: 0.90, // Matte porous organic calcium shell
        metalness: 0.02,
        microTexture: true,
        microKind: 'horn_bone'
    });

    const matYolk = makeMat('mat_egg_yolk', 'emissive_core', {
        color: yolkHex,
        roughness: 0.10, // Glossy, wet viscous yolk
        metalness: 0.05,
        emissive: yolkHex,
        emissiveIntensity: nightMode ? 1.50 : 0.40,
        dayEmissive: yolkHex,
        dayEmissiveIntensity: 0.40,
        nightEmissive: yolkHex,
        nightEmissiveIntensity: 1.50,
        nightUseAccent: true
    });

    const matVine = makeMat('mat_egg_vine', 'organic_skin', {
        color: pal.vine,
        roughness: 0.76, // Matte bark/vines
        metalness: 0.0,
        microTexture: true,
        microKind: 'bark'
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const y = rHex(applied.accentColor, p.yolk);
        if (matByName.mat_egg_shell) matByName.mat_egg_shell.color.set(p.shell);
        if (matByName.mat_egg_vine) matByName.mat_egg_vine.color.set(p.vine);
        if (matByName.mat_egg_yolk) {
            matByName.mat_egg_yolk.color.set(y);
            setDayEmissive(matByName.mat_egg_yolk, y, 0.40);
            setNightEmissive(matByName.mat_egg_yolk, y, 1.50);
        }
    });

    // --- Build Cracked Shell Base ---
    // Using a series of sharp, jagged procedural peaks on a lathe profile to represent the jagged break.
    const shellBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0.01 * S],
        [L.rBase, 0.02 * S],
        [L.rBelly, L.shellHeight * 0.5],
        [L.rBelly * 0.98, L.shellHeight * 0.78],
        [L.rBelly * 0.88, L.shellHeight * 0.9],
        // Crack peaks & valleys (jagged rim)
        [L.rBelly * 0.85, L.shellHeight],
        [L.rBelly * 0.83, L.shellHeight * 0.86],
        [L.rBelly * 0.81, L.shellHeight * 0.94],
        [L.rBelly * 0.78, L.shellHeight * 0.82],
        [L.rBelly * 0.75, L.shellHeight * 0.92],
        [L.rBelly * 0.72, L.shellHeight * 0.85],
        // Double-walled inner thickness offset to prevent single-face paper look
        [L.rBelly * 0.69, L.shellHeight * 0.82],
        [L.rBelly * 0.72, L.shellHeight * 0.76],
        [L.rBelly * 0.78, L.shellHeight * 0.45],
        [L.rBelly * 0.45, 0.04 * S],
        [0, 0.02 * S]
    ], 24));

    const mainShell = makeMesh('egg_shell_base', shellBaseGeo, matShell);
    animGroup.add(markNamedPart(mainShell));
    shellBaseGeo.dispose();

    // --- Build Nested Magically Glowing Yolk ---
    // Placed snugly inside the shell bowl base.
    const yolkGeo = makeSmoothBlob(L.yolkRad, {
        wSeg: 16,
        hSeg: 12,
        amp: 0.008 * S,
        freq: 2.0,
        scaleX: 1.1,
        scaleY: 0.85,
        scaleZ: 1.1,
        seed: 42
    });
    
    const yolkMesh = makeMesh('egg_yolk_core', yolkGeo, matYolk, false);
    yolkMesh.position.set(0, L.shellHeight * yolkHeight, 0);
    animGroup.add(markNamedPart(yolkMesh));
    yolkGeo.dispose();

    // Rising bio-luminescent embryonic orbs / bubbles from the cracked core
    const bubbleGeo = new THREE.SphereGeometry(0.016 * S, 8, 6);
    const bubbleOffsets = [
        [1, 0.04, 0.05, 1.0],
        [2, -0.06, -0.03, 0.75],
        [3, 0.02, -0.07, 0.6],
        [4, -0.02, 0.06, 0.8]
    ];
    for (const [bi, bx, bz, bs] of bubbleOffsets) {
        const bub = makeMesh(`egg_bubble_${bi}`, bubbleGeo, matYolk, false);
        bub.position.set(bx * S, L.shellHeight * yolkHeight + (0.04 * S) * bs, bz * S);
        bub.scale.setScalar(bs);
        animGroup.add(bub);
    }
    bubbleGeo.dispose();

    // --- Optional Structure: Protective Ivy / Moss Vines wrapping the base ---
    if (hasVines) {
        for (let i = 0; i < 3; i++) {
            const rotOffset = (i * Math.PI * 2) / 3;
            const vinePts = [];
            
            // Sweep procedural coordinates wrapped snugly around the shell
            for (let step = 0; step <= 8; step++) {
                const t = step / 8;
                const theta = rotOffset + t * Math.PI * 1.1; // helical winding
                const y = t * L.shellHeight * 0.82;
                
                // Radius derived from outer shell projection curve
                const currentR = L.rBase + (L.rBelly - L.rBase) * Math.sin(t * Math.PI * 0.5) + 0.006 * S;
                
                vinePts.push([
                    Math.cos(theta) * currentR,
                    y,
                    Math.sin(theta) * currentR
                ]);
            }
            const vineGeo = makeTaperedTube(vinePts, [0.01 * S, 0.006 * S], 12, 6, { profile: 'round' });
            animGroup.add(makeMesh(`egg_protective_vine_${i + 1}`, vineGeo, matVine));
            vineGeo.dispose();
        }
    }

    // Standardized Pickups Socket Requirements
    addSocket('pickup_center', animGroup, [0, L.shellHeight * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_egg_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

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