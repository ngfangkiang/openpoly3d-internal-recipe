// Asset: stylized_soy_sauce_packet | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Description: A premium vinyl-chibi styled soy sauce packet (sachet).
// It features a plump, slightly puffed pouch with crimped edges, a diagonal
// tear notch, an offset high-gloss plastic nozzle/cap, and a beautiful
// golden soy-sauce emblem decal representing artisan brewing.

export const meta = {
    id: 'stylized_soy_sauce_packet',
    name: 'Artisan Soy Sauce Packet',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.15, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_potion', 'culinary_food'],
    sceneTags: ['sauce', 'condiment', 'packet', 'sachet', 'sushi', 'food', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'rare', options: ['common', 'rare', 'epic'] },
        fullness: { type: 'number', group: 'proportion', default: 0.80, min: 0.50, max: 1.00, step: 0.10 },
        hasTearNotch: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Artisan Soy Sauce', values: { rarity: 'rare', fullness: 0.80, hasTearNotch: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Tiny Tamari Sachet', values: { rarity: 'common', fullness: 0.50, hasTearNotch: true, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Imperial Dark Soy Pouch', values: { rarity: 'epic', fullness: 1.00, hasTearNotch: true, nightMode: false, scale: 1.25 } },
        night_or_state: { label: 'Neon Tamari Pocket', values: { rarity: 'epic', fullness: 0.85, hasTearNotch: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Sleek Dipping Tube', values: { rarity: 'rare', fullness: 0.70, hasTearNotch: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['stylized_sushi_roll', 'artisan_ramen_bowl', 'bamboo_steamer_basket', 'golden_vinyl_ranger'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeLatheProfile, makeRoundedBox, makeCanvasDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset,
        mountSurfaceDecal
    } = K;

    // Parse options with fallback safeties
    const rarity = pick(options.rarity, ['common', 'rare', 'epic'], 'rare');
    const fullness = clamp(options.fullness, 0.50, 1.00, 0.80);
    const hasTearNotch = options.hasTearNotch !== undefined ? Boolean(options.hasTearNotch) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rarity, fullness, hasTearNotch, nightMode, scale: S });

    // Stylized Palettes - Deep Japanese-style colors
    const PALETTES = {
        common: { wrapper: '#C93B4B', trim: '#EEF5FB', logo: '#E2C285', liquid: '#1A0E08' },
        rare: { wrapper: '#24292F', trim: '#D4A24C', logo: '#FFF6E5', liquid: '#120A05' },
        epic: { wrapper: '#5A3A22', trim: '#FF9E2C', logo: '#00E5FF', liquid: '#0A0502' }
    };
    const pal = PALETTES[rarity] || PALETTES.rare;

    // Strict physical dimensions in 1:1 world space
    const L = strictLayout({
        S,
        width: 0.16 * S,
        height: 0.22 * S,
        thickness: (0.024 + fullness * 0.026) * S, // plumpness dictates thickness
        crimpW: 0.012 * S,
        nozzleR: 0.016 * S,
        nozzleH: 0.035 * S
    });

    // 1. Material Setup with a 5-Tier PBR Ladder (Smoothness Spread >= 0.22)
    // Sachet pouch material: Stylized semi-matte vinyl plastic with low roughness to give a clean reflection
    const matWrapper = makeMat('mat_sachet_wrapper', 'primary_surface', {
        color: pal.wrapper,
        roughness: 0.35,
        metalness: 0.05
    });

    // Crimped heat-sealed edges: Slightly higher metallic look to indicate foil reinforcement
    const matCrimped = makeMat('mat_sachet_crimp', 'secondary_trim', {
        color: pal.trim,
        roughness: 0.24,
        metalness: 0.40
    });

    // Nozzle / Cap: Glossy high-density plastic
    const matNozzle = makeMat('mat_sachet_nozzle', 'metal_hardware', {
        color: pal.trim,
        roughness: 0.14,
        metalness: 0.15
    });

    // Soy sauce liquid visible inside (glowing neon under nightMode)
    const matLiquid = makeMat('mat_soy_liquid', 'emissive_core', {
        color: pal.liquid,
        roughness: 0.08,
        metalness: 0.10,
        emissive: nightMode ? pal.logo : '#000000',
        emissiveIntensity: nightMode ? 1.20 : 0.0,
        dayEmissive: '#000000',
        dayEmissiveIntensity: 0.0,
        nightEmissive: pal.logo,
        nightEmissiveIntensity: 1.20,
        nightUseAccent: true
    });

    // Register updater for interactive color & state shifts
    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.rare;
        if (matByName.mat_sachet_wrapper) matByName.mat_sachet_wrapper.color.set(p.wrapper);
        if (matByName.mat_sachet_crimp) matByName.mat_sachet_crimp.color.set(p.trim);
        if (matByName.mat_sachet_nozzle) matByName.mat_sachet_nozzle.color.set(p.trim);
        if (matByName.mat_soy_liquid) {
            matByName.mat_soy_liquid.color.set(p.liquid);
            const nightEm = applied.nightMode ? p.logo : '#000000';
            setDayEmissive(matByName.mat_soy_liquid, '#000000', 0.0);
            setNightEmissive(matByName.mat_soy_liquid, nightEm, applied.nightMode ? 1.20 : 0.0);
        }
    });

    // 2. Geometry & Mesh Construction
    // Base packet group aligned exactly to the bottom pivot
    const packetOffset = L.height * 0.5;

    // --- Main Puffed Pouch Body ---
    // Subdivided pouch to represent liquid tension (Chibi / Vinyl aesthetic)
    const pouchGeo = bakeConvexEdgeHighlight(
        makeRoundedBox(
            L.width - L.crimpW * 2,
            L.height - L.crimpW * 2,
            L.thickness,
            0.018 * S, // generous smooth bevel
            2,
            2
        )
    );
    const pouchMesh = makeMesh('sachet_pouch_body', pouchGeo, matWrapper);
    pouchMesh.position.set(0, packetOffset, 0);
    animGroup.add(markNamedPart(pouchMesh));
    pouchGeo.dispose();

    // --- Crimped Heat Seals (Top & Bottom borders) ---
    const crimpGeo = bakeConvexEdgeHighlight(
        makeRoundedBox(L.width, L.crimpW, L.thickness * 0.42, 0.003 * S, 1, 1)
    );

    // Bottom crimp
    const bottomCrimp = makeMesh('sachet_crimp_bottom', crimpGeo, matCrimped);
    bottomCrimp.position.set(0, L.crimpW * 0.5, 0);
    animGroup.add(bottomCrimp);

    // Top crimp
    const topCrimp = makeMesh('sachet_crimp_top', crimpGeo, matCrimped);
    topCrimp.position.set(0, L.height - L.crimpW * 0.5, 0);
    animGroup.add(topCrimp);
    crimpGeo.dispose();

    // Left and Right edge borders
    const sideCrimpGeo = bakeConvexEdgeHighlight(
        makeRoundedBox(L.crimpW, L.height - L.crimpW * 2, L.thickness * 0.35, 0.003 * S, 1, 1)
    );

    const leftCrimp = makeMesh('sachet_crimp_left', sideCrimpGeo, matCrimped);
    leftCrimp.position.set(-L.width * 0.5 + L.crimpW * 0.5, packetOffset, 0);
    animGroup.add(leftCrimp);

    const rightCrimp = makeMesh('sachet_crimp_right', sideCrimpGeo, matCrimped);
    rightCrimp.position.set(L.width * 0.5 - L.crimpW * 0.5, packetOffset, 0);
    animGroup.add(rightCrimp);
    sideCrimpGeo.dispose();

    // --- Tear Notch (Asymmetry element) ---
    if (hasTearNotch) {
        // Subtle angled triangular tear guide on the side crimp
        const notchGeo = bakeConvexEdgeHighlight(
            makeRoundedBox(0.015 * S, 0.015 * S, L.thickness * 0.45, 0.002 * S, 1, 1)
        );
        const notchMesh = makeMesh('sachet_tear_notch', notchGeo, matCrimped);
        notchMesh.position.set(-L.width * 0.5 + L.crimpW * 0.5, L.height * 0.75, 0);
        notchMesh.rotation.z = Math.PI * 0.25; // Tilt 45 degrees to form an indent notch
        animGroup.add(notchMesh);
        notchGeo.dispose();
    }

    // --- Spout / Dispenser Nozzle (Chibi functional accessory) ---
    // Off-center plastic spout emerging from top-right corner
    const spoutGroup = new THREE.Group();
    spoutGroup.position.set(L.width * 0.25, L.height - L.crimpW, 0);

    const nozzleGeo = bakeConvexEdgeHighlight(
        makeLatheProfile([
            [0, 0],
            [L.nozzleR, 0],
            [L.nozzleR * 0.85, L.nozzleH * 0.35],
            [L.nozzleR * 0.65, L.nozzleH * 0.85],
            [L.nozzleR * 0.85, L.nozzleH],
            [0, L.nozzleH]
        ], 12)
    );
    const nozzleMesh = makeMesh('sachet_dispenser_nozzle', nozzleGeo, matNozzle);
    spoutGroup.add(nozzleMesh);
    nozzleGeo.dispose();

    // Tiny drops of gloss soy sauce dripping/pooling slightly inside nozzle top
    const dropGeo = new THREE.SphereGeometry(L.nozzleR * 0.6, 8, 8);
    const dropMesh = makeMesh('sachet_soy_droplet', dropGeo, matLiquid);
    dropMesh.position.set(0, L.nozzleH, 0);
    spoutGroup.add(dropMesh);
    dropGeo.dispose();

    animGroup.add(spoutGroup);

    // 3. Narrative Canvas Decal (Artisan Japanese Sauce Motif)
    // High-fidelity graphic on the front face of the sachet packet
    const decalMat = makeCanvasDecal('decal_soy_label', 128, 128, (ctx, w, h) => {
        // Clear background (wrapper body color acts as label canvas)
        ctx.fillStyle = pal.wrapper;
        ctx.fillRect(0, 0, w, h);

        // Gold bordered circle motif
        ctx.strokeStyle = pal.logo;
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.38, 0, Math.PI * 2);
        ctx.stroke();

        // Elegant minimal waves at bottom inside circle
        ctx.fillStyle = pal.logo;
        ctx.beginPath();
        ctx.moveTo(w * 0.22, h * 0.65);
        ctx.quadraticCurveTo(w * 0.35, h * 0.55, w * 0.5, h * 0.65);
        ctx.quadraticCurveTo(w * 0.65, h * 0.75, w * 0.78, h * 0.65);
        ctx.lineTo(w * 0.78, h * 0.85);
        ctx.lineTo(w * 0.22, h * 0.85);
        ctx.closePath();
        ctx.fill();

        // Japanese kanji character for "Sauce" / "醬" in center
        ctx.fillStyle = pal.logo;
        ctx.font = 'bold 36px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('醬', w * 0.5, h * 0.42, w * 0.5);
    }, { transparent: true });

    // Mount decal cleanly on front-facing Z side
    mountSurfaceDecal('sachet_front_label', pouchMesh, decalMat, [L.width * 0.65, L.height * 0.5], {
        face: '+z',
        surfaceOffset: 0.003
    });

    // 4. Rigging, Colliders & Sockets
    addSocket('pickup_center', animGroup, [0, packetOffset, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_sachet_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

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