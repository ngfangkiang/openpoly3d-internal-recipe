// Asset: bakery_display_case | Pack: retail_shop | OpenPoly3D V1.0 Recipe
// Artisan Patisserie Display Vitrine with outward-swinging rear glass service doors,
// sliding rear utensil drawer, tiered glass shelves, and sculpted vinyl-chibi pastries.

export const meta = {
    id: 'bakery_display_case',
    name: 'Artisan Bakery Display Case',
    pack: 'retail_shop',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['display_case', 'openable_door', 'openable_drawer', 'surface_placement'],
    sceneTags: ['bakery', 'display_case', 'patisserie', 'pastry', 'retail', 'shop', 'furniture', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'paris_cream_brass', options: ['paris_cream_brass', 'boulangerie_walnut', 'mint_patisserie'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.50, min: 1.20, max: 1.80, step: 0.15 },
        shelfTiers: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Parisian Cream Vitrine', values: { colorway: 'paris_cream_brass', accentColor: '', widthSpan: 1.50, shelfTiers: 2, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Patisserie', values: { colorway: 'mint_patisserie', accentColor: '', widthSpan: 1.20, shelfTiers: 1, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Boulangerie Open', values: { colorway: 'boulangerie_walnut', accentColor: '', widthSpan: 1.80, shelfTiers: 3, openAmount: 0.75, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Evening Warm Glow', values: { colorway: 'paris_cream_brass', accentColor: '#FF9E2C', widthSpan: 1.50, shelfTiers: 2, openAmount: 0.35, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Mint 3-Tier Showcase', values: { colorway: 'mint_patisserie', accentColor: '#FF8A80', widthSpan: 1.65, shelfTiers: 3, openAmount: 0.25, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['espresso_bar_counter', 'wooden_bread_rack', 'cafe_bistro_table', 'cash_register_pos'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
        makeTaperedTube, makeSmoothBlob, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['paris_cream_brass', 'boulangerie_walnut', 'mint_patisserie'], 'paris_cream_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.20, 1.80, 1.50);
    const shelfTiers = clampInt(options.shelfTiers, 1, 3, 2);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, shelfTiers, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        paris_cream_brass: {
            body: '#F2E7D3', trim: '#DFCDAE', marble: '#F7F4EE', brass: '#D4A24C',
            darkMetal: '#383E48', plaqueBg: '#23322E', berry: '#D9435A', macaron: '#F497A9', glow: '#FFBE6B'
        },
        boulangerie_walnut: {
            body: '#7B4E2D', trim: '#5B361C', marble: '#EFECE6', brass: '#C9963F',
            darkMetal: '#2D323A', plaqueBg: '#2A1D15', berry: '#C93B4B', macaron: '#E5B45B', glow: '#FF9E2C'
        },
        mint_patisserie: {
            body: '#9BC8B8', trim: '#7AA998', marble: '#FBF9F5', brass: '#D8AB56',
            darkMetal: '#39464A', plaqueBg: '#27433D', berry: '#E0526F', macaron: '#A4C8F0', glow: '#FFE299'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.paris_cream_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        caseW: widthSpan * S,
        caseD: 0.82 * S,
        plinthH: 0.095 * S,
        baseH: 0.74 * S,
        deckThick: 0.044 * S,
        vitrineH: 0.56 * S,
        totalH: (0.74 + 0.56) * S,
        frontTopInset: 0.18 * S,
        glassThick: 0.014 * S,
        drawerW: Math.min(0.46, widthSpan * 0.30) * S,
        drawerH: 0.125 * S,
        drawerD: 0.42 * S,
        drawerStroke: 0.26 * S,
        shelfTiers,
        openAmount
    });

    const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.6, 2.4);

    const matBody = makeMat('mat_case_body', 'primary_surface', {
        color: pal.body, roughness: 0.68, metalness: 0.03, microKind: 'wood', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_case_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.74, metalness: 0.02, microKind: 'wood'
    });
    const matMarble = makeMat('mat_case_marble', 'stone_mineral', {
        color: pal.marble, roughness: 0.28, metalness: 0.04, surfaceFinish: 'satin'
    });
    const matBrass = makeMat('mat_case_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matDarkMetal = makeMat('mat_case_dark_metal', 'metal_hardware', {
        color: pal.darkMetal, roughness: 0.38, metalness: 0.50, hdrMetalness: 0.82
    });
    const matGlass = makeMat('mat_case_glass', 'glass_clear', {
        color: '#D8F1FF', roughness: 0.10, metalness: 0.14,
        transparent: true, opacity: 0.32, depthWrite: false, side: THREE.FrontSide
    });
    const matCrust = makeMat('mat_pastry_crust', 'wood_natural', {
        color: '#D48C42', roughness: 0.76, metalness: 0.02, microKind: 'cork'
    });
    const matCream = makeMat('mat_pastry_cream', 'organic_skin', {
        color: '#FFF6E8', roughness: 0.44, metalness: 0.02
    });
    const matBerry = makeMat('mat_pastry_berry', 'cloth_accent', {
        color: pal.berry, roughness: 0.18, metalness: 0.05
    });
    const matMacaron = makeMat('mat_pastry_macaron', 'cloth_accent', {
        color: pal.macaron, roughness: 0.42, metalness: 0.02
    });
    const matGlow = makeMat('mat_case_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_front_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = pal.plaqueBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#E5BE6A';
        ctx.lineWidth = 8;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = '#FFF4D6';
        ctx.font = 'bold 46px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('BOULANGERIE', w * 0.5, h * 0.40, w - 56);
        ctx.fillStyle = '#E5BE6A';
        ctx.font = 'bold 24px sans-serif';
        ctx.fillText('FRESH ARTISAN PASTRIES', w * 0.5, h * 0.72, w - 64);
    }, { width: 512, height: 160, roughness: 0.34, metalness: 0.12, transparent: false });

    const matMenuDecal = makeCanvasDecal('mat_menu_chalk_decal', (ctx, w, h) => {
        ctx.fillStyle = '#252B2E';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#DFC48A';
        ctx.lineWidth = 6;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#FFE4A3';
        ctx.font = 'bold 28px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.fillText('DAILY MENU', w * 0.5, 48, w - 36);
        ctx.fillStyle = '#F5EFE2';
        ctx.font = '20px sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText('Croissant ........ $4', 26, 106, w - 52);
        ctx.fillText('Berry Tart ....... $6', 26, 152, w - 52);
        ctx.fillText('Macarons ......... $5', 26, 198, w - 52);
        ctx.fillText('Cream Cake ....... $8', 26, 244, w - 52);
        ctx.fillStyle = '#E5BE6A';
        ctx.font = 'italic 18px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.fillText('Baked Every Morning', w * 0.5, 290, w - 36);
    }, { width: 256, height: 320, roughness: 0.82, metalness: 0.02, transparent: false });

    const matTempDial = makeCanvasDecal('mat_temp_gauge_decal', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, rad = w * 0.45;
        ctx.fillStyle = '#F7F3E9';
        ctx.beginPath(); ctx.arc(cx, cy, rad, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#2E343E';
        ctx.lineWidth = 8;
        ctx.beginPath(); ctx.arc(cx, cy, rad - 4, 0, Math.PI * 2); ctx.stroke();
        ctx.strokeStyle = '#2F8F6B';
        ctx.lineWidth = 14;
        ctx.beginPath(); ctx.arc(cx, cy, rad * 0.74, Math.PI * 0.85, Math.PI * 1.45); ctx.stroke();
        ctx.strokeStyle = '#C93B4B';
        ctx.lineWidth = 6;
        ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx - rad * 0.48, cy - rad * 0.44); ctx.stroke();
        ctx.fillStyle = '#2E343E';
        ctx.beginPath(); ctx.arc(cx, cy, 12, 0, Math.PI * 2); ctx.fill();
        ctx.font = 'bold 26px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('4°C', cx, cy + rad * 0.52, rad * 1.2);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.25, metalness: 0.05 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.paris_cream_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_case_body) matByName.mat_case_body.color.set(p.body);
        if (matByName.mat_case_trim) matByName.mat_case_trim.color.set(p.trim);
        if (matByName.mat_case_marble) matByName.mat_case_marble.color.set(p.marble);
        if (matByName.mat_case_brass) matByName.mat_case_brass.color.set(p.brass);
        if (matByName.mat_pastry_berry) matByName.mat_pastry_berry.color.set(p.berry);
        if (matByName.mat_pastry_macaron) matByName.mat_pastry_macaron.color.set(p.macaron);
        if (matByName.mat_case_glow) {
            matByName.mat_case_glow.color.set(g);
            setDayEmissive(matByName.mat_case_glow, g, 0.30);
            setNightEmissive(matByName.mat_case_glow, g, 1.55);
        }
    });

    // --- 1. Lower Cabinet Base, Plinth, Feet & Wainscoting ---
    const baseGroup = makeGroup('case_base_group');
    animGroup.add(baseGroup);

    const plinth = markNamedPart(makeMesh('case_plinth', makeRoundedBox(L.caseW - 0.06 * S, L.plinthH, L.caseD - 0.06 * S, 0.012 * S, 2, smoothVal), matDarkMetal));
    plinth.position.set(0, L.plinthH * 0.5 + 0.016 * S, 0);
    baseGroup.add(plinth);

    const plinthTrim = makeMesh('case_plinth_brass_trim', makeRoundedBox(L.caseW - 0.036 * S, 0.024 * S, L.caseD - 0.036 * S, 0.008 * S, 1, 2.5), matBrass);
    plinthTrim.position.set(0, L.plinthH + 0.006 * S, 0);
    baseGroup.add(plinthTrim);

    const rFoot = 0.028 * S;
    const footGeo = makeLatheProfile([[0, 0], [rFoot * 0.85, 0], [rFoot, 0.020 * S], [rFoot * 0.78, 0.042 * S], [0, 0.042 * S]], 10);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`case_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matBrass);
            foot.position.set(sx * (L.caseW * 0.5 - 0.11 * S), 0, sz * (L.caseD * 0.5 - 0.11 * S));
            baseGroup.add(foot);
        }
    }
    footGeo.dispose();

    const bodyH = L.baseH - L.plinthH - L.deckThick;
    const bodyCenterY = L.plinthH + bodyH * 0.5 + 0.008 * S;
    const baseBody = markNamedPart(makeMesh('case_base_body', makeRoundedBox(L.caseW - 0.02 * S, bodyH + 0.016 * S, L.caseD - 0.02 * S, 0.018 * S, 2, smoothVal), matBody));
    baseBody.position.set(0, bodyCenterY, 0);
    baseGroup.add(baseBody);

    // Front (+Z) wainscoting bays
    const bayCount = L.caseW > 1.55 * S ? 3 : 2;
    const baySpanW = (L.caseW - 0.16 * S) / bayCount;
    const wainscotH = bodyH * 0.62;
    const wainscotY = L.plinthH + wainscotH * 0.5 + 0.045 * S;
    for (let i = 0; i < bayCount; i++) {
        const bx = -L.caseW * 0.5 + 0.08 * S + baySpanW * (i + 0.5);
        const panel = makeMesh(`front_wainscot_${i + 1}`, makeRecessedPanel(baySpanW - 0.04 * S, wainscotH, 0.026 * S, 0.026 * S, 0.014 * S, 0.006 * S, { upAxis: '+z' }), matTrim);
        panel.position.set(bx, wainscotY, L.caseD * 0.5 - 0.004 * S);
        baseGroup.add(panel);
    }

    // Upper front fascia & brass signboard plaque
    const frontFascia = markNamedPart(makeMesh('front_sign_fascia', makeRoundedBox(L.caseW - 0.04 * S, 0.115 * S, 0.022 * S, 0.006 * S, 1, 2.5), matTrim));
    frontFascia.position.set(0, L.baseH - L.deckThick - 0.062 * S, L.caseD * 0.5 - 0.004 * S);
    baseGroup.add(frontFascia);

    const plaqueW = Math.min(0.58 * S, L.caseW * 0.42);
    const plaqueH = 0.095 * S;
    const plaqueFrame = markNamedPart(makeMesh('front_brand_plaque', bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.018 * S, 0.005 * S, 1, 2.6)), matBrass));
    mountOnBounds(plaqueFrame, frontFascia, '+z', 0.002 * S, [0, 0, 0], baseGroup);
    mountSurfaceDecal('front_brand_decal', plaqueFrame, matPlaqueDecal, [plaqueW * 0.92, plaqueH * 0.84], { face: '+z', surfaceOffset: 0.0045 });

    // Side recessed panels (±X) & corner brass guards
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sidePanel = makeMesh(`side_wainscot_${tag}`, makeRecessedPanel(0.024 * S, bodyH * 0.72, L.caseD - 0.18 * S, 0.028 * S, 0.014 * S, 0.006 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matTrim);
        sidePanel.position.set(sgn * (L.caseW * 0.5 - 0.004 * S), bodyCenterY, 0);
        baseGroup.add(sidePanel);

        const cornerGuard = makeMesh(`front_corner_guard_${tag}`, makeRoundedBox(0.024 * S, bodyH - 0.02 * S, 0.024 * S, 0.007 * S, 1, 2.5), matBrass);
        cornerGuard.position.set(sgn * (L.caseW * 0.5 - 0.012 * S), bodyCenterY, L.caseD * 0.5 - 0.012 * S);
        baseGroup.add(cornerGuard);
    }

    // Rear (-Z) compressor louver bay + circular chiller temperature dial
    const rearLouverX = -L.caseW * 0.22;
    const rearLouverW = L.caseW * 0.42;
    const rearLouverH = bodyH * 0.56;
    const rearLouverBay = markNamedPart(makeMesh('rear_chiller_bay', makeRecessedPanel(rearLouverW, rearLouverH, 0.032 * S, 0.026 * S, 0.020 * S, 0.006 * S, { upAxis: '-z' }), matDarkMetal));
    rearLouverBay.position.set(rearLouverX, bodyCenterY - 0.04 * S, -L.caseD * 0.5 + 0.004 * S);
    baseGroup.add(rearLouverBay);

    for (let i = 0; i < 4; i++) {
        const ly = (bodyCenterY - 0.04 * S) - rearLouverH * 0.28 + i * (rearLouverH * 0.185);
        const slat = makeMesh(`rear_louver_slat_${i + 1}`, makeRoundedBox(rearLouverW - 0.07 * S, 0.014 * S, 0.016 * S, 0.004 * S, 1, 2.5), matBrass);
        slat.position.set(rearLouverX, ly, -L.caseD * 0.5 - 0.002 * S);
        slat.rotation.x = 0.26;
        baseGroup.add(slat);
    }

    const rDial = 0.046 * S;
    const dialBezelGeo = makeLatheProfile([[0, 0], [rDial, 0], [rDial, 0.018 * S], [rDial * 0.88, 0.022 * S], [0, 0.022 * S]], 14);
    const dialBezel = markNamedPart(makeMesh('rear_temp_dial_bezel', dialBezelGeo, matBrass));
    dialBezel.rotation.x = -Math.PI * 0.5;
    dialBezel.position.set(rearLouverX, L.baseH - L.deckThick - 0.072 * S, -L.caseD * 0.5 - 0.004 * S);
    baseGroup.add(dialBezel);
    dialBezelGeo.dispose();
    mountSurfaceDecal('rear_temp_dial_face', dialBezel, matTempDial, [rDial * 1.66, rDial * 1.66], { face: '-z', shape: 'circle', surfaceOffset: 0.0045 });

    // Rear (-Z) sliding utensil/wrapper drawer (prismatic_slide outward toward -Z)
    const drawerX = L.caseW * 0.25;
    const drawerY = L.baseH - L.deckThick - L.drawerH * 0.5 - 0.036 * S;
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_service_pivot', animGroup, [drawerX, drawerY, -L.caseD * 0.5 + 0.012 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-L.drawerStroke, 0] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, -openAmount * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh('rear_drawer_box', makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.020 * S, L.drawerH * 0.76, 0.005 * S, { upAxis: '+y' }), matTrim));
    drawerBox.position.set(0, 0, L.drawerD * 0.5);
    const drawerFront = makeMesh('rear_drawer_front', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.018 * S, L.drawerH + 0.014 * S, 0.024 * S, 0.007 * S, 2, 2.5)), matBody);
    drawerFront.position.set(0, 0, -0.008 * S);
    const drawerPull = makeMesh('rear_drawer_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.020 * S, 0.024 * S, 0.006 * S, 1, 2.6)), matBrass);
    drawerPull.position.set(0, 0, -0.026 * S);
    drawerOff.add(drawerBox, drawerFront, drawerPull);

    // Marble countertop deck
    const marbleDeck = markNamedPart(makeMesh('case_marble_deck', makeRoundedBox(L.caseW + 0.03 * S, L.deckThick, L.caseD + 0.03 * S, 0.014 * S, 2, smoothVal), matMarble));
    marbleDeck.position.set(0, L.baseH - L.deckThick * 0.5, 0);
    baseGroup.add(marbleDeck);

    // --- 2. Upper Glass Vitrine Showcase ---
    const vitrineGroup = makeGroup('case_vitrine_group');
    animGroup.add(vitrineGroup);

    const vHalfW = L.caseW * 0.5 - 0.035 * S;
    const vRearZ = -L.caseD * 0.5 + 0.05 * S;
    const vFrontBotZ = L.caseD * 0.5 - 0.04 * S;
    const vFrontTopZ = vFrontBotZ - L.frontTopInset;
    const vBotY = L.baseH;
    const vTopY = L.totalH;

    // Brass structural frame mullions (4 corners + top perimeter + base rail)
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * vHalfW;
        makeStrutBetween(`vitrine_post_front_${tag}`, [px, vBotY - 0.01 * S, vFrontBotZ], [px, vTopY, vFrontTopZ], 0.014 * S, matBrass, { parent: vitrineGroup });
        makeStrutBetween(`vitrine_post_rear_${tag}`, [px, vBotY - 0.01 * S, vRearZ], [px, vTopY, vRearZ], 0.015 * S, matBrass, { parent: vitrineGroup });
        makeStrutBetween(`vitrine_top_rail_${tag}`, [px, vTopY, vRearZ], [px, vTopY, vFrontTopZ], 0.014 * S, matBrass, { parent: vitrineGroup });
        makeStrutBetween(`vitrine_bot_rail_${tag}`, [px, vBotY + 0.008 * S, vRearZ], [px, vBotY + 0.008 * S, vFrontBotZ], 0.012 * S, matBrass, { parent: vitrineGroup });

        // Trapezoidal side glass cheeks (axis: 'x' maps 2D (u, v) -> (-w, v, u))
        const sidePts = [
            [vRearZ + 0.012 * S, 0.012 * S],
            [vFrontBotZ - 0.012 * S, 0.012 * S],
            [vFrontTopZ - 0.012 * S, L.vitrineH - 0.012 * S],
            [vRearZ + 0.012 * S, L.vitrineH - 0.012 * S]
        ];
        const sideGlass = makeMesh(`vitrine_glass_side_${tag}`, makeBeveledExtrude(sidePts, L.glassThick, 0.003 * S, { axis: 'x', cornerRadius: 0.008 * S }), matGlass, false);
        sideGlass.position.set(px, vBotY, 0);
        vitrineGroup.add(sideGlass);
    }

    makeStrutBetween('vitrine_top_front_bar', [-vHalfW, vTopY, vFrontTopZ], [vHalfW, vTopY, vFrontTopZ], 0.015 * S, matBrass, { parent: vitrineGroup });
    makeStrutBetween('vitrine_top_rear_bar', [-vHalfW, vTopY, vRearZ], [vHalfW, vTopY, vRearZ], 0.015 * S, matBrass, { parent: vitrineGroup });
    makeStrutBetween('vitrine_bot_front_bar', [-vHalfW, vBotY + 0.008 * S, vFrontBotZ], [vHalfW, vBotY + 0.008 * S, vFrontBotZ], 0.014 * S, matBrass, { parent: vitrineGroup });

    // Sloped front glass pane
    const frontSlopeLen = Math.hypot(L.vitrineH, L.frontTopInset);
    const frontSlopeAng = Math.atan2(L.frontTopInset, L.vitrineH);
    const frontGlass = markNamedPart(makeMesh('vitrine_glass_front', makeRoundedBox(vHalfW * 2 - 0.02 * S, frontSlopeLen - 0.02 * S, L.glassThick, 0.004 * S, 1, 2.5), matGlass, false));
    frontGlass.position.set(0, vBotY + L.vitrineH * 0.5, (vFrontBotZ + vFrontTopZ) * 0.5);
    frontGlass.rotation.x = -frontSlopeAng;
    vitrineGroup.add(frontGlass);

    // Top glass serving roof
    const topGlassD = vFrontTopZ - vRearZ;
    const topGlass = markNamedPart(makeMesh('vitrine_glass_top', makeRoundedBox(vHalfW * 2 + 0.016 * S, L.glassThick + 0.004 * S, topGlassD + 0.016 * S, 0.006 * S, 1, 2.5), matGlass, false));
    topGlass.position.set(0, vTopY + 0.006 * S, (vFrontTopZ + vRearZ) * 0.5);
    vitrineGroup.add(topGlass);

    // Warm interior LED light bar tucked under top front brass rail
    const ledHousing = makeMesh('vitrine_led_housing', makeRoundedBox(vHalfW * 1.88, 0.022 * S, 0.032 * S, 0.006 * S, 1, 2.5), matBrass);
    ledHousing.position.set(0, vTopY - 0.016 * S, vFrontTopZ - 0.028 * S);
    const ledStrip = markNamedPart(makeMesh('vitrine_led_strip', makeRoundedBox(vHalfW * 1.80, 0.010 * S, 0.018 * S, 0.003 * S, 1, 2.5), matGlow, false));
    ledStrip.position.set(0, vTopY - 0.027 * S, vFrontTopZ - 0.028 * S);
    vitrineGroup.add(ledHousing, ledStrip);

    // --- 3. Interior Glass Shelves & Sculpted Pastries ---
    const innerW = vHalfW * 2 - 0.06 * S;
    const buildCroissant = (name, x, y, z, yaw) => {
        const pts = [[-0.048 * S, 0, -0.016 * S], [-0.026 * S, 0.014 * S, 0.012 * S], [0, 0.020 * S, 0.020 * S], [0.026 * S, 0.014 * S, 0.012 * S], [0.048 * S, 0, -0.016 * S]];
        const rads = [0.009 * S, 0.020 * S, 0.025 * S, 0.020 * S, 0.009 * S];
        const m = makeMesh(name, makeTaperedTube(pts, rads, 10, 7), matCrust);
        m.position.set(x, y + 0.014 * S, z);
        m.rotation.y = yaw;
        return m;
    };

    // Deck Level (Tier 1 - always present): Wooden pastry tray with croissants, sourdough loaves, and tiered berry cake
    const deckY = vBotY;
    const trayLeft = makeMesh('pastry_tray_left', makeRoundedBox(innerW * 0.42, 0.014 * S, 0.36 * S, 0.006 * S, 1, 2.5), matTrim);
    trayLeft.position.set(-innerW * 0.25, deckY + 0.007 * S, 0.04 * S);
    vitrineGroup.add(trayLeft);

    const croisCols = Math.max(2, Math.floor((innerW * 0.38) / (0.14 * S)));
    for (let c = 0; c < croisCols; c++) {
        const cx = -innerW * 0.25 + (c - (croisCols - 1) * 0.5) * 0.135 * S;
        vitrineGroup.add(buildCroissant(`croissant_f_${c + 1}`, cx, deckY + 0.014 * S, 0.11 * S, (rand() - 0.5) * 0.25));
        vitrineGroup.add(buildCroissant(`croissant_b_${c + 1}`, cx, deckY + 0.014 * S, -0.03 * S, (rand() - 0.5) * 0.25));
    }

    // Center-right tiered cream cake on turned brass/marble pedestal stand
    const cakeX = innerW * 0.22, cakeZ = 0.02 * S;
    const rCake = 0.105 * S;
    const standGeo = makeLatheProfile([[0, 0], [0.068 * S, 0], [0.056 * S, 0.014 * S], [0.018 * S, 0.026 * S], [0.018 * S, 0.068 * S], [rCake * 1.12, 0.078 * S], [rCake * 1.12, 0.090 * S], [0, 0.090 * S]], 14);
    const cakeStand = markNamedPart(makeMesh('pastry_cake_stand', standGeo, matMarble));
    cakeStand.position.set(cakeX, deckY, cakeZ);
    standGeo.dispose();

    const cakeBaseGeo = makeLatheProfile([[0, 0], [rCake, 0], [rCake, 0.072 * S], [rCake * 0.92, 0.080 * S], [0, 0.080 * S]], 14);
    const cakeTier1 = makeMesh('pastry_cake_body', cakeBaseGeo, matCream);
    cakeTier1.position.set(cakeX, deckY + 0.088 * S, cakeZ);
    cakeBaseGeo.dispose();

    const glazeGeo = makeLatheProfile([[0, 0], [rCake * 0.96, 0], [rCake * 0.94, 0.018 * S], [0, 0.022 * S]], 14);
    const cakeGlaze = makeMesh('pastry_cake_glaze', glazeGeo, matBerry);
    cakeGlaze.position.set(cakeX, deckY + 0.162 * S, cakeZ);
    glazeGeo.dispose();
    vitrineGroup.add(cakeStand, cakeTier1, cakeGlaze);

    for (let b = 0; b < 5; b++) {
        const ang = (b / 5) * Math.PI * 2;
        const berry = makeMesh(`cake_berry_${b + 1}`, makeSmoothBlob(0.016 * S, { wSeg: 8, hSeg: 6, amp: 0.08 }), matBerry);
        berry.position.set(cakeX + Math.cos(ang) * rCake * 0.62, deckY + 0.188 * S, cakeZ + Math.sin(ang) * rCake * 0.62);
        vitrineGroup.add(berry);
    }

    // Artisan sourdough boule on right front
    const boule = makeMesh('pastry_sourdough_boule', makeSmoothBlob(0.078 * S, { wSeg: 10, hSeg: 8, amp: 0.06, scaleX: 1.15, scaleY: 0.62, scaleZ: 0.95 }), matCrust);
    boule.position.set(innerW * 0.39, deckY + 0.044 * S, 0.16 * S);
    vitrineGroup.add(boule);

    // Upper Glass Shelves (Tiers 2..3)
    const upperShelfCount = L.shelfTiers - 1;
    if (upperShelfCount > 0) {
        const stdX = vHalfW - 0.022 * S;
        const stdZ = vRearZ + 0.08 * S;
        for (const sgn of [-1, 1]) {
            makeStrutBetween(`shelf_standard_${sgn > 0 ? 'l' : 'r'}`, [sgn * stdX, vBotY + 0.01 * S, stdZ], [sgn * stdX, vTopY - 0.02 * S, stdZ], 0.009 * S, matDarkMetal, { parent: vitrineGroup });
        }

        const rTart = 0.046 * S;
        const tartGeo = makeLatheProfile([[0, 0], [rTart * 0.82, 0], [rTart, 0.026 * S], [rTart * 0.88, 0.032 * S], [0, 0.028 * S]], 12);
        const rMacaron = 0.026 * S;
        const macGeo = makeLatheProfile([[0, 0], [rMacaron, 0.004 * S], [rMacaron * 0.96, 0.014 * S], [0, 0.018 * S]], 10);

        for (let t = 1; t <= upperShelfCount; t++) {
            const frac = t / (upperShelfCount + 1);
            const sy = vBotY + L.vitrineH * frac + 0.02 * S;
            const frontZAtY = vFrontBotZ - L.frontTopInset * frac - 0.045 * S;
            const shelfD = Math.max(0.24 * S, frontZAtY - (vRearZ + 0.06 * S));
            const shelfZ = (frontZAtY + vRearZ + 0.06 * S) * 0.5;

            const shelf = markNamedPart(makeMesh(`vitrine_shelf_${t}`, makeRoundedBox(innerW, 0.012 * S, shelfD, 0.004 * S, 1, 2.5), matGlass, false));
            shelf.position.set(0, sy, shelfZ);
            vitrineGroup.add(shelf);

            for (const sgn of [-1, 1]) {
                makeStrutBetween(`shelf_bracket_${t}_${sgn > 0 ? 'l' : 'r'}`, [sgn * stdX, sy - 0.012 * S, stdZ], [sgn * stdX, sy - 0.008 * S, shelfZ + shelfD * 0.36], 0.007 * S, matBrass, { parent: vitrineGroup });
            }

            const itemCount = Math.max(4, Math.floor(innerW / (0.20 * S)));
            for (let k = 0; k < itemCount; k++) {
                const ix = (k - (itemCount - 1) * 0.5) * (innerW * 0.80 / Math.max(1, itemCount - 1));
                if (t === 1) {
                    const tart = makeMesh(`shelf_${t}_tart_${k + 1}`, tartGeo, matCrust);
                    tart.position.set(ix, sy + 0.006 * S, shelfZ);
                    const fill = makeMesh(`shelf_${t}_tart_fill_${k + 1}`, makeSmoothBlob(rTart * 0.65, { wSeg: 8, hSeg: 6, amp: 0.06, scaleY: 0.45 }), k % 2 === 0 ? matBerry : matCream);
                    fill.position.set(ix, sy + 0.032 * S, shelfZ);
                    vitrineGroup.add(tart, fill);
                } else {
                    const macBot = makeMesh(`shelf_${t}_mac_bot_${k + 1}`, macGeo, matMacaron);
                    macBot.position.set(ix, sy + 0.006 * S, shelfZ);
                    const macTop = makeMesh(`shelf_${t}_mac_top_${k + 1}`, macGeo, matCream);
                    macTop.position.set(ix, sy + 0.024 * S, shelfZ);
                    vitrineGroup.add(macBot, macTop);
                }
            }
        }
        tartGeo.dispose();
        macGeo.dispose();
    }

    // --- 4. Top-of-Vitrine Asymmetric Countertop Props (Chalkboard Menu & Brass Service Bell) ---
    const menuGroup = makeGroup('top_chalk_menu');
    const menuW = 0.24 * S, menuH = 0.29 * S;
    const menuFrame = markNamedPart(makeMesh('top_menu_frame', makeRoundedBox(menuW, menuH, 0.020 * S, 0.006 * S, 1, 2.5), matBrass));
    menuFrame.position.set(0, menuH * 0.5 + 0.012 * S, 0);
    menuFrame.rotation.x = -0.18;
    const menuBase = makeMesh('top_menu_base', makeRoundedBox(menuW + 0.03 * S, 0.022 * S, 0.095 * S, 0.006 * S, 1, 2.5), matTrim);
    menuBase.position.set(0, 0.011 * S, 0);
    menuGroup.add(menuBase, menuFrame);
    menuGroup.position.set(-vHalfW * 0.62, vTopY + 0.012 * S, (vFrontTopZ + vRearZ) * 0.5 + 0.02 * S);
    menuGroup.rotation.y = 0.22;
    vitrineGroup.add(menuGroup);
    mountSurfaceDecal('top_menu_decal', menuFrame, matMenuDecal, [menuW * 0.86, menuH * 0.86], { face: '+z', surfaceOffset: 0.0045 });

    const rBell = 0.048 * S;
    const bellGeo = makeLatheProfile([[0, 0], [rBell, 0], [rBell * 0.96, 0.012 * S], [rBell * 0.82, 0.034 * S], [rBell * 0.42, 0.052 * S], [0.010 * S, 0.058 * S], [0.010 * S, 0.068 * S], [0, 0.070 * S]], 14);
    const serviceBell = markNamedPart(makeMesh('top_service_bell', bellGeo, matBrass));
    serviceBell.position.set(vHalfW * 0.68, vTopY + 0.012 * S, (vFrontTopZ + vRearZ) * 0.5 + 0.04 * S);
    vitrineGroup.add(serviceBell);
    bellGeo.dispose();

    // --- 5. Outward-Swinging Rear Glass Service Doors (-Z Face) ---
    // door_l_pivot at +X (leaf extends -X): negative Y rotation swings OUTWARD toward -Z
    // door_r_pivot at -X (leaf extends +X): positive Y rotation swings OUTWARD toward -Z
    const doorW = (vHalfW * 2 - 0.034 * S) * 0.5;
    const doorH = L.vitrineH - 0.030 * S;
    const doorCenterY = vBotY + L.vitrineH * 0.5;
    const doorHingeZ = vRearZ - 0.006 * S;
    const maxDoorRad = 1.48;

    const buildRearDoor = (side) => {
        const isL = side === 'l';
        const sgn = isL ? 1 : -1;
        const pivotName = `door_${side}_pivot`;
        const openRad = isL ? -openAmount * maxDoorRad : openAmount * maxDoorRad;
        const limits = isL ? { y: [-105, 0] } : { y: [0, 105] };

        const dPivot = markNamedPart(mountPivotAtLocal(pivotName, animGroup, [sgn * (vHalfW - 0.012 * S), doorCenterY, doorHingeZ], {
            role: 'rear_service_door', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: limits, defaultOpenRatio: openAmount
        }));
        const dOff = makeOffsetGroup(dPivot, `door_${side}_offset`, { rot: [0, openRad, 0] });

        const leafCenterX = -sgn * (doorW * 0.5);
        const frameOuter = makeMesh(`rear_door_frame_${side}`, makeRecessedPanel(doorW - 0.006 * S, doorH, 0.020 * S, 0.024 * S, 0.016 * S, 0.004 * S, { upAxis: '-z', omitBack: true }), matBrass);
        frameOuter.position.set(leafCenterX, 0, 0);
        const glassPane = makeMesh(`rear_door_glass_${side}`, makeRoundedBox(doorW - 0.048 * S, doorH - 0.048 * S, 0.010 * S, 0.003 * S, 1, 2.5), matGlass, false);
        glassPane.position.set(leafCenterX, 0, 0);
        const handle = makeMesh(`rear_door_handle_${side}`, makeRoundedBox(0.016 * S, 0.11 * S, 0.026 * S, 0.005 * S, 1, 2.5), matBrass);
        handle.position.set(-sgn * (doorW - 0.036 * S), 0, -0.020 * S);
        dOff.add(frameOuter, glassPane, handle);

        return dOff;
    };

    const doorLOff = buildRearDoor('l');
    const doorROff = buildRearDoor('r');

    // --- 6. Sockets & Analytical Colliders ---
    addSocket('tabletop_center', animGroup, [0, L.totalH + 0.014 * S, (vFrontTopZ + vRearZ) * 0.5], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', animGroup, [0, L.baseH + 0.015 * S, 0.02 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('slot_1', animGroup, [-L.caseW * 0.26, L.baseH + 0.015 * S, 0.04 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('slot_2', animGroup, [L.caseW * 0.26, L.baseH + 0.015 * S, 0.02 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addAutoCollider(baseGroup, { name: 'col_case_base', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(vitrineGroup, { name: 'col_case_vitrine', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(doorLOff, { name: 'col_door_l', type: 'box', parentNode: doorLOff, layer: 'prop' });
    addAutoCollider(doorROff, { name: 'col_door_r', type: 'box', parentNode: doorROff, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}