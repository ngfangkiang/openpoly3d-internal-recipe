// Asset: packaged_ground_beef | Pack: food_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'packaged_ground_beef',
    name: 'Packaged Ground Beef',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.22, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'crafting_resource'],
    sceneTags: ['food', 'grocery', 'meat', 'beef', 'packaged', 'kitchen', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        freshness: { type: 'select', group: 'style', default: 'fresh', options: ['fresh', 'premium', 'discount'] },
        trayColor: { type: 'color', group: 'style', default: '' },
        thickness: { type: 'number', group: 'proportion', default: 0.055, min: 0.040, max: 0.075, step: 0.005 },
        hasHalalMark: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Fresh Ground Beef', values: { freshness: 'fresh', trayColor: '', thickness: 0.055, hasHalalMark: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Single Patty Portion', values: { freshness: 'discount', trayColor: '', thickness: 0.040, hasHalalMark: true, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Family Pack Beef', values: { freshness: 'premium', trayColor: '', thickness: 0.075, hasHalalMark: true, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Glowing Retail Light', values: { freshness: 'premium', trayColor: '#303030', thickness: 0.060, hasHalalMark: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Styrofoam White Tray', values: { freshness: 'fresh', trayColor: '#FFFDF9', thickness: 0.050, hasHalalMark: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['grocery_shopping_basket', 'grocery_metal_shelf', 'stylized_kitchen_counter', 'chopping_board_prop'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const freshness = pick(options.freshness, ['fresh', 'premium', 'discount'], 'fresh');
    const trayColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const meatThick = clamp(options.thickness, 0.040, 0.075, 0.055);
    const hasHalalMark = options.hasHalalMark !== undefined ? Boolean(options.hasHalalMark) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.2, 1.0);

    setAppliedOptions({ freshness, trayColor, thickness: meatThick, hasHalalMark, nightMode, scale: S });

    // 60-30-10 Color and Material Palette
    const FRESHNESS_PALETTES = {
        fresh: { meat: '#C93B4B', fat: '#EEF5FB', tray: '#FFF9F2' },      // Bright marbled beef
        premium: { meat: '#9B1D2C', fat: '#FFFDF9', tray: '#1F2226' },    // Dark aged Wagyu style
        discount: { meat: '#873B43', fat: '#E0D0C5', tray: '#E8F5E9' }    // Budget green tray
    };
    const pal = FRESHNESS_PALETTES[freshness] || FRESHNESS_PALETTES.fresh;
    const finalTrayHex = resolveHex(trayColor, pal.tray);

    const L = strictLayout({
        S,
        trayW: 0.220 * S,
        trayL: 0.160 * S,
        trayH: 0.035 * S,
        wallThick: 0.008 * S,
        meatW: 0.196 * S,
        meatL: 0.136 * S,
        meatH: meatThick * S
    });

    // Material definitions
    const matTray = makeMat('mat_beef_tray', 'primary_surface', {
        color: finalTrayHex, roughness: 0.46, metalness: 0.02, surfaceFinish: 'matte'
    });
    const matMeat = makeMat('mat_beef_meat', 'organic_skin', {
        color: pal.meat, roughness: 0.74, metalness: 0.01, microKind: 'hide_wrinkle', aoMode: 'warm'
    });
    const matFat = makeMat('mat_beef_fat', 'organic_skin', {
        color: pal.fat, roughness: 0.65, metalness: 0.0, surfaceFinish: 'satin'
    });
    const matWrap = makeMat('mat_plastic_wrap', 'glass_clear', {
        color: '#FFFFFF', roughness: 0.12, metalness: 0.08, transparent: true, opacity: 0.28, side: THREE.FrontSide, depthWrite: false
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex }) => {
        const p = FRESHNESS_PALETTES[applied.freshness] || FRESHNESS_PALETTES.fresh;
        const tColor = rHex(applied.trayColor, p.tray);
        if (matByName.mat_beef_tray) matByName.mat_beef_tray.color.set(tColor);
        if (matByName.mat_beef_meat) matByName.mat_beef_meat.color.set(p.meat);
        if (matByName.mat_beef_fat) matByName.mat_beef_fat.color.set(p.fat);
    });

    // 1. Styrofoam Tray (Rounded beveled container base)
    const trayOuterGeo = makeRoundedBox(L.trayW, L.trayH, L.trayL, 0.018 * S, 3, { smoothness: 2.3 });
    const trayMesh = makeMesh('beef_tray_styrofoam', trayOuterGeo, matTray);
    trayMesh.position.set(0, L.trayH * 0.5, 0);
    animGroup.add(markNamedPart(trayMesh));
    trayOuterGeo.dispose();

    // 2. Raw Ground Beef Block (Layered with organic extrusions and marbled fat stripes)
    const meatBaseGeo = makeRoundedBox(L.meatW, L.meatH, L.meatL, 0.012 * S, 2, { smoothness: 2.1 });
    const meatMesh = makeMesh('beef_ground_mass', meatBaseGeo, matMeat);
    meatMesh.position.set(0, L.trayH * 0.4 + L.meatH * 0.5, 0);
    animGroup.add(markNamedPart(meatMesh));
    meatBaseGeo.dispose();

    // Ground Meat strands/texture detail (Segmented strips overlay)
    const strandRadius = 0.005 * S;
    const strandGeo = new THREE.CylinderGeometry(strandRadius, strandRadius, L.meatL * 0.95, 6, 1);
    strandGeo.rotateX(Math.PI * 0.5); // align to Z-axis

    for (let i = -3; i <= 3; i++) {
        const xOffset = i * (L.meatW * 0.12);
        const strand = makeMesh(`beef_strand_red_${i + 3}`, strandGeo, matMeat);
        strand.position.set(xOffset, L.trayH * 0.4 + L.meatH - 0.002 * S, 0);
        // Add random micro-tilts to emphasize the ground beef texture
        strand.rotation.y = (Math.random() - 0.5) * 0.06;
        animGroup.add(strand);

        // Interleave white fat marbled strands
        if (i % 2 === 0) {
            const fatStrand = makeMesh(`beef_fat_strand_${i + 3}`, strandGeo, matFat);
            fatStrand.position.set(xOffset + (L.meatW * 0.06), L.trayH * 0.4 + L.meatH - 0.001 * S, (Math.random() - 0.5) * 0.01 * S);
            fatStrand.scale.setScalar(0.75);
            animGroup.add(fatStrand);
        }
    }
    strandGeo.dispose();

    // 3. Transparent Plastic Cling Wrap Wrapper
    const wrapGeo = makeRoundedBox(L.trayW + 0.002 * S, L.trayH + L.meatH + 0.004 * S, L.trayL + 0.002 * S, 0.020 * S, 3, { smoothness: 2.3 });
    const wrapMesh = makeMesh('beef_plastic_wrap', wrapGeo, matWrap, false);
    wrapMesh.position.set(0, (L.trayH + L.meatH) * 0.45, 0);
    animGroup.add(wrapMesh);
    wrapGeo.dispose();

    // 4. Decal Label (Supermarket price label with barcode & Halal signifier)
    const labelMat = makeCanvasDecal('label_grocery_tag', (ctx, w, h) => {
        // Label Background
        ctx.fillStyle = '#FFFDF0';
        ctx.fillRect(0, 0, w, h);

        // Red Top Header Border
        ctx.fillStyle = '#C93B4B';
        ctx.fillRect(0, 0, w, 14);

        // Text & Info (Supermarket Brand)
        ctx.fillStyle = '#222222';
        ctx.font = 'bold 16px sans-serif';
        ctx.fillText('RAKYAT AGRO', 10, 32, w - 20);

        ctx.font = '12px sans-serif';
        ctx.fillText('Ground Beef (Daging Kisar)', 10, 48, w - 20);

        // Barcode placeholder lines
        ctx.fillStyle = '#111111';
        for (let i = 0; i < 14; i++) {
            const width = (i % 3 === 0) ? 4 : 2;
            ctx.fillRect(10 + (i * 6), 62, width, 24);
        }

        // Halal Text/Logo Circle Placeholder (Malaysia context)
        if (hasHalalMark) {
            ctx.strokeStyle = '#2E6F40';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.arc(w - 28, 72, 14, 0, Math.PI * 2);
            ctx.stroke();
            ctx.fillStyle = '#2E6F40';
            ctx.font = 'bold 9px sans-serif';
            ctx.fillText('HALAL', w - 42, 75);
        }

        // Price details
        ctx.fillStyle = '#C93B4B';
        ctx.font = 'bold 18px monospace';
        ctx.fillText('RM 14.80', w - 100, 116, 90);
    }, { width: 128, height: 128, transparent: false, roughness: 0.18, metalness: 0.0 });

    // Mount the printed price decal onto the top-center surface of the plastic wrap
    mountSurfaceDecal('price_label_sticker', wrapMesh, labelMat, [0.076 * S, 0.076 * S], {
        face: '+y',
        shape: 'rect',
        surfaceOffset: 0.002,
        offsetUV: [0.03 * S, 0.01 * S]
    });

    // 5. Standard Sockets and Colliders
    addSocket('pickup_center', animGroup, [0, L.trayH * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_beef_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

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