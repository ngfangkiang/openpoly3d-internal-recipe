// Asset: curved_claw_hammer | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Blueprint: A tactile, high-quality, vinyl-chibi styled construction hammer.
// Features a weighted steel head with a polished striking pole on the front,
// a sweeping curved split-claw nail-puller on the rear, and a dual-tone fiberglass core grip.

export const meta = {
    id: 'curved_claw_hammer',
    name: 'Curved Claw Hammer',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'construction_tool'],
    sceneTags: ['tool', 'hammer', 'claw_hammer', 'loot', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'rare', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        handleLength: { type: 'number', group: 'proportion', default: 0.38, min: 0.32, max: 0.48, step: 0.04 },
        headWidth: { type: 'number', group: 'proportion', default: 0.16, min: 0.12, max: 0.22, step: 0.02 },
        hasNailStarter: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Artisan Claw Hammer', values: { rarity: 'rare', accentColor: '', handleLength: 0.38, headWidth: 0.16, hasNailStarter: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Tack Hammer', values: { rarity: 'rare', accentColor: '', handleLength: 0.32, headWidth: 0.12, hasNailStarter: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Sledge Claw Smasher', values: { rarity: 'legendary', accentColor: '', handleLength: 0.48, headWidth: 0.22, hasNailStarter: true, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Neon Overdrive Tool', values: { rarity: 'epic', accentColor: '#00E5FF', handleLength: 0.38, headWidth: 0.18, hasNailStarter: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Demolition Framer', values: { rarity: 'epic', accentColor: '#FF9E2C', handleLength: 0.44, headWidth: 0.20, hasNailStarter: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['stylized_treasure_chest', 'golden_vinyl_ranger', 'golden_aegis_greatsword', 'golden_elixir_flask'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeTaperedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'rare');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const handleLength = clamp(options.handleLength, 0.32, 0.48, 0.38);
    const headWidth = clamp(options.headWidth, 0.12, 0.22, 0.16);
    const hasNailStarter = options.hasNailStarter !== undefined ? Boolean(options.hasNailStarter) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, handleLength, headWidth, hasNailStarter, nightMode, scale: S });

    const PALETTES = {
        rare: { steel: '#99A2B0', grip: '#3A414A', core: '#C93B4B', accent: '#D4A24C', glow: '#FF9E2C' },
        epic: { steel: '#B8C4D0', grip: '#2E333B', core: '#2F6FD6', accent: '#EEF5FB', glow: '#00E5FF' },
        legendary: { steel: '#D4A24C', grip: '#232732', core: '#C93B4B', accent: '#FF3B6B', glow: '#FF3B6B' }
    };
    const pal = PALETTES[rarity] || PALETTES.rare;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gripLen: handleLength * 0.55 * S,
        gripR: 0.026 * S,
        handleLen: handleLength * S,
        headW: headWidth * S,
        headH: 0.052 * S,
        headD: 0.048 * S
    });

    // Material Declarations
    const matSteel = makeMat('mat_ham_steel', 'metal_hardware', { color: pal.steel, roughness: 0.28, metalness: 0.55, hdrMetalness: 0.90 });
    const matGrip = makeMat('mat_ham_grip', 'primary_surface', { color: pal.grip, roughness: 0.65, metalness: 0.05, microKind: 'knurled_grip' });
    const matCore = makeMat('mat_ham_core', 'secondary_trim', { color: pal.core, roughness: 0.45, metalness: 0.08 });
    const matAccent = makeMat('mat_ham_accent', 'metal_hardware', { color: pal.accent, roughness: 0.32, metalness: 0.50, hdrMetalness: 0.85 });
    const matGlow = makeMat('mat_ham_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.15,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    // Style Updates for Skinning/Customizing variants dynamically
    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.rare;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ham_steel) matByName.mat_ham_steel.color.set(p.steel);
        if (matByName.mat_ham_core) matByName.mat_ham_core.color.set(p.core);
        if (matByName.mat_ham_accent) matByName.mat_ham_accent.color.set(p.accent);
        if (matByName.mat_ham_glow) {
            matByName.mat_ham_glow.color.set(g);
            setDayEmissive(matByName.mat_ham_glow, g, 0.25);
            setNightEmissive(matByName.mat_ham_glow, g, 1.50);
        }
    });

    // Handle Core Structure
    const handleYStart = -L.handleLen * 0.45;
    const handleYEnd = L.handleLen * 0.55;

    const corePts = [];
    const steps = 8;
    for (let i = 0; i <= steps; i++) {
        const t = i / steps;
        const y = handleYStart + t * L.handleLen;
        // Ergonomic curves
        const xOffset = 0.008 * Math.sin(t * Math.PI) * S;
        corePts.push([xOffset, y, 0]);
    }
    const coreGeo = makeTaperedTube(corePts, 0.016 * S, 12, 6, { profile: 'chubby' });
    const handleCore = markNamedPart(makeMesh('hammer_handle_core', coreGeo, matCore));
    animGroup.add(handleCore);
    coreGeo.dispose();

    // Ergonomic Lower Grip Sleeve
    const gripPts = [];
    const gripSteps = 6;
    for (let i = 0; i <= gripSteps; i++) {
        const t = i / gripSteps;
        const y = handleYStart + t * L.gripLen;
        const xOffset = 0.008 * Math.sin(t * (L.gripLen / L.handleLen) * Math.PI) * S;
        gripPts.push([xOffset, y, 0]);
    }
    const gripGeo = makeTaperedTube(gripPts, L.gripR, 12, 6, { profile: 'strap' });
    const handleGrip = markNamedPart(makeMesh('hammer_ergonomic_grip', gripGeo, matGrip));
    animGroup.add(handleGrip);
    gripGeo.dispose();

    // Hand Guard Flared Pommel Base
    const pommelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.gripR * 2.8, 0.022 * S, L.gripR * 2.8, 0.008 * S, 2, 2));
    const pommel = makeMesh('hammer_pommel', pommelGeo, matGrip);
    pommel.position.set(0, handleYStart + 0.004 * S, 0);
    animGroup.add(pommel);
    pommelGeo.dispose();

    // Upper Collar Accent Ring
    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.022 * S, 0.042 * S, 0.006 * S, 2, 2));
    const collar = makeMesh('hammer_collar', collarGeo, matAccent);
    collar.position.set(0, handleYEnd - 0.052 * S, 0);
    animGroup.add(collar);
    collarGeo.dispose();

    // Weighted Steel Hammer Head
    const headPivotY = handleYEnd;
    const headCenterZ = 0;

    // Striking Pole (Front face towards +Z)
    const poleLength = L.headW * 0.45;
    const polePts = [
        [0, headPivotY, headCenterZ],
        [0, headPivotY, headCenterZ + poleLength * 0.4],
        [0, headPivotY, headCenterZ + poleLength]
    ];
    const poleGeo = makeTaperedTube(polePts, L.headD * 0.52, 10, 6, { profile: 'chubby' });
    const headPole = markNamedPart(makeMesh('hammer_striking_pole', poleGeo, matSteel));
    animGroup.add(headPole);
    poleGeo.dispose();

    // Flat Striking Cap
    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headD * 1.08, L.headD * 1.08, 0.012 * S, 0.004 * S, 2, 2));
    const cap = makeMesh('hammer_striking_cap', capGeo, matAccent);
    cap.position.set(0, headPivotY, headCenterZ + poleLength + 0.006 * S);
    animGroup.add(cap);
    capGeo.dispose();

    // Swapping Curved Claw (Nail puller extending back towards -Z)
    const clawLength = L.headW * 0.55;
    const clawPts = [];
    const clawSteps = 8;
    for (let i = 0; i <= clawSteps; i++) {
        const t = i / clawSteps;
        const z = headCenterZ - t * clawLength;
        // Curve downward
        const y = headPivotY - 0.038 * Math.pow(t, 2.2) * S;
        clawPts.push([0, y, z]);
    }
    // High-quality thick sweeping claw profile
    const clawGeo = makeTaperedTube(clawPts, L.headD * 0.48, 12, 6, { profile: 'strap' });
    const sweepingClaw = markNamedPart(makeMesh('hammer_sweeping_claw', clawGeo, matSteel));
    animGroup.add(sweepingClaw);
    clawGeo.dispose();

    // Central Cheek / Eye of the head
    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headD * 1.15, L.headH * 1.25, L.headD * 1.35, 0.012 * S, 2, 2.5));
    const cheek = markNamedPart(makeMesh('hammer_head_cheek', cheekGeo, matSteel));
    cheek.position.set(0, headPivotY, headCenterZ);
    animGroup.add(cheek);
    cheekGeo.dispose();

    // Center Wedge / Core Cap (Locks head onto shaft)
    const wedgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headD * 0.65, 0.008 * S, L.headD * 0.72, 0.003 * S, 1, 2));
    const wedge = makeMesh('hammer_top_wedge', wedgeGeo, matAccent);
    wedge.position.set(0, headPivotY + L.headH * 0.63, headCenterZ);
    animGroup.add(wedge);
    wedgeGeo.dispose();

    // Structural Nail Starter Bay Option
    if (hasNailStarter) {
        const magnetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.010 * S, 0.034 * S, 0.003 * S, 1, 2));
        const magnet = makeMesh('hammer_magnetic_nail_holder', magnetGeo, matGlow);
        magnet.position.set(0, headPivotY + L.headH * 0.58, headCenterZ + poleLength * 0.4);
        animGroup.add(magnet);
        magnetGeo.dispose();
    }

    // High quality brand/safety decal applied to the flat side cheeks of the hammer head
    const brandDecal = makeCanvasDecal('mat_ham_brand', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.grip;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.accent;
        ctx2d.lineWidth = 12;
        ctx2d.strokeRect(15, 15, w - 30, h - 30);

        // Simple high contrast industry lightning/volt logo
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.55, h * 0.15);
        ctx2d.lineTo(w * 0.25, h * 0.55);
        ctx2d.lineTo(w * 0.50, h * 0.55);
        ctx2d.lineTo(w * 0.45, h * 0.85);
        ctx2d.lineTo(w * 0.75, h * 0.45);
        ctx2d.lineTo(w * 0.50, h * 0.45);
        ctx2d.closePath();
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.32, metalness: 0.25 });

    mountSurfaceDecal('hammer_cheek_decal_l', cheek, brandDecal, [0.032 * S, 0.032 * S], { face: '-x', surfaceOffset: 0.0045 * S, parent: animGroup });
    mountSurfaceDecal('hammer_cheek_decal_r', cheek, brandDecal, [0.032 * S, 0.032 * S], { face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup });

    // Equippable Grip and Action Sockets
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_pommel', animGroup, [0, handleYStart + 0.02 * S, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('striking_face_fx', animGroup, [0, headPivotY, headCenterZ + poleLength + 0.01 * S], [0, 0, 0], { accepts: ['vfx_spark_impact', 'vfx_trail'] });

    addAutoCollider(animGroup, { name: 'col_hammer_handle', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}