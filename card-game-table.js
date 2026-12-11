// Asset: card_game_table | Pack: interior | OpenPoly3D V1.0 Recipe
// Octagonal artisan card game table with recessed baize felt, padded leather bolsters, brass cup holders, and sliding dealer chip drawer.

export const meta = {
    id: 'card_game_table',
    name: 'Card Game Table',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.95, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['tabletop_gaming', 'openable_drawer', 'surface_placement'],
    sceneTags: ['card_table', 'poker_table', 'furniture', 'interior', 'game_room', 'wood', 'felt', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'emerald_mahogany', options: ['emerald_mahogany', 'royal_walnut', 'crimson_ebony'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        tableDiameter: { type: 'number', group: 'proportion', default: 1.36, min: 1.16, max: 1.56, step: 0.10 },
        hasGameProps: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Emerald Club Table', values: { colorway: 'emerald_mahogany', accentColor: '', tableDiameter: 1.36, hasGameProps: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Parlor Table', values: { colorway: 'royal_walnut', accentColor: '', tableDiameter: 1.16, hasGameProps: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand High-Roller', values: { colorway: 'crimson_ebony', accentColor: '', tableDiameter: 1.56, hasGameProps: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Midnight Salon', values: { colorway: 'emerald_mahogany', accentColor: '#FF9E2C', tableDiameter: 1.46, hasGameProps: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Clean Royal Walnut', values: { colorway: 'royal_walnut', accentColor: '#00E5FF', tableDiameter: 1.36, hasGameProps: false, openAmount: 0.2, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['velvet_lounge_chair', 'brass_floor_lamp', 'poker_chip_case', 'vintage_bar_cart'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout, lodSeg,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['emerald_mahogany', 'royal_walnut', 'crimson_ebony'], 'emerald_mahogany');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tableDiameter = clamp(options.tableDiameter, 1.16, 1.56, 1.36);
    const hasGameProps = options.hasGameProps !== undefined ? Boolean(options.hasGameProps) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, tableDiameter, hasGameProps, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: 'ergonomic_furniture',
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        emerald_mahogany: {
            wood: '#6E3B26', woodDark: '#4D2819', felt: '#1E6B47', leather: '#4B2A1E',
            brass: '#D4A24C', iron: '#343A42', ivory: '#FFF6E5', chipA: '#C93B4B', chipB: '#2F6FD6', glow: '#FF9E2C'
        },
        royal_walnut: {
            wood: '#8A5B36', woodDark: '#5E3D22', felt: '#224E7E', leather: '#3B2C24',
            brass: '#D9AE5F', iron: '#3A414A', ivory: '#FFF6E5', chipA: '#D4A24C', chipB: '#C93B4B', glow: '#00E5FF'
        },
        crimson_ebony: {
            wood: '#3E3230', woodDark: '#261E1D', felt: '#8C2332', leather: '#2E2226',
            brass: '#E0B25A', iron: '#2A2F36', ivory: '#FFF6E5', chipA: '#2F6FD6', chipB: '#3B8C5A', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.emerald_mahogany;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rTable = tableDiameter * 0.5 * S;
    const L = strictLayout({
        S,
        rTable,
        rFelt: rTable * 0.74,
        rApron: rTable * 0.76,
        tableH: 0.76 * S,
        topThick: 0.056 * S,
        bolsterH: 0.044 * S,
        bolsterW: 0.115 * S,
        feltTopY: 0.76 * S - 0.008 * S,
        apronH: 0.135 * S,
        apronY: 0.76 * S - 0.056 * S - 0.135 * S * 0.5 + 0.012 * S,
        rPedestal: 0.105 * S,
        pedestalBaseY: 0.125 * S,
        pedestalTopY: 0.76 * S - 0.056 * S - 0.115 * S,
        legSpan: rTable * 0.62,
        rCup: 0.040 * S,
        drawerW: 0.36 * S,
        drawerH: 0.092 * S,
        drawerD: 0.34 * S,
        drawerStroke: 0.24 * S,
        rChip: 0.021 * S,
        rDealer: 0.029 * S,
        smoothness: roleProfile.smoothness || 2.35
    });

    const matWood = makeMat('mat_table_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.03 });
    const matWoodDark = makeMat('mat_table_wood_dark', 'wood_natural', { color: pal.woodDark, roughness: 0.76, metalness: 0.03 });
    const matFelt = makeMat('mat_table_felt', 'cloth_accent', { color: pal.felt, roughness: 0.90, metalness: 0.0, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_armrest_leather', 'secondary_trim', { color: pal.leather, roughness: 0.62, metalness: 0.04, microKind: 'leather' });
    const matBrass = makeMat('mat_brass_trim', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92 });
    const matIron = makeMat('mat_dark_iron', 'metal_hardware', { color: pal.iron, roughness: 0.36, metalness: 0.50, hdrMetalness: 0.84 });
    const matIvory = makeMat('mat_card_ivory', 'primary_surface', { color: pal.ivory, roughness: 0.44, metalness: 0.02 });
    const matChipA = makeMat('mat_chip_red', 'primary_surface', { color: pal.chipA, roughness: 0.38, metalness: 0.06 });
    const matChipB = makeMat('mat_chip_blue', 'primary_surface', { color: pal.chipB, roughness: 0.38, metalness: 0.06 });
    const matGlass = makeMat('mat_tumbler_glass', 'glass_clear', {
        color: '#DDF2FF', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.40, depthWrite: false, side: THREE.FrontSide
    });
    const matDrink = makeMat('mat_amber_drink', 'primary_surface', { color: '#C97A2B', roughness: 0.14, metalness: 0.08 });
    const matGlow = makeMat('mat_rail_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matFeltDecal = makeCanvasDecal('mat_felt_decal', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5;
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = 'rgba(232, 198, 120, 0.85)';
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.43, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = 'rgba(232, 198, 120, 0.55)';
        ctx.lineWidth = 2.5;
        ctx.setLineDash([12, 8]);
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.38, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);

        ctx.strokeStyle = 'rgba(232, 198, 120, 0.72)';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.16, 0, Math.PI * 2);
        ctx.stroke();

        const suits = ['♠', '♥', '♣', '♦'];
        ctx.font = 'bold 42px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        for (let i = 0; i < 4; i++) {
            const ang = (i * Math.PI) * 0.5;
            const sx = cx + Math.cos(ang) * w * 0.27;
            const sy = cy + Math.sin(ang) * h * 0.27;
            ctx.fillStyle = (i % 2 === 1) ? 'rgba(236, 130, 120, 0.88)' : 'rgba(238, 214, 152, 0.90)';
            ctx.fillText(suits[i], sx, sy, 52);
        }
        ctx.fillStyle = 'rgba(238, 214, 152, 0.92)';
        ctx.font = 'bold 20px Georgia, serif';
        ctx.fillText('ROYAL CLUB', cx, cy - 10, 130);
        ctx.font = '600 13px Georgia, serif';
        ctx.fillText('GRAND SALON', cx, cy + 14, 120);
    }, { width: 512, height: 512, clipCircle: true, roughness: 0.88, metalness: 0.02, transparent: true });

    const matCardBackDecal = makeCanvasDecal('mat_card_back_decal', (ctx, w, h) => {
        ctx.fillStyle = '#FFF6E5';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#9E2434';
        ctx.fillRect(14, 14, w - 28, h - 28);
        ctx.strokeStyle = '#E8C574';
        ctx.lineWidth = 6;
        ctx.strokeRect(24, 24, w - 48, h - 48);
        ctx.fillStyle = '#E8C574';
        ctx.font = 'bold 64px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('♦', w * 0.5, h * 0.5, w * 0.6);
    }, { width: 256, height: 256, roughness: 0.44, metalness: 0.04, transparent: false });

    const matPlaqueDecal = makeCanvasDecal('mat_club_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = '#3B2816';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#E2B864';
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#F5D88E';
        ctx.font = 'bold 34px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ROYAL CLUB · 1924', w * 0.5, h * 0.5, w - 48);
    }, { width: 256, height: 96, roughness: 0.30, metalness: 0.45, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.emerald_mahogany;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_table_wood) matByName.mat_table_wood.color.set(p.wood);
        if (matByName.mat_table_wood_dark) matByName.mat_table_wood_dark.color.set(p.woodDark);
        if (matByName.mat_table_felt) matByName.mat_table_felt.color.set(p.felt);
        if (matByName.mat_armrest_leather) matByName.mat_armrest_leather.color.set(p.leather);
        if (matByName.mat_brass_trim) matByName.mat_brass_trim.color.set(p.brass);
        if (matByName.mat_chip_red) matByName.mat_chip_red.color.set(p.chipA);
        if (matByName.mat_chip_blue) matByName.mat_chip_blue.color.set(p.chipB);
        if (matByName.mat_rail_glow) {
            matByName.mat_rail_glow.color.set(g);
            setDayEmissive(matByName.mat_rail_glow, g, 0.18);
            setNightEmissive(matByName.mat_rail_glow, g, 1.45);
        }
    });

    const makeOctPts = (apothem) => {
        const circumR = apothem / Math.cos(Math.PI / 8);
        const pts = [];
        for (let i = 0; i < 8; i++) {
            const ang = (i * Math.PI) / 4 + Math.PI / 8;
            pts.push([Math.cos(ang) * circumR, Math.sin(ang) * circumR]);
        }
        return pts;
    };

    const topGroup = makeGroup('table_top_assembly');
    const baseGroup = makeGroup('table_base_assembly');
    animGroup.add(topGroup, baseGroup);

    // 1. Primary Octagonal Tabletop & Recessed Felt Playing Surface
    const deckGeo = makeBeveledExtrude(makeOctPts(L.rTable), L.topThick, 0.012 * S, {
        axis: 'y', cornerRadius: 0.045 * S, cornerSegments: 2, bevelSegments: 2
    });
    const deckMesh = markNamedPart(makeMesh('card_table_deck', deckGeo, matWood));
    deckMesh.position.set(0, L.tableH - L.topThick * 0.5, 0);
    topGroup.add(deckMesh);

    const feltGeo = makeBeveledExtrude(makeOctPts(L.rFelt), 0.018 * S, 0.004 * S, {
        axis: 'y', cornerRadius: 0.025 * S, cornerSegments: 2, bevelSegments: 1
    });
    const feltMesh = markNamedPart(makeMesh('card_table_felt', feltGeo, matFelt));
    feltMesh.position.set(0, L.feltTopY - 0.009 * S, 0);
    topGroup.add(feltMesh);

    const decalDia = L.rFelt * 1.72;
    mountSurfaceDecal('card_table_felt_decal', feltMesh, matFeltDecal, [decalDia, decalDia], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: topGroup
    });

    // 2. Octagonal Padded Leather Armrest Bolsters, Brass Corner Caps & Under-Rail Accent
    const sideLen = 2 * L.rTable * Math.tan(Math.PI / 8);
    const bolsterLen = sideLen * 0.78;
    const bolsterGeo = makeRoundedBox(bolsterLen, L.bolsterH, L.bolsterW, 0.018 * S, 2, 2.25);
    const railTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(bolsterLen * 0.92, 0.010 * S, 0.012 * S, 0.003 * S, 1, 2.5));
    const glowStripGeo = makeRoundedBox(bolsterLen * 0.72, 0.008 * S, 0.009 * S, 0.003 * S, 1, 2.5);
    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, L.bolsterH * 0.86, 0.055 * S, 0.012 * S, 2, 2.4));

    const rBolster = L.rTable - L.bolsterW * 0.42;
    const rCorner = (L.rTable - 0.032 * S) / Math.cos(Math.PI / 8);

    for (let i = 0; i < 8; i++) {
        const ang = (i * Math.PI) / 4;
        const bx = Math.sin(ang) * rBolster;
        const bz = Math.cos(ang) * rBolster;
        const bolster = makeMesh(`table_bolster_${i}`, bolsterGeo, matLeather);
        bolster.position.set(bx, L.tableH + L.bolsterH * 0.36, bz);
        bolster.rotation.y = ang;
        topGroup.add(bolster);

        const trim = makeMesh(`table_brass_inlay_${i}`, railTrimGeo, matBrass);
        trim.position.set(Math.sin(ang) * (L.rFelt + 0.016 * S), L.tableH + 0.006 * S, Math.cos(ang) * (L.rFelt + 0.016 * S));
        trim.rotation.y = ang;
        topGroup.add(trim);

        const glow = makeMesh(`table_under_glow_${i}`, glowStripGeo, matGlow, false);
        glow.position.set(Math.sin(ang) * (L.rTable - 0.018 * S), L.tableH - L.topThick - 0.005 * S, Math.cos(ang) * (L.rTable - 0.018 * S));
        glow.rotation.y = ang;
        topGroup.add(glow);

        const cAng = ang + Math.PI / 8;
        const cap = makeMesh(`table_corner_cap_${i}`, capGeo, matBrass);
        cap.position.set(Math.sin(cAng) * rCorner, L.tableH + L.bolsterH * 0.32, Math.cos(cAng) * rCorner);
        cap.rotation.y = cAng;
        topGroup.add(cap);
    }
    bolsterGeo.dispose();
    railTrimGeo.dispose();
    glowStripGeo.dispose();
    capGeo.dispose();

    // 3. Four Recessed Brass Cup Holders at Diagonal Corners
    const cupGeo = makeLatheProfile([
        [0, 0], [L.rCup * 0.84, 0], [L.rCup * 0.90, 0.048 * S],
        [L.rCup * 1.16, 0.052 * S], [L.rCup * 1.16, 0.060 * S],
        [L.rCup * 0.82, 0.060 * S], [L.rCup * 0.76, 0.010 * S], [0, 0.010 * S]
    ], lodSeg(14, 10));
    const rCupPos = L.rTable - L.bolsterW * 0.56;
    const diagAngles = [Math.PI * 0.25, Math.PI * 0.75, -Math.PI * 0.75, -Math.PI * 0.25];
    for (let i = 0; i < diagAngles.length; i++) {
        const a = diagAngles[i];
        const cx = Math.sin(a) * rCupPos;
        const cz = Math.cos(a) * rCupPos;
        const cup = markNamedPart(makeMesh(`table_cup_holder_${i + 1}`, cupGeo, matBrass));
        cup.position.set(cx, L.tableH - 0.044 * S, cz);
        topGroup.add(cup);
        addSocket(`cup_slot_${i + 1}`, animGroup, [cx, L.tableH + 0.008 * S, cz], [0, 0, 0], {
            accepts: ['prop_small', 'pickup']
        });
    }
    cupGeo.dispose();

    // 4. Octagonal Sub-Table Apron, Rear/Side Wainscoting & Brass Club Plaque
    const apronGeo = makeBeveledExtrude(makeOctPts(L.rApron), L.apronH, 0.008 * S, {
        axis: 'y', cornerRadius: 0.032 * S, cornerSegments: 2, bevelSegments: 1
    });
    const apronMesh = markNamedPart(makeMesh('table_apron_core', apronGeo, matWoodDark));
    apronMesh.position.set(0, L.apronY, 0);
    topGroup.add(apronMesh);

    const apronFaceW = 2 * L.rApron * Math.tan(Math.PI / 8) * 0.78;
    const panelGeo = makeRecessedPanel(apronFaceW, L.apronH * 0.74, 0.024 * S, 0.016 * S, 0.012 * S, 0.004 * S, { upAxis: '+z' });
    const panelAngles = [Math.PI, Math.PI * 0.5, -Math.PI * 0.5, Math.PI * 0.75, -Math.PI * 0.75, Math.PI * 0.25, -Math.PI * 0.25];
    let rearPanelMesh = null;
    for (let i = 0; i < panelAngles.length; i++) {
        const ang = panelAngles[i];
        const pMesh = makeMesh(`table_apron_panel_${i}`, panelGeo, matWood);
        pMesh.position.set(Math.sin(ang) * (L.rApron + 0.004 * S), L.apronY, Math.cos(ang) * (L.rApron + 0.004 * S));
        pMesh.rotation.y = ang;
        topGroup.add(pMesh);
        if (i === 0) rearPanelMesh = pMesh;
    }
    panelGeo.dispose();

    // Rear Brass Nameplate mounted strictly in front of rear wainscoting (-Z face)
    if (rearPanelMesh) {
        const plaqueFrame = markNamedPart(makeMesh(
            'table_rear_plaque',
            bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.056 * S, 0.012 * S, 0.004 * S, 1, 2.5)),
            matBrass
        ));
        mountOnBounds(plaqueFrame, rearPanelMesh, '-z', 0.002 * S, [0, 0, 0], topGroup);
        mountSurfaceDecal('table_rear_plaque_decal', plaqueFrame, matPlaqueDecal, [0.16 * S, 0.044 * S], {
            face: '-z', surfaceOffset: 0.0045, parent: topGroup
        });
    }

    // 5. Front Dealer Chip & Card Drawer (Prismatic Slide Rig)
    const bayMesh = markNamedPart(makeMesh(
        'drawer_housing_bay',
        makeRecessedPanel(L.drawerW + 0.044 * S, L.drawerH + 0.036 * S, 0.032 * S, 0.018 * S, 0.022 * S, 0.005 * S, { upAxis: '+z' }),
        matWood
    ));
    bayMesh.position.set(0, L.apronY, L.rApron + 0.006 * S);
    topGroup.add(bayMesh);

    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_dealer_pivot', animGroup, [0, L.apronY, L.rApron + 0.010 * S], {
        role: 'drawer_slide',
        kind: 'prismatic_slide',
        axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] },
        defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

    const drawerBox = markNamedPart(makeMesh(
        'dealer_drawer_box',
        makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.016 * S, L.drawerH * 0.78, 0.005 * S, { upAxis: '+y' }),
        matWood
    ));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);

    const drawerFront = markNamedPart(makeMesh(
        'dealer_drawer_front',
        bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.022 * S, L.drawerH + 0.014 * S, 0.022 * S, 0.007 * S, 2, 2.5)),
        matWood
    ));
    drawerFront.position.set(0, 0, 0.010 * S);

    const drawerEscutcheon = makeMesh(
        'dealer_drawer_escutcheon',
        bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.036 * S, 0.008 * S, 0.003 * S, 1, 2.5)),
        matBrass
    );
    drawerEscutcheon.position.set(0, 0, 0.022 * S);

    const drawerPull = makeMesh(
        'dealer_drawer_pull',
        bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.018 * S, 0.024 * S, 0.006 * S, 1, 2.5)),
        matBrass
    );
    drawerPull.position.set(0, 0, 0.034 * S);
    drawerOff.add(drawerBox, drawerFront, drawerEscutcheon, drawerPull);

    // Interior Chip Tray Dividers & Stored Chips inside Drawer
    const divGeo = makeRoundedBox(0.010 * S, L.drawerH * 0.58, L.drawerD - 0.044 * S, 0.003 * S, 1, 2.4);
    for (const dx of [-L.drawerW * 0.18, L.drawerW * 0.18]) {
        const div = makeMesh(`drawer_divider_${dx > 0 ? 'l' : 'r'}`, divGeo, matWoodDark);
        div.position.set(dx, -0.006 * S, -L.drawerD * 0.5);
        drawerOff.add(div);
    }
    divGeo.dispose();

    const trayChipGeo = makeLatheProfile([
        [0, 0], [L.rChip, 0], [L.rChip, 0.042 * S], [0, 0.042 * S]
    ], lodSeg(12, 8));
    const trayChipMats = [matChipA, matChipB, matIvory];
    for (let i = 0; i < 3; i++) {
        const cx = (i - 1) * L.drawerW * 0.30;
        const cStack = makeMesh(`drawer_chip_roll_${i}`, trayChipGeo, trayChipMats[i]);
        cStack.rotation.x = Math.PI * 0.5;
        cStack.position.set(cx, -0.012 * S, -L.drawerD * 0.5 - 0.02 * S);
        drawerOff.add(cStack);
    }
    trayChipGeo.dispose();

    // 6. Sculpted Turned Central Pedestal, 4 Splayed Sabre Legs & Diagonal Struts
    const pedH = L.pedestalTopY - L.pedestalBaseY + 0.04 * S;
    const pedGeo = makeLatheProfile([
        [0, 0],
        [L.rPedestal * 1.45, 0],
        [L.rPedestal * 1.40, pedH * 0.10],
        [L.rPedestal * 0.96, pedH * 0.24],
        [L.rPedestal * 1.32, pedH * 0.48],
        [L.rPedestal * 0.88, pedH * 0.72],
        [L.rPedestal * 1.28, pedH * 0.90],
        [L.rPedestal * 1.50, pedH],
        [0, pedH]
    ], lodSeg(16, 12));
    const pedestal = markNamedPart(makeMesh('table_center_pedestal', pedGeo, matWood));
    pedestal.position.set(0, L.pedestalBaseY - 0.015 * S, 0);
    baseGroup.add(pedestal);

    const collarGeo = makeLatheProfile([
        [0, 0], [L.rPedestal * 1.38, 0], [L.rPedestal * 1.44, 0.016 * S],
        [L.rPedestal * 1.38, 0.032 * S], [0, 0.032 * S]
    ], lodSeg(16, 12));
    for (const cy of [L.pedestalBaseY + 0.03 * S, L.pedestalTopY - 0.04 * S]) {
        const col = makeMesh(`pedestal_brass_collar_${cy > 0.3 ? 'top' : 'bot'}`, collarGeo, matBrass);
        col.position.set(0, cy, 0);
        baseGroup.add(col);
    }
    collarGeo.dispose();

    const hubBox = markNamedPart(makeMesh(
        'table_base_hub',
        makeRoundedBox(0.26 * S, 0.10 * S, 0.26 * S, 0.022 * S, 2, 2.3),
        matWoodDark
    ));
    hubBox.position.set(0, L.pedestalBaseY, 0);
    baseGroup.add(hubBox);

    const legPts = [
        [0.04 * S, L.pedestalBaseY + 0.045 * S],
        [L.legSpan * 0.56, L.pedestalBaseY * 0.88],
        [L.legSpan, 0.048 * S],
        [L.legSpan, 0.014 * S],
        [L.legSpan * 0.52, L.pedestalBaseY * 0.36],
        [0.04 * S, L.pedestalBaseY - 0.042 * S]
    ];
    const sabreLegGeo = makeBeveledExtrude(legPts, 0.068 * S, 0.010 * S, {
        axis: 'z', cornerRadius: 0.018 * S, cornerSegments: 2, bevelSegments: 2
    });
    const footGeo = makeLatheProfile([
        [0, 0], [0.034 * S, 0], [0.038 * S, 0.026 * S], [0.028 * S, 0.052 * S], [0, 0.052 * S]
    ], lodSeg(12, 8));

    const legAngles = [Math.PI * 0.25, Math.PI * 0.75, -Math.PI * 0.75, -Math.PI * 0.25];
    for (let i = 0; i < 4; i++) {
        const ang = legAngles[i];
        const leg = markNamedPart(makeMesh(`table_sabre_leg_${i + 1}`, sabreLegGeo, matWood));
        leg.rotation.y = ang;
        baseGroup.add(leg);

        const fx = Math.cos(ang) * L.legSpan;
        const fz = -Math.sin(ang) * L.legSpan;
        const foot = makeMesh(`table_brass_foot_${i + 1}`, footGeo, matBrass);
        foot.position.set(fx, 0, fz);
        baseGroup.add(foot);

        makeStrutBetween(
            `table_knee_brace_${i + 1}`,
            [Math.cos(ang) * (L.rPedestal * 0.95), L.pedestalBaseY + 0.14 * S, -Math.sin(ang) * (L.rPedestal * 0.95)],
            [Math.cos(ang) * (L.rApron * 0.72), L.apronY - 0.02 * S, -Math.sin(ang) * (L.rApron * 0.72)],
            [0.018 * S, 0.016 * S],
            matIron,
            { parent: baseGroup, embed: 0.020 * S }
        );
    }
    sabreLegGeo.dispose();
    footGeo.dispose();

    // 7. Optional Tabletop Game Props (Cards, Chip Stacks, Dealer Button & Tumbler Glass)
    if (hasGameProps) {
        const propsGroup = makeGroup('table_game_props');
        topGroup.add(propsGroup);

        // Central Draw Deck with Card-Back Decal
        const deckW = 0.064 * S, deckH = 0.026 * S, deckD = 0.090 * S;
        const cardDeck = markNamedPart(makeMesh('card_draw_deck', makeRoundedBox(deckW, deckH, deckD, 0.004 * S, 1, 2.5), matIvory));
        cardDeck.position.set(-0.08 * S, L.feltTopY + deckH * 0.5, -0.05 * S);
        cardDeck.rotation.y = 0.18 + (rand() - 0.5) * 0.06;
        propsGroup.add(cardDeck);
        mountSurfaceDecal('card_deck_top_decal', cardDeck, matCardBackDecal, [deckW * 0.92, deckD * 0.92], {
            face: '+y', surfaceOffset: 0.0045, parent: propsGroup
        });

        // Dealer Button (Macro Asymmetry)
        const dealerGeo = makeLatheProfile([
            [0, 0], [L.rDealer, 0], [L.rDealer, 0.011 * S], [L.rDealer * 0.88, 0.014 * S], [0, 0.014 * S]
        ], lodSeg(14, 10));
        const dealerBtn = markNamedPart(makeMesh('dealer_button', dealerGeo, matIvory));
        dealerBtn.position.set(0.14 * S, L.feltTopY, 0.12 * S);
        const dealerRim = makeMesh('dealer_button_rim', makeLatheProfile([
            [0, 0], [L.rDealer * 1.04, 0], [L.rDealer * 1.04, 0.008 * S], [0, 0.008 * S]
        ], lodSeg(14, 10)), matBrass);
        dealerRim.position.set(0.14 * S, L.feltTopY + 0.002 * S, 0.12 * S);
        propsGroup.add(dealerBtn, dealerRim);
        dealerGeo.dispose();

        // Central Pot Chip Stacks
        const potChips = [
            { x: 0.05 * S, z: -0.04 * S, h: 0.036 * S, mat: matChipA },
            { x: 0.098 * S, z: -0.01 * S, h: 0.028 * S, mat: matChipB },
            { x: 0.03 * S, z: 0.025 * S, h: 0.022 * S, mat: matBrass },
            { x: -0.015 * S, z: 0.048 * S, h: 0.018 * S, mat: matChipA }
        ];
        for (let i = 0; i < potChips.length; i++) {
            const pc = potChips[i];
            const cGeo = makeLatheProfile([
                [0, 0], [L.rChip, 0], [L.rChip, pc.h], [L.rChip * 0.92, pc.h + 0.002 * S], [0, pc.h + 0.002 * S]
            ], lodSeg(12, 8));
            const stack = makeMesh(`pot_chip_stack_${i}`, cGeo, pc.mat);
            stack.position.set(pc.x, L.feltTopY, pc.z);
            propsGroup.add(stack);
        }

        // 4 Player Stations (2 Fanned Cards + Small Chip Stack each)
        const cardGeo = makeRoundedBox(0.062 * S, 0.003 * S, 0.088 * S, 0.0015 * S, 1, 2.5);
        const pChipGeo = makeLatheProfile([
            [0, 0], [L.rChip, 0], [L.rChip, 0.024 * S], [0, 0.024 * S]
        ], lodSeg(12, 8));
        const rPlayer = L.rFelt * 0.68;
        const seatAngles = [0, Math.PI * 0.5, Math.PI, -Math.PI * 0.5];
        for (let s = 0; s < 4; s++) {
            const ang = seatAngles[s];
            const px = Math.sin(ang) * rPlayer;
            const pz = Math.cos(ang) * rPlayer;

            const c1 = makeMesh(`player_${s + 1}_card_a`, cardGeo, matIvory);
            c1.position.set(px - Math.cos(ang) * 0.024 * S, L.feltTopY + 0.004 * S, pz + Math.sin(ang) * 0.024 * S);
            c1.rotation.y = ang - 0.14 + (rand() - 0.5) * 0.05;

            const c2 = makeMesh(`player_${s + 1}_card_b`, cardGeo, matIvory);
            c2.position.set(px + Math.cos(ang) * 0.022 * S, L.feltTopY + 0.008 * S, pz - Math.sin(ang) * 0.022 * S);
            c2.rotation.y = ang + 0.18 + (rand() - 0.5) * 0.05;

            const pStack = makeMesh(`player_${s + 1}_chips`, pChipGeo, s % 2 === 0 ? matChipB : matChipA);
            pStack.position.set(px + Math.cos(ang) * 0.11 * S, L.feltTopY, pz - Math.sin(ang) * 0.11 * S);

            propsGroup.add(c1, c2, pStack);
        }
        cardGeo.dispose();
        pChipGeo.dispose();

        // Cozy Storytelling Accent: Crystal Tumbler in Front-Left Cup Holder
        const gx = Math.sin(diagAngles[0]) * rCupPos;
        const gz = Math.cos(diagAngles[0]) * rCupPos;
        const glassGeo = makeLatheProfile([
            [0, 0], [0.027 * S, 0], [0.032 * S, 0.088 * S],
            [0.028 * S, 0.088 * S], [0.023 * S, 0.012 * S], [0, 0.012 * S]
        ], lodSeg(14, 10));
        const drinkGeo = makeLatheProfile([
            [0, 0], [0.022 * S, 0], [0.025 * S, 0.042 * S], [0, 0.042 * S]
        ], lodSeg(12, 8));
        const tumbler = markNamedPart(makeMesh('table_crystal_tumbler', glassGeo, matGlass, false));
        tumbler.position.set(gx, L.tableH - 0.034 * S, gz);
        const drink = makeMesh('table_amber_drink', drinkGeo, matDrink, false);
        drink.position.set(gx, L.tableH - 0.022 * S, gz);
        propsGroup.add(drink, tumbler);
    }

    addSocket('tabletop_center', animGroup, [0, L.feltTopY, 0], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });
    addSocket('interior_socket', drawerOff, [0, -0.015 * S, -L.drawerD * 0.45], [0, 0, 0], {
        accepts: ['pickup', 'prop_small']
    });

    addAutoCollider(topGroup, { name: 'col_table_top', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(baseGroup, { name: 'col_table_base', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}