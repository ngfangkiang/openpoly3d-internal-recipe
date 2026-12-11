// Asset: carved_wood_cabinet | Pack: interior | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
    id: 'carved_wood_cabinet',
    name: 'Carved Wood Cabinet',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.85, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['storage_cabinet', 'openable_door', 'openable_drawer', 'surface_placement'],
    sceneTags: ['cabinet', 'furniture', 'interior', 'carved', 'wood', 'artisan', 'storage', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'walnut_brass', options: ['walnut_brass', 'ebony_gilded', 'cedar_antique'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.12, min: 0.92, max: 1.36, step: 0.08 },
        hasCrownCrest: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Walnut Artisan Cabinet', values: { colorway: 'walnut_brass', accentColor: '', widthSpan: 1.12, hasCrownCrest: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Cedar Credenza', values: { colorway: 'cedar_antique', accentColor: '', widthSpan: 0.92, hasCrownCrest: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Gilded Armoire', values: { colorway: 'ebony_gilded', accentColor: '', widthSpan: 1.36, hasCrownCrest: true, openAmount: 0.7, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Evening Display Glow', values: { colorway: 'walnut_brass', accentColor: '#FF9E2C', widthSpan: 1.20, hasCrownCrest: true, openAmount: 0.6, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Flat-Top Cedar Chest', values: { colorway: 'cedar_antique', accentColor: '#00E5FF', widthSpan: 1.28, hasCrownCrest: false, openAmount: 0.3, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['carved_wood_armchair', 'artisan_bookshelf', 'brass_table_lamp', 'vintage_writing_desk'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, makeCanvasDecal, mountSurfaceDecal,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeStrutBetween,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['walnut_brass', 'ebony_gilded', 'cedar_antique'], 'walnut_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 0.92, 1.36, 1.12);
    const hasCrownCrest = options.hasCrownCrest !== undefined ? Boolean(options.hasCrownCrest) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasCrownCrest, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        walnut_brass: { wood: '#7C4F2B', woodDark: '#52321A', woodLight: '#A87447', brass: '#D4A24C', velvet: '#345247', ceramic: '#E8DFD1', glow: '#FF9E2C' },
        ebony_gilded: { wood: '#3A322E', woodDark: '#231D1A', woodLight: '#5C4B40', brass: '#E2B659', velvet: '#7A2936', ceramic: '#D8E3EA', glow: '#FFB84D' },
        cedar_antique: { wood: '#9E5E36', woodDark: '#6B3B1E', woodLight: '#C58656', brass: '#C2944B', velvet: '#2E4C6B', ceramic: '#F2E7D3', glow: '#FFE08A' }
    };
    const pal = PALETTES[colorway] || PALETTES.walnut_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const cabW = widthSpan * S;
    const cabD = 0.50 * S;
    const legH = 0.16 * S;
    const plinthH = 0.07 * S;
    const drawerZoneH = 0.24 * S;
    const mainCabH = 0.96 * S;
    const corniceH = 0.09 * S;
    const wallT = 0.048 * S;
    const backT = 0.036 * S;
    const plinthY0 = legH;
    const drawerZoneY0 = plinthY0 + plinthH;
    const mainCabY0 = drawerZoneY0 + drawerZoneH;
    const corniceY0 = mainCabY0 + mainCabH;
    const bodyTopY = corniceY0 + corniceH;
    const doorGap = 0.012 * S;
    const doorW = (cabW - wallT * 2.0 - doorGap * 2.0) * 0.5;
    const doorH = mainCabH - wallT * 1.45;
    const doorT = 0.032 * S;
    const doorHingeX = cabW * 0.5 - wallT * 0.85;
    const doorHingeZ = cabD * 0.5 - 0.006 * S;
    const drawerW = cabW - wallT * 2.3;
    const drawerH = drawerZoneH - 0.052 * S;
    const drawerD = cabD - backT - 0.045 * S;
    const drawerStroke = 0.28 * S;
    const shelf1Y = mainCabY0 + mainCabH * 0.34;
    const shelf2Y = mainCabY0 + mainCabH * 0.67;

    const L = strictLayout({
        S, cabW, cabD, legH, plinthH, drawerZoneH, mainCabH, corniceH,
        wallT, backT, plinthY0, drawerZoneY0, mainCabY0, corniceY0, bodyTopY,
        doorGap, doorW, doorH, doorT, doorHingeX, doorHingeZ,
        drawerW, drawerH, drawerD, drawerStroke, shelf1Y, shelf2Y,
        smooth: clamp(roleProfile.smoothness, 2.2, 2.6, 2.35),
        hasCrownCrest
    });

    const matWood = makeMat('mat_cab_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03, weathering: 'subtle'
    });
    const matWoodDark = makeMat('mat_cab_wood_dark', 'primary_surface', {
        color: pal.woodDark, roughness: 0.78, metalness: 0.02, microKind: 'wood', weathering: 'subtle'
    });
    const matWoodLight = makeMat('mat_cab_wood_light', 'secondary_trim', {
        color: pal.woodLight, roughness: 0.68, metalness: 0.02, microKind: 'wood'
    });
    const matBrass = makeMat('mat_cab_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matVelvet = makeMat('mat_cab_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.86, metalness: 0.01, microKind: 'cloth_fold'
    });
    const matCeramic = makeMat('mat_cab_ceramic', 'stone_mineral', {
        color: pal.ceramic, roughness: 0.16, metalness: 0.08
    });
    const matGlow = makeMat('mat_cab_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.15,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.15,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matCarvingDecal = makeCanvasDecal('mat_cab_carving_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#3C220F';
        ctx.lineWidth = Math.max(4, w * 0.022);
        const pad = w * 0.08;
        ctx.strokeRect(pad, pad, w - pad * 2, h - pad * 2);
        ctx.strokeStyle = '#C9955B';
        ctx.lineWidth = Math.max(2, w * 0.012);
        ctx.strokeRect(pad * 1.45, pad * 1.45, w - pad * 2.9, h - pad * 2.9);

        const cx = w * 0.5, cy = h * 0.5;
        for (let i = 0; i < 8; i++) {
            const a = (i / 8) * Math.PI * 2;
            ctx.save();
            ctx.translate(cx, cy);
            ctx.rotate(a);
            ctx.beginPath();
            ctx.ellipse(0, -h * 0.14, w * 0.055, h * 0.11, 0, 0, Math.PI * 2);
            ctx.fillStyle = i % 2 === 0 ? '#B87F49' : '#4E2E16';
            ctx.fill();
            ctx.strokeStyle = '#2F1A0B';
            ctx.lineWidth = 3;
            ctx.stroke();
            ctx.restore();
        }
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.09, 0, Math.PI * 2);
        ctx.fillStyle = '#D4A24C';
        ctx.fill();
        ctx.strokeStyle = '#3C220F';
        ctx.lineWidth = 4;
        ctx.stroke();

        for (const sy of [-1, 1]) {
            const by = cy + sy * h * 0.30;
            ctx.beginPath();
            ctx.moveTo(cx - w * 0.24, by);
            ctx.quadraticCurveTo(cx, by - sy * h * 0.07, cx + w * 0.24, by);
            ctx.strokeStyle = '#C9955B';
            ctx.lineWidth = 5;
            ctx.stroke();
        }
    }, { size: 512, roughness: 0.70, metalness: 0.08, alphaTest: 0.25 });

    const matMedallionDecal = makeCanvasDecal('mat_cab_medallion_decal', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.46;
        const grad = ctx.createRadialGradient(cx, cy, r * 0.1, cx, cy, r);
        grad.addColorStop(0, '#E8C06A');
        grad.addColorStop(0.55, '#B67E3B');
        grad.addColorStop(1, '#4A2B14');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = '#F3D58D';
        ctx.lineWidth = w * 0.03;
        for (let i = 0; i < 12; i++) {
            const a = (i / 12) * Math.PI * 2;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * r * 0.28, cy + Math.sin(a) * r * 0.28);
            ctx.lineTo(cx + Math.cos(a) * r * 0.84, cy + Math.sin(a) * r * 0.84);
            ctx.stroke();
        }
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.26, 0, Math.PI * 2);
        ctx.fillStyle = '#3E2411';
        ctx.fill();
        ctx.stroke();
    }, { size: 256, clipCircle: true, roughness: 0.34, metalness: 0.42, alphaTest: 0.25 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.walnut_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cab_wood) matByName.mat_cab_wood.color.set(p.wood);
        if (matByName.mat_cab_wood_dark) matByName.mat_cab_wood_dark.color.set(p.woodDark);
        if (matByName.mat_cab_wood_light) matByName.mat_cab_wood_light.color.set(p.woodLight);
        if (matByName.mat_cab_brass) matByName.mat_cab_brass.color.set(p.brass);
        if (matByName.mat_cab_velvet) matByName.mat_cab_velvet.color.set(p.velvet);
        if (matByName.mat_cab_ceramic) matByName.mat_cab_ceramic.color.set(p.ceramic);
        if (matByName.mat_cab_glow) {
            matByName.mat_cab_glow.color.set(g);
            setDayEmissive(matByName.mat_cab_glow, g, 0.15);
            setNightEmissive(matByName.mat_cab_glow, g, 1.45);
        }
    });

    const footGeo = makeLatheProfile([
        [0, 0], [0.024 * S, 0], [0.030 * S, 0.028 * S], [0.048 * S, 0.068 * S],
        [0.044 * S, 0.105 * S], [0.032 * S, 0.135 * S], [0.042 * S, L.legH + 0.016 * S], [0, L.legH + 0.016 * S]
    ], 14);
    const ferruleGeo = makeLatheProfile([
        [0, 0], [0.026 * S, 0], [0.032 * S, 0.030 * S], [0.028 * S, 0.034 * S], [0, 0.034 * S]
    ], 12);
    const footOffX = L.cabW * 0.5 - 0.075 * S;
    const footOffZ = L.cabD * 0.5 - 0.072 * S;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const fx = sx * footOffX, fz = sz * footOffZ;
            const foot = markNamedPart(makeMesh(`cab_foot_${tag}`, footGeo, matWoodDark));
            foot.position.set(fx, 0, fz);
            const ferrule = makeMesh(`cab_ferrule_${tag}`, ferruleGeo, matBrass);
            ferrule.position.set(fx, 0, fz);
            animGroup.add(foot, ferrule);
        }
    }
    footGeo.dispose();
    ferruleGeo.dispose();

    const plinthBase = markNamedPart(makeMesh('cab_plinth_base', bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.044 * S, L.plinthH, L.cabD + 0.036 * S, 0.014 * S, 2, L.smooth)), matWoodDark));
    plinthBase.position.set(0, L.plinthY0 + L.plinthH * 0.5, 0);
    const plinthLip = makeMesh('cab_plinth_molding', makeRoundedBox(L.cabW + 0.022 * S, 0.024 * S, L.cabD + 0.018 * S, 0.008 * S, 2, L.smooth), matWood);
    plinthLip.position.set(0, L.plinthY0 + L.plinthH + 0.008 * S, 0);
    animGroup.add(plinthBase, plinthLip);

    const apronBeadGeo = makeBeveledExtrude([
        [-L.cabW * 0.36, 0], [L.cabW * 0.36, 0], [L.cabW * 0.34, -0.024 * S],
        [L.cabW * 0.14, -0.016 * S], [0, -0.034 * S], [-L.cabW * 0.14, -0.016 * S], [-L.cabW * 0.34, -0.024 * S]
    ], 0.022 * S, 0.004 * S, { axis: 'z', bevelSegments: 2 });
    const frontApron = makeMesh('cab_carved_apron_front', apronBeadGeo, matWoodDark);
    frontApron.position.set(0, L.plinthY0 + 0.008 * S, L.cabD * 0.5 + 0.006 * S);
    animGroup.add(frontApron);

    const drawerHousing = markNamedPart(makeMesh('cab_drawer_housing', makeRecessedPanel(L.cabW, L.drawerZoneH, L.cabD, L.wallT, L.cabD - L.backT, 0.008 * S, { upAxis: '+z' }), matWood));
    drawerHousing.position.set(0, L.drawerZoneY0 + L.drawerZoneH * 0.5, 0);
    const dividerRail = makeMesh('cab_mid_divider_rail', bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.028 * S, 0.034 * S, L.cabD + 0.024 * S, 0.010 * S, 2, L.smooth)), matWoodDark);
    dividerRail.position.set(0, L.mainCabY0, 0);
    animGroup.add(drawerHousing, dividerRail);

    const cabCarcass = markNamedPart(makeMesh('cab_main_carcass', makeRecessedPanel(L.cabW, L.mainCabH, L.cabD, L.wallT, L.cabD - L.backT, 0.010 * S, { upAxis: '+z' }), matWood));
    cabCarcass.position.set(0, L.mainCabY0 + L.mainCabH * 0.5, 0);
    animGroup.add(cabCarcass);

    const innerBack = makeMesh('cab_interior_back_panel', makeRoundedBox(L.cabW - L.wallT * 1.9, L.mainCabH - L.wallT * 1.9, 0.014 * S, 0.004 * S, 1, 2.5), matWoodLight);
    innerBack.position.set(0, L.mainCabY0 + L.mainCabH * 0.5, -L.cabD * 0.5 + L.backT + 0.007 * S);
    animGroup.add(innerBack);

    const shelfW = L.cabW - L.wallT * 1.85;
    const shelfD = L.cabD - L.backT - 0.048 * S;
    const shelfZ = -L.cabD * 0.5 + L.backT + shelfD * 0.5 + 0.008 * S;
    for (const [idx, sy] of [L.shelf1Y, L.shelf2Y].entries()) {
        const shelf = markNamedPart(makeMesh(`cab_interior_shelf_${idx + 1}`, makeRoundedBox(shelfW, 0.024 * S, shelfD, 0.006 * S, 2, L.smooth), matWoodLight));
        shelf.position.set(0, sy, shelfZ);
        const shelfLip = makeMesh(`cab_shelf_lip_${idx + 1}`, makeRoundedBox(shelfW - 0.012 * S, 0.030 * S, 0.016 * S, 0.005 * S, 1, 2.5), matWoodDark);
        shelfLip.position.set(0, sy - 0.004 * S, shelfZ + shelfD * 0.5 + 0.002 * S);
        animGroup.add(shelf, shelfLip);
    }

    const innerLightBar = makeMesh('cab_interior_light_bar', makeRoundedBox(shelfW * 0.68, 0.016 * S, 0.024 * S, 0.005 * S, 1, 2.5), matGlow, false);
    innerLightBar.position.set(0, L.mainCabY0 + L.mainCabH - L.wallT - 0.010 * S, 0.06 * S);
    animGroup.add(innerLightBar);

    const vaseGeo = makeLatheProfile([
        [0, 0], [0.042 * S, 0], [0.056 * S, 0.045 * S], [0.068 * S, 0.115 * S],
        [0.034 * S, 0.175 * S], [0.044 * S, 0.215 * S], [0.036 * S, 0.220 * S], [0, 0.220 * S]
    ], 14);
    const vase = makeMesh('cab_prop_ceramic_vase', vaseGeo, matCeramic);
    vase.position.set(-shelfW * 0.26, L.shelf1Y + 0.010 * S, shelfZ + 0.01 * S);
    vase.rotation.y = 0.25;
    animGroup.add(vase);
    vaseGeo.dispose();

    for (let b = 0; b < 2; b++) {
        const bk = makeMesh(`cab_prop_book_${b + 1}`, makeRoundedBox(0.18 * S, 0.036 * S, 0.14 * S, 0.006 * S, 1, 2.5), b === 0 ? matVelvet : matWoodDark);
        bk.position.set(shelfW * 0.20, L.shelf1Y + 0.028 * S + b * 0.035 * S, shelfZ + 0.01 * S);
        bk.rotation.y = (b === 0 ? 0.08 : -0.14) + (rand() - 0.5) * 0.05;
        animGroup.add(bk);
    }
    const trinketBox = makeMesh('cab_prop_trinket_box', makeRoundedBox(0.16 * S, 0.085 * S, 0.12 * S, 0.009 * S, 2, 2.4), matWoodDark);
    trinketBox.position.set(-shelfW * 0.14, L.shelf2Y + 0.052 * S, shelfZ);
    trinketBox.rotation.y = 0.12;
    const trinketClasp = makeMesh('cab_prop_trinket_clasp', makeRoundedBox(0.036 * S, 0.022 * S, 0.014 * S, 0.004 * S, 1, 2.5), matBrass);
    trinketClasp.position.set(-shelfW * 0.14 + 0.008 * S, L.shelf2Y + 0.058 * S, shelfZ + 0.062 * S);
    animGroup.add(trinketBox, trinketClasp);

    const pilasterGeo = makeLatheProfile([
        [0, 0], [0.028 * S, 0], [0.028 * S, 0.045 * S], [0.022 * S, 0.075 * S],
        [0.024 * S, L.mainCabH * 0.5], [0.022 * S, L.mainCabH - 0.075 * S],
        [0.030 * S, L.mainCabH - 0.040 * S], [0.030 * S, L.mainCabH], [0, L.mainCabH]
    ], 12);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const pilF = markNamedPart(makeMesh(`cab_pilaster_front_${tag}`, pilasterGeo, matWoodDark));
        pilF.position.set(sx * (L.cabW * 0.5 + 0.004 * S), L.mainCabY0, L.cabD * 0.5 - 0.010 * S);
        const pilB = makeMesh(`cab_pilaster_back_${tag}`, pilasterGeo, matWoodDark);
        pilB.position.set(sx * (L.cabW * 0.5 + 0.004 * S), L.mainCabY0, -L.cabD * 0.5 + 0.010 * S);
        animGroup.add(pilF, pilB);

        const sidePanel = markNamedPart(makeMesh(`cab_side_wainscot_${tag}`, makeRecessedPanel(0.026 * S, L.mainCabH - 0.14 * S, L.cabD - 0.14 * S, 0.036 * S, 0.014 * S, 0.006 * S, { upAxis: sx > 0 ? '+x' : '-x' }), matWoodLight));
        sidePanel.position.set(sx * (L.cabW * 0.5 + 0.006 * S), L.mainCabY0 + L.mainCabH * 0.5, 0);
        animGroup.add(sidePanel);
    }
    pilasterGeo.dispose();

    const rearBayW = (L.cabW - 0.14 * S) * 0.5;
    for (const sx of [-1, 1]) {
        const rearPanel = markNamedPart(makeMesh(`cab_rear_wainscot_${sx > 0 ? 'l' : 'r'}`, makeRecessedPanel(rearBayW, L.mainCabH - 0.14 * S, 0.024 * S, 0.034 * S, 0.014 * S, 0.006 * S, { upAxis: '-z' }), matWoodDark));
        rearPanel.position.set(sx * (rearBayW * 0.5 + 0.018 * S), L.mainCabY0 + L.mainCabH * 0.5, -L.cabD * 0.5 - 0.005 * S);
        animGroup.add(rearPanel);
    }
    const rearStile = makeMesh('cab_rear_center_stile', makeRoundedBox(0.044 * S, L.mainCabH + L.drawerZoneH - 0.06 * S, 0.022 * S, 0.006 * S, 1, 2.5), matWood);
    rearStile.position.set(0, L.drawerZoneY0 + (L.mainCabH + L.drawerZoneH) * 0.5, -L.cabD * 0.5 - 0.008 * S);
    const rearLouver = makeMesh('cab_rear_vent_panel', makeRecessedPanel(L.cabW * 0.56, L.drawerZoneH - 0.07 * S, 0.022 * S, 0.020 * S, 0.012 * S, 0.005 * S, { upAxis: '-z' }), matWoodDark);
    rearLouver.position.set(0, L.drawerZoneY0 + L.drawerZoneH * 0.5, -L.cabD * 0.5 - 0.006 * S);
    animGroup.add(rearStile, rearLouver);

    const doorCenterY = L.mainCabY0 + L.mainCabH * 0.5;
    const doorMaxRad = 1.45;
    const knobGeo = makeLatheProfile([
        [0, 0], [0.014 * S, 0], [0.010 * S, 0.014 * S], [0.022 * S, 0.026 * S], [0.018 * S, 0.038 * S], [0, 0.040 * S]
    ], 12);
    const hingeGeo = makeLatheProfile([
        [0, 0], [0.011 * S, 0], [0.011 * S, 0.056 * S], [0, 0.056 * S]
    ], 10);

    for (const sgn of [1, -1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const openRotY = sgn > 0 ? openAmount * doorMaxRad : -openAmount * doorMaxRad;
        const doorPivot = markNamedPart(mountPivotAtLocal(`door_${tag}_pivot`, animGroup, [sgn * L.doorHingeX, doorCenterY, L.doorHingeZ], {
            role: 'cabinet_door', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: sgn > 0 ? [0, 115] : [-115, 0] }, defaultOpenRatio: openAmount
        }));
        const doorOff = makeOffsetGroup(doorPivot, `door_${tag}_open_offset`, { rot: [0, openRotY, 0] });

        const localCenterX = -sgn * (L.doorW * 0.5 + 0.004 * S);
        const doorFrame = markNamedPart(makeMesh(`cab_door_frame_${tag}`, makeRecessedPanel(L.doorW, L.doorH, L.doorT, 0.052 * S, 0.014 * S, 0.007 * S, { upAxis: '+z' }), matWood));
        doorFrame.position.set(localCenterX, 0, L.doorT * 0.5);

        const reliefW = L.doorW - 0.13 * S;
        const reliefH = L.doorH - 0.15 * S;
        const reliefPanel = makeMesh(`cab_door_relief_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(reliefW, reliefH, 0.016 * S, 0.006 * S, 2, L.smooth)), matWoodLight);
        reliefPanel.position.set(localCenterX, 0, L.doorT - 0.006 * S);

        doorOff.add(doorFrame, reliefPanel);
        mountSurfaceDecal(`cab_door_carving_${tag}`, reliefPanel, matCarvingDecal, [reliefW * 0.88, reliefH * 0.88], {
            face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: doorOff
        });

        for (const cx of [-1, 1]) {
            for (const cy of [-1, 1]) {
                const boss = makeMesh(`cab_door_boss_${tag}_${cx > 0 ? 'a' : 'b'}_${cy > 0 ? 't' : 'b'}`, makeRoundedBox(0.032 * S, 0.032 * S, 0.014 * S, 0.006 * S, 1, 2.4), matWoodDark);
                boss.position.set(localCenterX + cx * (L.doorW * 0.5 - 0.028 * S), cy * (L.doorH * 0.5 - 0.028 * S), L.doorT + 0.004 * S);
                boss.rotation.z = Math.PI * 0.25;
                doorOff.add(boss);
            }
        }

        const pullX = -sgn * (L.doorW - 0.044 * S);
        const escutcheon = makeMesh(`cab_door_escutcheon_${tag}`, makeRoundedBox(0.032 * S, 0.095 * S, 0.010 * S, 0.005 * S, 1, 2.5), matBrass);
        escutcheon.position.set(pullX, -0.02 * S, L.doorT + 0.005 * S);
        const pullKnob = makeMesh(`cab_door_knob_${tag}`, knobGeo, matBrass);
        pullKnob.rotation.x = Math.PI * 0.5;
        pullKnob.position.set(pullX, -0.02 * S, L.doorT + 0.008 * S);
        doorOff.add(escutcheon, pullKnob);

        for (const hy of [-L.doorH * 0.34, L.doorH * 0.34]) {
            const hinge = makeMesh(`cab_door_hinge_${tag}_${hy > 0 ? 'top' : 'bot'}`, hingeGeo, matBrass);
            hinge.position.set(0, hy - 0.028 * S, 0.006 * S);
            doorOff.add(hinge);
        }
    }
    knobGeo.dispose();
    hingeGeo.dispose();

    const drawerCenterY = L.drawerZoneY0 + L.drawerZoneH * 0.5;
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_lower_pivot', animGroup, [0, drawerCenterY, L.cabD * 0.5 - 0.008 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_lower_offset', { pos: [0, 0, openAmount * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh('cab_drawer_box', makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.022 * S, L.drawerH * 0.78, 0.006 * S, { upAxis: '+y' }), matWoodLight));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);
    const drawerLiner = makeMesh('cab_drawer_liner', makeRoundedBox(L.drawerW - 0.056 * S, 0.012 * S, L.drawerD - 0.056 * S, 0.004 * S, 1, 2.5), matVelvet);
    drawerLiner.position.set(0, -L.drawerH * 0.32, -L.drawerD * 0.5);
    const drawerFront = markNamedPart(makeMesh('cab_drawer_front', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.024 * S, L.drawerH + 0.018 * S, 0.028 * S, 0.008 * S, 2, L.smooth)), matWood));
    drawerFront.position.set(0, 0, 0.010 * S);
    const drawerTrim = makeMesh('cab_drawer_carved_frame', makeRecessedPanel(L.drawerW - 0.04 * S, L.drawerH - 0.036 * S, 0.014 * S, 0.022 * S, 0.008 * S, 0.004 * S, { upAxis: '+z' }), matWoodDark);
    drawerTrim.position.set(0, 0, 0.026 * S);
    const drawerKeyplate = makeMesh('cab_drawer_keyplate', makeRoundedBox(0.032 * S, 0.048 * S, 0.010 * S, 0.005 * S, 1, 2.5), matBrass);
    drawerKeyplate.position.set(0, 0, 0.032 * S);
    drawerOff.add(drawerBox, drawerLiner, drawerFront, drawerTrim, drawerKeyplate);

    for (const sx of [-1, 1]) {
        const px = sx * L.drawerW * 0.28;
        const backplate = makeMesh(`cab_drawer_pull_plate_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.11 * S, 0.034 * S, 0.010 * S, 0.005 * S, 1, 2.5), matBrass);
        backplate.position.set(px, 0, 0.032 * S);
        drawerOff.add(backplate);
        makeStrutBetween(`cab_drawer_handle_${sx > 0 ? 'l' : 'r'}`, [px - 0.040 * S, -0.006 * S, 0.052 * S], [px + 0.040 * S, -0.006 * S, 0.052 * S], 0.008 * S, matBrass, { parent: drawerOff, embed: 0.006 * S });
        makeStrutBetween(`cab_drawer_post_a_${sx > 0 ? 'l' : 'r'}`, [px - 0.036 * S, 0, 0.032 * S], [px - 0.036 * S, -0.006 * S, 0.052 * S], 0.007 * S, matBrass, { parent: drawerOff, embed: 0.006 * S });
        makeStrutBetween(`cab_drawer_post_b_${sx > 0 ? 'l' : 'r'}`, [px + 0.036 * S, 0, 0.032 * S], [px + 0.036 * S, -0.006 * S, 0.052 * S], 0.007 * S, matBrass, { parent: drawerOff, embed: 0.006 * S });
    }

    const corniceLow = markNamedPart(makeMesh('cab_cornice_low', makeRoundedBox(L.cabW + 0.056 * S, L.corniceH * 0.48, L.cabD + 0.048 * S, 0.012 * S, 2, L.smooth), matWoodDark));
    corniceLow.position.set(0, L.corniceY0 + L.corniceH * 0.24, 0);
    const corniceTop = markNamedPart(makeMesh('cab_cornice_top', bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.110 * S, L.corniceH * 0.56, L.cabD + 0.092 * S, 0.016 * S, 2, L.smooth)), matWood));
    corniceTop.position.set(0, L.corniceY0 + L.corniceH * 0.72, 0);
    animGroup.add(corniceLow, corniceTop);

    const dentilCount = Math.max(7, Math.round(L.cabW / (0.095 * S)));
    const dentilSpan = L.cabW - 0.08 * S;
    for (let i = 0; i < dentilCount; i++) {
        const t = dentilCount > 1 ? i / (dentilCount - 1) - 0.5 : 0;
        const dentil = makeMesh(`cab_dentil_${i + 1}`, makeRoundedBox(0.032 * S, 0.024 * S, 0.022 * S, 0.005 * S, 1, 2.5), matWoodLight);
        dentil.position.set(t * dentilSpan, L.corniceY0 - 0.004 * S, L.cabD * 0.5 + 0.014 * S);
        animGroup.add(dentil);
    }

    if (L.hasCrownCrest) {
        const crestW = L.cabW * 0.76;
        const crestH = 0.21 * S;
        const crestGeo = makeBeveledExtrude([
            [-crestW * 0.5, 0], [crestW * 0.5, 0], [crestW * 0.44, crestH * 0.38],
            [crestW * 0.26, crestH * 0.62], [crestW * 0.14, crestH * 0.92], [0, crestH],
            [-crestW * 0.14, crestH * 0.92], [-crestW * 0.26, crestH * 0.62], [-crestW * 0.44, crestH * 0.38]
        ], 0.044 * S, 0.009 * S, { axis: 'z', bevelSegments: 2 });
        const crestMesh = markNamedPart(makeMesh('cab_crown_crest', bakeConvexEdgeHighlight(crestGeo), matWoodDark));
        crestMesh.position.set(0, L.bodyTopY - 0.008 * S, L.cabD * 0.26);
        animGroup.add(crestMesh);

        const rMedallion = 0.068 * S;
        const medallionGeo = makeLatheProfile([
            [0, 0], [rMedallion, 0], [rMedallion, 0.024 * S], [rMedallion * 0.86, 0.030 * S], [0, 0.030 * S]
        ], 16);
        const medallion = markNamedPart(makeMesh('cab_crest_medallion', medallionGeo, matBrass));
        medallion.rotation.x = Math.PI * 0.5;
        medallion.position.set(0, L.bodyTopY + crestH * 0.46, L.cabD * 0.26 + 0.014 * S);
        animGroup.add(medallion);
        medallionGeo.dispose();

        const medallionFace = makeMesh('cab_crest_medallion_disc', makeRoundedBox(rMedallion * 1.56, rMedallion * 1.56, 0.008 * S, 0.003 * S, 1, 2.5), matWoodDark);
        medallionFace.position.set(0, L.bodyTopY + crestH * 0.46, L.cabD * 0.26 + 0.044 * S);
        animGroup.add(medallionFace);
        mountSurfaceDecal('cab_crest_sunburst_decal', medallionFace, matMedallionDecal, [rMedallion * 1.48, rMedallion * 1.48], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
        });

        const crestGem = makeMesh('cab_crest_night_gem', new THREE.SphereGeometry(0.016 * S, 10, 8), matGlow, false);
        crestGem.position.set(0, L.bodyTopY + crestH * 0.46, L.cabD * 0.26 + 0.054 * S);
        animGroup.add(crestGem);

        const finialGeo = makeLatheProfile([
            [0, 0], [0.032 * S, 0], [0.026 * S, 0.022 * S], [0.016 * S, 0.042 * S],
            [0.030 * S, 0.088 * S], [0.022 * S, 0.128 * S], [0.008 * S, 0.156 * S], [0, 0.168 * S]
        ], 12);
        for (const sx of [-1, 1]) {
            const fin = markNamedPart(makeMesh(`cab_crown_finial_${sx > 0 ? 'l' : 'r'}`, finialGeo, matWoodDark));
            fin.position.set(sx * (L.cabW * 0.5 + 0.006 * S), L.bodyTopY - 0.006 * S, L.cabD * 0.5 - 0.016 * S);
            const finRing = makeMesh(`cab_finial_ring_${sx > 0 ? 'l' : 'r'}`, makeLatheProfile([[0, 0], [0.022 * S, 0], [0.022 * S, 0.014 * S], [0, 0.014 * S]], 10), matBrass);
            finRing.position.set(sx * (L.cabW * 0.5 + 0.006 * S), L.bodyTopY + 0.032 * S, L.cabD * 0.5 - 0.016 * S);
            animGroup.add(fin, finRing);
        }
        finialGeo.dispose();
    }

    addSocket('top_stack', animGroup, [0, L.bodyTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', animGroup, [0, L.shelf1Y + 0.012 * S, 0.02 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'vfx_status'] });
    addSocket('slot_1', animGroup, [0, L.shelf2Y + 0.012 * S, 0.02 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('slot_2', drawerOff, [0, -L.drawerH * 0.25, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addAutoCollider(animGroup, { name: 'col_cabinet_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}