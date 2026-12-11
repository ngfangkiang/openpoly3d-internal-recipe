// Asset: wooden_tavern_chair | Pack: interior | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: static_diorama | Pivot: bottom-center

export const meta = {
    id: 'wooden_tavern_chair',
    name: 'Wooden Tavern Chair',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.42, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating_chair', 'tavern_furniture', 'surface_placement'],
    sceneTags: ['chair', 'tavern', 'furniture', 'wood', 'medieval', 'interior', 'seating', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'aged_oak', options: ['aged_oak', 'dark_walnut', 'hearth_pine'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        backHeight: { type: 'number', group: 'proportion', default: 0.96, min: 0.84, max: 1.12, step: 0.04 },
        hasArmrests: { type: 'boolean', group: 'structure', default: true },
        hasCushion: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Oak Captain Tavern Chair', values: { colorway: 'aged_oak', accentColor: '', backHeight: 0.96, hasArmrests: true, hasCushion: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Bare Barroom Side Chair', values: { colorway: 'hearth_pine', accentColor: '', backHeight: 0.84, hasArmrests: false, hasCushion: false, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'High-Back Innkeeper Chair', values: { colorway: 'dark_walnut', accentColor: '#D4A24C', backHeight: 1.12, hasArmrests: true, hasCushion: true, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Hearthside Evening Chair', values: { colorway: 'aged_oak', accentColor: '#FF9E2C', backHeight: 1.00, hasArmrests: true, hasCushion: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Armless Cushioned Chair', values: { colorway: 'dark_walnut', accentColor: '#C93B4B', backHeight: 0.92, hasArmrests: false, hasCushion: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['wooden_tavern_table', 'oak_ale_barrel', 'iron_wall_sconce', 'stone_hearth_fireplace'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['aged_oak', 'dark_walnut', 'hearth_pine'], 'aged_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const backHeight = clamp(options.backHeight, 0.84, 1.12, 0.96);
    const hasArmrests = options.hasArmrests !== undefined ? Boolean(options.hasArmrests) : true;
    const hasCushion = options.hasCushion !== undefined ? Boolean(options.hasCushion) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, backHeight, hasArmrests, hasCushion, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        aged_oak: { wood: '#9C6B3F', woodDark: '#6E4726', cushion: '#8C332B', iron: '#3A414A', brass: '#D4A24C', glow: '#FF9E2C' },
        dark_walnut: { wood: '#5C3A21', woodDark: '#3E2514', cushion: '#3B5E47', iron: '#2F353D', brass: '#D9AE5B', glow: '#FFB347' },
        hearth_pine: { wood: '#C4945A', woodDark: '#8F6434', cushion: '#36588A', iron: '#454D57', brass: '#CFA049', glow: '#FFAE42' }
    };
    const pal = PALETTES[colorway] || PALETTES.aged_oak;
    const cushionHex = resolveHex(accentColor, pal.cushion);
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        smooth: roleProfile.smoothness || 2.35,
        seatW: 0.48 * S,
        seatD: 0.46 * S,
        seatThick: 0.048 * S,
        seatTopY: 0.44 * S,
        apronH: 0.072 * S,
        apronThick: 0.030 * S,
        legHalfX: 0.195 * S,
        legHalfZ: 0.185 * S,
        legSplay: 0.016 * S,
        rLegBot: 0.022 * S,
        rLegMid: 0.032 * S,
        rLegTop: 0.028 * S,
        stretcherY: 0.145 * S,
        frontFootY: 0.125 * S,
        totalH: backHeight * S,
        stileHalfX: 0.195 * S,
        stileZ: -0.195 * S,
        backRakeZ: -0.042 * S,
        crestH: 0.088 * S,
        rSpindle: 0.015 * S,
        rMedallion: 0.052 * S,
        rRivet: 0.009 * S,
        armY: 0.645 * S,
        armW: 0.056 * S,
        armThick: 0.034 * S,
        cushionW: 0.42 * S,
        cushionD: 0.40 * S,
        cushionH: 0.042 * S
    });

    const matWood = makeMat('mat_tavern_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02, weathering: 'subtle'
    });
    const matWoodDark = makeMat('mat_tavern_wood_dark', 'wood_natural', {
        color: pal.woodDark, roughness: 0.78, metalness: 0.02, weathering: 'subtle'
    });
    const matCushion = makeMat('mat_tavern_cushion', 'cloth_accent', {
        color: cushionHex, roughness: 0.84, metalness: 0.02, microKind: 'leather'
    });
    const matIron = makeMat('mat_tavern_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, weathering: 'subtle'
    });
    const matBrass = makeMat('mat_tavern_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matHearthGlow = makeMat('mat_tavern_hearth_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.0,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.0,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_tavern_crest_decal', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
        ctx.fillStyle = '#3B2414';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.06;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.88, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#F2CF7E';
        ctx.beginPath();
        ctx.roundRect(cx - w * 0.14, cy - h * 0.14, w * 0.24, h * 0.30, w * 0.04);
        ctx.fill();
        ctx.strokeStyle = '#F2CF7E';
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx + w * 0.12, cy + h * 0.01, w * 0.09, -Math.PI * 0.45, Math.PI * 0.45);
        ctx.stroke();
        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        ctx.arc(cx - w * 0.08, cy - h * 0.17, w * 0.075, 0, Math.PI * 2);
        ctx.arc(cx + w * 0.02, cy - h * 0.19, w * 0.085, 0, Math.PI * 2);
        ctx.arc(cx + w * 0.10, cy - h * 0.15, w * 0.06, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.42, metalness: 0.25 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.aged_oak;
        const cHex = rHex(applied.accentColor, p.cushion);
        const gHex = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tavern_wood) matByName.mat_tavern_wood.color.set(p.wood);
        if (matByName.mat_tavern_wood_dark) matByName.mat_tavern_wood_dark.color.set(p.woodDark);
        if (matByName.mat_tavern_cushion) matByName.mat_tavern_cushion.color.set(cHex);
        if (matByName.mat_tavern_iron) matByName.mat_tavern_iron.color.set(p.iron);
        if (matByName.mat_tavern_brass) matByName.mat_tavern_brass.color.set(p.brass);
        if (matByName.mat_tavern_hearth_glow) {
            matByName.mat_tavern_hearth_glow.color.set(gHex);
            setDayEmissive(matByName.mat_tavern_hearth_glow, gHex, 0.0);
            setNightEmissive(matByName.mat_tavern_hearth_glow, gHex, 1.45);
        }
    });

    // 1. Multi-Plank Contoured Seat & Perimeter Apron Frame
    const plankW = (L.seatW - 0.012 * S) / 3;
    const seatCenterY = L.seatTopY - L.seatThick * 0.5;
    for (const [idx, tag] of ['l', 'c', 'r'].entries()) {
        const px = (idx - 1) * (plankW + 0.004 * S);
        const jitterY = (rand() - 0.5) * 0.002 * S;
        const plank = markNamedPart(makeMesh(
            `chair_seat_plank_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(plankW, L.seatThick, L.seatD, 0.012 * S, 2, L.smooth)),
            idx === 1 ? matWood : matWoodDark
        ));
        plank.position.set(px, seatCenterY + jitterY, 0);
        animGroup.add(plank);
    }

    const apronY = L.seatTopY - L.seatThick - L.apronH * 0.5 + 0.010 * S;
    const apronSpanX = L.legHalfX * 2 + 0.01 * S;
    const apronSpanZ = L.legHalfZ * 2 + 0.01 * S;
    const apronF = markNamedPart(makeMesh('chair_apron_front', makeRoundedBox(apronSpanX, L.apronH, L.apronThick, 0.007 * S, 2, L.smooth), matWoodDark));
    apronF.position.set(0, apronY, L.legHalfZ - 0.008 * S);
    const apronB = markNamedPart(makeMesh('chair_apron_back', makeRoundedBox(apronSpanX, L.apronH, L.apronThick, 0.007 * S, 2, L.smooth), matWoodDark));
    apronB.position.set(0, apronY, -L.legHalfZ + 0.008 * S);
    animGroup.add(apronF, apronB);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const apronS = makeMesh(`chair_apron_side_${tag}`, makeRoundedBox(L.apronThick, L.apronH, apronSpanZ, 0.007 * S, 2, L.smooth), matWoodDark);
        apronS.position.set(sgn * (L.legHalfX - 0.008 * S), apronY, 0);
        animGroup.add(apronS);
    }

    // 2. Turned Splayed Legs, Forged-Iron Ferrules, H-Stretchers & Corner Brackets
    const legH = L.seatTopY - L.seatThick * 0.45;
    const legGeo = makeLatheProfile([
        [0, 0], [L.rLegBot, 0], [L.rLegBot * 1.18, 0.045 * S],
        [L.rLegMid * 0.85, 0.14 * S], [L.rLegMid, 0.24 * S],
        [L.rLegTop * 0.92, legH * 0.78], [L.rLegTop * 1.08, legH], [0, legH]
    ], 12);
    const ferruleGeo = makeLatheProfile([
        [0, 0], [L.rLegBot * 1.08, 0], [L.rLegBot * 1.24, 0.048 * S], [0, 0.048 * S]
    ], 10);
    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.048 * S, 0.056 * S, 0.006 * S, 1, 2.5));
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const topX = sx * L.legHalfX;
            const topZ = sz * L.legHalfZ;
            const botX = sx * (L.legHalfX + L.legSplay);
            const botZ = sz * (L.legHalfZ + L.legSplay);
            const leg = markNamedPart(makeMesh(`chair_leg_${tag}`, legGeo, matWood));
            leg.position.set(botX, 0, botZ);
            leg.rotation.set(-sz * 0.036, 0, sx * 0.036);
            const fer = makeMesh(`chair_ferrule_${tag}`, ferruleGeo, matIron);
            fer.position.set(botX, 0, botZ);
            fer.rotation.set(-sz * 0.036, 0, sx * 0.036);
            const brk = makeMesh(`chair_corner_bracket_${tag}`, bracketGeo, matIron);
            brk.position.set(topX - sx * 0.012 * S, apronY - 0.008 * S, topZ - sz * 0.012 * S);
            const riv = makeMesh(`chair_corner_rivet_${tag}`, rivetGeo, matBrass);
            riv.position.set(topX + sx * 0.016 * S, apronY - 0.008 * S, topZ + sz * 0.016 * S);
            animGroup.add(leg, fer, brk, riv);
        }
        const sideTag = sx > 0 ? 'l' : 'r';
        const sxPos = sx * (L.legHalfX + L.legSplay * 0.65);
        const szOff = L.legHalfZ + L.legSplay * 0.65;
        makeStrutBetween(
            `chair_stretcher_side_${sideTag}`,
            [sxPos, L.stretcherY, -szOff], [sxPos, L.stretcherY, szOff],
            0.018 * S, matWoodDark, { parent: animGroup, embed: 0.016 * S }
        );
    }
    legGeo.dispose();
    ferruleGeo.dispose();
    bracketGeo.dispose();

    const midStrX = L.legHalfX + L.legSplay * 0.65;
    makeStrutBetween(
        'chair_stretcher_center',
        [-midStrX, L.stretcherY, -0.02 * S], [midStrX, L.stretcherY, -0.02 * S],
        0.018 * S, matWoodDark, { parent: animGroup, embed: 0.016 * S }
    );
    makeStrutBetween(
        'chair_stretcher_footrest',
        [-midStrX, L.frontFootY, L.legHalfZ + L.legSplay * 0.72],
        [midStrX, L.frontFootY, L.legHalfZ + L.legSplay * 0.72],
        0.019 * S, matWood, { parent: animGroup, embed: 0.016 * S }
    );
    const scuffPlate = makeMesh('chair_footrest_iron_guard', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.012 * S, 0.036 * S, 0.004 * S, 1, 2.5)), matIron);
    scuffPlate.position.set(0, L.frontFootY + 0.015 * S, L.legHalfZ + L.legSplay * 0.72);
    animGroup.add(scuffPlate);

    // 3. Raked Backrest Stiles, Turned Finials, Rails, Spindles, Splat & Rear Detail
    const backSpanH = L.totalH - L.seatTopY;
    const backRakeRad = Math.atan2(-L.backRakeZ, backSpanH);
    const stileLen = Math.hypot(backSpanH, -L.backRakeZ) + 0.02 * S;
    const stileGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, stileLen, 0.048 * S, 0.012 * S, 2, L.smooth));
    const finialGeo = makeLatheProfile([
        [0, 0], [0.022 * S, 0], [0.016 * S, 0.016 * S], [0.029 * S, 0.044 * S],
        [0.018 * S, 0.068 * S], [0.006 * S, 0.082 * S], [0, 0.085 * S]
    ], 12);

    const evalBackZ = (y) => L.stileZ + ((y - L.seatTopY) / backSpanH) * L.backRakeZ;

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sx = sgn * L.stileHalfX;
        const stile = markNamedPart(makeMesh(`chair_back_stile_${tag}`, stileGeo, matWood));
        stile.position.set(sx, L.seatTopY + backSpanH * 0.5 - 0.01 * S, evalBackZ(L.seatTopY + backSpanH * 0.5));
        stile.rotation.x = -backRakeRad;
        const finial = makeMesh(`chair_back_finial_${tag}`, finialGeo, matWoodDark);
        finial.position.set(sx, L.totalH - 0.008 * S, evalBackZ(L.totalH));
        finial.rotation.x = -backRakeRad;
        animGroup.add(stile, finial);
    }
    stileGeo.dispose();
    finialGeo.dispose();

    const crestY = L.totalH - L.crestH * 0.58;
    const lowerRailY = L.seatTopY + 0.095 * S;
    const railInnerW = L.stileHalfX * 2 - 0.01 * S;

    const crestRail = markNamedPart(makeMesh(
        'chair_back_crest_rail',
        bakeConvexEdgeHighlight(makeRoundedBox(railInnerW + 0.025 * S, L.crestH, 0.044 * S, 0.014 * S, 2, L.smooth)),
        matWood
    ));
    crestRail.position.set(0, crestY, evalBackZ(crestY));
    crestRail.rotation.x = -backRakeRad;

    const lowerRail = makeMesh(
        'chair_back_lower_rail',
        bakeConvexEdgeHighlight(makeRoundedBox(railInnerW, 0.052 * S, 0.036 * S, 0.009 * S, 2, L.smooth)),
        matWoodDark
    );
    lowerRail.position.set(0, lowerRailY, evalBackZ(lowerRailY));
    lowerRail.rotation.x = -backRakeRad;
    animGroup.add(crestRail, lowerRail);

    const splatH = Math.max(0.16 * S, (crestY - lowerRailY) + 0.02 * S);
    const splatMidY = (crestY + lowerRailY) * 0.5;
    const splatPanel = markNamedPart(makeMesh(
        'chair_back_splat_panel',
        makeRecessedPanel(0.145 * S, splatH, 0.034 * S, 0.022 * S, 0.010 * S, 0.006 * S, { upAxis: '-z' }),
        matWoodDark
    ));
    splatPanel.position.set(0, splatMidY, evalBackZ(splatMidY));
    splatPanel.rotation.x = -backRakeRad;
    animGroup.add(splatPanel);

    // Front Tavern Crest Medallion & Decal
    const medGeo = makeLatheProfile([
        [0, 0], [L.rMedallion, 0], [L.rMedallion * 1.04, 0.010 * S],
        [L.rMedallion * 0.90, 0.018 * S], [0, 0.018 * S]
    ], 16);
    medGeo.rotateX(Math.PI * 0.5);
    const crestMedallion = markNamedPart(makeMesh('chair_crest_medallion', medGeo, matBrass));
    crestMedallion.position.set(0, crestY, evalBackZ(crestY) + 0.016 * S);
    crestMedallion.rotation.x = -backRakeRad;
    animGroup.add(crestMedallion);
    medGeo.dispose();

    mountSurfaceDecal(
        'chair_crest_emblem_decal', crestMedallion, matCrestDecal,
        [L.rMedallion * 1.62, L.rMedallion * 1.62],
        { face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, conformToSurface: 'auto' }
    );

    // Flanking Turned Spindles
    const spindleLen = Math.max(0.14 * S, (crestY - lowerRailY) + 0.025 * S);
    const spindleGeo = makeLatheProfile([
        [0, -spindleLen * 0.5], [L.rSpindle * 0.85, -spindleLen * 0.5],
        [L.rSpindle * 1.15, -spindleLen * 0.22], [L.rSpindle * 0.80, 0],
        [L.rSpindle * 1.15, spindleLen * 0.22], [L.rSpindle * 0.85, spindleLen * 0.5],
        [0, spindleLen * 0.5]
    ], 10);
    for (const sgn of [-1, 1]) {
        const sp = makeMesh(`chair_back_spindle_${sgn > 0 ? 'l' : 'r'}`, spindleGeo, matWood);
        sp.position.set(sgn * 0.125 * S, splatMidY, evalBackZ(splatMidY));
        sp.rotation.x = -backRakeRad;
        animGroup.add(sp);
    }
    spindleGeo.dispose();

    // Rear Iron Reinforcement Strap & Asymmetric Cloak/Lantern Hook (Back-3/4 Polish + Night Accent)
    const rearStrapY = crestY - 0.012 * S;
    const rearStrap = markNamedPart(makeMesh(
        'chair_rear_iron_strap',
        bakeConvexEdgeHighlight(makeRoundedBox(railInnerW + 0.04 * S, 0.032 * S, 0.012 * S, 0.004 * S, 1, 2.5)),
        matIron
    ));
    rearStrap.position.set(0, rearStrapY, evalBackZ(rearStrapY) - 0.024 * S);
    rearStrap.rotation.x = -backRakeRad;
    animGroup.add(rearStrap);

    for (const sgn of [-1, 1]) {
        const backRiv = makeMesh(`chair_rear_strap_rivet_${sgn > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
        backRiv.position.set(sgn * (L.stileHalfX - 0.012 * S), rearStrapY, evalBackZ(rearStrapY) - 0.031 * S);
        animGroup.add(backRiv);
    }

    const hookY = L.seatTopY + backSpanH * 0.58;
    const hookZ = evalBackZ(hookY) - 0.022 * S;
    const hookBase = makeMesh('chair_rear_cloak_hook', bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.056 * S, 0.022 * S, 0.006 * S, 1, 2.5)), matIron);
    hookBase.position.set(L.stileHalfX + 0.014 * S, hookY, hookZ);
    const hookPeg = makeMesh('chair_rear_hook_peg', makeRoundedBox(0.020 * S, 0.020 * S, 0.044 * S, 0.006 * S, 1, 2.5), matIron);
    hookPeg.position.set(L.stileHalfX + 0.020 * S, hookY - 0.010 * S, hookZ - 0.024 * S);
    hookPeg.rotation.x = 0.35;
    const hearthCharm = makeMesh('chair_hearth_amber_charm', new THREE.SphereGeometry(0.013 * S, 8, 6), matHearthGlow, false);
    hearthCharm.position.set(L.stileHalfX + 0.020 * S, hookY - 0.032 * S, hookZ - 0.034 * S);
    animGroup.add(hookBase, hookPeg, hearthCharm);

    // 4. Optional Armrests + Turned Front Supports + Iron Brackets
    if (hasArmrests) {
        const armPostH = L.armY - L.seatTopY + 0.018 * S;
        const armPostGeo = makeLatheProfile([
            [0, 0], [0.022 * S, 0], [0.016 * S, armPostH * 0.28],
            [0.026 * S, armPostH * 0.55], [0.018 * S, armPostH * 0.84],
            [0.024 * S, armPostH], [0, armPostH]
        ], 12);
        const armFrontZ = L.seatD * 0.5 - 0.055 * S;
        const armRearZ = evalBackZ(L.armY);
        const armLen = (armFrontZ - armRearZ) + 0.055 * S;
        const armMidZ = (armFrontZ + armRearZ) * 0.5 + 0.012 * S;
        const armGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.armW, L.armThick, armLen, 0.014 * S, 2, L.smooth));
        const armBrkGeo = makeRoundedBox(0.024 * S, 0.042 * S, 0.052 * S, 0.005 * S, 1, 2.5);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const ax = sgn * (L.stileHalfX + 0.016 * S);
            const arm = markNamedPart(makeMesh(`chair_armrest_${tag}`, armGeo, matWood));
            arm.position.set(ax, L.armY, armMidZ);
            arm.rotation.y = sgn * 0.03;
            const post = markNamedPart(makeMesh(`chair_arm_post_${tag}`, armPostGeo, matWoodDark));
            post.position.set(ax, L.seatTopY - 0.012 * S, armFrontZ - 0.015 * S);
            const armBrk = makeMesh(`chair_arm_bracket_${tag}`, armBrkGeo, matIron);
            armBrk.position.set(sgn * (L.stileHalfX + 0.004 * S), L.armY - 0.012 * S, armRearZ + 0.014 * S);
            animGroup.add(arm, post, armBrk);
        }
        armPostGeo.dispose();
        armGeo.dispose();
        armBrkGeo.dispose();
    }

    // 5. Optional Plump Quilted Leather Cushion & Tie-Straps
    if (hasCushion) {
        const cushionY = L.seatTopY + L.cushionH * 0.5 - 0.004 * S;
        const cushion = markNamedPart(makeMesh(
            'chair_seat_cushion',
            makeRoundedBox(L.cushionW, L.cushionH, L.cushionD, 0.020 * S, 3, 2.2),
            matCushion
        ));
        cushion.position.set(0, cushionY, 0.012 * S);
        const welt = makeMesh(
            'chair_cushion_piping',
            makeRoundedBox(L.cushionW + 0.008 * S, 0.012 * S, L.cushionD + 0.008 * S, 0.006 * S, 2, 2.4),
            matWoodDark
        );
        welt.position.set(0, cushionY, 0.012 * S);
        animGroup.add(cushion, welt);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const tuft = makeMesh(`chair_cushion_tuft_${tag}`, rivetGeo, matBrass);
            tuft.position.set(sgn * 0.095 * S, L.seatTopY + L.cushionH - 0.006 * S, 0.012 * S);
            const tie = makeMesh(`chair_cushion_tie_${tag}`, makeRoundedBox(0.022 * S, 0.012 * S, 0.068 * S, 0.004 * S, 1, 2.4), matWoodDark);
            tie.position.set(sgn * (L.stileHalfX - 0.014 * S), L.seatTopY + 0.016 * S, -L.seatD * 0.5 + 0.025 * S);
            tie.rotation.y = sgn * 0.25;
            animGroup.add(tuft, tie);
        }
    }
    rivetGeo.dispose();

    // 6. Ergonomic Sockets & Analytical Colliders
    const seatSocketY = L.seatTopY + (hasCushion ? L.cushionH * 0.85 : 0);
    addSocket('seat_point', animGroup, [0, seatSocketY, 0.02 * S], [0, 0, 0], {
        accepts: ['character_rider', 'prop_small', 'pickup']
    });
    addSocket('wall_mount', animGroup, [L.stileHalfX + 0.020 * S, hookY - 0.010 * S, hookZ - 0.044 * S], [0, Math.PI, 0], {
        accepts: ['prop_small', 'pickup']
    });

    const baseHalfW = hasArmrests ? (L.stileHalfX + L.armW * 0.65) : (L.seatW * 0.52);
    const baseTopY = hasArmrests ? (L.armY + L.armThick * 0.5) : (L.seatTopY + (hasCushion ? L.cushionH : 0));
    addCollider({
        name: 'col_chair_base', type: 'box', parentNode: animGroup,
        center: [0, baseTopY * 0.5, 0],
        halfExtents: [baseHalfW, baseTopY * 0.5, L.seatD * 0.54],
        layer: 'prop'
    });
    addCollider({
        name: 'col_chair_backrest', type: 'box', parentNode: animGroup,
        center: [0, L.seatTopY + backSpanH * 0.5, evalBackZ(L.seatTopY + backSpanH * 0.5)],
        halfExtents: [L.stileHalfX + 0.03 * S, backSpanH * 0.52, 0.055 * S],
        layer: 'prop'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}