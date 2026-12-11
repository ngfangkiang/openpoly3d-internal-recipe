// Asset: blackjack_felt_table | Pack: interior | OpenPoly3D V1.0 Recipe
// Semi-circular casino blackjack felt table with padded vinyl rail, hinged chip-bank cover, and slide-out drop drawer.

export const meta = {
    id: 'blackjack_felt_table',
    name: 'Blackjack Felt Table',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['gaming_table', 'openable_drawer', 'hinged_chip_cover', 'surface_placement'],
    sceneTags: ['blackjack', 'casino', 'table', 'felt', 'furniture', 'lounge', 'interior', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'emerald_mahogany', options: ['emerald_mahogany', 'crimson_walnut', 'royal_obsidian'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.68, min: 1.44, max: 1.92, step: 0.12 },
        hasDealerKit: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Classic Emerald Table', values: { colorway: 'emerald_mahogany', accentColor: '', widthSpan: 1.68, hasDealerKit: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Lounge Table', values: { colorway: 'crimson_walnut', accentColor: '', widthSpan: 1.44, hasDealerKit: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'High-Roller Open Table', values: { colorway: 'royal_obsidian', accentColor: '', widthSpan: 1.92, hasDealerKit: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'VIP Midnight Salon', values: { colorway: 'emerald_mahogany', accentColor: '#FF9E2C', widthSpan: 1.80, hasDealerKit: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Clean Crimson Felt', values: { colorway: 'crimson_walnut', accentColor: '#00E5FF', widthSpan: 1.56, hasDealerKit: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['casino_bar_stool', 'roulette_wheel_table', 'poker_chip_carousel', 'lounge_pendant_lamp'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, lodSeg,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeStrutBetween, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, inferSpatialPropRoleProfile, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['emerald_mahogany', 'crimson_walnut', 'royal_obsidian'], 'emerald_mahogany');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.44, 1.92, 1.68);
    const hasDealerKit = options.hasDealerKit !== undefined ? Boolean(options.hasDealerKit) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasDealerKit, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        emerald_mahogany: {
            felt: '#1F6B46', feltLine: '#E6C275', wood: '#6B3824', leather: '#2A2220',
            brass: '#D4A24C', darkMetal: '#333842', glow: '#FF9E2C',
            chipA: '#C93B4B', chipB: '#2F6FD6', chipC: '#242830', chipD: '#FFF4DE'
        },
        crimson_walnut: {
            felt: '#7E222E', feltLine: '#F0CF82', wood: '#5A3A22', leather: '#33241D',
            brass: '#D8AB58', darkMetal: '#2F343D', glow: '#FFAE42',
            chipA: '#2F6FD6', chipB: '#3B8C5A', chipC: '#242830', chipD: '#FFF4DE'
        },
        royal_obsidian: {
            felt: '#1F4378', feltLine: '#DCE6F5', wood: '#2B303A', leather: '#1E222A',
            brass: '#C4CED9', darkMetal: '#20242C', glow: '#00E5FF',
            chipA: '#C93B4B', chipB: '#D4A24C', chipC: '#3B8C5A', chipD: '#FFF4DE'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.emerald_mahogany;
    const glowHex = resolveHex(accentColor, pal.glow);

    const tableW = widthSpan * S;
    const tableD = (0.94 + (widthSpan - 1.44) * 0.24) * S;
    const backZ = -tableD * 0.42;
    const straightLen = 0.16 * S;
    const arcOriginZ = backZ + straightLen;
    const arcDepth = tableD - straightLen;
    const tableH = 0.82 * S;
    const deckThick = 0.064 * S;
    const apronH = 0.135 * S;
    const pedH = tableH - deckThick - apronH + 0.025 * S;

    const L = strictLayout({
        S,
        tableW,
        halfW: tableW * 0.5,
        tableD,
        tableH,
        backZ,
        frontZ: backZ + tableD,
        straightLen,
        arcOriginZ,
        arcDepth,
        deckThick,
        apronH,
        pedH,
        pedX: tableW * 0.26,
        pedZ: backZ + tableD * 0.42,
        rRail: 0.056 * S,
        trayW: 0.46 * S,
        trayD: 0.20 * S,
        trayH: 0.044 * S,
        trayZ: backZ + 0.145 * S,
        drawerW: 0.42 * S,
        drawerH: 0.105 * S,
        drawerD: 0.34 * S,
        drawerStroke: 0.22 * S,
        smoothness: clamp(roleProfile.smoothness, 2.2, 2.6, 2.45)
    });

    const matWood = makeMat('mat_bj_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.70, metalness: 0.03, weathering: 'subtle'
    });
    const matFelt = makeMat('mat_bj_felt', 'cloth_accent', {
        color: pal.felt, roughness: 0.90, metalness: 0.01, microKind: 'cloth_fold'
    });
    const matLeather = makeMat('mat_bj_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.60, metalness: 0.03, microKind: 'leather'
    });
    const matBrass = makeMat('mat_bj_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matDarkMetal = makeMat('mat_bj_dark_metal', 'metal_hardware', {
        color: pal.darkMetal, roughness: 0.38, metalness: 0.48, hdrMetalness: 0.82
    });
    const matAcrylic = makeMat('mat_bj_acrylic', 'glass_clear', {
        color: '#D8ECF8', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.40, side: THREE.FrontSide, depthWrite: false
    });
    const matChipA = makeMat('mat_bj_chip_a', 'primary_surface', { color: pal.chipA, roughness: 0.42, metalness: 0.04 });
    const matChipB = makeMat('mat_bj_chip_b', 'primary_surface', { color: pal.chipB, roughness: 0.42, metalness: 0.04 });
    const matChipC = makeMat('mat_bj_chip_c', 'primary_surface', { color: pal.chipC, roughness: 0.42, metalness: 0.04 });
    const matCard = makeMat('mat_bj_card', 'primary_surface', { color: pal.chipD, roughness: 0.46, metalness: 0.02 });
    const matCash = makeMat('mat_bj_cash', 'cloth_accent', { color: '#588B5E', roughness: 0.84, metalness: 0.01 });
    const matGlow = makeMat('mat_bj_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matFeltDecal = makeCanvasDecal('decal_bj_felt_layout', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const arcCy = h * 0.18;
        const rxOuter = w * 0.42;
        const ryOuter = h * 0.66;
        const rxInner = w * 0.29;
        const ryInner = h * 0.45;

        ctx.strokeStyle = pal.feltLine;
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.ellipse(cx, arcCy, rxOuter, ryOuter, 0, 0.14 * Math.PI, 0.86 * Math.PI);
        ctx.stroke();

        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.ellipse(cx, arcCy, rxInner, ryInner, 0, 0.16 * Math.PI, 0.84 * Math.PI);
        ctx.stroke();

        ctx.fillStyle = pal.feltLine;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = 'bold 24px Georgia, serif';
        ctx.fillText('BLACKJACK PAYS 3 TO 2', cx, h * 0.36, w * 0.56);
        ctx.font = 'bold 16px sans-serif';
        ctx.fillText('DEALER MUST STAND ON 17', cx, h * 0.44, w * 0.48);
        ctx.font = 'bold 18px Georgia, serif';
        ctx.fillText('INSURANCE PAYS 2 TO 1', cx, h * 0.55, w * 0.52);

        const suits = ['♠', '♥', '♦', '♣', '★'];
        for (let i = 0; i < 5; i++) {
            const ang = (0.20 + i * 0.15) * Math.PI;
            const bx = cx + Math.cos(ang) * (w * 0.36);
            const by = arcCy + Math.sin(ang) * (h * 0.56);
            ctx.lineWidth = 4;
            ctx.strokeStyle = pal.feltLine;
            ctx.beginPath();
            ctx.arc(bx, by, 24, 0, Math.PI * 2);
            ctx.stroke();
            ctx.lineWidth = 1.5;
            ctx.beginPath();
            ctx.arc(bx, by, 18, 0, Math.PI * 2);
            ctx.stroke();
            ctx.font = 'bold 18px serif';
            ctx.fillText(suits[i], bx, by + 1, 24);
        }
    }, { width: 512, height: 512, roughness: 0.88, metalness: 0.02, alphaTest: 0.15 });

    const matLimitDecal = makeCanvasDecal('decal_bj_limit_sign', (ctx, w, h) => {
        ctx.fillStyle = '#181A20';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 10;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = pal.feltLine;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = 'bold 34px Georgia, serif';
        ctx.fillText('BLACKJACK', w * 0.5, h * 0.28, w * 0.82);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 28px sans-serif';
        ctx.fillText('MIN $25', w * 0.5, h * 0.56, w * 0.80);
        ctx.fillText('MAX $500', w * 0.5, h * 0.78, w * 0.80);
    }, { width: 256, height: 256, roughness: 0.32, metalness: 0.05, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.emerald_mahogany;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bj_felt) matByName.mat_bj_felt.color.set(p.felt);
        if (matByName.mat_bj_wood) matByName.mat_bj_wood.color.set(p.wood);
        if (matByName.mat_bj_leather) matByName.mat_bj_leather.color.set(p.leather);
        if (matByName.mat_bj_brass) matByName.mat_bj_brass.color.set(p.brass);
        if (matByName.mat_bj_dark_metal) matByName.mat_bj_dark_metal.color.set(p.darkMetal);
        if (matByName.mat_bj_chip_a) matByName.mat_bj_chip_a.color.set(p.chipA);
        if (matByName.mat_bj_chip_b) matByName.mat_bj_chip_b.color.set(p.chipB);
        if (matByName.mat_bj_chip_c) matByName.mat_bj_chip_c.color.set(p.chipC);
        if (matByName.mat_bj_glow) {
            matByName.mat_bj_glow.color.set(g);
            setDayEmissive(matByName.mat_bj_glow, g, 0.20);
            setNightEmissive(matByName.mat_bj_glow, g, 1.45);
        }
    });

    const buildDShapePoints = (rx, backPosZ, originZ, rz, arcSegs) => {
        const pts = [];
        pts.push([-rx, -backPosZ]);
        pts.push([rx, -backPosZ]);
        for (let i = 0; i <= arcSegs; i++) {
            const theta = (i / arcSegs) * Math.PI;
            const x = Math.cos(theta) * rx;
            const z = originZ + Math.sin(theta) * rz;
            pts.push([x, -z]);
        }
        return pts;
    };

    const arcSegs = lodSeg(24, 14);
    const deckPts = buildDShapePoints(L.halfW - 0.01 * S, L.backZ, L.arcOriginZ, L.arcDepth - 0.01 * S, arcSegs);
    const deckGeo = makeBeveledExtrude(deckPts, L.deckThick, 0.012 * S, { axis: 'y', bevelSegments: 2 });
    const deckMesh = markNamedPart(makeMesh('table_wood_deck', deckGeo, matWood));
    deckMesh.position.set(0, L.tableH - L.deckThick * 0.5 - 0.012 * S, 0);
    animGroup.add(deckMesh);

    const feltInset = L.rRail * 1.45;
    const feltRx = L.halfW - feltInset;
    const feltRz = L.arcDepth - feltInset;
    const feltPts = buildDShapePoints(feltRx, L.backZ + 0.024 * S, L.arcOriginZ, feltRz, arcSegs);
    const feltGeo = makeBeveledExtrude(feltPts, 0.022 * S, 0.005 * S, { axis: 'y', bevelSegments: 2 });
    const feltMesh = markNamedPart(makeMesh('table_felt_surface', feltGeo, matFelt));
    feltMesh.position.set(0, L.tableH - 0.011 * S, 0);
    animGroup.add(feltMesh);

    mountSurfaceDecal('decal_blackjack_felt', feltMesh, matFeltDecal, [feltRx * 1.82, (feltRz + L.straightLen) * 0.88], {
        face: '+y', surfaceOffset: 0.0045, conformToSurface: 'auto', offsetUV: [0, -0.02 * S]
    });

    const railPts = [];
    const ledPts = [];
    const pipingPts = [];
    const railRx = L.halfW - L.rRail * 0.52;
    const railRz = L.arcDepth - L.rRail * 0.52;
    const railY = L.tableH + L.rRail * 0.36;
    const railSegs = lodSeg(26, 16);
    railPts.push([railRx, railY, L.backZ + 0.02 * S]);
    ledPts.push([railRx + 0.006 * S, L.tableH - 0.020 * S, L.backZ + 0.03 * S]);
    pipingPts.push([railRx - L.rRail * 0.82, L.tableH + 0.006 * S, L.backZ + 0.025 * S]);
    for (let i = 0; i <= railSegs; i++) {
        const th = (i / railSegs) * Math.PI;
        const cx = Math.cos(th);
        const sz = Math.sin(th);
        railPts.push([cx * railRx, railY, L.arcOriginZ + sz * railRz]);
        ledPts.push([cx * (railRx + 0.008 * S), L.tableH - 0.020 * S, L.arcOriginZ + sz * (railRz + 0.008 * S)]);
        pipingPts.push([cx * (railRx - L.rRail * 0.82), L.tableH + 0.006 * S, L.arcOriginZ + sz * (railRz - L.rRail * 0.82)]);
    }
    railPts.push([-railRx, railY, L.backZ + 0.02 * S]);
    ledPts.push([-(railRx + 0.006 * S), L.tableH - 0.020 * S, L.backZ + 0.03 * S]);
    pipingPts.push([-(railRx - L.rRail * 0.82), L.tableH + 0.006 * S, L.backZ + 0.025 * S]);

    const paddedRail = markNamedPart(makeMesh('table_padded_armrest', makeTaperedTube(railPts, L.rRail, lodSeg(32, 20), lodSeg(12, 8), {
        profile: 'round', aspect: 0.78, normalHint: [0, 1, 0], capEnds: true
    }), matLeather));
    const brassPiping = makeMesh('table_brass_piping', makeTaperedTube(pipingPts, 0.009 * S, lodSeg(28, 16), 8, { capEnds: true }), matBrass);
    const ledStrip = makeMesh('table_night_led_strip', makeTaperedTube(ledPts, 0.007 * S, lodSeg(28, 16), 6, { capEnds: true }), matGlow, false);
    animGroup.add(paddedRail, brassPiping, ledStrip);

    const railCapGeo = makeLatheProfile([
        [0, 0], [L.rRail * 0.84, 0], [L.rRail * 0.88, 0.012 * S], [L.rRail * 0.64, 0.026 * S], [0, 0.026 * S]
    ], 12);
    for (const sgn of [-1, 1]) {
        const cap = makeMesh(`rail_endcap_${sgn > 0 ? 'l' : 'r'}`, railCapGeo, matBrass);
        cap.position.set(sgn * railRx, railY, L.backZ + 0.02 * S);
        cap.rotation.x = -Math.PI * 0.5;
        animGroup.add(cap);
    }
    railCapGeo.dispose();

    const cupRimGeo = makeLatheProfile([
        [0.034 * S, 0], [0.038 * S, 0], [0.044 * S, 0.018 * S], [0.052 * S, 0.022 * S],
        [0.052 * S, 0.028 * S], [0.036 * S, 0.028 * S], [0.032 * S, 0.006 * S], [0, 0.006 * S]
    ], 12);
    for (let i = 0; i < 5; i++) {
        const ang = (0.16 + i * 0.17) * Math.PI;
        const chX = Math.cos(ang) * (L.halfW - 0.056 * S);
        const chZ = L.arcOriginZ + Math.sin(ang) * (L.arcDepth - 0.056 * S);
        const cup = makeMesh(`cup_holder_${i + 1}`, cupRimGeo, matBrass);
        cup.position.set(chX, L.tableH + L.rRail * 0.55, chZ);
        animGroup.add(cup);
    }
    cupRimGeo.dispose();

    const apronPts = buildDShapePoints(L.halfW - 0.12 * S, L.backZ + 0.04 * S, L.arcOriginZ, L.arcDepth - 0.12 * S, arcSegs);
    const apronMesh = markNamedPart(makeMesh('table_apron_skirt', makeBeveledExtrude(apronPts, L.apronH, 0.008 * S, { axis: 'y', bevelSegments: 2 }), matWood));
    const apronY = L.tableH - L.deckThick - L.apronH * 0.5;
    apronMesh.position.set(0, apronY, 0);
    animGroup.add(apronMesh);

    const dealerBackPanel = markNamedPart(makeMesh('dealer_back_wainscot', makeRecessedPanel(L.tableW * 0.78, L.apronH * 0.86, 0.032 * S, 0.022 * S, 0.014 * S, 0.005 * S), matWood));
    dealerBackPanel.rotation.y = Math.PI;
    dealerBackPanel.position.set(0, apronY, L.backZ + 0.046 * S);
    animGroup.add(dealerBackPanel);

    const pedGroup = makeGroup('pedestal_base_assembly');
    const pedGeo = makeLatheProfile([
        [0, 0], [0.165 * S, 0], [0.165 * S, 0.035 * S], [0.135 * S, 0.068 * S],
        [0.095 * S, 0.14 * S], [0.072 * S, L.pedH * 0.45], [0.098 * S, L.pedH * 0.56],
        [0.070 * S, L.pedH * 0.68], [0.115 * S, L.pedH * 0.88], [0.155 * S, L.pedH], [0, L.pedH]
    ], lodSeg(16, 12));
    const collarGeo = makeLatheProfile([
        [0.088 * S, 0], [0.108 * S, 0.012 * S], [0.108 * S, 0.026 * S], [0.088 * S, 0.038 * S]
    ], lodSeg(16, 12));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * L.pedX;
        const pad = markNamedPart(makeMesh(`pedestal_plinth_${tag}`, makeRoundedBox(0.38 * S, 0.034 * S, 0.44 * S, 0.012 * S, 2, L.smoothness), matDarkMetal));
        pad.position.set(px, 0.017 * S, L.pedZ);
        const col = markNamedPart(makeMesh(`pedestal_column_${tag}`, pedGeo, matWood));
        col.position.set(px, 0.024 * S, L.pedZ);
        const brassRing = makeMesh(`pedestal_collar_${tag}`, collarGeo, matBrass);
        brassRing.position.set(px, 0.024 * S + L.pedH * 0.53, L.pedZ);
        pedGroup.add(pad, col, brassRing);
    }
    pedGeo.dispose();
    collarGeo.dispose();

    const trestleBeam = markNamedPart(makeMesh('pedestal_trestle_beam', makeRoundedBox(L.pedX * 2.0 + 0.12 * S, 0.065 * S, 0.14 * S, 0.014 * S, 2, L.smoothness), matWood));
    trestleBeam.position.set(0, 0.11 * S, L.pedZ);
    const upperCrossBeam = makeMesh('pedestal_upper_beam', makeRoundedBox(L.pedX * 2.0 + 0.16 * S, 0.075 * S, 0.16 * S, 0.014 * S, 2, L.smoothness), matWood);
    upperCrossBeam.position.set(0, L.pedH - 0.02 * S, L.pedZ);
    pedGroup.add(trestleBeam, upperCrossBeam);

    const footPts = [];
    const footRx = L.halfW - 0.16 * S;
    const footRz = L.arcDepth - 0.16 * S;
    const footY = 0.175 * S;
    const footSegs = lodSeg(18, 12);
    for (let i = 0; i <= footSegs; i++) {
        const th = (0.10 + (i / footSegs) * 0.80) * Math.PI;
        footPts.push([Math.cos(th) * footRx, footY, L.arcOriginZ + Math.sin(th) * footRz]);
    }
    const footRail = markNamedPart(makeMesh('player_brass_footrail', makeTaperedTube(footPts, 0.018 * S, lodSeg(24, 14), 10, { capEnds: true }), matBrass));
    pedGroup.add(footRail);

    const postAngles = [0.16, 0.38, 0.62, 0.84];
    const footBaseGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.032 * S, 0.018 * S], [0.020 * S, 0.026 * S], [0, 0.026 * S]], 10);
    for (let i = 0; i < postAngles.length; i++) {
        const th = postAngles[i] * Math.PI;
        const fx = Math.cos(th) * footRx;
        const fz = L.arcOriginZ + Math.sin(th) * footRz;
        const anchorX = fx > 0 ? L.pedX : -L.pedX;
        makeStrutBetween(`footrail_post_${i + 1}`, [fx, 0.012 * S, fz], [fx, footY, fz], 0.013 * S, matBrass, { parent: pedGroup, embed: 0.01 * S });
        makeStrutBetween(`footrail_brace_${i + 1}`, [anchorX, 0.11 * S, L.pedZ], [fx, footY - 0.01 * S, fz], 0.012 * S, matDarkMetal, { parent: pedGroup, embed: 0.015 * S });
        const fBase = makeMesh(`footrail_shoe_${i + 1}`, footBaseGeo, matDarkMetal);
        fBase.position.set(fx, 0, fz);
        pedGroup.add(fBase);
    }
    footBaseGeo.dispose();
    animGroup.add(pedGroup);

    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_drop_pivot', animGroup, [0, apronY, L.backZ + 0.032 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-L.drawerStroke, 0] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_drop_offset', { pos: [0, 0, -openAmount * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh('dealer_drawer_box', makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.020 * S, L.drawerH * 0.76, 0.005 * S, { upAxis: '+y' }), matWood));
    drawerBox.position.set(0, 0, L.drawerD * 0.5);
    const drawerFront = makeMesh('dealer_drawer_front', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.016 * S, L.drawerH + 0.012 * S, 0.024 * S, 0.007 * S, 2, L.smoothness)), matWood);
    drawerFront.position.set(0, 0, -0.006 * S);
    const drawerPull = makeMesh('dealer_drawer_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.020 * S, 0.022 * S, 0.005 * S, 1, 2.5)), matBrass);
    drawerPull.position.set(0, 0, -0.024 * S);
    const cashBundle = makeMesh('dealer_drawer_cash', makeRoundedBox(0.16 * S, 0.036 * S, 0.08 * S, 0.006 * S, 1, 2.5), matCash);
    cashBundle.position.set(-0.06 * S, -0.014 * S, L.drawerD * 0.42);
    cashBundle.rotation.y = 0.08;
    const cashBand = makeMesh('dealer_drawer_cash_band', makeRoundedBox(0.028 * S, 0.040 * S, 0.086 * S, 0.004 * S, 1, 2.5), matBrass);
    cashBand.position.copy(cashBundle.position);
    cashBand.rotation.copy(cashBundle.rotation);
    drawerOff.add(drawerBox, drawerFront, drawerPull, cashBundle, cashBand);

    const trayBox = markNamedPart(makeMesh('dealer_chip_tray', makeRecessedPanel(L.trayW, L.trayH, L.trayD, 0.020 * S, L.trayH * 0.72, 0.006 * S, { upAxis: '+y' }), matDarkMetal));
    trayBox.position.set(0, L.tableH + L.trayH * 0.34, L.trayZ);
    animGroup.add(trayBox);

    const chipStackGeo = makeLatheProfile([
        [0, 0], [0.021 * S, 0], [0.022 * S, 0.005 * S], [0.021 * S, 0.034 * S], [0, 0.034 * S]
    ], 10);
    const chipMats = [matChipA, matChipB, matChipC, matCard, matChipA, matBrass];
    for (let c = 0; c < 6; c++) {
        const cx = -L.trayW * 0.36 + c * (L.trayW * 0.144);
        for (let r = 0; r < 2; r++) {
            const cz = L.trayZ - 0.036 * S + r * 0.072 * S;
            const stack = makeMesh(`chip_bank_${c + 1}_${r + 1}`, chipStackGeo, chipMats[c]);
            stack.position.set(cx, L.tableH + 0.008 * S, cz);
            animGroup.add(stack);
        }
    }
    chipStackGeo.dispose();

    const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.tableH + L.trayH * 0.78, L.trayZ - L.trayD * 0.46], {
        role: 'lid_hinge', kind: 'rigid_pivot', axes: ['x'],
        limitsDeg: { x: [-95, 0] }, defaultOpenRatio: openAmount
    }));
    const lidOff = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });
    const lidAcrylic = markNamedPart(makeMesh('chip_cover_acrylic', makeRoundedBox(L.trayW - 0.012 * S, 0.048 * S, L.trayD - 0.008 * S, 0.014 * S, 2, 2.35), matAcrylic));
    lidAcrylic.position.set(0, 0.024 * S, L.trayD * 0.46);
    const lidLatch = makeMesh('chip_cover_latch', bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.022 * S, 0.020 * S, 0.005 * S, 1, 2.5)), matBrass);
    lidLatch.position.set(0, 0.012 * S, L.trayD * 0.94);
    lidOff.add(lidAcrylic, lidLatch);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rim = makeMesh(`chip_cover_rim_${tag}`, makeRoundedBox(0.016 * S, 0.052 * S, L.trayD, 0.006 * S, 1, 2.5), matBrass);
        rim.position.set(sgn * (L.trayW * 0.5 - 0.008 * S), 0.024 * S, L.trayD * 0.46);
        const knuckle = makeMesh(`chip_cover_hinge_${tag}`, makeRoundedBox(0.032 * S, 0.018 * S, 0.018 * S, 0.005 * S, 1, 2.5), matBrass);
        knuckle.position.set(sgn * (L.trayW * 0.34), 0, 0);
        lidOff.add(rim, knuckle);
    }

    if (hasDealerKit) {
        const shoeGroup = makeGroup('dealer_card_shoe_group');
        shoeGroup.position.set(-L.halfW * 0.48, L.tableH, L.backZ + 0.19 * S);
        shoeGroup.rotation.y = 0.42;
        const shoeBody = markNamedPart(makeMesh('dealer_card_shoe', makeRoundedBox(0.11 * S, 0.105 * S, 0.28 * S, 0.012 * S, 2, L.smoothness), matDarkMetal));
        shoeBody.position.set(0, 0.052 * S, 0);
        const shoeCover = makeMesh('dealer_shoe_acrylic', makeRoundedBox(0.098 * S, 0.044 * S, 0.24 * S, 0.010 * S, 2, 2.4), matAcrylic);
        shoeCover.position.set(0, 0.092 * S, -0.01 * S);
        const shoeDeck = makeMesh('dealer_shoe_cards', makeRoundedBox(0.082 * S, 0.068 * S, 0.16 * S, 0.005 * S, 1, 2.5), matCard);
        shoeDeck.position.set(0, 0.050 * S, 0.055 * S);
        shoeDeck.rotation.x = 0.22;
        const shoeRoller = makeMesh('dealer_shoe_roller', makeRoundedBox(0.092 * S, 0.018 * S, 0.018 * S, 0.006 * S, 1, 2.5), matBrass);
        shoeRoller.position.set(0, 0.016 * S, 0.145 * S);
        shoeGroup.add(shoeBody, shoeCover, shoeDeck, shoeRoller);
        animGroup.add(shoeGroup);

        const discardGroup = makeGroup('dealer_discard_group');
        discardGroup.position.set(L.halfW * 0.48, L.tableH, L.backZ + 0.18 * S);
        discardGroup.rotation.y = -0.35;
        const discardTray = markNamedPart(makeMesh('dealer_discard_tray', makeRecessedPanel(0.115 * S, 0.125 * S, 0.105 * S, 0.012 * S, 0.085 * S, 0.005 * S, { upAxis: '+z' }), matAcrylic));
        discardTray.position.set(0, 0.062 * S, 0);
        const discardCards = makeMesh('dealer_discard_stack', makeRoundedBox(0.082 * S, 0.054 * S, 0.068 * S, 0.004 * S, 1, 2.5), matChipA);
        discardCards.position.set(0, 0.032 * S, 0);
        discardGroup.add(discardTray, discardCards);
        animGroup.add(discardGroup);

        const signGroup = makeGroup('table_limit_sign_group');
        signGroup.position.set(-L.halfW * 0.68, L.tableH, L.backZ + 0.16 * S);
        signGroup.rotation.y = 0.24;
        const signBase = makeMesh('limit_sign_base', makeRoundedBox(0.11 * S, 0.020 * S, 0.075 * S, 0.006 * S, 2, 2.5), matBrass);
        signBase.position.set(0, 0.010 * S, 0);
        const signFrame = markNamedPart(makeMesh('limit_sign_frame', makeRoundedBox(0.125 * S, 0.135 * S, 0.022 * S, 0.008 * S, 2, 2.5), matBrass));
        signFrame.position.set(0, 0.088 * S, 0);
        signFrame.rotation.x = -0.14;
        const signGlowBar = makeMesh('limit_sign_glow', makeRoundedBox(0.102 * S, 0.010 * S, 0.026 * S, 0.004 * S, 1, 2.5), matGlow, false);
        signGlowBar.position.set(0, 0.152 * S, -0.008 * S);
        signGroup.add(signBase, signFrame, signGlowBar);
        animGroup.add(signGroup);
        mountSurfaceDecal('decal_table_limit', signFrame, matLimitDecal, [0.104 * S, 0.114 * S], {
            face: '+z', surfaceOffset: 0.0045
        });

        const betChipGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.023 * S, 0.006 * S], [0.022 * S, 0.026 * S], [0, 0.026 * S]], 10);
        const cardGeo = makeRoundedBox(0.064 * S, 0.004 * S, 0.090 * S, 0.002 * S, 1, 2.5);
        const activeSpots = [1, 2, 3];
        for (let idx = 0; idx < activeSpots.length; idx++) {
            const spot = activeSpots[idx];
            const ang = (0.20 + spot * 0.15) * Math.PI;
            const bx = Math.cos(ang) * (feltRx * 0.72);
            const bz = L.arcOriginZ + Math.sin(ang) * (feltRz * 0.72);
            const betChip = makeMesh(`player_bet_stack_${idx + 1}`, betChipGeo, idx % 2 === 0 ? matChipA : matChipB);
            betChip.position.set(bx, L.tableH + 0.002 * S, bz);
            animGroup.add(betChip);

            for (let k = 0; k < 2; k++) {
                const cMesh = makeMesh(`player_card_${idx + 1}_${k + 1}`, cardGeo, matCard);
                cMesh.position.set(bx + (k === 0 ? -0.028 : 0.026) * S, L.tableH + (0.003 + k * 0.005) * S, bz - 0.12 * S);
                cMesh.rotation.y = (k === 0 ? -0.18 : 0.16) + (rand() - 0.5) * 0.12;
                animGroup.add(cMesh);
            }
        }
        betChipGeo.dispose();
        cardGeo.dispose();
    }

    addSocket('tabletop_center', animGroup, [0, L.tableH, 0.08 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [0, -0.015 * S, L.drawerD * 0.48], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('top_stack', lidOff, [0, 0.052 * S, L.trayD * 0.46], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    for (let i = 0; i < 5; i++) {
        const ang = (0.18 + i * 0.16) * Math.PI;
        const sx = Math.cos(ang) * (L.halfW + 0.34 * S);
        const sz = L.arcOriginZ + Math.sin(ang) * (L.arcDepth + 0.34 * S);
        const yawToCenter = Math.atan2(-sx, L.arcOriginZ - sz);
        addSocket(`seat_point_${i + 1}`, animGroup, [sx, 0.45 * S, sz], [0, yawToCenter, 0], { accepts: ['character_rider', 'prop_small'] });
    }

    addAutoCollider([deckMesh, feltMesh, paddedRail], { name: 'col_blackjack_top', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(pedGroup, { name: 'col_blackjack_base', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}