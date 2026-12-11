// Asset: decorative_cornice_trim | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// Blueprint: 2.000m grid-locked classical architectural cornice trim with dentil/corbel, fluted frieze, and minimal cove variants.
// Rig: static_diorama | Exact flat x = ±1.000m mating planes, shared aoYRange, and localized soffit cove uplighting.

export const meta = {
    id: 'decorative_cornice_trim',
    name: 'Decorative Cornice Trim',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'tiling_wall', 'architectural_cornice', 'cove_lighting'],
    sceneTags: ['cornice', 'trim', 'molding', 'architecture', 'modular', 'building', 'classical', 'dentil'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'limestone_gilded',
            options: ['limestone_gilded', 'travertine_ivory', 'obsidian_brass', 'terracotta_slate']
        },
        accentColor: { type: 'color', group: 'style', default: '' },
        corniceHeight: { type: 'number', group: 'proportion', default: 0.64, min: 0.48, max: 0.84, step: 0.06 },
        overhangDepth: { type: 'number', group: 'proportion', default: 0.38, min: 0.26, max: 0.50, step: 0.04 },
        ornamentStyle: {
            type: 'select',
            group: 'structure',
            default: 'dentil_corbel',
            options: ['dentil_corbel', 'fluted_frieze', 'minimal_cove']
        },
        hasCrestFinials: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Gilded Dentil Cornice',
            values: {
                colorway: 'limestone_gilded',
                accentColor: '',
                corniceHeight: 0.64,
                overhangDepth: 0.38,
                ornamentStyle: 'dentil_corbel',
                hasCrestFinials: true,
                nightMode: false
            }
        },
        compact_min: {
            label: 'Minimal Cove Trim',
            values: {
                colorway: 'travertine_ivory',
                accentColor: '',
                corniceHeight: 0.48,
                overhangDepth: 0.26,
                ornamentStyle: 'minimal_cove',
                hasCrestFinials: false,
                nightMode: false
            }
        },
        grand_max: {
            label: 'Grand Palace Entablature',
            values: {
                colorway: 'limestone_gilded',
                accentColor: '#E5B85C',
                corniceHeight: 0.84,
                overhangDepth: 0.50,
                ornamentStyle: 'dentil_corbel',
                hasCrestFinials: true,
                nightMode: false
            }
        },
        night_or_state: {
            label: 'Lit Obsidian Gallery',
            values: {
                colorway: 'obsidian_brass',
                accentColor: '#FF9E2C',
                corniceHeight: 0.64,
                overhangDepth: 0.42,
                ornamentStyle: 'dentil_corbel',
                hasCrestFinials: true,
                nightMode: true
            }
        },
        alt_silhouette: {
            label: 'Terracotta Fluted Frieze',
            values: {
                colorway: 'terracotta_slate',
                accentColor: '#D4A24C',
                corniceHeight: 0.72,
                overhangDepth: 0.34,
                ornamentStyle: 'fluted_frieze',
                hasCrestFinials: true,
                nightMode: false
            }
        }
    },
    relatedAssets: [
        'modular_stone_pilaster',
        'modular_arch_window_wall',
        'modular_balustrade_railing',
        'modular_coffered_ceiling'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['limestone_gilded', 'travertine_ivory', 'obsidian_brass', 'terracotta_slate'], 'limestone_gilded');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const corniceHeight = clamp(options.corniceHeight, 0.48, 0.84, 0.64);
    const overhangDepth = clamp(options.overhangDepth, 0.26, 0.50, 0.38);
    const ornamentStyle = pick(options.ornamentStyle, ['dentil_corbel', 'fluted_frieze', 'minimal_cove'], 'dentil_corbel');
    const hasCrestFinials = options.hasCrestFinials !== undefined ? Boolean(options.hasCrestFinials) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, corniceHeight, overhangDepth, ornamentStyle, hasCrestFinials, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        limestone_gilded: { stone: '#CFC5B4', trim: '#A89D8A', brass: '#D4A24C', iron: '#434A54', glow: '#FF9E2C' },
        travertine_ivory: { stone: '#E5DCCB', trim: '#C2B6A1', brass: '#C9A45B', iron: '#525964', glow: '#FFD080' },
        obsidian_brass: { stone: '#3E434D', trim: '#2B3038', brass: '#DFA94B', iron: '#23272E', glow: '#FF9E2C' },
        terracotta_slate: { stone: '#B56B52', trim: '#6B635E', brass: '#D4A24C', iron: '#3A414A', glow: '#FFB347' }
    };
    const pal = PALETTES[colorway] || PALETTES.limestone_gilded;
    const glowHex = resolveHex(accentColor, pal.glow);

    const bedH = corniceHeight * 0.16;
    const friezeH = corniceHeight * 0.38;
    const soffitH = corniceHeight * 0.14;
    const cymaH = corniceHeight * 0.16;
    const coronaH = corniceHeight * 0.12;
    const flashH = corniceHeight * 0.04;
    const backD = 0.12;
    const totalDepth = backD + overhangDepth;

    const L = strictLayout({
        wallW: 2.0,
        totalH: corniceHeight,
        backD,
        overhangDepth,
        totalDepth,
        rearZ: -totalDepth * 0.5,
        bedH,
        friezeH,
        soffitH,
        cymaH,
        coronaH,
        flashH,
        friezeBotY: bedH,
        friezeTopY: bedH + friezeH,
        soffitTopY: bedH + friezeH + soffitH,
        cymaTopY: bedH + friezeH + soffitH + cymaH,
        coronaTopY: bedH + friezeH + soffitH + cymaH + coronaH,
        bedD: backD + overhangDepth * 0.30,
        friezeD: backD + overhangDepth * 0.18,
        soffitD: backD + overhangDepth * 0.56,
        cymaD: backD + overhangDepth * 0.80,
        coronaD: totalDepth,
        rRosette: Math.min(0.052, friezeH * 0.22),
        rFinial: 0.036,
        rBolt: 0.014,
        smooth: roleProfile.smoothness || 2.5
    });

    const matStone = makeMat('mat_cornice_stone', 'stone_mineral', {
        color: pal.stone,
        roughness: 0.88,
        metalness: 0.02,
        weathering: roleProfile.weatheringPreset,
        aoYRange: [0, L.totalH]
    });
    const matTrim = makeMat('mat_cornice_trim', 'secondary_trim', {
        color: pal.trim,
        roughness: 0.80,
        metalness: 0.04,
        microTexture: true,
        microKind: 'stone',
        aoYRange: [0, L.totalH]
    });
    const matBrass = makeMat('mat_cornice_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.28,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matIron = makeMat('mat_cornice_iron', 'metal_hardware', {
        color: pal.iron,
        roughness: 0.34,
        metalness: 0.54,
        hdrMetalness: 0.84
    });
    const matGlow = makeMat('mat_cove_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.14,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matCartoucheDecal = makeCanvasDecal('mat_cartouche_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#3B342C';
        ctx.fillRect(10, 10, w - 20, h - 20);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 8;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.strokeStyle = '#F2D492';
        ctx.lineWidth = 3;
        ctx.strokeRect(30, 30, w - 60, h - 60);
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, Math.min(w, h) * 0.24, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#E6C272';
        ctx.font = 'bold 46px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('MMXXVI', w * 0.5, h * 0.52, w - 90);
    }, { width: 256, height: 128, roughness: 0.36, metalness: 0.42, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.limestone_gilded;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cornice_stone) matByName.mat_cornice_stone.color.set(p.stone);
        if (matByName.mat_cornice_trim) matByName.mat_cornice_trim.color.set(p.trim);
        if (matByName.mat_cornice_brass) matByName.mat_cornice_brass.color.set(p.brass);
        if (matByName.mat_cornice_iron) matByName.mat_cornice_iron.color.set(p.iron);
        if (matByName.mat_cove_glow) {
            matByName.mat_cove_glow.color.set(g);
            setDayEmissive(matByName.mat_cove_glow, g, 0.18);
            setNightEmissive(matByName.mat_cove_glow, g, 1.55);
        }
    });

    // 1. Primary 2.000m Grid-Locked Stacked Cornice Courses (flat x = ±1.000m, zero Y overlap)
    const bedBase = markNamedPart(makeMesh(
        'cornice_bed_molding',
        makeRoundedBox(L.wallW, L.bedH, L.bedD, 0.012, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matTrim
    ));
    bedBase.position.set(0, L.bedH * 0.5, L.rearZ + L.bedD * 0.5);
    animGroup.add(bedBase);

    const bedLip = makeMesh(
        'cornice_bed_lip',
        bakeConvexEdgeHighlight(makeRoundedBox(L.wallW - 0.012, L.bedH * 0.36, 0.028, 0.008, 1, L.smooth)),
        matBrass
    );
    bedLip.position.set(0, L.bedH * 0.72, L.rearZ + L.bedD + 0.008);
    animGroup.add(bedLip);

    const friezeBand = markNamedPart(makeMesh(
        'cornice_frieze_band',
        makeRoundedBox(L.wallW, L.friezeH, L.friezeD, 0.008, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matStone
    ));
    friezeBand.position.set(0, L.friezeBotY + L.friezeH * 0.5, L.rearZ + L.friezeD * 0.5);
    animGroup.add(friezeBand);

    const soffitTier = markNamedPart(makeMesh(
        'cornice_soffit_tier',
        makeRoundedBox(L.wallW, L.soffitH, L.soffitD, 0.012, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matTrim
    ));
    soffitTier.position.set(0, L.friezeTopY + L.soffitH * 0.5, L.rearZ + L.soffitD * 0.5);
    animGroup.add(soffitTier);

    const cymaCrown = markNamedPart(makeMesh(
        'cornice_cyma_crown',
        makeRoundedBox(L.wallW, L.cymaH, L.cymaD, 0.016, { segments: 2, smoothness: L.smooth, flatAxes: ['x'] }),
        matStone
    ));
    cymaCrown.position.set(0, L.soffitTopY + L.cymaH * 0.5, L.rearZ + L.cymaD * 0.5);
    animGroup.add(cymaCrown);

    const topCorona = markNamedPart(makeMesh(
        'cornice_top_corona',
        bakeConvexEdgeHighlight(makeRoundedBox(L.wallW, L.coronaH, L.coronaD, 0.014, { segments: 2, smoothness: L.smooth, flatAxes: ['x'] })),
        matTrim
    ));
    topCorona.position.set(0, L.cymaTopY + L.coronaH * 0.5, L.rearZ + L.coronaD * 0.5);
    animGroup.add(topCorona);

    const gildedFillet = markNamedPart(makeMesh(
        'gilded_fillet_strip',
        bakeConvexEdgeHighlight(makeRoundedBox(L.wallW - 0.016, L.coronaH * 0.34, 0.022, 0.006, 1, 2.6)),
        matBrass
    ));
    gildedFillet.position.set(0, L.cymaTopY + L.coronaH * 0.5, L.rearZ + L.coronaD + 0.004);
    animGroup.add(gildedFillet);

    const topFlashing = markNamedPart(makeMesh(
        'cornice_top_flashing',
        makeRoundedBox(L.wallW, L.flashH, L.coronaD - 0.024, 0.006, { segments: 1, smoothness: 2.6, flatAxes: ['x'] }),
        matIron
    ));
    topFlashing.position.set(0, L.coronaTopY + L.flashH * 0.5, L.rearZ + L.coronaD * 0.5);
    animGroup.add(topFlashing);

    // 2. Top-Down Standing-Seam Flashing Ribs (strictly inboard of ±0.92m)
    const seamGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024, 0.018, L.coronaD - 0.056, 0.005, 1, 2.5));
    const seamXs = [-0.84, -0.28, 0.28, 0.84];
    for (let i = 0; i < seamXs.length; i++) {
        const seam = makeMesh(`flashing_seam_${i + 1}`, seamGeo, matBrass);
        seam.position.set(seamXs[i], L.totalH + 0.005, L.rearZ + L.coronaD * 0.5);
        animGroup.add(seam);
    }
    seamGeo.dispose();

    // 3. Localized Soffit Cove Uplight Strips (<= 5% surface area)
    const coveStripGeo = makeRoundedBox(0.68, 0.018, 0.026, 0.005, 1, 2.4);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const strip = markNamedPart(makeMesh(`cove_light_strip_${tag}`, coveStripGeo, matGlow, false));
        strip.position.set(sgn * 0.46, L.friezeTopY + 0.004, L.rearZ + L.soffitD - 0.028);
        animGroup.add(strip);
    }
    coveStripGeo.dispose();

    // 4. Secondary Architectural Ornaments by Structure Mode
    const friezeFrontZ = L.rearZ + L.friezeD;
    if (ornamentStyle === 'dentil_corbel') {
        const corbH = L.friezeH + L.soffitH * 0.65;
        const corbD = (L.soffitD - L.friezeD) + 0.036;
        const corbelProfile = [
            [-0.012, 0],
            [corbD * 0.38, 0],
            [corbD * 0.52, corbH * 0.22],
            [corbD * 0.44, corbH * 0.48],
            [corbD * 0.88, corbH * 0.72],
            [corbD, corbH * 0.92],
            [corbD * 0.94, corbH],
            [-0.012, corbH]
        ];
        const corbelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(corbelProfile, 0.072, 0.008, {
            axis: 'x',
            cornerRadius: 0.010,
            bevelSegments: 2
        }));
        const corbelXs = [-0.82, -0.41, 0.0, 0.41, 0.82];
        for (let i = 0; i < corbelXs.length; i++) {
            const corbel = markNamedPart(makeMesh(`corbel_bracket_${i + 1}`, corbelGeo, matTrim));
            corbel.position.set(corbelXs[i], L.friezeBotY + 0.006, friezeFrontZ - 0.006);
            animGroup.add(corbel);
        }
        corbelGeo.dispose();

        const dentilGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056, L.soffitH * 0.74, 0.052, 0.006, 1, 2.6));
        for (let i = 0; i < 12; i++) {
            const dx = -0.88 + i * (1.76 / 11);
            const dentil = makeMesh(`dentil_block_${i + 1}`, dentilGeo, matStone);
            dentil.position.set(dx, L.friezeTopY + L.soffitH * 0.44, L.rearZ + L.soffitD + 0.012);
            animGroup.add(dentil);
        }
        dentilGeo.dispose();

        const metopeGeo = makeRecessedPanel(0.27, L.friezeH * 0.72, 0.036, 0.028, 0.018, 0.006);
        const rosettePts = [
            [0, 0],
            [L.rRosette, 0],
            [L.rRosette * 0.94, 0.012],
            [L.rRosette * 0.62, 0.018],
            [L.rRosette * 0.34, 0.026],
            [0, 0.028]
        ];
        const rosetteGeo = bakeConvexEdgeHighlight(makeLatheProfile(rosettePts, 12));
        const metopeXs = [-0.615, -0.205, 0.205, 0.615];
        for (let i = 0; i < metopeXs.length; i++) {
            const metope = makeMesh(`frieze_metope_${i + 1}`, metopeGeo, matTrim);
            metope.position.set(metopeXs[i], L.friezeBotY + L.friezeH * 0.5, friezeFrontZ + 0.010);
            animGroup.add(metope);

            const rosette = makeMesh(`rosette_medallion_${i + 1}`, rosetteGeo, matBrass);
            rosette.rotation.x = Math.PI * 0.5;
            rosette.position.set(metopeXs[i], L.friezeBotY + L.friezeH * 0.5, friezeFrontZ + 0.012);
            animGroup.add(rosette);
        }
        metopeGeo.dispose();
        rosetteGeo.dispose();
    } else if (ornamentStyle === 'fluted_frieze') {
        const tabletGeo = makeRecessedPanel(0.38, L.friezeH * 0.76, 0.034, 0.026, 0.016, 0.006);
        const tabletXs = [-0.69, -0.23, 0.23, 0.69];
        for (let i = 0; i < tabletXs.length; i++) {
            const tab = markNamedPart(makeMesh(`fluted_tablet_${i + 1}`, tabletGeo, matTrim));
            tab.position.set(tabletXs[i], L.friezeBotY + L.friezeH * 0.5, friezeFrontZ + 0.010);
            animGroup.add(tab);
        }
        tabletGeo.dispose();

        const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028, L.friezeH * 0.80, 0.032, 0.006, 1, 2.6));
        for (let i = 0; i < 12; i++) {
            const rx = -0.88 + i * (1.76 / 11);
            const rib = makeMesh(`triglyph_rib_${i + 1}`, ribGeo, matStone);
            rib.position.set(rx, L.friezeBotY + L.friezeH * 0.5, friezeFrontZ + 0.014);
            animGroup.add(rib);
        }
        ribGeo.dispose();

        const keyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, L.soffitH + L.cymaH * 0.75, 0.078, 0.010, 1, 2.5));
        const keyXs = [-0.66, 0.0, 0.66];
        for (let i = 0; i < keyXs.length; i++) {
            const key = markNamedPart(makeMesh(`console_key_${i + 1}`, keyGeo, matBrass));
            key.position.set(keyXs[i], L.friezeTopY + L.soffitH * 0.72, L.rearZ + L.cymaD + 0.012);
            animGroup.add(key);
        }
        keyGeo.dispose();
    } else {
        const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wallW - 0.024, 0.024, 0.024, 0.006, 1, 2.6));
        const railLower = markNamedPart(makeMesh('reveal_rail_lower', railGeo, matBrass));
        railLower.position.set(0, L.friezeBotY + L.friezeH * 0.24, friezeFrontZ + 0.008);
        const railUpper = markNamedPart(makeMesh('reveal_rail_upper', railGeo, matBrass));
        railUpper.position.set(0, L.friezeBotY + L.friezeH * 0.76, friezeFrontZ + 0.008);
        animGroup.add(railLower, railUpper);
        railGeo.dispose();

        const soffitRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056, L.soffitH * 0.85, (L.soffitD - L.friezeD) + 0.024, 0.008, 1, 2.6));
        const ribXs = [-0.64, 0.0, 0.64];
        for (let i = 0; i < ribXs.length; i++) {
            const sRib = makeMesh(`soffit_rib_${i + 1}`, soffitRibGeo, matTrim);
            sRib.position.set(ribXs[i], L.friezeTopY + L.soffitH * 0.42, friezeFrontZ + (L.soffitD - L.friezeD) * 0.46);
            animGroup.add(sRib);
        }
        soffitRibGeo.dispose();

        const inlayGeo = makeRecessedPanel(0.76, L.friezeH * 0.44, 0.026, 0.020, 0.012, 0.005);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const inlay = makeMesh(`frieze_inlay_${tag}`, inlayGeo, matTrim);
            inlay.position.set(sgn * 0.46, L.friezeBotY + L.friezeH * 0.5, friezeFrontZ + 0.008);
            animGroup.add(inlay);
        }
        inlayGeo.dispose();
    }

    // 5. Optional Upper Crest Cartouche & Parapet Finials (strictly within |x| <= 0.92m)
    if (hasCrestFinials) {
        const frontCrestZ = L.rearZ + L.coronaD - 0.056;
        const cartoucheBase = markNamedPart(makeMesh(
            'crest_cartouche_base',
            bakeConvexEdgeHighlight(makeRoundedBox(0.36, 0.16, 0.068, 0.012, 2, 2.5)),
            matTrim
        ));
        cartoucheBase.position.set(0, L.totalH + 0.068, frontCrestZ);
        animGroup.add(cartoucheBase);

        const cartouchePlaque = markNamedPart(makeMesh(
            'crest_cartouche_plaque',
            bakeConvexEdgeHighlight(makeRoundedBox(0.28, 0.11, 0.024, 0.006, 1, 2.6)),
            matBrass
        ));
        cartouchePlaque.position.set(0, L.totalH + 0.072, frontCrestZ + 0.032);
        animGroup.add(cartouchePlaque);

        mountSurfaceDecal('crest_cartouche_decal', cartouchePlaque, matCartoucheDecal, [0.24, 0.09], {
            face: '+z',
            shape: 'rect',
            surfaceOffset: 0.0045,
            conformToSurface: 'auto'
        });

        const railGeo = makeRoundedBox(0.68, 0.044, 0.042, 0.008, 1, 2.6);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const pRail = makeMesh(`crest_parapet_rail_${tag}`, railGeo, matTrim);
            pRail.position.set(sgn * 0.56, L.totalH + 0.018, frontCrestZ);
            animGroup.add(pRail);
        }
        railGeo.dispose();

        const finialPts = [
            [0, 0],
            [L.rFinial * 1.15, 0],
            [L.rFinial * 1.05, 0.022],
            [L.rFinial * 0.62, 0.042],
            [L.rFinial * 0.92, 0.078],
            [L.rFinial * 0.68, 0.112],
            [L.rFinial * 0.24, 0.132],
            [0, 0.142]
        ];
        const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile(finialPts, 12));
        const finialXs = [-0.88, -0.44, 0.44, 0.88];
        for (let i = 0; i < finialXs.length; i++) {
            const fin = makeMesh(`crest_finial_${i + 1}`, finialGeo, matBrass);
            fin.position.set(finialXs[i], L.totalH - 0.004, frontCrestZ);
            animGroup.add(fin);
        }
        finialGeo.dispose();
    }

    // 6. Back-3/4 Architectural Masonry Anchor Cleats & Mortar Keying Channel
    const mortarKey = markNamedPart(makeMesh(
        'rear_mortar_key',
        makeRoundedBox(L.wallW - 0.08, L.friezeH * 0.42, 0.024, 0.006, 1, 2.5),
        matTrim
    ));
    mortarKey.position.set(0, L.friezeBotY + L.friezeH * 0.5, L.rearZ - 0.008);
    animGroup.add(mortarKey);

    const cleatGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, L.totalH * 0.66, 0.026, 0.006, 1, 2.6));
    const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.022, 6);
    const cleatXs = [-0.72, 0.0, 0.72];
    for (let i = 0; i < cleatXs.length; i++) {
        const cleat = makeMesh(`rear_anchor_cleat_${i + 1}`, cleatGeo, matIron);
        cleat.position.set(cleatXs[i], L.totalH * 0.5, L.rearZ - 0.010);
        animGroup.add(cleat);

        for (const [bi, by] of [[1, L.totalH * 0.26], [2, L.totalH * 0.74]]) {
            const bolt = makeMesh(`rear_anchor_bolt_${i * 2 + bi}`, boltGeo, matBrass);
            bolt.rotation.x = Math.PI * 0.5;
            bolt.position.set(cleatXs[i], by, L.rearZ - 0.024);
            animGroup.add(bolt);
        }
    }
    cleatGeo.dispose();
    boltGeo.dispose();

    // 7. Standard 2m Modular Snap Sockets & Analytical Collider
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('top_stack', animGroup, [0, L.totalH, 0], [0, 0, 0], { accepts: ['prop_small', 'modular_wall'] });
    addAutoCollider(animGroup, { name: 'col_cornice_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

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