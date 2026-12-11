// Asset: velvet_fortune_table | Pack: interior | OpenPoly3D V1.0 Recipe
// Role: Mystical Victorian parlor fortune-telling table with draped zodiac velvet, prismatic tarot drawer, and crystal orb centerpiece
// Rig: hinge_mechanism (drawer_main_pivot prismatic_slide + optional core_pivot energy_core)

export const meta = {
    id: 'velvet_fortune_table',
    name: 'Velvet Fortune Table',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.85, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['fortune_table', 'openable_drawer', 'surface_placement', 'mystic_focal'],
    sceneTags: ['table', 'velvet', 'fortune', 'tarot', 'crystal_ball', 'parlor', 'interior', 'furniture', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'royal_plum', options: ['royal_plum', 'crimson_parlor', 'midnight_indigo'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.08, min: 0.90, max: 1.26, step: 0.06 },
        ritualSet: { type: 'select', group: 'structure', default: 'full_ritual', options: ['full_ritual', 'crystal_only', 'clean_table'] },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Royal Plum Seance',
            values: { colorway: 'royal_plum', accentColor: '', widthSpan: 1.08, ritualSet: 'full_ritual', openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Parlor Table',
            values: { colorway: 'crimson_parlor', accentColor: '', widthSpan: 0.90, ritualSet: 'clean_table', openAmount: 0.0, nightMode: false, scale: 0.90 }
        },
        grand_max: {
            label: 'Grand Open Fortune Table',
            values: { colorway: 'midnight_indigo', accentColor: '', widthSpan: 1.26, ritualSet: 'full_ritual', openAmount: 0.8, nightMode: false, scale: 1.10 }
        },
        night_or_state: {
            label: 'Midnight Crystal Glow',
            values: { colorway: 'royal_plum', accentColor: '#FF3B6B', widthSpan: 1.02, ritualSet: 'crystal_only', openAmount: 0.4, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Crimson Scrying Table',
            values: { colorway: 'crimson_parlor', accentColor: '#00E5FF', widthSpan: 1.14, ritualSet: 'crystal_only', openAmount: 0.2, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['mystic_velvet_chair', 'arcane_tarot_cabinet', 'brass_astrology_lamp', 'crystal_scrying_stand'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeSubdividedSheet,
        makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['royal_plum', 'crimson_parlor', 'midnight_indigo'], 'royal_plum');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 0.90, 1.26, 1.08);
    const ritualSet = pick(options.ritualSet, ['full_ritual', 'crystal_only', 'clean_table'], 'full_ritual');
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, ritualSet, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        royal_plum: {
            wood: '#4B2D1E', velvet: '#5C2258', trim: '#3D153B',
            brass: '#D8A84E', iron: '#352F3B', glow: '#B85CFF', flame: '#FF9E2C'
        },
        crimson_parlor: {
            wood: '#562B1D', velvet: '#7E1E2E', trim: '#52111C',
            brass: '#DFAF52', iron: '#382C2E', glow: '#FF5C8A', flame: '#FFA638'
        },
        midnight_indigo: {
            wood: '#3E2B24', velvet: '#1F2D5C', trim: '#141D3D',
            brass: '#D2AA5C', iron: '#2A303D', glow: '#00E5FF', flame: '#FFB347'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.royal_plum;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hasCrystal = ritualSet === 'full_ritual' || ritualSet === 'crystal_only';
    const hasFullRitual = ritualSet === 'full_ritual';

    const tableW = widthSpan * S;
    const tableD = Math.max(0.76 * S, widthSpan * 0.78 * S);
    const tableH = 0.76 * S;
    const topThick = 0.052 * S;
    const velvetThick = 0.016 * S;
    const apronH = 0.145 * S;
    const apronY = tableH - topThick - apronH * 0.5 + 0.004 * S;
    const drawerW = Math.min(0.42 * S, tableW * 0.44);
    const drawerH = 0.104 * S;
    const drawerD = Math.min(0.46 * S, tableD * 0.62);

    const L = strictLayout({
        S, tableW, tableD, tableH, topThick, velvetThick,
        apronH, apronY,
        legH: tableH - topThick + 0.014 * S,
        legX: tableW * 0.5 - 0.10 * S,
        legZ: tableD * 0.5 - 0.10 * S,
        stretcherY: 0.19 * S,
        drapeDrop: 0.165 * S,
        valanceDrop: 0.036 * S,
        drawerW, drawerH, drawerD,
        drawerY: apronY - 0.008 * S,
        drawerFrontZ: tableD * 0.5 - 0.075 * S,
        drawerStroke: 0.28 * S,
        rCrystal: 0.092 * S,
        rCore: 0.054 * S,
        crystalX: 0.0,
        crystalZ: -tableD * 0.10,
        crystalBaseH: 0.078 * S,
        smoothness: roleProfile.smoothness || 2.35
    });

    const matWood = makeMat('mat_table_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.70, metalness: 0.03, microKind: 'wood', weathering: 'subtle'
    });
    const matVelvet = makeMat('mat_table_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matTrim = makeMat('mat_table_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.80, metalness: 0.04, microKind: 'cloth'
    });
    const matBrass = makeMat('mat_table_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90
    });
    const matIron = makeMat('mat_table_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84
    });
    const matWax = makeMat('mat_candle_wax', 'primary_surface', {
        color: '#F6EBD8', roughness: 0.46, metalness: 0.02
    });
    const matCardBack = makeMat('mat_tarot_card', 'secondary_trim', {
        color: '#F2E5C6', roughness: 0.58, metalness: 0.04
    });
    const matGlass = makeMat('mat_crystal_glass', 'glass_clear', {
        color: '#C8ECFF', roughness: 0.08, metalness: 0.12,
        transparent: true, opacity: 0.36, side: THREE.FrontSide, depthWrite: false,
        transparentLayer: 'outer'
    });
    const matCore = makeMat('mat_crystal_core', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matFlame = makeMat('mat_candle_flame', 'emissive_core', {
        color: pal.flame, roughness: 0.12, metalness: 0.04,
        emissive: pal.flame, emissiveIntensity: nightMode ? 1.80 : 0.55,
        dayEmissive: pal.flame, dayEmissiveIntensity: 0.55,
        nightEmissive: pal.flame, nightEmissiveIntensity: 1.80
    });

    const matZodiacDecal = makeCanvasDecal('mat_zodiac_decal', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, rMax = w * 0.46;
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#E6BE68';
        ctx.fillStyle = '#E6BE68';
        ctx.lineWidth = 6;
        ctx.beginPath(); ctx.arc(cx, cy, rMax, 0, Math.PI * 2); ctx.stroke();
        ctx.lineWidth = 3;
        ctx.beginPath(); ctx.arc(cx, cy, rMax * 0.86, 0, Math.PI * 2); ctx.stroke();
        ctx.beginPath(); ctx.arc(cx, cy, rMax * 0.52, 0, Math.PI * 2); ctx.stroke();
        for (let i = 0; i < 12; i++) {
            const a = (i / 12) * Math.PI * 2;
            const r1 = rMax * 0.52, r2 = rMax * 0.86;
            ctx.lineWidth = 2.5;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
            ctx.lineTo(cx + Math.cos(a) * r2, cy + Math.sin(a) * r2);
            ctx.stroke();
            const am = a + Math.PI / 12;
            const rm = rMax * 0.69;
            ctx.beginPath();
            ctx.arc(cx + Math.cos(am) * rm, cy + Math.sin(am) * rm, 6, 0, Math.PI * 2);
            ctx.fill();
        }
        for (let i = 0; i < 8; i++) {
            const a = (i / 8) * Math.PI * 2;
            const rOuter = i % 2 === 0 ? rMax * 0.46 : rMax * 0.30;
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.moveTo(cx, cy);
            ctx.lineTo(cx + Math.cos(a) * rOuter, cy + Math.sin(a) * rOuter);
            ctx.stroke();
        }
        ctx.beginPath(); ctx.arc(cx, cy, rMax * 0.14, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#3B1840';
        ctx.beginPath(); ctx.arc(cx + rMax * 0.05, cy - rMax * 0.02, rMax * 0.11, 0, Math.PI * 2); ctx.fill();
    }, { size: 512, clipCircle: true, transparent: true, roughness: 0.54, metalness: 0.32 });

    const matTarotDecal = makeCanvasDecal('mat_tarot_decal', (ctx, w, h) => {
        ctx.fillStyle = '#F5E7C8';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#C9953B';
        ctx.lineWidth = 10;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.fillStyle = '#3A1C4A';
        ctx.fillRect(28, 28, w - 56, h - 56);
        ctx.strokeStyle = '#E8C26A';
        ctx.fillStyle = '#E8C26A';
        ctx.lineWidth = 5;
        ctx.beginPath(); ctx.arc(w * 0.5, h * 0.44, w * 0.22, 0, Math.PI * 2); ctx.stroke();
        ctx.beginPath(); ctx.arc(w * 0.5, h * 0.44, w * 0.12, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#3A1C4A';
        ctx.beginPath(); ctx.arc(w * 0.54, h * 0.42, w * 0.10, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#E8C26A';
        ctx.font = 'bold 26px serif';
        ctx.textAlign = 'center';
        ctx.fillText('ARCANA', w * 0.5, h * 0.82, w - 72);
    }, { width: 256, height: 384, transparent: true, roughness: 0.56, metalness: 0.22 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_plum;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_table_wood) matByName.mat_table_wood.color.set(p.wood);
        if (matByName.mat_table_velvet) matByName.mat_table_velvet.color.set(p.velvet);
        if (matByName.mat_table_trim) matByName.mat_table_trim.color.set(p.trim);
        if (matByName.mat_table_brass) matByName.mat_table_brass.color.set(p.brass);
        if (matByName.mat_table_iron) matByName.mat_table_iron.color.set(p.iron);
        if (matByName.mat_crystal_core) {
            matByName.mat_crystal_core.color.set(g);
            setDayEmissive(matByName.mat_crystal_core, g, 0.35);
            setNightEmissive(matByName.mat_crystal_core, g, 1.65);
        }
        if (matByName.mat_candle_flame) {
            matByName.mat_candle_flame.color.set(p.flame);
            setDayEmissive(matByName.mat_candle_flame, p.flame, 0.55);
            setNightEmissive(matByName.mat_candle_flame, p.flame, 1.80);
        }
    });

    // --- 1. Primary Tabletop & Draped Velvet Cloth ---
    const woodTopY = L.tableH - L.velvetThick - L.topThick * 0.5 + 0.004 * S;
    const woodTop = markNamedPart(makeMesh(
        'table_wood_top',
        bakeConvexEdgeHighlight(makeRoundedBox(L.tableW, L.topThick, L.tableD, 0.022 * S, 2, L.smoothness)),
        matWood
    ));
    woodTop.position.set(0, woodTopY, 0);
    animGroup.add(woodTop);

    const velvetTop = markNamedPart(makeMesh(
        'table_velvet_top',
        makeRoundedBox(L.tableW + 0.018 * S, L.velvetThick, L.tableD + 0.018 * S, 0.010 * S, 2, 2.3),
        matVelvet
    ));
    velvetTop.position.set(0, L.tableH - L.velvetThick * 0.5, 0);
    animGroup.add(velvetTop);

    const goldPiping = makeMesh(
        'table_velvet_gold_piping',
        bakeConvexEdgeHighlight(makeRoundedBox(L.tableW + 0.028 * S, 0.010 * S, L.tableD + 0.028 * S, 0.005 * S, 2, 2.5)),
        matBrass
    );
    goldPiping.position.set(0, L.tableH - L.velvetThick - 0.002 * S, 0);
    animGroup.add(goldPiping);

    const rZodiac = Math.min(L.tableW, L.tableD) * 0.78;
    mountSurfaceDecal('table_zodiac_decal', velvetTop, matZodiacDecal, [rZodiac, rZodiac], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });

    const drapeTopY = L.tableH - L.velvetThick - 0.004 * S;
    const sideDrapeGeo = makeSubdividedSheet(L.tableD - 0.02 * S, L.drapeDrop, 0.010 * S, {
        segX: 10, segY: 5, topWidthRatio: 1.0, bottomWidthRatio: 0.92,
        pleatAmp: 0.009 * S, pleatCount: 4, centered: false
    });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const drape = markNamedPart(makeMesh(`table_velvet_drape_${tag}`, sideDrapeGeo, matVelvet));
        drape.rotation.y = sgn > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
        drape.position.set(sgn * (L.tableW * 0.5 + 0.010 * S), drapeTopY, 0);
        animGroup.add(drape);
    }
    sideDrapeGeo.dispose();

    const backDrapeGeo = makeSubdividedSheet(L.tableW - 0.02 * S, L.drapeDrop, 0.010 * S, {
        segX: 12, segY: 5, topWidthRatio: 1.0, bottomWidthRatio: 0.94,
        pleatAmp: 0.009 * S, pleatCount: 5, centered: false
    });
    const backDrape = markNamedPart(makeMesh('table_velvet_drape_b', backDrapeGeo, matVelvet));
    backDrape.rotation.y = Math.PI;
    backDrape.position.set(0, drapeTopY, -(L.tableD * 0.5 + 0.010 * S));
    animGroup.add(backDrape);
    backDrapeGeo.dispose();

    const frontValanceGeo = makeSubdividedSheet(L.tableW - 0.02 * S, L.valanceDrop, 0.010 * S, {
        segX: 12, segY: 3, topWidthRatio: 1.0, bottomWidthRatio: 0.96,
        pleatAmp: 0.007 * S, pleatCount: 6, centered: false
    });
    const frontValance = makeMesh('table_velvet_valance_f', frontValanceGeo, matTrim);
    frontValance.position.set(0, drapeTopY, L.tableD * 0.5 + 0.010 * S);
    animGroup.add(frontValance);
    frontValanceGeo.dispose();

    const tasselGeo = makeLatheProfile([
        [0, 0], [0.014 * S, 0.008 * S], [0.011 * S, 0.036 * S],
        [0.006 * S, 0.044 * S], [0.010 * S, 0.056 * S], [0, 0.064 * S]
    ], 10);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const dropY = sz > 0 ? drapeTopY - L.valanceDrop - 0.052 * S : drapeTopY - L.drapeDrop - 0.048 * S;
            const tassel = makeMesh(`table_tassel_${tag}`, tasselGeo, matBrass);
            tassel.position.set(sx * (L.tableW * 0.5 + 0.011 * S), dropY, sz * (L.tableD * 0.5 + 0.011 * S));
            animGroup.add(tassel);
        }
    }
    tasselGeo.dispose();

    // --- 2. Recessed Apron Frame & Rear Detail ---
    const apronBack = markNamedPart(makeMesh(
        'table_apron_back',
        makeRecessedPanel(L.tableW - 0.16 * S, L.apronH, 0.038 * S, 0.024 * S, 0.016 * S, 0.005 * S, { upAxis: '-z' }),
        matWood
    ));
    apronBack.position.set(0, L.apronY, -(L.tableD * 0.5 - 0.085 * S));
    animGroup.add(apronBack);

    const rearMedallion = makeMesh(
        'table_apron_rear_emblem',
        bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.068 * S, 0.014 * S, 0.006 * S, 2, 2.4)),
        matBrass
    );
    rearMedallion.position.set(0, L.apronY, -(L.tableD * 0.5 - 0.066 * S));
    animGroup.add(rearMedallion);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sideApron = makeMesh(
            `table_apron_side_${tag}`,
            makeRoundedBox(0.036 * S, L.apronH, L.tableD - 0.18 * S, 0.007 * S, 1, 2.5),
            matWood
        );
        sideApron.position.set(sgn * (L.tableW * 0.5 - 0.085 * S), L.apronY, 0);
        animGroup.add(sideApron);
    }

    const frontSpan = L.tableW - 0.16 * S;
    const cheekW = Math.max(0.08 * S, (frontSpan - L.drawerW - 0.024 * S) * 0.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cheek = makeMesh(
            `table_apron_front_${tag}`,
            makeRoundedBox(cheekW, L.apronH, 0.036 * S, 0.006 * S, 1, 2.5),
            matWood
        );
        cheek.position.set(sgn * (L.drawerW * 0.5 + 0.012 * S + cheekW * 0.5), L.apronY, L.drawerFrontZ - 0.010 * S);
        animGroup.add(cheek);
    }

    const drawerShelf = makeMesh(
        'table_drawer_bottom_shelf',
        makeRoundedBox(L.drawerW + 0.04 * S, 0.018 * S, L.drawerD + 0.04 * S, 0.004 * S, 1, 2.5),
        matWood
    );
    drawerShelf.position.set(0, L.apronY - L.apronH * 0.5 + 0.008 * S, L.drawerFrontZ - L.drawerD * 0.5);
    animGroup.add(drawerShelf);

    // --- 3. Turned Victorian Legs, Brass Ferrules & X-Stretcher ---
    const legGeo = makeLatheProfile([
        [0, 0], [0.020 * S, 0.006 * S], [0.028 * S, 0.065 * S], [0.020 * S, 0.12 * S],
        [0.036 * S, 0.21 * S], [0.024 * S, 0.30 * S], [0.034 * S, 0.46 * S],
        [0.042 * S, 0.58 * S], [0.038 * S, L.legH], [0, L.legH]
    ], 12);
    const ferruleGeo = makeLatheProfile([
        [0, 0], [0.024 * S, 0.008 * S], [0.030 * S, 0.058 * S], [0.022 * S, 0.068 * S], [0, 0.070 * S]
    ], 12);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const lx = sx * L.legX;
            const lz = sz * L.legZ;
            const leg = markNamedPart(makeMesh(`table_leg_${tag}`, legGeo, matWood));
            leg.position.set(lx, 0, lz);
            const fer = makeMesh(`table_ferrule_${tag}`, ferruleGeo, matBrass);
            fer.position.set(lx, 0, lz);
            animGroup.add(leg, fer);
        }
    }
    legGeo.dispose();
    ferruleGeo.dispose();

    makeStrutBetween(
        'table_stretcher_x1',
        [-L.legX, L.stretcherY, -L.legZ], [L.legX, L.stretcherY, L.legZ],
        0.018 * S, matWood, { parent: animGroup, embed: 0.02 * S, radialSeg: 8 }
    );
    makeStrutBetween(
        'table_stretcher_x2',
        [-L.legX, L.stretcherY, L.legZ], [L.legX, L.stretcherY, -L.legZ],
        0.018 * S, matWood, { parent: animGroup, embed: 0.02 * S, radialSeg: 8 }
    );

    const hubGeo = makeLatheProfile([
        [0, 0], [0.056 * S, 0.008 * S], [0.064 * S, 0.028 * S], [0.048 * S, 0.044 * S], [0, 0.048 * S]
    ], 12);
    const lowerHub = makeMesh('table_lower_hub', hubGeo, matWood);
    lowerHub.position.set(0, L.stretcherY - 0.022 * S, 0);
    const finialGeo = makeLatheProfile([
        [0, 0], [0.028 * S, 0.012 * S], [0.016 * S, 0.045 * S],
        [0.024 * S, 0.078 * S], [0.008 * S, 0.112 * S], [0, 0.125 * S]
    ], 10);
    const lowerFinial = makeMesh('table_lower_finial', finialGeo, matBrass);
    lowerFinial.position.set(0, L.stretcherY + 0.016 * S, 0);
    animGroup.add(lowerHub, lowerFinial);
    hubGeo.dispose();
    finialGeo.dispose();

    // --- 4. Prismatic Sliding Tarot Drawer ---
    const drawerPivot = markNamedPart(mountPivotAtLocal(
        'drawer_main_pivot', animGroup, [0, L.drawerY, L.drawerFrontZ], {
            role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
            limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
        }
    ));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

    const drawerBox = markNamedPart(makeMesh(
        'drawer_box',
        makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.018 * S, L.drawerH * 0.78, 0.005 * S, { upAxis: '+y' }),
        matWood
    ));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);

    const drawerFront = makeMesh(
        'drawer_front',
        bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.018 * S, L.drawerH + 0.012 * S, 0.024 * S, 0.007 * S, 2, 2.4)),
        matWood
    );
    drawerFront.position.set(0, 0, 0.006 * S);

    const drawerEscutcheon = makeMesh(
        'drawer_escutcheon',
        bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.036 * S, 0.010 * S, 0.004 * S, 2, 2.5)),
        matBrass
    );
    drawerEscutcheon.position.set(0, 0, 0.020 * S);

    const drawerPull = makeMesh(
        'drawer_pull_ring',
        new THREE.TorusGeometry(0.020 * S, 0.005 * S, 8, 14),
        matBrass
    );
    drawerPull.position.set(0, -0.010 * S, 0.028 * S);
    drawerPull.rotation.x = 0.25;

    const storedDeck = makeMesh(
        'drawer_tarot_deck',
        makeRoundedBox(0.072 * S, 0.024 * S, 0.115 * S, 0.004 * S, 1, 2.5),
        matCardBack
    );
    storedDeck.position.set(-0.06 * S, -L.drawerH * 0.24, -L.drawerD * 0.42);
    storedDeck.rotation.y = 0.12;

    const storedAmulet = makeMesh(
        'drawer_amulet',
        makeRoundedBox(0.048 * S, 0.014 * S, 0.048 * S, 0.006 * S, 2, 2.3),
        matBrass
    );
    storedAmulet.position.set(0.07 * S, -L.drawerH * 0.28, -L.drawerD * 0.36);
    storedAmulet.rotation.y = -0.35;

    drawerOff.add(drawerBox, drawerFront, drawerEscutcheon, drawerPull, storedDeck, storedAmulet);

    // --- 5. Optional Crystal Ball Centerpiece & core_pivot ---
    if (hasCrystal) {
        const cx = L.crystalX, cz = L.crystalZ;
        const standGeo = makeLatheProfile([
            [0, 0], [0.095 * S, 0.006 * S], [0.088 * S, 0.022 * S],
            [0.052 * S, 0.042 * S], [0.068 * S, L.crystalBaseH], [0, L.crystalBaseH]
        ], 14);
        const standBase = markNamedPart(makeMesh('crystal_stand_base', standGeo, matBrass));
        standBase.position.set(cx, L.tableH - 0.004 * S, cz);
        animGroup.add(standBase);
        standGeo.dispose();

        const standCollar = makeMesh('crystal_stand_ring', new THREE.TorusGeometry(0.064 * S, 0.009 * S, 8, 16), matIron);
        standCollar.rotation.x = Math.PI * 0.5;
        standCollar.position.set(cx, L.tableH + L.crystalBaseH - 0.004 * S, cz);
        animGroup.add(standCollar);

        const orbCenterY = L.tableH + L.crystalBaseH + L.rCrystal * 0.78;
        for (let i = 0; i < 3; i++) {
            const ang = (i / 3) * Math.PI * 2 + 0.4;
            const ca = Math.cos(ang), sa = Math.sin(ang);
            const prongPts = [
                [cx + ca * 0.058 * S, L.tableH + L.crystalBaseH - 0.012 * S, cz + sa * 0.058 * S],
                [cx + ca * (L.rCrystal + 0.008 * S), orbCenterY - L.rCrystal * 0.35, cz + sa * (L.rCrystal + 0.008 * S)],
                [cx + ca * (L.rCrystal + 0.004 * S), orbCenterY + L.rCrystal * 0.08, cz + sa * (L.rCrystal + 0.004 * S)]
            ];
            const prong = makeMesh(`crystal_claw_${i}`, makeTaperedTube(prongPts, [0.011 * S, 0.008 * S, 0.005 * S], 8, 6), matBrass);
            animGroup.add(prong);
        }

        const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [cx, orbCenterY, cz], {
            role: 'energy_core', kind: 'rigid_pivot', axes: ['y'],
            idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.005 * S, bobHz: 0.8 }
        }));
        const coreOrb = makeMesh('crystal_core_orb', new THREE.SphereGeometry(L.rCore, 16, 12), matCore, false);
        const coreBand = makeMesh('crystal_core_ring', new THREE.TorusGeometry(L.rCore * 1.18, 0.0045 * S, 6, 18), matBrass, false);
        coreBand.rotation.set(0.55, 0.2, 0.35);
        corePivot.add(coreOrb, coreBand);

        const outerGlass = markNamedPart(makeMesh('crystal_glass_orb', new THREE.SphereGeometry(L.rCrystal, 20, 14), matGlass, false));
        outerGlass.position.set(cx, orbCenterY, cz);
        animGroup.add(outerGlass);
    }

    // --- 6. Optional Full Ritual Props (Asymmetric Candelabra, Fanned Tarot Cards & Incense Bowl) ---
    if (hasFullRitual) {
        const lx = L.tableW * 0.32;
        const lz = -L.tableD * 0.22;
        const holderGeo = makeLatheProfile([
            [0, 0], [0.056 * S, 0.006 * S], [0.044 * S, 0.022 * S],
            [0.014 * S, 0.048 * S], [0.018 * S, 0.095 * S], [0.046 * S, 0.112 * S], [0, 0.112 * S]
        ], 12);
        const candleHolder = markNamedPart(makeMesh('ritual_candle_holder', holderGeo, matBrass));
        candleHolder.position.set(lx, L.tableH - 0.004 * S, lz);
        animGroup.add(candleHolder);
        holderGeo.dispose();

        const tallWaxGeo = makeLatheProfile([
            [0, 0], [0.020 * S, 0.004 * S], [0.019 * S, 0.115 * S], [0.014 * S, 0.122 * S], [0, 0.120 * S]
        ], 10);
        const tallWax = makeMesh('candle_wax_tall', tallWaxGeo, matWax);
        tallWax.position.set(lx, L.tableH + 0.104 * S, lz);
        const flameGeo = makeLatheProfile([
            [0, 0], [0.009 * S, 0.012 * S], [0.007 * S, 0.026 * S], [0, 0.040 * S]
        ], 8);
        const tallFlame = makeMesh('candle_flame_tall', flameGeo, matFlame, false);
        tallFlame.position.set(lx, L.tableH + 0.222 * S, lz);
        animGroup.add(tallWax, tallFlame);
        tallWaxGeo.dispose();

        const shortX = lx + 0.072 * S, shortZ = lz + 0.068 * S;
        const shortWaxGeo = makeLatheProfile([
            [0, 0], [0.024 * S, 0.004 * S], [0.022 * S, 0.078 * S], [0.018 * S, 0.084 * S], [0, 0.082 * S]
        ], 10);
        const shortWax = makeMesh('candle_wax_short', shortWaxGeo, matWax);
        shortWax.position.set(shortX, L.tableH - 0.003 * S, shortZ);
        const shortFlame = makeMesh('candle_flame_short', flameGeo, matFlame, false);
        shortFlame.position.set(shortX, L.tableH + 0.078 * S, shortZ);
        animGroup.add(shortWax, shortFlame);
        shortWaxGeo.dispose();
        flameGeo.dispose();

        const spreadCenterX = -L.tableW * 0.22;
        const spreadCenterZ = L.tableD * 0.22;
        const cardW = 0.068 * S, cardH = 0.0045 * S, cardD = 0.108 * S;
        const cardOffsets = [
            { dx: -0.075 * S, dz: 0.010 * S, rotY: 0.34 },
            { dx: 0.0, dz: -0.012 * S, rotY: 0.04 },
            { dx: 0.076 * S, dz: 0.014 * S, rotY: -0.28 }
        ];
        for (const [idx, cfg] of cardOffsets.entries()) {
            const card = makeMesh(
                `tarot_card_${idx}`,
                makeRoundedBox(cardW, cardH, cardD, 0.0018 * S, 1, 2.4),
                matCardBack
            );
            card.position.set(
                spreadCenterX + cfg.dx,
                L.tableH + cardH * 0.5 + idx * 0.0008 * S,
                spreadCenterZ + cfg.dz
            );
            card.rotation.y = cfg.rotY + (rand() - 0.5) * 0.04;
            animGroup.add(card);
            mountSurfaceDecal(`tarot_decal_${idx}`, card, matTarotDecal, [cardW * 0.90, cardD * 0.90], {
                face: '+y', surfaceOffset: 0.0025, parent: card
            });
        }

        const ix = -L.tableW * 0.31, iz = -L.tableD * 0.22;
        const bowlGeo = makeLatheProfile([
            [0, 0], [0.036 * S, 0.005 * S], [0.058 * S, 0.038 * S],
            [0.052 * S, 0.044 * S], [0.034 * S, 0.018 * S], [0, 0.016 * S]
        ], 12);
        const incenseBowl = makeMesh('ritual_incense_bowl', bowlGeo, matIron);
        incenseBowl.position.set(ix, L.tableH - 0.003 * S, iz);
        const incenseEmber = makeMesh('ritual_incense_ember', new THREE.SphereGeometry(0.016 * S, 8, 6), matFlame, false);
        incenseEmber.scale.set(1.2, 0.45, 1.2);
        incenseEmber.position.set(ix, L.tableH + 0.018 * S, iz);
        animGroup.add(incenseBowl, incenseEmber);
        bowlGeo.dispose();
    }

    // --- 7. Standard Sockets & Analytical Colliders ---
    addSocket('tabletop_center', animGroup, [0, L.tableH, L.tableD * 0.16], [0, 0, 0], {
        accepts: ['prop_small', 'pickup', 'tome']
    });
    addSocket('top_stack', animGroup, [0, L.tableH, 0], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });
    addSocket('interior_socket', drawerOff, [0, -0.012 * S, -L.drawerD * 0.45], [0, 0, 0], {
        accepts: ['pickup', 'prop_small']
    });

    addAutoCollider(animGroup, { name: 'col_fortune_table_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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