// Asset: card_wall_shelf | Pack: retail_shop | OpenPoly3D V1.0 Recipe
// Wall-mounted multi-tier trading & collector card display shelf with recessed felt backing,
// acrylic retaining rails, brass standoffs, graded card slabs, optional marquee sign & night LEDs.

export const meta = {
    id: 'card_wall_shelf',
    name: 'Card Wall Shelf',
    pack: 'retail_shop',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'wall-back',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'wall', clearanceRadius: 0.72, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['wall_mount', 'card_display', 'surface_placement'],
    sceneTags: ['card', 'shelf', 'wall_shelf', 'display', 'retail', 'tcg', 'collectible', 'furniture', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 34, elevationDeg: 18, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'oak_brass', options: ['oak_brass', 'arcade_slate', 'pastel_boutique'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.05, min: 0.75, max: 1.35, step: 0.15 },
        shelfTiers: { type: 'integer', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasHeaderSign: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Oak Gallery Display', values: { colorway: 'oak_brass', accentColor: '', widthSpan: 1.05, shelfTiers: 3, hasHeaderSign: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact 2-Tier Shelf', values: { colorway: 'pastel_boutique', accentColor: '', widthSpan: 0.75, shelfTiers: 2, hasHeaderSign: false, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand 4-Tier Showcase', values: { colorway: 'arcade_slate', accentColor: '', widthSpan: 1.35, shelfTiers: 4, hasHeaderSign: true, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Neon Collector Night', values: { colorway: 'arcade_slate', accentColor: '#00E5FF', widthSpan: 1.20, shelfTiers: 3, hasHeaderSign: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Tall Minimalist Rack', values: { colorway: 'oak_brass', accentColor: '#FF9E2C', widthSpan: 0.90, shelfTiers: 4, hasHeaderSign: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['card_booster_display_counter', 'graded_card_slab_stand', 'tcg_shop_checkout_desk', 'collectible_acrylic_vitrine'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['oak_brass', 'arcade_slate', 'pastel_boutique'], 'oak_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 0.75, 1.35, 1.05);
    const shelfTiers = clampInt(options.shelfTiers, 2, 4, 3);
    const hasHeaderSign = options.hasHeaderSign !== undefined ? Boolean(options.hasHeaderSign) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, shelfTiers, hasHeaderSign, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        oak_brass: { wood: '#9C6B3F', darkWood: '#6E4726', backFelt: '#2F463D', metal: '#D4A24C', trim: '#E8D6BC', glow: '#FF9E2C', signBg: '#2A221C', signAccent: '#F3C76B' },
        arcade_slate: { wood: '#3A414E', darkWood: '#252A34', backFelt: '#1F2532', metal: '#B8C4D0', trim: '#566173', glow: '#00E5FF', signBg: '#181E2B', signAccent: '#00E5FF' },
        pastel_boutique: { wood: '#E7D5C0', darkWood: '#C9AE92', backFelt: '#D98C8C', metal: '#D8AD5E', trim: '#FFF6E5', glow: '#FFB86C', signBg: '#4A3642', signAccent: '#FFD57E' }
    };
    const pal = PALETTES[colorway] || PALETTES.oak_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const tierPitch = 0.255 * S;
    const frameBorder = 0.044 * S;
    const shelfH = (shelfTiers * tierPitch) + 0.14 * S;
    const L = strictLayout({
        S,
        shelfW: widthSpan * S,
        shelfH,
        shelfTiers,
        tierPitch,
        frameBorder,
        innerW: widthSpan * S - frameBorder * 2.2,
        backThick: 0.046 * S,
        recessDepth: 0.018 * S,
        cleatThick: 0.016 * S,
        cheekW: 0.042 * S,
        cheekD: 0.155 * S,
        plankThick: 0.026 * S,
        plankDepth: 0.125 * S,
        railH: 0.036 * S,
        railThick: 0.008 * S,
        corniceH: 0.044 * S,
        corniceD: 0.168 * S,
        plinthH: 0.048 * S,
        plinthD: 0.160 * S,
        cardW: 0.092 * S,
        cardH: 0.132 * S,
        cardD: 0.009 * S,
        slabW: 0.104 * S,
        slabH: 0.156 * S,
        slabD: 0.014 * S,
        headerW: Math.min(widthSpan * 0.72, 0.78) * S,
        headerH: 0.145 * S,
        headerD: 0.038 * S,
        headerGapY: 0.055 * S,
        rPin: 0.007 * S,
        rRivet: 0.009 * S
    });

    const smooth = roleProfile?.smoothness || 2.4;
    const matWood = makeMat('mat_shelf_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.03 });
    const matDarkWood = makeMat('mat_shelf_dark_wood', 'wood_natural', { color: pal.darkWood, roughness: 0.76, metalness: 0.03 });
    const matBackFelt = makeMat('mat_shelf_back_felt', 'cloth_accent', { color: pal.backFelt, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold' });
    const matMetal = makeMat('mat_shelf_metal', 'metal_hardware', { color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matTrim = makeMat('mat_shelf_trim', 'secondary_trim', { color: pal.trim, roughness: 0.44, metalness: 0.06 });
    const matCardStock = makeMat('mat_card_stock', 'primary_surface', { color: '#F6F2EA', roughness: 0.36, metalness: 0.06 });
    const matSlabCase = makeMat('mat_slab_case', 'glass_clear', {
        color: '#DCEEFB', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.38, depthWrite: false, side: THREE.FrontSide
    });
    const matAcrylic = makeMat('mat_shelf_acrylic', 'glass_clear', {
        color: '#C9E8FA', roughness: 0.09, metalness: 0.14,
        transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_shelf_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.oak_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_shelf_wood) matByName.mat_shelf_wood.color.set(p.wood);
        if (matByName.mat_shelf_dark_wood) matByName.mat_shelf_dark_wood.color.set(p.darkWood);
        if (matByName.mat_shelf_back_felt) matByName.mat_shelf_back_felt.color.set(p.backFelt);
        if (matByName.mat_shelf_metal) matByName.mat_shelf_metal.color.set(p.metal);
        if (matByName.mat_shelf_trim) matByName.mat_shelf_trim.color.set(p.trim);
        if (matByName.mat_shelf_glow) {
            matByName.mat_shelf_glow.color.set(g);
            setDayEmissive(matByName.mat_shelf_glow, g, 0.18);
            setNightEmissive(matByName.mat_shelf_glow, g, 1.65);
        }
    });

    const bodyGroup = makeGroup('shelf_body_group');
    animGroup.add(bodyGroup);

    const zBackBase = L.cleatThick;
    const zBackFront = zBackBase + L.backThick;
    const zBayInner = zBackFront - L.recessDepth;
    const baseY = L.plinthH;
    const centerY = baseY + L.shelfH * 0.5;
    const topY = baseY + L.shelfH;

    // 1. Primary Backboard with Recessed Display Bay
    const backboard = markNamedPart(makeMesh(
        'shelf_backboard',
        makeRecessedPanel(L.shelfW, L.shelfH, L.backThick, L.frameBorder, L.recessDepth, 0.008 * S, { upAxis: '+z' }),
        matWood
    ));
    backboard.position.set(0, centerY, zBackBase + L.backThick * 0.5);
    bodyGroup.add(backboard);

    const feltBacking = markNamedPart(makeMesh(
        'shelf_felt_backing',
        makeRoundedBox(L.shelfW - L.frameBorder * 2.04, L.shelfH - L.frameBorder * 2.04, 0.008 * S, 0.003 * S, 1, 2.6),
        matBackFelt
    ));
    feltBacking.position.set(0, centerY, zBayInner + 0.004 * S);
    bodyGroup.add(feltBacking);

    // 2. Rear Wall-Mount Hardware (Back 3/4 Detail: French Cleats, Keyhole Plates & Cable Channel)
    for (const [idx, cy] of [baseY + L.shelfH * 0.22, baseY + L.shelfH * 0.78].entries()) {
        const cleat = markNamedPart(makeMesh(
            `rear_wall_cleat_${idx}`,
            makeRoundedBox(L.shelfW * 0.84, 0.056 * S, L.cleatThick + 0.008 * S, 0.005 * S, 1, 2.5),
            matDarkWood
        ));
        cleat.position.set(0, cy, (L.cleatThick + 0.008 * S) * 0.5);
        bodyGroup.add(cleat);
    }
    const rearCableChannel = makeMesh(
        'rear_cable_channel',
        makeRoundedBox(0.032 * S, L.shelfH * 0.62, L.cleatThick + 0.004 * S, 0.006 * S, 1, 2.4),
        matDarkWood
    );
    rearCableChannel.position.set(0, centerY, (L.cleatThick + 0.004 * S) * 0.5 + 0.002 * S);
    bodyGroup.add(rearCableChannel);

    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const plateX = sgn * (L.shelfW * 0.34);
        const plateY = baseY + L.shelfH * 0.78;
        const keyholePlate = makeMesh(
            `rear_keyhole_plate_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.052 * S, 0.006 * S, 0.003 * S, 1, 2.5)),
            matMetal
        );
        keyholePlate.position.set(plateX, plateY, 0.004 * S);
        const keyholeSlot = makeMesh(
            `rear_keyhole_slot_${tag}`,
            makeRoundedBox(0.012 * S, 0.022 * S, 0.004 * S, 0.003 * S, 1, 2.4),
            matDarkWood
        );
        keyholeSlot.position.set(plateX, plateY, 0.0018 * S);
        bodyGroup.add(keyholePlate, keyholeSlot);
    }

    // 3. Side Frame Cheeks, Top Crown Cornice, Bottom Plinth & Sculpted Corbels
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cheekX = sgn * (L.shelfW * 0.5 - L.cheekW * 0.5 + 0.008 * S);
        const cheek = markNamedPart(makeMesh(
            `shelf_side_cheek_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.cheekW, L.shelfH + 0.012 * S, L.cheekD, 0.010 * S, 2, smooth)),
            matWood
        ));
        cheek.position.set(cheekX, centerY, zBackBase + L.cheekD * 0.5);
        bodyGroup.add(cheek);

        // Decorative brass corner brackets + rivets on outer front corners
        for (const [bIdx, by] of [baseY + 0.055 * S, topY - 0.055 * S].entries()) {
            const bracket = makeMesh(
                `corner_bracket_${tag}_${bIdx}`,
                bakeConvexEdgeHighlight(makeRoundedBox(L.cheekW + 0.012 * S, 0.042 * S, 0.042 * S, 0.005 * S, 1, 2.5)),
                matMetal
            );
            bracket.position.set(cheekX, by, zBackBase + L.cheekD - 0.016 * S);
            const rMesh = makeMesh(`corner_rivet_${tag}_${bIdx}`, rivetGeo, matMetal);
            rMesh.position.set(cheekX, by, zBackBase + L.cheekD + 0.005 * S);
            bodyGroup.add(bracket, rMesh);
        }

        // Bottom sculpted corbel bracket via beveled extrude
        const corbelPts = [
            [0, 0],
            [0.095 * S, 0],
            [0.088 * S, -0.022 * S],
            [0.048 * S, -0.048 * S],
            [0.026 * S, -0.088 * S],
            [0, -0.096 * S]
        ];
        const corbelGeo = makeBeveledExtrude(corbelPts, 0.032 * S, 0.005 * S, { axis: 'x', bevelSegments: 2 });
        const corbel = markNamedPart(makeMesh(`shelf_corbel_${tag}`, corbelGeo, matDarkWood));
        corbel.position.set(sgn * (L.shelfW * 0.36), baseY + 0.008 * S, zBackBase + 0.014 * S);
        bodyGroup.add(corbel);
    }

    const cornice = markNamedPart(makeMesh(
        'shelf_top_cornice',
        bakeConvexEdgeHighlight(makeRoundedBox(L.shelfW + 0.052 * S, L.corniceH, L.corniceD, 0.012 * S, 2, smooth)),
        matDarkWood
    ));
    cornice.position.set(0, topY + L.corniceH * 0.5 - 0.006 * S, zBackBase + L.corniceD * 0.5);
    const corniceCap = makeMesh(
        'shelf_cornice_cap',
        makeRoundedBox(L.shelfW + 0.024 * S, 0.016 * S, L.corniceD - 0.022 * S, 0.006 * S, 1, 2.5),
        matWood
    );
    corniceCap.position.set(0, topY + L.corniceH + 0.002 * S, zBackBase + (L.corniceD - 0.022 * S) * 0.5 + 0.006 * S);
    const topLedBar = makeMesh(
        'shelf_top_led_bar',
        makeRoundedBox(L.innerW * 0.90, 0.008 * S, 0.014 * S, 0.003 * S, 1, 2.4),
        matGlow,
        false
    );
    topLedBar.position.set(0, topY - 0.008 * S, zBackBase + L.corniceD - 0.034 * S);
    bodyGroup.add(cornice, corniceCap, topLedBar);

    const plinth = markNamedPart(makeMesh(
        'shelf_bottom_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.shelfW + 0.044 * S, L.plinthH, L.plinthD, 0.011 * S, 2, smooth)),
        matDarkWood
    ));
    plinth.position.set(0, L.plinthH * 0.5, zBackBase + L.plinthD * 0.5);
    bodyGroup.add(plinth);

    // 4. Card Art Canvas Decals (3 Vibrant Collector Card Designs)
    const cardThemes = [
        { name: 'decal_card_dragon', bg: '#1F3A68', border: '#F4C44E', badge: '#FF5E5B', title: 'SOLAR DRAKE', atk: 'ATK 3200', symbol: 'star' },
        { name: 'decal_card_crystal', bg: '#2B5B4E', border: '#7CF2D4', badge: '#38BDF8', title: 'AETHER GEM', atk: 'MAG 2600', symbol: 'diamond' },
        { name: 'decal_card_crown', bg: '#5C223B', border: '#FFD166', badge: '#FF8A5B', title: 'ROYAL ACE', atk: 'DEF 2900', symbol: 'crown' }
    ];
    const cardDecalMats = cardThemes.map((ct) => makeCanvasDecal(ct.name, (ctx, w, h) => {
        ctx.fillStyle = ct.bg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = ct.border;
        ctx.lineWidth = Math.round(w * 0.075);
        ctx.strokeRect(w * 0.06, h * 0.05, w * 0.88, h * 0.90);

        // Illustration window
        const grad = ctx.createLinearGradient(0, h * 0.16, w, h * 0.62);
        grad.addColorStop(0, ct.badge);
        grad.addColorStop(1, ct.bg);
        ctx.fillStyle = grad;
        ctx.fillRect(w * 0.14, h * 0.18, w * 0.72, h * 0.44);
        ctx.strokeStyle = '#FFF6E5';
        ctx.lineWidth = Math.round(w * 0.025);
        ctx.strokeRect(w * 0.14, h * 0.18, w * 0.72, h * 0.44);

        // Center emblem
        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        if (ct.symbol === 'diamond') {
            ctx.moveTo(w * 0.50, h * 0.24);
            ctx.lineTo(w * 0.68, h * 0.40);
            ctx.lineTo(w * 0.50, h * 0.56);
            ctx.lineTo(w * 0.32, h * 0.40);
            ctx.closePath();
        } else if (ct.symbol === 'crown') {
            ctx.moveTo(w * 0.30, h * 0.52);
            ctx.lineTo(w * 0.30, h * 0.32);
            ctx.lineTo(w * 0.42, h * 0.42);
            ctx.lineTo(w * 0.50, h * 0.26);
            ctx.lineTo(w * 0.58, h * 0.42);
            ctx.lineTo(w * 0.70, h * 0.32);
            ctx.lineTo(w * 0.70, h * 0.52);
            ctx.closePath();
        } else {
            for (let i = 0; i < 10; i++) {
                const rad = i % 2 === 0 ? w * 0.20 : w * 0.09;
                const ang = (i * Math.PI) / 5 - Math.PI * 0.5;
                const px = w * 0.50 + Math.cos(ang) * rad;
                const py = h * 0.40 + Math.sin(ang) * rad;
                if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
            }
            ctx.closePath();
        }
        ctx.fill();

        // Foil rarity stars & text box
        ctx.fillStyle = 'rgba(255, 246, 229, 0.92)';
        ctx.fillRect(w * 0.14, h * 0.67, w * 0.72, h * 0.20);
        ctx.fillStyle = '#1E222B';
        ctx.font = `bold ${Math.round(w * 0.11)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(ct.title, w * 0.50, h * 0.74, w * 0.64);
        ctx.fillStyle = ct.bg;
        ctx.font = `bold ${Math.round(w * 0.095)}px sans-serif`;
        ctx.fillText(ct.atk, w * 0.50, h * 0.825, w * 0.60);
    }, { width: 256, height: 356, roughness: 0.28, metalness: 0.12, transparent: false }));

    // 5. Tiered Shelf Planks, Acrylic Retaining Rails, Brass Standoffs & Displayed Cards
    const pinGeo = makeLatheProfile([[0, 0], [L.rPin * 1.35, 0], [L.rPin * 1.35, 0.008 * S], [L.rPin, 0.009 * S], [L.rPin, 0.032 * S], [0, 0.032 * S]], 10);
    const cardsPerRow = Math.max(3, Math.min(6, Math.floor((L.innerW - 0.06 * S) / (L.cardW + 0.048 * S))));
    const rowSpanW = L.innerW - 0.10 * S;
    const cardSpacing = cardsPerRow > 1 ? rowSpanW / (cardsPerRow - 1) : 0;

    for (let t = 0; t < shelfTiers; t++) {
        const tierTopY = baseY + 0.085 * S + t * L.tierPitch;
        const plankCenterY = tierTopY - L.plankThick * 0.5;
        const plankCenterZ = zBayInner + L.plankDepth * 0.5 - 0.006 * S;

        const plank = markNamedPart(makeMesh(
            `shelf_tier_plank_${t}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.innerW + 0.02 * S, L.plankThick, L.plankDepth, 0.007 * S, 2, smooth)),
            matWood
        ));
        plank.position.set(0, plankCenterY, plankCenterZ);
        bodyGroup.add(plank);

        // Card-retention groove strip on top of shelf
        const grooveStop = makeMesh(
            `shelf_groove_strip_${t}`,
            makeRoundedBox(L.innerW - 0.016 * S, 0.008 * S, 0.012 * S, 0.003 * S, 1, 2.4),
            matDarkWood
        );
        grooveStop.position.set(0, tierTopY + 0.003 * S, plankCenterZ + L.plankDepth * 0.34);
        bodyGroup.add(grooveStop);

        // Front acrylic retaining rail + twin brass standoff pins
        const railZ = plankCenterZ + L.plankDepth * 0.5 - 0.008 * S;
        const railY = tierTopY + L.railH * 0.5 + 0.008 * S;
        const acrylicRail = markNamedPart(makeMesh(
            `shelf_acrylic_rail_${t}`,
            makeRoundedBox(L.innerW - 0.018 * S, L.railH, L.railThick, 0.003 * S, 1, 2.5),
            matAcrylic,
            false
        ));
        acrylicRail.position.set(0, railY, railZ);
        bodyGroup.add(acrylicRail);

        for (const sgn of [-1, 1]) {
            const pTag = sgn > 0 ? 'l' : 'r';
            const pinX = sgn * (L.innerW * 0.44);
            const pin = makeMesh(`rail_standoff_${t}_${pTag}`, pinGeo, matMetal);
            pin.position.set(pinX, railY, railZ - 0.014 * S);
            pin.rotation.x = Math.PI * 0.5;
            bodyGroup.add(pin);
        }

        // Under-shelf warm/neon LED showcase strip (on upper tiers)
        if (t > 0) {
            const ledStrip = makeMesh(
                `shelf_led_strip_${t}`,
                makeRoundedBox(L.innerW * 0.86, 0.007 * S, 0.012 * S, 0.003 * S, 1, 2.4),
                matGlow,
                false
            );
            ledStrip.position.set(0, plankCenterY - L.plankThick * 0.5 - 0.002 * S, plankCenterZ + L.plankDepth * 0.32);
            bodyGroup.add(ledStrip);
        }

        // Populate collectible cards & hero graded slabs along this tier
        for (let c = 0; c < cardsPerRow; c++) {
            const isGradedSlab = (t === shelfTiers - 1 && c === Math.floor(cardsPerRow * 0.5)) || (t === 0 && c === 0);
            const cx = cardsPerRow > 1 ? (-rowSpanW * 0.5 + c * cardSpacing) : 0;
            const microYaw = (rand() - 0.5) * 0.09;
            const leanBack = -0.14;
            const decalMat = cardDecalMats[(t * 2 + c) % cardDecalMats.length];

            if (isGradedSlab) {
                const slabGroup = makeGroup(`graded_slab_${t}_${c}`);
                const slabZ = zBayInner + L.slabH * 0.5 * Math.sin(Math.abs(leanBack)) + L.slabD * 0.5 + 0.014 * S;
                slabGroup.position.set(cx, tierTopY + L.slabH * 0.5 - 0.003 * S, slabZ);
                slabGroup.rotation.set(leanBack, microYaw, 0);

                const slabBody = makeMesh(
                    `slab_card_${t}_${c}`,
                    makeRoundedBox(L.cardW * 0.94, L.cardH * 0.94, L.cardD * 0.72, 0.003 * S, 1, 2.4),
                    matCardStock
                );
                slabBody.position.set(0, -L.slabH * 0.06, 0);
                mountSurfaceDecal(`slab_art_${t}_${c}`, slabBody, decalMat, [L.cardW * 0.86, L.cardH * 0.86], {
                    face: '+z', surfaceOffset: 0.0025 * S
                });

                const slabLabel = makeMesh(
                    `slab_label_${t}_${c}`,
                    makeRoundedBox(L.slabW * 0.86, 0.022 * S, L.cardD * 0.85, 0.003 * S, 1, 2.4),
                    matTrim
                );
                slabLabel.position.set(0, L.slabH * 0.37, 0);

                const slabShell = makeMesh(
                    `slab_shell_${t}_${c}`,
                    makeRoundedBox(L.slabW, L.slabH, L.slabD, 0.005 * S, 1, 2.5),
                    matSlabCase,
                    false
                );
                slabGroup.add(slabBody, slabLabel, slabShell);
                bodyGroup.add(slabGroup);
            } else {
                const cardZ = zBayInner + L.cardH * 0.5 * Math.sin(Math.abs(leanBack)) + L.cardD * 0.5 + 0.016 * S;
                const cardMesh = makeMesh(
                    `display_card_${t}_${c}`,
                    makeRoundedBox(L.cardW, L.cardH, L.cardD, 0.003 * S, 1, 2.4),
                    matCardStock
                );
                cardMesh.position.set(cx, tierTopY + L.cardH * 0.5 - 0.003 * S, cardZ);
                cardMesh.rotation.set(leanBack, microYaw, 0);
                mountSurfaceDecal(`card_art_${t}_${c}`, cardMesh, decalMat, [L.cardW * 0.88, L.cardH * 0.88], {
                    face: '+z', surfaceOffset: 0.0025 * S
                });
                bodyGroup.add(cardMesh);
            }
        }

        addSocket(`shelf_slot_${t + 1}`, animGroup, [0, tierTopY, plankCenterZ + 0.01 * S], [0, 0, 0], {
            accepts: ['prop_small', 'pickup']
        });
    }
    pinGeo.dispose();

    // 6. Optional Top Marquee Header Sign (Structure Knob)
    if (hasHeaderSign) {
        const headerGroup = makeGroup('shelf_header_group');
        animGroup.add(headerGroup);

        const signCenterY = topY + L.corniceH + L.headerGapY + L.headerH * 0.5;
        const signCenterZ = zBackBase + L.corniceD * 0.52;

        for (const sgn of [-1, 1]) {
            const pTag = sgn > 0 ? 'l' : 'r';
            const postX = sgn * (L.headerW * 0.34);
            makeStrutBetween(
                `header_riser_post_${pTag}`,
                [postX, topY + L.corniceH - 0.010 * S, signCenterZ],
                [postX, signCenterY - L.headerH * 0.5 + 0.014 * S, signCenterZ],
                0.012 * S,
                matMetal,
                { parent: headerGroup, embed: 0.012 * S }
            );
        }

        const signFrame = markNamedPart(makeMesh(
            'header_sign_frame',
            bakeConvexEdgeHighlight(makeRoundedBox(L.headerW, L.headerH, L.headerD, 0.012 * S, 2, smooth)),
            matDarkWood
        ));
        signFrame.position.set(0, signCenterY, signCenterZ);
        headerGroup.add(signFrame);

        const headerDecalMat = makeCanvasDecal('decal_header_marquee', (ctx, w, h) => {
            ctx.fillStyle = pal.signBg;
            ctx.fillRect(0, 0, w, h);
            ctx.strokeStyle = pal.signAccent;
            ctx.lineWidth = Math.round(h * 0.065);
            ctx.strokeRect(w * 0.03, h * 0.09, w * 0.94, h * 0.82);

            ctx.fillStyle = pal.signAccent;
            ctx.font = `bold ${Math.round(h * 0.34)}px sans-serif`;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText('CARD GALLERY', w * 0.50, h * 0.44, w * 0.80);

            ctx.fillStyle = '#FFF6E5';
            ctx.font = `bold ${Math.round(h * 0.16)}px sans-serif`;
            ctx.fillText('COLLECTOR EDITION', w * 0.50, h * 0.74, w * 0.72);
        }, { width: 512, height: 192, roughness: 0.34, metalness: 0.06, transparent: false });

        mountSurfaceDecal('header_sign_decal', signFrame, headerDecalMat, [L.headerW * 0.88, L.headerH * 0.80], {
            face: '+z', surfaceOffset: 0.004 * S
        });

        const headerGlowStrip = makeMesh(
            'header_top_glow',
            makeRoundedBox(L.headerW * 0.84, 0.010 * S, 0.014 * S, 0.004 * S, 1, 2.4),
            matGlow,
            false
        );
        headerGlowStrip.position.set(0, signCenterY + L.headerH * 0.5 + 0.003 * S, signCenterZ + L.headerD * 0.18);
        headerGroup.add(headerGlowStrip);

        for (const sx of [-1, 1]) {
            for (const sy of [-1, 1]) {
                const hr = makeMesh(`header_rivet_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, rivetGeo, matMetal);
                hr.position.set(sx * (L.headerW * 0.46), signCenterY + sy * (L.headerH * 0.38), signCenterZ + L.headerD * 0.5 + 0.002 * S);
                headerGroup.add(hr);
            }
        }

        addAutoCollider(headerGroup, { name: 'col_shelf_header', type: 'box', parentNode: animGroup, layer: 'prop' });
    }
    rivetGeo.dispose();

    addSocket('top_stack', animGroup, [0, topY + L.corniceH + 0.010 * S, zBackBase + L.corniceD * 0.5], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });
    addAutoCollider(bodyGroup, { name: 'col_shelf_body', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'wall-back',
        rigMetrics: {}
    });
}