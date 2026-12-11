// Asset: energy_drink_can | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (handheld_showcase) | Stylized Energy Drink Can with Articulated Pull-Tab & Surface Decals

export const meta = {
    id: 'energy_drink_can',
    name: 'Volt Surge Energy Drink Can',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.22, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_drink', 'stamina_boost'],
    sceneTags: ['energy_drink', 'can', 'beverage', 'soda', 'pickup', 'consumable', 'food_pack', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        flavor: { type: 'select', group: 'style', default: 'volt_cyan', options: ['volt_cyan', 'berry_surge', 'citrus_volt', 'obsidian_zero'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        canHeight: { type: 'number', group: 'proportion', default: 0.36, min: 0.28, max: 0.46, step: 0.02 },
        isOpened: { type: 'boolean', group: 'structure', default: false },
        hasCondensationAndGrip: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Volt Cyan Hero',
            values: { flavor: 'volt_cyan', accentColor: '', canHeight: 0.36, isOpened: false, hasCondensationAndGrip: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Mini Citrus Shot',
            values: { flavor: 'citrus_volt', accentColor: '', canHeight: 0.28, isOpened: false, hasCondensationAndGrip: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Tall Berry Surge (Popped)',
            values: { flavor: 'berry_surge', accentColor: '', canHeight: 0.46, isOpened: true, hasCondensationAndGrip: true, nightMode: false, scale: 1.20 }
        },
        night_or_state: {
            label: 'Obsidian Zero Night Charge',
            values: { flavor: 'obsidian_zero', accentColor: '#00E5FF', canHeight: 0.38, isOpened: true, hasCondensationAndGrip: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Bare Berry Pop-Top',
            values: { flavor: 'berry_surge', accentColor: '#FF3B6B', canHeight: 0.34, isOpened: true, hasCondensationAndGrip: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['vending_machine_neon', 'instant_ramen_cup', 'sports_water_bottle', 'cyber_protein_bar'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, lodSeg, strictLayout,
        makeMat, makeMesh, makeLatheProfile, makeBeveledExtrude, makeRoundedBox, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        mountPivotAtLocal, makeOffsetGroup, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, inferPropVfxRoleProfile,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const flavor = pick(options.flavor, ['volt_cyan', 'berry_surge', 'citrus_volt', 'obsidian_zero'], 'volt_cyan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const canHeight = clamp(options.canHeight, 0.28, 0.46, 0.36);
    const isOpened = Boolean(options.isOpened);
    const hasCondensationAndGrip = options.hasCondensationAndGrip !== undefined ? Boolean(options.hasCondensationAndGrip) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ flavor, accentColor, canHeight, isOpened, hasCondensationAndGrip, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags
    });

    const PALETTES = {
        volt_cyan: {
            body: '#1A3A6E',
            trim: '#2656A6',
            accent: '#00E5FF',
            tab: '#00B8D4',
            grip: '#262C36',
            liquid: '#00E5FF',
            subLabel: 'ELECTRO CHARGE'
        },
        berry_surge: {
            body: '#6B1D4A',
            trim: '#9A2664',
            accent: '#FF3B6B',
            tab: '#E82E5D',
            grip: '#2A2230',
            liquid: '#FF3B6B',
            subLabel: 'HYPER BERRY'
        },
        citrus_volt: {
            body: '#1F5C3A',
            trim: '#2E8550',
            accent: '#B4FF2E',
            tab: '#8CD91E',
            grip: '#242E28',
            liquid: '#A8F528',
            subLabel: 'CITRUS RUSH'
        },
        obsidian_zero: {
            body: '#252A34',
            trim: '#384152',
            accent: '#FF9E2C',
            tab: '#E0821B',
            grip: '#1B1F27',
            liquid: '#FF9E2C',
            subLabel: 'ZERO SUGAR'
        }
    };

    const pal = PALETTES[flavor] || PALETTES.volt_cyan;
    const accentHex = resolveHex(accentColor, pal.accent);

    const H = canHeight * S;
    const rCan = 0.088 * S;
    const L = strictLayout({
        S,
        H,
        rCan,
        rBase: rCan * 0.80,
        rNeck: rCan * 0.83,
        rRim: rCan * 0.875,
        heelH: Math.max(0.022 * S, H * 0.075),
        shoulderBotY: H - Math.max(0.044 * S, H * 0.135),
        shoulderTopY: H - 0.012 * S,
        lidDeckY: H - 0.015 * S,
        gripBotY: Math.max(0.030 * S, H * 0.105),
        gripTopY: Math.max(0.078 * S, H * 0.255),
        rRivet: 0.0085 * S,
        isOpened: isOpened ? 1 : 0,
        hasCondensationAndGrip: hasCondensationAndGrip ? 1 : 0
    });

    const matSleeve = makeMat('mat_can_sleeve', 'primary_surface', {
        color: pal.body,
        roughness: 0.44,
        metalness: 0.22,
        hdrMetalness: 0.44,
        aoMode: 'warm',
        weathering: roleProfile.weatheringPreset === 'worn' ? 'subtle' : 'none'
    });
    const matTrim = makeMat('mat_can_trim', 'secondary_trim', {
        color: pal.trim,
        roughness: 0.36,
        metalness: 0.30,
        hdrMetalness: 0.56
    });
    const matAluminum = makeMat('mat_can_aluminum', 'metal_hardware', {
        color: '#CDD6E0',
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.90,
        microKind: 'metal'
    });
    const matTabAccent = makeMat('mat_can_tab_accent', 'metal_hardware', {
        color: pal.tab,
        roughness: 0.28,
        metalness: 0.52,
        hdrMetalness: 0.84
    });
    const matGrip = makeMat('mat_can_grip', 'cloth_accent', {
        color: pal.grip,
        roughness: 0.82,
        metalness: 0.02,
        microKind: 'rubber'
    });
    const matDarkVoid = makeMat('mat_can_aperture_dark', 'secondary_trim', {
        color: '#12151C',
        roughness: 0.72,
        metalness: 0.08
    });
    const matEmissive = makeMat('mat_can_emissive', 'emissive_core', {
        color: accentHex,
        roughness: 0.16,
        metalness: 0.08,
        emissive: accentHex,
        emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: accentHex,
        dayEmissiveIntensity: 0.28,
        nightEmissive: accentHex,
        nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });
    const matDroplet = makeMat('mat_can_droplet', 'glass_clear', {
        color: '#E6F8FF',
        roughness: 0.08,
        metalness: 0.12,
        transparent: true,
        opacity: 0.58,
        side: THREE.FrontSide,
        depthWrite: false
    });

    const frontDecalMat = makeCanvasDecal('mat_can_front_label', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);

        // Diagonal kinetic backdrop bands
        ctx.save();
        ctx.fillStyle = 'rgba(10, 14, 24, 0.62)';
        ctx.beginPath();
        ctx.roundRect(24, 28, w - 48, h - 56, 36);
        ctx.fill();

        ctx.strokeStyle = accentHex;
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.roundRect(30, 34, w - 60, h - 68, 32);
        ctx.stroke();

        // Diagonal speed stripes
        ctx.fillStyle = 'rgba(255, 255, 255, 0.10)';
        for (let i = 0; i < 3; i++) {
            const x0 = 52 + i * 36;
            ctx.beginPath();
            ctx.moveTo(x0, 52);
            ctx.lineTo(x0 + 20, 52);
            ctx.lineTo(x0 - 24, h - 52);
            ctx.lineTo(x0 - 44, h - 52);
            ctx.closePath();
            ctx.fill();
        }

        // Top tag pill
        ctx.fillStyle = accentHex;
        ctx.beginPath();
        ctx.roundRect(w * 0.24, 62, w * 0.52, 42, 21);
        ctx.fill();

        ctx.fillStyle = '#0D1117';
        ctx.font = '900 24px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.subLabel, w * 0.5, 84, w * 0.46);

        // Main bold title
        ctx.fillStyle = '#FFFFFF';
        ctx.font = '900 72px sans-serif';
        ctx.fillText('VOLT', w * 0.5, h * 0.40, w - 96);

        ctx.fillStyle = accentHex;
        ctx.font = '900 54px sans-serif';
        ctx.fillText('SURGE', w * 0.5, h * 0.56, w - 96);

        // Charge meter bars
        const barY = h * 0.70;
        const barW = 42;
        const gap = 12;
        const startX = w * 0.5 - (5 * barW + 4 * gap) * 0.5;
        for (let i = 0; i < 5; i++) {
            ctx.fillStyle = i < 4 ? accentHex : 'rgba(255,255,255,0.28)';
            ctx.beginPath();
            ctx.roundRect(startX + i * (barW + gap), barY, barW, 20, 6);
            ctx.fill();
        }

        // Bottom volume line
        ctx.fillStyle = '#E6EDF3';
        ctx.font = '700 24px sans-serif';
        ctx.fillText('500 ML · MAX STAMINA', w * 0.5, h * 0.83, w - 100);
        ctx.restore();
    }, {
        width: 512,
        height: 512,
        roughness: 0.34,
        metalness: 0.14,
        transparent: true,
        alphaTest: 0.12,
        dayEmissive: accentHex,
        dayEmissiveIntensity: 0.08,
        nightEmissive: accentHex,
        nightEmissiveIntensity: 0.42,
        nightUseAccent: true
    });

    const backDecalMat = makeCanvasDecal('mat_can_back_label', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = 'rgba(244, 248, 252, 0.92)';
        ctx.beginPath();
        ctx.roundRect(44, 40, w - 88, h - 80, 22);
        ctx.fill();

        ctx.fillStyle = '#141820';
        ctx.font = '900 30px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'top';
        ctx.fillText('ENERGY FACTS', 72, 64, w - 144);

        ctx.fillRect(72, 104, w - 144, 6);

        ctx.font = '700 22px sans-serif';
        const rows = [
            ['TAURINE', '1000 mg'],
            ['CAFFEINE', '160 mg'],
            ['VITAMIN B6', '250 %'],
            ['ELECTROLYTES', 'MAX']
        ];
        rows.forEach(([k, v], idx) => {
            const ry = 126 + idx * 42;
            ctx.textAlign = 'left';
            ctx.fillText(k, 72, ry, 210);
            ctx.textAlign = 'right';
            ctx.fillText(v, w - 72, ry, 140);
            ctx.fillStyle = 'rgba(20, 24, 32, 0.18)';
            ctx.fillRect(72, ry + 32, w - 144, 2);
            ctx.fillStyle = '#141820';
        });

        // Stylized barcode
        const bcY = 316;
        const bcH = 96;
        let bx = 84;
        const widths = [6, 3, 9, 4, 6, 10, 3, 6, 4, 8, 3, 6, 10, 4, 6, 3, 8, 5, 4, 9, 3, 6, 4, 8, 6];
        for (let i = 0; i < widths.length && bx < w - 92; i++) {
            const bw = widths[i];
            if (i % 2 === 0) ctx.fillRect(bx, bcY, bw, bcH);
            bx += bw + 4;
        }
        ctx.font = '700 20px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('8 809241 500319', w * 0.5, bcY + bcH + 10, w - 160);
    }, {
        width: 512,
        height: 512,
        roughness: 0.56,
        metalness: 0.04,
        transparent: true,
        alphaTest: 0.15
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.flavor] || PALETTES.volt_cyan;
        const acc = rHex(applied.accentColor, p.accent);
        if (matByName.mat_can_sleeve) matByName.mat_can_sleeve.color.set(p.body);
        if (matByName.mat_can_trim) matByName.mat_can_trim.color.set(p.trim);
        if (matByName.mat_can_tab_accent) matByName.mat_can_tab_accent.color.set(p.tab);
        if (matByName.mat_can_grip) matByName.mat_can_grip.color.set(p.grip);
        if (matByName.mat_can_emissive) {
            matByName.mat_can_emissive.color.set(acc);
            setDayEmissive(matByName.mat_can_emissive, acc, 0.28);
            setNightEmissive(matByName.mat_can_emissive, acc, 1.45);
        }
        if (matByName.mat_can_front_label) {
            setDayEmissive(matByName.mat_can_front_label, acc, 0.08);
            setNightEmissive(matByName.mat_can_front_label, acc, 0.42);
        }
    });

    const segBody = lodSeg(28, 18);

    // 1. Primary Can Body Shell (Watertight Lathe with Punt & Neck-In Taper)
    const bodyGeo = makeLatheProfile([
        [0, 0.010 * S],
        [L.rBase * 0.72, 0.010 * S],
        [L.rBase * 0.92, 0.002 * S],
        [L.rBase, 0.004 * S],
        [L.rCan * 0.96, L.heelH * 0.62],
        [L.rCan, L.heelH],
        [L.rCan * 1.005, L.H * 0.50],
        [L.rCan, L.shoulderBotY],
        [L.rCan * 0.94, L.shoulderBotY + (L.shoulderTopY - L.shoulderBotY) * 0.48],
        [L.rNeck, L.shoulderTopY],
        [L.rNeck * 0.95, L.lidDeckY - 0.004 * S],
        [0, L.lidDeckY - 0.004 * S]
    ], segBody);
    const bodyMesh = markNamedPart(makeMesh('can_body_shell', bodyGeo, matSleeve));
    animGroup.add(bodyMesh);
    bodyGeo.dispose();

    // 2. Bare Brushed Aluminum Bottom Chime Ring
    const baseChimeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0.008 * S],
        [L.rBase * 0.74, 0.008 * S],
        [L.rBase * 0.88, 0],
        [L.rBase * 0.98, 0],
        [L.rCan * 0.975, L.heelH * 0.65],
        [L.rCan * 0.985, L.heelH * 0.85],
        [L.rCan * 0.94, L.heelH * 0.85],
        [0, 0.011 * S]
    ], segBody));
    animGroup.add(markNamedPart(makeMesh('can_base_chime', baseChimeGeo, matAluminum)));
    baseChimeGeo.dispose();

    // 3. Bottom Recessed Stamp Ring (Underside detail)
    const botStampGeo = makeLatheProfile([
        [L.rBase * 0.42, 0.006 * S],
        [L.rBase * 0.56, 0.006 * S],
        [L.rBase * 0.56, 0.012 * S],
        [L.rBase * 0.42, 0.012 * S]
    ], lodSeg(18, 12));
    animGroup.add(makeMesh('can_bottom_stamp_ring', botStampGeo, matAluminum));
    botStampGeo.dispose();

    // 4. Bare Brushed Aluminum Rolled Top Rim (Double-Seam Bevel)
    const topRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rNeck * 0.98, L.shoulderTopY - 0.008 * S],
        [L.rRim * 0.98, L.shoulderTopY - 0.002 * S],
        [L.rRim, L.H - 0.006 * S],
        [L.rRim * 0.985, L.H],
        [L.rRim * 0.92, L.H],
        [L.rRim * 0.885, L.lidDeckY + 0.001 * S],
        [L.rRim * 0.86, L.lidDeckY - 0.003 * S],
        [L.rNeck * 0.96, L.shoulderTopY - 0.008 * S]
    ], segBody));
    animGroup.add(markNamedPart(makeMesh('can_top_rim', topRimGeo, matAluminum)));
    topRimGeo.dispose();

    // 5. Recessed Metallic Lid Deck
    const lidDeckGeo = makeLatheProfile([
        [0, L.lidDeckY - 0.003 * S],
        [L.rRim * 0.885, L.lidDeckY - 0.003 * S],
        [L.rRim * 0.885, L.lidDeckY + 0.002 * S],
        [L.rRim * 0.82, L.lidDeckY + 0.0025 * S],
        [0, L.lidDeckY + 0.0025 * S]
    ], lodSeg(24, 16));
    animGroup.add(markNamedPart(makeMesh('can_lid_deck', lidDeckGeo, matAluminum)));
    lidDeckGeo.dispose();

    // 6. Upper Shoulder Contrast Collar & Localized Glow Accent Ring
    const shoulderTrimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rCan * 0.992, L.shoulderBotY - 0.006 * S],
        [L.rCan * 1.016, L.shoulderBotY - 0.003 * S],
        [L.rCan * 1.014, L.shoulderBotY + 0.009 * S],
        [L.rCan * 0.978, L.shoulderBotY + 0.015 * S],
        [L.rCan * 0.965, L.shoulderBotY + 0.012 * S]
    ], segBody));
    animGroup.add(markNamedPart(makeMesh('can_shoulder_trim_ring', shoulderTrimGeo, matTrim)));
    shoulderTrimGeo.dispose();

    const glowRingY = L.shoulderBotY + (L.shoulderTopY - L.shoulderBotY) * 0.56;
    const rGlow = L.rCan * 0.915;
    const glowRingGeo = makeLatheProfile([
        [rGlow - 0.003 * S, glowRingY - 0.0035 * S],
        [rGlow + 0.004 * S, glowRingY - 0.002 * S],
        [rGlow + 0.004 * S, glowRingY + 0.0035 * S],
        [rGlow - 0.003 * S, glowRingY + 0.0045 * S]
    ], segBody);
    animGroup.add(markNamedPart(makeMesh('can_shoulder_glow_ring', glowRingGeo, matEmissive, false)));
    glowRingGeo.dispose();

    // 7. Top Lid Score Bead & Drink Aperture (Closed vs Popped Open)
    const apertureZ = L.rRim * 0.34;
    const scorePts = [];
    for (let i = 0; i <= 14; i++) {
        const a = (i / 14) * Math.PI * 2;
        const rx = 0.023 * S * (1 + 0.12 * Math.sin(a));
        const rz = 0.026 * S;
        scorePts.push([Math.cos(a) * rx, L.lidDeckY + 0.0032 * S, apertureZ + Math.sin(a) * rz]);
    }
    const scoreBeadGeo = makeTaperedTube(scorePts, 0.0026 * S, 18, 6, { closed: true });
    animGroup.add(makeMesh('can_score_bead', scoreBeadGeo, matAluminum));
    scoreBeadGeo.dispose();

    if (isOpened) {
        const openVoidGeo = makeLatheProfile([
            [0, L.lidDeckY - 0.002 * S],
            [0.021 * S, L.lidDeckY - 0.002 * S],
            [0.021 * S, L.lidDeckY + 0.0032 * S],
            [0, L.lidDeckY + 0.0032 * S]
        ], 14, [1.0, 1.0, 1.12]);
        const openVoidMesh = markNamedPart(makeMesh('can_drink_opening', openVoidGeo, matDarkVoid, false));
        openVoidMesh.position.set(0, 0, apertureZ);
        animGroup.add(openVoidMesh);
        openVoidGeo.dispose();

        // Opaque glossy emissive liquid meniscus visible inside popped opening
        const meniscusGeo = makeLatheProfile([
            [0, L.lidDeckY + 0.0005 * S],
            [0.0175 * S, L.lidDeckY + 0.0005 * S],
            [0.0175 * S, L.lidDeckY + 0.0036 * S],
            [0, L.lidDeckY + 0.0042 * S]
        ], 14, [1.0, 1.0, 1.08]);
        const meniscusMesh = markNamedPart(makeMesh('can_inner_liquid', meniscusGeo, matEmissive, false));
        meniscusMesh.position.set(0, 0, apertureZ);
        animGroup.add(meniscusMesh);
        meniscusGeo.dispose();

        // Fizzy energy bubbles on the popped rim
        const fizzGeo = new THREE.SphereGeometry(0.0048 * S, 8, 6);
        for (const [fi, fx, fy, fz, fs] of [
            [1, 0.009, 0.0055, apertureZ + 0.008, 1.0],
            [2, -0.010, 0.0050, apertureZ - 0.004, 0.82],
            [3, 0.002, 0.0062, apertureZ + 0.015, 0.72]
        ]) {
            const fizz = makeMesh(`can_fizz_bubble_${fi}`, fizzGeo, matEmissive, false);
            fizz.position.set(fx * S, L.lidDeckY + fy * S, fz);
            fizz.scale.setScalar(fs);
            animGroup.add(fizz);
        }
        fizzGeo.dispose();
    } else {
        const panelGeo = makeLatheProfile([
            [0, L.lidDeckY + 0.0015 * S],
            [0.020 * S, L.lidDeckY + 0.0015 * S],
            [0.019 * S, L.lidDeckY + 0.0042 * S],
            [0, L.lidDeckY + 0.0042 * S]
        ], 14, [1.0, 1.0, 1.10]);
        const panelMesh = markNamedPart(makeMesh('can_aperture_panel', panelGeo, matAluminum));
        panelMesh.position.set(0, 0, apertureZ);
        animGroup.add(panelMesh);
        panelGeo.dispose();
    }

    // 8. Center Rivet & Articulated Pull-Tab (Zeroed Pivot + Offset Group)
    const rivetGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.lidDeckY + 0.001 * S],
        [L.rRivet, L.lidDeckY + 0.001 * S],
        [L.rRivet, L.lidDeckY + 0.0075 * S],
        [L.rRivet * 0.65, L.lidDeckY + 0.0095 * S],
        [0, L.lidDeckY + 0.0095 * S]
    ], 12));
    animGroup.add(markNamedPart(makeMesh('can_tab_rivet', rivetGeo, matAluminum)));
    rivetGeo.dispose();

    const tabPivot = mountPivotAtLocal('tab_pivot', animGroup, [0, L.lidDeckY + 0.0055 * S, 0], {
        role: 'pull_tab_hinge',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-5, 78] },
        defaultOpenRatio: isOpened ? 0.85 : 0
    });
    const tabOffset = makeOffsetGroup(tabPivot, 'tab_offset', { rot: [isOpened ? 0.96 : 0, 0, 0] });

    const tabOuterPts = [
        [-0.015 * S, -0.044 * S],
        [0.015 * S, -0.044 * S],
        [0.018 * S, -0.022 * S],
        [0.014 * S, 0.012 * S],
        [0.010 * S, 0.022 * S],
        [-0.010 * S, 0.022 * S],
        [-0.014 * S, 0.012 * S],
        [-0.018 * S, -0.022 * S]
    ];
    const tabHolePts = [
        [-0.0085 * S, -0.036 * S],
        [0.0085 * S, -0.036 * S],
        [0.0105 * S, -0.018 * S],
        [-0.0105 * S, -0.018 * S]
    ];
    const tabGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(tabOuterPts, 0.0042 * S, 0.0012 * S, {
        axis: 'y',
        cornerRadius: 0.005 * S,
        cornerSegments: 2,
        bevelSegments: 2,
        holes: [tabHolePts]
    }));
    tabOffset.add(markNamedPart(makeMesh('can_pull_tab', tabGeo, matTabAccent)));
    tabGeo.dispose();

    const tabRidgeGeo = makeRoundedBox(0.016 * S, 0.0032 * S, 0.007 * S, 0.0012 * S, 1, 2.2);
    const tabRidge = makeMesh('can_tab_ridge', tabRidgeGeo, matAluminum);
    tabRidge.position.set(0, 0.0028 * S, -0.040 * S);
    tabOffset.add(tabRidge);
    tabRidgeGeo.dispose();

    // 9. Energy Core Pivot + 3D Chamfered Lightning Bolt Emblem (Front Focal Accent)
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.H * 0.54, L.rCan + 0.002 * S], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-15, 15] }
    });

    const boltPts = [
        [0.006 * S, 0.044 * S],
        [-0.022 * S, 0.004 * S],
        [-0.002 * S, 0.004 * S],
        [-0.010 * S, -0.044 * S],
        [0.022 * S, -0.004 * S],
        [0.002 * S, -0.004 * S]
    ];
    const boltBackingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(boltPts, 0.0045 * S, 0.0015 * S, {
        axis: 'z',
        bevelSegments: 1
    }));
    const boltBacking = makeMesh('can_bolt_backing', boltBackingGeo, matGrip);
    boltBacking.scale.set(1.16, 1.12, 1.0);
    boltBacking.position.set(0, 0, 0.001 * S);
    corePivot.add(boltBacking);
    boltBackingGeo.dispose();

    const boltGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(boltPts, 0.006 * S, 0.0015 * S, {
        axis: 'z',
        bevelSegments: 2
    }));
    const boltMesh = markNamedPart(makeMesh('can_bolt_emblem', boltGeo, matEmissive, false));
    boltMesh.position.set(0, 0, 0.0042 * S);
    corePivot.add(boltMesh);
    boltGeo.dispose();

    // 10. Front & Back Conformed Wrap-Around Graphic Decals
    const labelH = Math.min(L.H * 0.56, (L.shoulderBotY - L.gripTopY) + 0.03 * S);
    const labelW = L.rCan * 1.56;
    const labelOffsetY = (L.H * 0.52) - (L.H * 0.50);

    mountSurfaceDecal('can_front_label_decal', bodyMesh, frontDecalMat, [labelW, labelH], {
        face: '+z',
        surfaceOffset: 0.0038 * S,
        offsetUV: [0, labelOffsetY],
        conformToSurface: 'auto',
        conformSegX: 14,
        conformSegY: 4,
        parent: animGroup
    });

    mountSurfaceDecal('can_back_label_decal', bodyMesh, backDecalMat, [labelW * 0.82, labelH * 0.88], {
        face: '-z',
        surfaceOffset: 0.0038 * S,
        offsetUV: [0, labelOffsetY],
        conformToSurface: 'auto',
        conformSegX: 12,
        conformSegY: 4,
        parent: animGroup
    });

    // 11. Structural Toggle: Tactile Rubberized Lower Grip Band, Ribs & Chilled Condensation Droplets
    if (hasCondensationAndGrip) {
        const gripGeo = makeLatheProfile([
            [L.rCan * 0.996, L.gripBotY],
            [L.rCan * 1.028, L.gripBotY + 0.004 * S],
            [L.rCan * 1.028, L.gripTopY - 0.004 * S],
            [L.rCan * 0.996, L.gripTopY]
        ], segBody);
        animGroup.add(markNamedPart(makeMesh('can_grip_band', gripGeo, matGrip)));
        gripGeo.dispose();

        const gripMidY = (L.gripBotY + L.gripTopY) * 0.5;
        const gripRibH = (L.gripTopY - L.gripBotY) * 0.72;
        const ribGeo = makeRoundedBox(0.0075 * S, gripRibH, 0.0065 * S, 0.0022 * S, 1, 2.3);
        for (let i = 0; i < 6; i++) {
            const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
            const rib = makeMesh(`can_grip_rib_${i + 1}`, ribGeo, matTrim);
            rib.position.set(Math.sin(ang) * (L.rCan * 1.028), gripMidY, Math.cos(ang) * (L.rCan * 1.028));
            rib.rotation.y = ang;
            animGroup.add(rib);
        }
        ribGeo.dispose();

        // 4 subtle shoulder collar rivets
        const colRivGeo = new THREE.SphereGeometry(0.0045 * S, 8, 6);
        for (let i = 0; i < 4; i++) {
            const ang = (i * 0.5 + 0.25) * Math.PI;
            const riv = makeMesh(`can_shoulder_rivet_${i + 1}`, colRivGeo, matAluminum);
            riv.position.set(Math.sin(ang) * (L.rCan * 1.015), L.shoulderBotY + 0.003 * S, Math.cos(ang) * (L.rCan * 1.015));
            animGroup.add(riv);
        }
        colRivGeo.dispose();

        // 10 chilled condensation droplets distributed around sleeve & shoulder
        const dropGeo = new THREE.SphereGeometry(0.0052 * S, 8, 6);
        const dropAzDegs = [34, 62, 108, 148, 212, 248, 294, 326, 46, 314];
        for (let i = 0; i < dropAzDegs.length; i++) {
            const ang = (dropAzDegs[i] + (rand() - 0.5) * 8) * (Math.PI / 180);
            const tY = 0.28 + (i / dropAzDegs.length) * 0.56 + (rand() - 0.5) * 0.05;
            const dy = L.heelH + Math.min(0.92, Math.max(0.18, tY)) * (L.shoulderBotY - L.heelH);
            const drop = makeMesh(`can_droplet_${i + 1}`, dropGeo, matDroplet, false);
            const sc = 0.72 + rand() * 0.65;
            drop.position.set(Math.sin(ang) * (L.rCan + 0.0018 * S), dy, Math.cos(ang) * (L.rCan + 0.0018 * S));
            drop.scale.set(sc, sc * 1.28, sc * 0.78);
            drop.rotation.y = ang;
            animGroup.add(drop);
        }
        dropGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.H * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_energy_can_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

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