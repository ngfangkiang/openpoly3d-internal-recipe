// Asset: feather_quill_and_ink | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Blueprint: Stylized Vinyl Chibi Feather Quill & Inkwell with alchemical glowing ink, structured brass braces, and a curved quill.

export const meta = {
    id: 'feather_quill_and_ink',
    name: 'Feather Quill and Inkwell',
    pack: 'crafting_resource',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.22, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'crafting_tool', 'placeable_surface'],
    sceneTags: ['scribe', 'writer', 'book', 'quill', 'ink', 'fantasy', 'crafting', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 32, azimuthDeg: 42, elevationDeg: 24, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'royal_emerald', options: ['royal_emerald', 'scholars_blue', 'crimson_scribe'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        quillLength: { type: 'number', group: 'proportion', default: 0.32, min: 0.26, max: 0.42, step: 0.04 },
        hasEngravings: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.3, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Emerald Scribe', values: { colorway: 'royal_emerald', accentColor: '', quillLength: 0.32, hasEngravings: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Novice Inkstand', values: { colorway: 'scholars_blue', accentColor: '', quillLength: 0.26, hasEngravings: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Archmage Scribe', values: { colorway: 'royal_emerald', accentColor: '', quillLength: 0.42, hasEngravings: true, nightMode: false, scale: 1.25 } },
        night_or_state: { label: 'Luminous Alchemist Ink', values: { colorway: 'crimson_scribe', accentColor: '#FF3B6B', quillLength: 0.35, hasEngravings: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Scholars Cobalt Quill', values: { colorway: 'scholars_blue', accentColor: '#00E5FF', quillLength: 0.38, hasEngravings: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['golden_artisan_desk', 'golden_vinyl_ranger', 'golden_elixir_flask', 'stylized_treasure_chest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeLatheProfile, makeRoundedBox, makeTaperedTube,
        makeFeatherGeo, bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        makeCanvasDecal, mountSurfaceDecal, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['royal_emerald', 'scholars_blue', 'crimson_scribe'], 'royal_emerald');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const quillLength = clamp(options.quillLength, 0.26, 0.42, 0.32);
    const hasEngravings = options.hasEngravings !== undefined ? Boolean(options.hasEngravings) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.3, 1.0);

    setAppliedOptions({ colorway, accentColor, quillLength, hasEngravings, nightMode, scale: S });

    const PALETTES = {
        royal_emerald: { glass: '#121F18', ink: '#105B35', metal: '#D4A24C', feather: '#1B4D3E', accent: '#00FF88' },
        scholars_blue: { glass: '#111A24', ink: '#1A428A', metal: '#A8B2C1', feather: '#1B365D', accent: '#00E5FF' },
        crimson_scribe: { glass: '#241411', ink: '#8A151B', metal: '#C58F49', feather: '#5A1827', accent: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.royal_emerald;
    const inkGlowHex = resolveHex(accentColor, pal.accent);

    const L = strictLayout({
        S,
        rBase: 0.12 * S,
        inkwellH: 0.14 * S,
        rNeck: 0.052 * S,
        neckH: 0.038 * S,
        quillY: 0.12 * S,
        quillH: quillLength * S
    });

    const matGlass = makeMat('mat_quill_glass', 'glass_clear', { color: pal.glass, roughness: 0.12, metalness: 0.14, transparent: true, opacity: 0.72, side: THREE.DoubleSide });
    const matInk = makeMat('mat_quill_ink', 'emissive_core', {
        color: pal.ink, roughness: 0.08, metalness: 0.10,
        emissive: inkGlowHex, emissiveIntensity: nightMode ? 1.65 : 0.22,
        dayEmissive: inkGlowHex, dayEmissiveIntensity: 0.22, nightEmissive: inkGlowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matMetal = makeMat('mat_quill_metal', 'metal_hardware', { color: pal.metal, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90 });
    const matFeather = makeMat('mat_quill_vane', 'cloth_accent', { color: pal.feather, roughness: 0.62, metalness: 0.05, side: THREE.DoubleSide });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_emerald;
        const g = rHex(applied.accentColor, p.accent);
        if (matByName.mat_quill_glass) matByName.mat_quill_glass.color.set(p.glass);
        if (matByName.mat_quill_metal) matByName.mat_quill_metal.color.set(p.metal);
        if (matByName.mat_quill_vane) matByName.mat_quill_vane.color.set(p.feather);
        if (matByName.mat_quill_ink) {
            matByName.mat_quill_ink.color.set(p.ink);
            setDayEmissive(matByName.mat_quill_ink, g, 0.22);
            setNightEmissive(matByName.mat_quill_ink, g, 1.65);
        }
    });

    // 1. Inkwell Primary Body (Smooth Lathed Base with inner ink chamber)
    const baseProfile = [
        [0, 0], [L.rBase * 0.92, 0], [L.rBase, L.inkwellH * 0.15],
        [L.rBase * 0.96, L.inkwellH * 0.68], [L.rBase * 0.76, L.inkwellH * 0.92],
        [L.rNeck, L.inkwellH], [L.rNeck, L.inkwellH + L.neckH * 0.72],
        [L.rNeck * 1.18, L.inkwellH + L.neckH], [L.rNeck * 0.88, L.inkwellH + L.neckH],
        [L.rNeck * 0.88, L.inkwellH], [0, L.inkwellH]
    ];
    const inkwellGeo = makeLatheProfile(baseProfile, 16);
    const inkwellMesh = markNamedPart(makeMesh('inkwell_glass_body', inkwellGeo, matGlass, true));
    animGroup.add(inkwellMesh);
    inkwellGeo.dispose();

    // 2. Sealed Liquid Ink Core inside Chamber
    const inkTopY = L.inkwellH * 0.72;
    const inkProfile = [
        [0, 0.012 * S], [L.rBase * 0.82, 0.012 * S], [L.rBase * 0.86, L.inkwellH * 0.45],
        [L.rBase * 0.72, inkTopY], [0, inkTopY]
    ];
    const inkGeo = makeLatheProfile(inkProfile, 14);
    animGroup.add(makeMesh('inkwell_ink_core', inkGeo, matInk, false));
    inkGeo.dispose();

    // 3. Structured Metal Braces & Collar bands (Vinyl hardware thickness)
    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rNeck * 0.95, L.inkwellH + 0.002 * S], [L.rNeck * 1.22, L.inkwellH + 0.006 * S],
        [L.rNeck * 1.22, L.inkwellH + 0.024 * S], [L.rNeck * 0.95, L.inkwellH + 0.028 * S]
    ], 14));
    animGroup.add(makeMesh('inkwell_metal_collar', collarGeo, matMetal));
    collarGeo.dispose();

    const footRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rBase * 0.96, 0], [L.rBase * 1.04, 0.012 * S], [L.rBase * 0.84, 0.018 * S], [0, 0.006 * S]
    ], 16));
    animGroup.add(makeMesh('inkwell_base_footing', footRingGeo, matMetal));
    footRingGeo.dispose();

    // 4. Custom Architectural Side Ribs (3:7 asymmetric anchor placement)
    const sideBraceGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, L.inkwellH * 0.86, 0.028 * S, 0.006 * S, 2, 2.5));
    for (let i = 0; i < 3; i++) {
        const angle = (i * Math.PI * 2) / 3 + 0.28;
        const brace = makeMesh(`inkwell_side_brace_${i + 1}`, sideBraceGeo, matMetal);
        brace.position.set(Math.cos(angle) * (L.rBase * 0.90), L.inkwellH * 0.46, Math.sin(angle) * (L.rBase * 0.90));
        brace.rotation.y = -angle;
        brace.rotation.x = 0.08;
        animGroup.add(brace);
    }
    sideBraceGeo.dispose();

    // 5. Stylized Canvas Decal Engravings on the collar
    if (hasEngravings) {
        const matEngraveDecal = makeCanvasDecal('mat_collar_engrave_decal', (ctx, w, h) => {
            ctx.fillStyle = pal.metal;
            ctx.fillRect(0, 0, w, h);
            ctx.strokeStyle = '#11161F';
            ctx.lineWidth = 4;
            ctx.strokeRect(6, 6, w - 12, h - 12);
            ctx.fillStyle = '#11161F';
            for (let i = 0; i < 4; i++) {
                ctx.beginPath();
                ctx.arc(42 + i * 48, h * 0.5, 6, 0, Math.PI * 2);
                ctx.fill();
            }
        }, { width: 256, height: 64, roughness: 0.32, metalness: 0.50 });
        mountSurfaceDecal('collar_engraving_plate', inkwellMesh, matEngraveDecal, [0.09 * S, 0.030 * S], {
            face: '+z', offsetUV: [0, L.inkwellH * 0.46], surfaceOffset: 0.0045 * S, parent: animGroup
        });
    }

    // 6. Feather Quill Construct (High-level V1.1 feather generator with asymmetric tilt)
    const quillGroup = K.makeGroup('quill_assembly');
    quillGroup.position.set(0, L.quillY, 0);
    quillGroup.rotation.set(0.24, 0.12, -0.22); // Natural desk tilt

    // Quill shaft / Rachis
    const shaftPts = [];
    const steps = 10;
    for (let i = 0; i <= steps; i++) {
        const t = i / steps;
        const y = t * L.quillH;
        const x = Math.sin(t * Math.PI) * 0.024 * S;
        const z = -Math.pow(t, 1.8) * 0.046 * S;
        shaftPts.push([x, y, z]);
    }
    const shaftGeo = makeTaperedTube(shaftPts, [0.009 * S, 0.004 * S], steps, 6, { profile: 'round' });
    const shaftMesh = makeMesh('quill_rachis_shaft', shaftGeo, matMetal);
    quillGroup.add(shaftMesh);
    shaftGeo.dispose();

    // Vane (Feather blade) via exact buildAvianWingPlumage/makeFeatherGeo constructs
    const vaneGeo = makeFeatherGeo(L.quillH * 0.82, L.quillH * 0.22, 0.004 * S, {
        segL: 8, ringPts: 6, droop: 0.038 * S, curveX: 0.015 * S, side: 'r', asymmetry: 0.24, style: 'avian_organic'
    });
    const vaneMesh = makeMesh('quill_feather_vane', vaneGeo, matFeather);
    vaneMesh.position.set(0, L.quillH * 0.18, 0);
    vaneMesh.rotation.y = 0.12;
    quillGroup.add(vaneMesh);
    vaneGeo.dispose();

    // NIB point structure
    const nibGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.006 * S, 0], [0.004 * S, 0.024 * S], [0, 0.032 * S]
    ], 10));
    const nibMesh = makeMesh('quill_nib_hardware', nibGeo, matMetal);
    nibMesh.position.set(0, -0.010 * S, 0);
    quillGroup.add(nibMesh);
    nibGeo.dispose();

    animGroup.add(quillGroup);

    // 7. Affordance sockets & colliders
    addSocket('pickup_handle', animGroup, [0, L.inkwellH * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_quill_inkwell', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}