// Asset: carved_high_chair | Pack: interior | OpenPoly3D V1.0 Recipe
// Heirloom carved wooden high chair with turned splayed legs, scalloped crest backrest,
// hinged flip-up feeding tray (lid_pivot), sliding under-seat bib drawer, and optional quilted cushions.

export const meta = {
    id: 'carved_high_chair',
    name: 'Carved High Chair',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating_chair', 'openable_tray', 'openable_drawer', 'surface_placement'],
    sceneTags: ['chair', 'high_chair', 'furniture', 'nursery', 'carved', 'wood', 'artisan', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'walnut_heirloom', options: ['walnut_heirloom', 'honey_oak', 'ivory_nursery'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        backrestHeight: { type: 'number', group: 'proportion', default: 1.04, min: 0.94, max: 1.16, step: 0.04 },
        hasCushion: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.08, step: 0.02 }
    },
    presets: {
        default_hero: { label: 'Walnut Heirloom Chair', values: { colorway: 'walnut_heirloom', accentColor: '', backrestHeight: 1.04, hasCushion: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Honey Oak', values: { colorway: 'honey_oak', accentColor: '', backrestHeight: 0.94, hasCushion: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Tall Royal Open Tray', values: { colorway: 'walnut_heirloom', accentColor: '#D4A24C', backrestHeight: 1.16, hasCushion: true, openAmount: 0.8, nightMode: false, scale: 1.06 } },
        night_or_state: { label: 'Nursery Nightlight', values: { colorway: 'ivory_nursery', accentColor: '#FF9E2C', backrestHeight: 1.08, hasCushion: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Ivory Carved Classic', values: { colorway: 'ivory_nursery', accentColor: '#8FD3F4', backrestHeight: 1.00, hasCushion: false, openAmount: 0.6, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['carved_wooden_cradle', 'nursery_rocking_chair', 'artisan_changing_table', 'woven_toy_chest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['walnut_heirloom', 'honey_oak', 'ivory_nursery'], 'walnut_heirloom');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const backrestHeight = clamp(options.backrestHeight, 0.94, 1.16, 1.04);
    const hasCushion = options.hasCushion !== undefined ? Boolean(options.hasCushion) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.88, 1.08, 1.0);

    setAppliedOptions({ colorway, accentColor, backrestHeight, hasCushion, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });
    const smooth = clamp(roleProfile.smoothness, 2.2, 2.55, 2.35);

    const PALETTES = {
        walnut_heirloom: { wood: '#8B5A32', woodDark: '#5E3A1E', brass: '#D4A24C', cloth: '#C94B56', trim: '#F4E6CE', glow: '#FF9E2C' },
        honey_oak: { wood: '#C58E4E', woodDark: '#8F5F2B', brass: '#D8AE5A', cloth: '#3B8C5A', trim: '#FFF6E5', glow: '#FFB84D' },
        ivory_nursery: { wood: '#EFE5D4', woodDark: '#C8B598', brass: '#D4A24C', cloth: '#5B8FD9', trim: '#D99B82', glow: '#FFAE42' }
    };
    const pal = PALETTES[colorway] || PALETTES.walnut_heirloom;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        seatY: 0.50 * S,
        seatW: 0.42 * S,
        seatD: 0.40 * S,
        seatThick: 0.044 * S,
        apronH: 0.095 * S,
        apronY: 0.415 * S,
        footSpreadX: 0.255 * S,
        footSpreadZ: 0.250 * S,
        topLegX: 0.175 * S,
        topLegZ: 0.165 * S,
        footrestY: 0.275 * S,
        stretcherY: 0.155 * S,
        armY: 0.675 * S,
        backH: backrestHeight * S,
        backRakeRad: 0.105,
        trayW: 0.48 * S,
        trayD: 0.23 * S,
        trayThick: 0.036 * S,
        trayPivotZ: -0.02 * S,
        trayLocalY: 0.026 * S,
        trayLocalZ: 0.275 * S,
        drawerW: 0.26 * S,
        drawerH: 0.068 * S,
        drawerD: 0.27 * S,
        drawerStroke: 0.20 * S,
        rLegBase: 0.017 * S,
        rLegBelly: 0.025 * S,
        rLegTop: 0.023 * S,
        rSpindle: 0.011 * S
    });

    const matWood = makeMat('mat_chair_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.70, metalness: 0.03, weathering: roleProfile.weatheringPreset
    });
    const matWoodDark = makeMat('mat_chair_wood_dark', 'wood_natural', {
        color: pal.woodDark, roughness: 0.64, metalness: 0.04, weathering: roleProfile.weatheringPreset
    });
    const matBrass = makeMat('mat_chair_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matCloth = makeMat('mat_chair_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matTrim = makeMat('mat_chair_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGlow = makeMat('mat_chair_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_chair_crest_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, rad = Math.min(w, h) * 0.44;
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.stroke();
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.82, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#E8BE68';
        for (let i = 0; i < 8; i++) {
            const a = (i / 8) * Math.PI * 2;
            ctx.save();
            ctx.translate(cx + Math.cos(a) * rad * 0.52, cy + Math.sin(a) * rad * 0.52);
            ctx.rotate(a);
            ctx.beginPath();
            ctx.ellipse(0, 0, rad * 0.20, rad * 0.075, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
        }
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.16, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.34, metalness: 0.45 });

    const matGuildPlaque = makeCanvasDecal('mat_chair_guild_plaque', (ctx, w, h) => {
        ctx.fillStyle = '#3B2818';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#F2CF7E';
        ctx.font = 'bold 42px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ARTISAN', w * 0.5, h * 0.38, w - 48);
        ctx.font = 'bold 28px Georgia, serif';
        ctx.fillText('EST. 1894', w * 0.5, h * 0.68, w - 48);
    }, { width: 256, height: 128, transparent: false, roughness: 0.30, metalness: 0.52 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.walnut_heirloom;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_chair_wood) matByName.mat_chair_wood.color.set(p.wood);
        if (matByName.mat_chair_wood_dark) matByName.mat_chair_wood_dark.color.set(p.woodDark);
        if (matByName.mat_chair_brass) matByName.mat_chair_brass.color.set(p.brass);
        if (matByName.mat_chair_cloth) matByName.mat_chair_cloth.color.set(p.cloth);
        if (matByName.mat_chair_trim) matByName.mat_chair_trim.color.set(p.trim);
        if (matByName.mat_chair_glow) {
            matByName.mat_chair_glow.color.set(g);
            setDayEmissive(matByName.mat_chair_glow, g, 0.22);
            setNightEmissive(matByName.mat_chair_glow, g, 1.45);
        }
    });

    // 1. Splayed turned baluster legs with brass ferrules
    const legTopY = L.seatY - 0.025 * S;
    const legVec = new THREE.Vector3(L.topLegX - L.footSpreadX, legTopY, L.topLegZ - L.footSpreadZ);
    const legLen = legVec.length() + 0.015 * S;
    const legGeo = makeLatheProfile([
        [0, 0],
        [L.rLegBase, 0],
        [L.rLegBase * 1.15, legLen * 0.08],
        [L.rLegBase * 0.88, legLen * 0.14],
        [L.rLegBelly, legLen * 0.30],
        [L.rLegBase * 0.92, legLen * 0.46],
        [L.rLegBelly * 1.06, legLen * 0.52],
        [L.rLegBase * 0.96, legLen * 0.58],
        [L.rLegTop * 0.95, legLen * 0.82],
        [L.rLegTop * 1.12, legLen * 0.88],
        [L.rLegTop, legLen],
        [0, legLen]
    ], 12);
    const ferruleGeo = makeLatheProfile([
        [0, 0],
        [L.rLegBase * 1.08, 0],
        [L.rLegBase * 1.22, 0.048 * S],
        [0, 0.048 * S]
    ], 12);

    const evalLegAtY = (sx, sz, y) => {
        const t = clamp(y / legTopY, 0, 1, 0);
        return [
            sx * (L.footSpreadX + (L.topLegX - L.footSpreadX) * t),
            y,
            sz * (L.footSpreadZ + (L.topLegZ - L.footSpreadZ) * t)
        ];
    };

    const upVec = new THREE.Vector3(0, 1, 0);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const botP = new THREE.Vector3(sx * L.footSpreadX, 0, sz * L.footSpreadZ);
            const topP = new THREE.Vector3(sx * L.topLegX, legTopY, sz * L.topLegZ);
            const dir = topP.clone().sub(botP).normalize();

            const leg = markNamedPart(makeMesh(`chair_leg_${tag}`, legGeo, matWood));
            leg.position.copy(botP);
            leg.quaternion.setFromUnitVectors(upVec, dir);
            const fer = makeMesh(`chair_ferrule_${tag}`, ferruleGeo, matBrass);
            fer.position.copy(botP);
            fer.quaternion.setFromUnitVectors(upVec, dir);
            animGroup.add(leg, fer);
        }
        const sideTag = sx > 0 ? 'l' : 'r';
        const pF = evalLegAtY(sx, 1, L.stretcherY);
        const pB = evalLegAtY(sx, -1, L.stretcherY);
        makeStrutBetween(`chair_stretcher_${sideTag}`, pB, pF, 0.013 * S, matWoodDark, { parent: animGroup, embed: 0.015 * S });
        const midRing = makeMesh(`chair_stretcher_bead_${sideTag}`, makeLatheProfile([
            [0, -0.022 * S], [0.018 * S, -0.012 * S], [0.022 * S, 0], [0.018 * S, 0.012 * S], [0, 0.022 * S]
        ], 10), matBrass);
        midRing.rotation.x = Math.PI * 0.5;
        midRing.position.set((pF[0] + pB[0]) * 0.5, L.stretcherY, 0);
        animGroup.add(midRing);
    }
    legGeo.dispose();
    ferruleGeo.dispose();

    const rearL = evalLegAtY(1, -1, L.stretcherY - 0.02 * S);
    const rearR = evalLegAtY(-1, -1, L.stretcherY - 0.02 * S);
    makeStrutBetween('chair_stretcher_rear', rearR, rearL, 0.013 * S, matWoodDark, { parent: animGroup, embed: 0.015 * S });

    // 2. Sculpted footrest step & front stretcher
    const frL = evalLegAtY(1, 1, L.footrestY);
    const frR = evalLegAtY(-1, 1, L.footrestY);
    makeStrutBetween('chair_footrest_rail', frR, frL, 0.014 * S, matWoodDark, { parent: animGroup, embed: 0.015 * S });
    const footrestW = Math.abs(frL[0] - frR[0]) + 0.06 * S;
    const footrest = markNamedPart(makeMesh('chair_footrest_step', bakeConvexEdgeHighlight(makeRoundedBox(footrestW, 0.026 * S, 0.105 * S, 0.010 * S, 2, smooth)), matWood));
    footrest.position.set(0, L.footrestY + 0.012 * S, frL[2] + 0.032 * S);
    animGroup.add(footrest);
    for (const sx of [-1, 1]) {
        const bracket = makeMesh(`chair_footrest_cleat_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.028 * S, 0.032 * S, 0.08 * S, 0.008 * S, 1, 2.5), matWoodDark);
        bracket.position.set(sx * (Math.abs(frL[0]) - 0.01 * S), L.footrestY - 0.006 * S, frL[2] + 0.015 * S);
        animGroup.add(bracket);
    }

    // 3. Seat apron box, sculpted saddle seat, and sliding under-seat bib drawer
    const apronBack = markNamedPart(makeMesh('chair_apron_rear', makeRecessedPanel(L.seatW - 0.06 * S, L.apronH, 0.032 * S, 0.018 * S, 0.012 * S, 0.005 * S), matWoodDark));
    apronBack.rotation.y = Math.PI;
    apronBack.position.set(0, L.apronY, -L.seatD * 0.5 + 0.042 * S);
    animGroup.add(apronBack);

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const sideApron = makeMesh(`chair_apron_side_${tag}`, makeRoundedBox(0.032 * S, L.apronH, L.seatD - 0.08 * S, 0.008 * S, 1, 2.5), matWoodDark);
        sideApron.position.set(sx * (L.seatW * 0.5 - 0.045 * S), L.apronY, 0);
        const cornerBlock = makeMesh(`chair_corner_bracket_${tag}`, makeRoundedBox(0.052 * S, L.apronH * 0.85, 0.052 * S, 0.008 * S, 1, 2.5), matBrass);
        cornerBlock.position.set(sx * (L.seatW * 0.5 - 0.048 * S), L.apronY - 0.004 * S, L.seatD * 0.5 - 0.055 * S);
        animGroup.add(sideApron, cornerBlock);
    }

    const seatMesh = markNamedPart(makeMesh('chair_seat_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.seatW, L.seatThick, L.seatD, 0.018 * S, 2, smooth)), matWood));
    seatMesh.position.set(0, L.seatY - L.seatThick * 0.5, 0);
    animGroup.add(seatMesh);

    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_under_pivot', animGroup, [0, L.apronY, L.seatD * 0.5 - 0.045 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh('chair_drawer_box', makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.016 * S, L.drawerH * 0.74, 0.004 * S, { upAxis: '+y' }), matWood));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);
    const drawerFront = makeMesh('chair_drawer_front', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.018 * S, L.drawerH + 0.014 * S, 0.022 * S, 0.007 * S, 2, smooth)), matWood);
    drawerFront.position.set(0, 0, 0.006 * S);
    const knobGeo = makeLatheProfile([
        [0, 0], [0.014 * S, 0], [0.007 * S, 0.010 * S], [0.015 * S, 0.020 * S], [0.011 * S, 0.028 * S], [0, 0.030 * S]
    ], 10);
    const drawerKnob = makeMesh('chair_drawer_knob', knobGeo, matBrass);
    drawerKnob.rotation.x = Math.PI * 0.5;
    drawerKnob.position.set(0, 0, 0.014 * S);
    drawerOff.add(drawerBox, drawerFront, drawerKnob);
    knobGeo.dispose();

    // Safety center pommel post rising beneath the tray
    const pommelGeo = makeLatheProfile([
        [0, 0], [0.022 * S, 0], [0.016 * S, 0.04 * S], [0.020 * S, 0.11 * S], [0.015 * S, 0.16 * S], [0.024 * S, 0.185 * S], [0, 0.195 * S]
    ], 10);
    const safetyPost = makeMesh('chair_safety_pommel', pommelGeo, matWoodDark);
    safetyPost.position.set(0, L.seatY - 0.012 * S, L.seatD * 0.5 - 0.045 * S);
    animGroup.add(safetyPost);
    pommelGeo.dispose();

    // 4. Tall ornate carved backrest assembly (raked back gently for ergonomic comfort)
    const backSpanH = L.backH - L.seatY;
    const backGroup = makeOffsetGroup(animGroup, 'chair_backrest_assembly', {
        rot: [-L.backRakeRad, 0, 0],
        pos: [0, L.seatY - 0.015 * S, -L.seatD * 0.5 + 0.038 * S]
    });

    const stileGeo = makeLatheProfile([
        [0, 0],
        [0.024 * S, 0],
        [0.022 * S, backSpanH * 0.25],
        [0.027 * S, backSpanH * 0.34],
        [0.019 * S, backSpanH * 0.44],
        [0.021 * S, backSpanH * 0.80],
        [0.026 * S, backSpanH * 0.88],
        [0.018 * S, backSpanH * 0.94],
        [0, backSpanH * 0.94]
    ], 12);
    const finialGeo = makeLatheProfile([
        [0, 0],
        [0.018 * S, 0],
        [0.013 * S, 0.014 * S],
        [0.027 * S, 0.042 * S],
        [0.022 * S, 0.072 * S],
        [0.008 * S, 0.095 * S],
        [0, 0.105 * S]
    ], 12);

    const stileX = L.seatW * 0.5 - 0.042 * S;
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const stile = markNamedPart(makeMesh(`chair_back_stile_${tag}`, stileGeo, matWood));
        stile.position.set(sx * stileX, 0, 0);
        const finial = markNamedPart(makeMesh(`chair_back_finial_${tag}`, finialGeo, matBrass));
        finial.position.set(sx * stileX, backSpanH * 0.92, 0);
        backGroup.add(stile, finial);
    }
    stileGeo.dispose();
    finialGeo.dispose();

    const lowerBackRail = makeMesh('chair_back_lower_rail', makeRoundedBox(stileX * 2 + 0.01 * S, 0.046 * S, 0.030 * S, 0.009 * S, 2, smooth), matWoodDark);
    lowerBackRail.position.set(0, 0.085 * S, 0);
    backGroup.add(lowerBackRail);

    // Carved scalloped Victorian crest rail via makeBeveledExtrude
    const crestHalfW = stileX + 0.012 * S;
    const crestPts = [
        [-crestHalfW, -0.045 * S],
        [crestHalfW, -0.045 * S],
        [crestHalfW, 0.035 * S],
        [crestHalfW * 0.62, 0.052 * S],
        [crestHalfW * 0.28, 0.092 * S],
        [0, 0.112 * S],
        [-crestHalfW * 0.28, 0.092 * S],
        [-crestHalfW * 0.62, 0.052 * S],
        [-crestHalfW, 0.035 * S]
    ];
    const crestGeo = makeBeveledExtrude(crestPts, 0.034 * S, 0.009 * S, { cornerRadius: 0.016 * S, cornerSegments: 3, bevelSegments: 2 });
    const crestMesh = markNamedPart(makeMesh('chair_carved_crest', bakeConvexEdgeHighlight(crestGeo), matWood));
    crestMesh.position.set(0, backSpanH - 0.095 * S, 0);
    backGroup.add(crestMesh);

    // Front carved medallion plaque + warm nightlight star inlay + rear brass guild nameplate
    const medFrame = makeMesh('chair_crest_medallion', makeLatheProfile([
        [0, 0], [0.052 * S, 0], [0.056 * S, 0.008 * S], [0.048 * S, 0.016 * S], [0, 0.016 * S]
    ], 16), matWoodDark);
    medFrame.rotation.x = Math.PI * 0.5;
    mountOnBounds(medFrame, crestMesh, '+z', 0.003 * S, [0, 0.012 * S, 0], backGroup);

    const crestDecalMesh = mountSurfaceDecal('chair_crest_emblem_decal', medFrame, matCrestDecal, [0.088 * S, 0.088 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0035, parent: backGroup
    });
    if (crestDecalMesh) markNamedPart(crestDecalMesh);

    const starGemGeo = makeLatheProfile([
        [0, 0], [0.018 * S, 0], [0.020 * S, 0.007 * S], [0.010 * S, 0.013 * S], [0, 0.015 * S]
    ], 10);
    const nightGem = makeMesh('chair_crest_nightlight', starGemGeo, matGlow, false);
    nightGem.rotation.x = Math.PI * 0.5;
    mountOnBounds(nightGem, medFrame, '+y', 0.002 * S, [0, 0, 0], backGroup);
    starGemGeo.dispose();

    const rearPlaque = makeMesh('chair_rear_guild_frame', makeRoundedBox(0.115 * S, 0.056 * S, 0.012 * S, 0.004 * S, 1, 2.5), matBrass);
    mountOnBounds(rearPlaque, crestMesh, '-z', 0.002 * S, [0, 0.008 * S, 0], backGroup);
    mountSurfaceDecal('chair_rear_guild_decal', rearPlaque, matGuildPlaque, [0.100 * S, 0.044 * S], {
        face: '-z', surfaceOffset: 0.0035, parent: backGroup
    });

    // Center carved vase splat + 4 turned spindles
    const splatH = backSpanH - 0.19 * S;
    const splatPts = [
        [-0.036 * S, 0],
        [0.036 * S, 0],
        [0.026 * S, splatH * 0.25],
        [0.052 * S, splatH * 0.58],
        [0.042 * S, splatH * 0.85],
        [0.028 * S, splatH],
        [-0.028 * S, splatH],
        [-0.042 * S, splatH * 0.85],
        [-0.052 * S, splatH * 0.58],
        [-0.026 * S, splatH * 0.25]
    ];
    const splatMesh = markNamedPart(makeMesh('chair_back_center_splat', makeBeveledExtrude(splatPts, 0.020 * S, 0.006 * S, { cornerRadius: 0.012 * S, cornerSegments: 3, bevelSegments: 2 }), matWood));
    splatMesh.position.set(0, 0.082 * S, 0);
    backGroup.add(splatMesh);

    const spindleLen = backSpanH - 0.18 * S;
    const spindleGeo = makeLatheProfile([
        [0, 0],
        [L.rSpindle, 0],
        [L.rSpindle * 0.85, spindleLen * 0.28],
        [L.rSpindle * 1.45, spindleLen * 0.50],
        [L.rSpindle * 0.85, spindleLen * 0.72],
        [L.rSpindle, spindleLen],
        [0, spindleLen]
    ], 10);
    for (const sx of [-1, 1]) {
        for (const [idx, frac] of [0.48, 0.76].entries()) {
            const sp = makeMesh(`chair_spindle_${sx > 0 ? 'l' : 'r'}_${idx + 1}`, spindleGeo, matWoodDark);
            sp.position.set(sx * stileX * frac, 0.078 * S, 0);
            backGroup.add(sp);
        }
    }
    spindleGeo.dispose();

    // 5. Sculpted armrests & turned front stanchions
    const armStanchionH = L.armY - L.seatY + 0.015 * S;
    const stanchionGeo = makeLatheProfile([
        [0, 0],
        [0.018 * S, 0],
        [0.014 * S, armStanchionH * 0.28],
        [0.022 * S, armStanchionH * 0.52],
        [0.014 * S, armStanchionH * 0.78],
        [0.018 * S, armStanchionH],
        [0, armStanchionH]
    ], 10);
    const armX = L.seatW * 0.5 - 0.030 * S;
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const armRail = markNamedPart(makeMesh(`chair_armrest_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.032 * S, L.seatD * 0.88, 0.012 * S, 2, smooth)), matWood));
        armRail.position.set(sx * armX, L.armY, -0.015 * S);
        const stanchion = makeMesh(`chair_arm_stanchion_${tag}`, stanchionGeo, matWoodDark);
        stanchion.position.set(sx * armX, L.seatY - 0.015 * S, L.seatD * 0.5 - 0.065 * S);
        const boss = makeMesh(`chair_hinge_rosette_${tag}`, makeLatheProfile([
            [0, 0], [0.024 * S, 0], [0.020 * S, 0.014 * S], [0, 0.016 * S]
        ], 12), matBrass);
        boss.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        boss.position.set(sx * (armX + 0.020 * S), L.armY + 0.002 * S, L.trayPivotZ);
        animGroup.add(armRail, stanchion, boss);
    }
    stanchionGeo.dispose();

    // 6. Hinged flip-up carved feeding tray (lid_pivot at Z <= 0, swings upward -X clear of backrest)
    const trayPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.armY + 0.002 * S, L.trayPivotZ], {
        role: 'tray_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-70, 0] }, defaultOpenRatio: openAmount
    }));
    const trayOff = makeOffsetGroup(trayPivot, 'lid_open_offset', { rot: [-openAmount * (66 * Math.PI / 180), 0, 0] });

    const trayArmX = armX + 0.034 * S;
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const swingArm = makeMesh(`chair_tray_arm_${tag}`, makeRoundedBox(0.024 * S, 0.030 * S, L.trayLocalZ + 0.02 * S, 0.008 * S, 2, smooth), matWoodDark);
        swingArm.position.set(sx * trayArmX, 0.004 * S, L.trayLocalZ * 0.48);
        const hingePin = makeMesh(`chair_tray_pin_${tag}`, makeLatheProfile([
            [0, -0.012 * S], [0.011 * S, -0.012 * S], [0.011 * S, 0.012 * S], [0, 0.012 * S]
        ], 10), matBrass);
        hingePin.rotation.z = Math.PI * 0.5;
        hingePin.position.set(sx * (trayArmX + 0.008 * S), 0, 0);
        const latch = makeMesh(`chair_tray_latch_${tag}`, makeRoundedBox(0.020 * S, 0.022 * S, 0.034 * S, 0.005 * S, 1, 2.5), matBrass);
        latch.position.set(sx * (L.trayW * 0.5 - 0.06 * S), L.trayLocalY - 0.022 * S, L.trayLocalZ - 0.055 * S);
        trayOff.add(swingArm, hingePin, latch);
    }

    const trayDeck = markNamedPart(makeMesh('chair_feeding_tray', bakeConvexEdgeHighlight(makeRecessedPanel(
        L.trayW, L.trayThick, L.trayD, 0.024 * S, 0.015 * S, 0.008 * S, { upAxis: '+y' }
    )), matWood));
    trayDeck.position.set(0, L.trayLocalY, L.trayLocalZ);
    trayOff.add(trayDeck);

    // Subtle brass cup ring accent on right side of tray
    const cupRingGeo = makeLatheProfile([
        [0.032 * S, 0], [0.038 * S, 0], [0.038 * S, 0.008 * S], [0.032 * S, 0.008 * S], [0.032 * S, 0]
    ], 16);
    const cupRing = makeMesh('chair_tray_cup_ring', cupRingGeo, matBrass);
    cupRing.position.set(-L.trayW * 0.30, L.trayLocalY + L.trayThick * 0.5 - 0.014 * S, L.trayLocalZ);
    trayOff.add(cupRing);
    cupRingGeo.dispose();

    // 7. Optional plump quilted seat & lumbar cushions (structure knob)
    if (hasCushion) {
        const seatPad = markNamedPart(makeMesh('chair_seat_cushion', makeRoundedBox(L.seatW - 0.055 * S, 0.054 * S, L.seatD - 0.065 * S, 0.024 * S, 3, 2.2), matCloth));
        seatPad.position.set(0, L.seatY + 0.023 * S, -0.010 * S);
        animGroup.add(seatPad);

        const seatWelt = makeMesh('chair_seat_piping', makeRoundedBox(L.seatW - 0.048 * S, 0.014 * S, L.seatD - 0.058 * S, 0.007 * S, 2, 2.3), matTrim);
        seatWelt.position.set(0, L.seatY + 0.010 * S, -0.010 * S);
        animGroup.add(seatWelt);

        const lumbarPad = markNamedPart(makeMesh('chair_lumbar_cushion', makeRoundedBox(stileX * 1.72, 0.175 * S, 0.052 * S, 0.022 * S, 3, 2.2), matCloth));
        lumbarPad.position.set(0, 0.165 * S, 0.032 * S);
        backGroup.add(lumbarPad);

        const btnGeo = makeLatheProfile([[0, 0], [0.012 * S, 0.002 * S], [0.009 * S, 0.009 * S], [0, 0.011 * S]], 10);
        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            const btn = makeMesh(`chair_cushion_tuft_${tag}`, btnGeo, matTrim);
            btn.rotation.x = Math.PI * 0.5;
            btn.position.set(sx * 0.065 * S, 0.165 * S, 0.055 * S);
            const tie = makeMesh(`chair_cushion_tie_${tag}`, makeRoundedBox(0.055 * S, 0.016 * S, 0.044 * S, 0.006 * S, 1, 2.4), matTrim);
            tie.position.set(sx * stileX, 0.185 * S, 0.008 * S);
            backGroup.add(btn, tie);
        }
        btnGeo.dispose();
    }

    // 8. Standard sockets & analytical colliders
    const seatSurfaceY = hasCushion ? L.seatY + 0.050 * S : L.seatY;
    addSocket('seat_point', animGroup, [0, seatSurfaceY, 0.01 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'vfx_status'] });
    const trayTopLocalY = L.trayLocalY + L.trayThick * 0.5 - 0.015 * S;
    addSocket('tabletop_center', trayOff, [0, trayTopLocalY, L.trayLocalZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('top_stack', trayOff, [0, trayTopLocalY, L.trayLocalZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [0, 0, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addAutoCollider(animGroup, { name: 'col_chair_main', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(trayDeck, { name: 'col_chair_tray', type: 'box', parentNode: trayOff, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}