// Asset: gothic_velvet_rug | Pack: interior | OpenPoly3D V1.0 Recipe
// Plush layered gothic velvet rug with recessed brocade frame, 512px damask tapestry,
// braided gold piping, sculpted fringe tassels, and wrought-iron corner weights.

export const meta = {
    id: 'gothic_velvet_rug',
    name: 'Gothic Velvet Rug',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['floor_decor', 'surface_placement', 'room_centerpiece'],
    sceneTags: ['rug', 'carpet', 'gothic', 'velvet', 'victorian', 'interior', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_velvet', options: ['crimson_velvet', 'obsidian_plum', 'emerald_manor'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        lengthRatio: { type: 'number', group: 'proportion', default: 1.45, min: 1.10, max: 1.85, step: 0.15 },
        hasFringeTassels: { type: 'boolean', group: 'structure', default: true },
        hasCornerWeights: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Crimson Manor Rug',
            values: { colorway: 'crimson_velvet', accentColor: '', lengthRatio: 1.45, hasFringeTassels: true, hasCornerWeights: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Parlor Hearth Mat',
            values: { colorway: 'emerald_manor', accentColor: '', lengthRatio: 1.10, hasFringeTassels: false, hasCornerWeights: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Cathedral Runner',
            values: { colorway: 'obsidian_plum', accentColor: '', lengthRatio: 1.85, hasFringeTassels: true, hasCornerWeights: true, nightMode: false, scale: 1.20 }
        },
        night_or_state: {
            label: 'Candlelit Nocturne Rug',
            values: { colorway: 'crimson_velvet', accentColor: '#FF9E2C', lengthRatio: 1.45, hasFringeTassels: true, hasCornerWeights: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Obsidian Tassel Runner',
            values: { colorway: 'obsidian_plum', accentColor: '#C87CFF', lengthRatio: 1.60, hasFringeTassels: true, hasCornerWeights: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['gothic_velvet_armchair', 'wrought_iron_candelabra', 'gothic_mahogany_side_table', 'stained_glass_floor_lamp'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
        makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_velvet', 'obsidian_plum', 'emerald_manor'], 'crimson_velvet');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const lengthRatio = clamp(options.lengthRatio, 1.10, 1.85, 1.45);
    const hasFringeTassels = options.hasFringeTassels !== undefined ? Boolean(options.hasFringeTassels) : true;
    const hasCornerWeights = options.hasCornerWeights !== undefined ? Boolean(options.hasCornerWeights) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, lengthRatio, hasFringeTassels, hasCornerWeights, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        crimson_velvet: {
            velvet: '#6E1423',
            border: '#2B1018',
            backing: '#251D1B',
            gold: '#D4A24C',
            iron: '#2E323A',
            tassel: '#B8893D',
            glow: '#FF9E2C',
            patternBg: '#5C101E'
        },
        obsidian_plum: {
            velvet: '#331A3E',
            border: '#1B1124',
            backing: '#1D1A22',
            gold: '#C4A86B',
            iron: '#2A2D36',
            tassel: '#8F6CA8',
            glow: '#C87CFF',
            patternBg: '#2A1434'
        },
        emerald_manor: {
            velvet: '#174234',
            border: '#0E241E',
            backing: '#1D211E',
            gold: '#CFA049',
            iron: '#2B3135',
            tassel: '#B58E44',
            glow: '#6BE8B4',
            patternBg: '#12362A'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.crimson_velvet;
    const glowHex = resolveHex(accentColor, pal.glow);
    const goldHex = resolveHex(accentColor, pal.gold);

    const rugW = 1.62 * S;
    const rugD = rugW * lengthRatio;
    const backH = 0.012 * S;
    const borderH = 0.024 * S;
    const borderBand = 0.16 * S;
    const borderOuterW = rugW - 0.018 * S;
    const borderOuterD = rugD - 0.018 * S;
    const fieldW = borderOuterW - borderBand * 2 - 0.016 * S;
    const fieldD = borderOuterD - borderBand * 2 - 0.016 * S;
    const fieldH = 0.020 * S;
    const borderTopY = backH - 0.003 * S + borderH;
    const topY = borderTopY + 0.007 * S;
    const medH = 0.012 * S;
    const medTopY = topY + 0.008 * S;
    const rMedallion = Math.min(fieldW, fieldD) * 0.25;

    const L = strictLayout({
        S,
        rugW,
        rugD,
        backH,
        borderH,
        borderBand,
        borderOuterW,
        borderOuterD,
        borderTopY,
        fieldW,
        fieldD,
        fieldH,
        topY,
        medH,
        medTopY,
        rMedallion,
        hemBarH: 0.026 * S,
        hemBarD: 0.036 * S,
        tasselLen: 0.125 * S,
        rTassel: 0.017 * S,
        rPiping: 0.011 * S,
        rStud: 0.012 * S,
        rGem: 0.018 * S,
        smoothness: roleProfile.smoothness || 2.4
    });

    const matBacking = makeMat('mat_rug_backing', 'secondary_trim', {
        color: pal.backing, roughness: 0.90, metalness: 0.02, microKind: 'woven_basket', weathering: 'subtle'
    });
    const matVelvet = makeMat('mat_rug_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold', weathering: 'subtle'
    });
    const matBorder = makeMat('mat_rug_border', 'primary_surface', {
        color: pal.border, roughness: 0.78, metalness: 0.04, microKind: 'cloth', weathering: 'subtle'
    });
    const matGold = makeMat('mat_rug_gold', 'metal_hardware', {
        color: goldHex, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matIron = makeMat('mat_rug_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
    });
    const matTassel = makeMat('mat_rug_tassel', 'cloth_accent', {
        color: pal.tassel, roughness: 0.76, metalness: 0.02, microKind: 'cloth'
    });
    const matGlow = makeMat('mat_rug_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matTapestryDecal = makeCanvasDecal('decal_rug_tapestry', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const pad = w * 0.045;
        ctx.strokeStyle = goldHex;
        ctx.lineWidth = w * 0.016;
        ctx.strokeRect(pad, pad, w - pad * 2, h - pad * 2);

        const pad2 = w * 0.085;
        ctx.lineWidth = w * 0.008;
        ctx.strokeRect(pad2, pad2, w - pad2 * 2, h - pad2 * 2);

        ctx.strokeStyle = 'rgba(255, 224, 150, 0.45)';
        ctx.lineWidth = w * 0.005;
        const step = w * 0.08;
        for (let i = pad2; i <= w - pad2; i += step) {
            ctx.beginPath();
            ctx.arc(i, pad2 * 0.76, w * 0.022, 0, Math.PI, false);
            ctx.stroke();
            ctx.beginPath();
            ctx.arc(i, h - pad2 * 0.76, w * 0.022, Math.PI, Math.PI * 2, false);
            ctx.stroke();
        }
        for (let j = pad2; j <= h - pad2; j += step) {
            ctx.beginPath();
            ctx.arc(pad2 * 0.76, j, w * 0.022, -Math.PI * 0.5, Math.PI * 0.5, false);
            ctx.stroke();
            ctx.beginPath();
            ctx.arc(w - pad2 * 0.76, j, w * 0.022, Math.PI * 0.5, Math.PI * 1.5, false);
            ctx.stroke();
        }

        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.strokeStyle = goldHex;
        ctx.lineWidth = w * 0.011;
        ctx.beginPath();
        ctx.moveTo(cx, pad2 * 1.35);
        ctx.quadraticCurveTo(w - pad2 * 1.5, cy * 0.72, w - pad2 * 1.35, cy);
        ctx.quadraticCurveTo(w - pad2 * 1.5, cy * 1.28, cx, h - pad2 * 1.35);
        ctx.quadraticCurveTo(pad2 * 1.5, cy * 1.28, pad2 * 1.35, cy);
        ctx.quadraticCurveTo(pad2 * 1.5, cy * 0.72, cx, pad2 * 1.35);
        ctx.closePath();
        ctx.stroke();

        ctx.strokeStyle = 'rgba(212, 162, 76, 0.55)';
        ctx.lineWidth = w * 0.007;
        for (const sx of [-1, 1]) {
            for (const sy of [-1, 1]) {
                const ox = cx + sx * (w * 0.30);
                const oy = cy + sy * (h * 0.30);
                ctx.beginPath();
                ctx.arc(ox, oy, w * 0.055, 0, Math.PI * 2);
                ctx.stroke();
                ctx.beginPath();
                ctx.moveTo(ox - sx * w * 0.04, oy);
                ctx.lineTo(ox + sx * w * 0.04, oy);
                ctx.moveTo(ox, oy - sy * h * 0.04);
                ctx.lineTo(ox, oy + sy * h * 0.04);
                ctx.stroke();
            }
        }
    }, {
        width: 512, height: 512, transparent: true, roughness: 0.72, metalness: 0.16,
        alphaTest: 0.15, polygonOffset: true
    });

    const matRosetteDecal = makeCanvasDecal('decal_rug_rosette', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOut = w * 0.44;
        ctx.fillStyle = pal.border;
        ctx.beginPath();
        ctx.arc(cx, cy, rOut, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = goldHex;
        ctx.lineWidth = w * 0.028;
        ctx.beginPath();
        ctx.arc(cx, cy, rOut * 0.90, 0, Math.PI * 2);
        ctx.stroke();

        ctx.lineWidth = w * 0.018;
        for (let i = 0; i < 8; i++) {
            const a = (i / 8) * Math.PI * 2;
            const px = cx + Math.cos(a) * rOut * 0.52;
            const py = cy + Math.sin(a) * rOut * 0.52;
            ctx.beginPath();
            ctx.arc(px, py, rOut * 0.24, 0, Math.PI * 2);
            ctx.stroke();
        }

        ctx.fillStyle = goldHex;
        ctx.beginPath();
        ctx.arc(cx, cy, rOut * 0.16, 0, Math.PI * 2);
        ctx.fill();
    }, {
        width: 256, height: 256, clipCircle: true, transparent: true,
        roughness: 0.52, metalness: 0.28, alphaTest: 0.15, polygonOffset: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_velvet;
        const g = rHex(applied.accentColor, p.glow);
        const gd = rHex(applied.accentColor, p.gold);
        if (matByName.mat_rug_backing) matByName.mat_rug_backing.color.set(p.backing);
        if (matByName.mat_rug_velvet) matByName.mat_rug_velvet.color.set(p.velvet);
        if (matByName.mat_rug_border) matByName.mat_rug_border.color.set(p.border);
        if (matByName.mat_rug_gold) matByName.mat_rug_gold.color.set(gd);
        if (matByName.mat_rug_iron) matByName.mat_rug_iron.color.set(p.iron);
        if (matByName.mat_rug_tassel) matByName.mat_rug_tassel.color.set(p.tassel);
        if (matByName.mat_rug_glow) {
            matByName.mat_rug_glow.color.set(g);
            setDayEmissive(matByName.mat_rug_glow, g, 0.16);
            setNightEmissive(matByName.mat_rug_glow, g, 1.45);
        }
    });

    // Primary: Woven Backing Pad, Recessed Brocade Outer Frame & Plush Velvet Field
    const backingPad = markNamedPart(makeMesh(
        'rug_backing_pad',
        makeRoundedBox(L.rugW, L.backH, L.rugD, 0.008 * S, 2, L.smoothness),
        matBacking
    ));
    backingPad.position.set(0, L.backH * 0.5, 0);
    animGroup.add(backingPad);

    const outerFrame = markNamedPart(makeMesh(
        'rug_outer_border_frame',
        makeRecessedPanel(L.borderOuterW, L.borderH, L.borderOuterD, L.borderBand, L.borderH * 0.45, 0.006 * S, { upAxis: '+y' }),
        matBorder
    ));
    outerFrame.position.set(0, L.borderTopY - L.borderH * 0.5, 0);
    animGroup.add(outerFrame);

    const velvetField = markNamedPart(makeMesh(
        'rug_velvet_field',
        makeRoundedBox(L.fieldW, L.fieldH, L.fieldD, 0.009 * S, 2, 2.3),
        matVelvet
    ));
    velvetField.position.set(0, L.topY - L.fieldH * 0.5, 0);
    animGroup.add(velvetField);

    mountSurfaceDecal('rug_tapestry_decal', velvetField, matTapestryDecal, [L.fieldW * 0.94, L.fieldD * 0.94], {
        face: '+y', shape: 'rect', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // Primary Hero Relief: Sculpted Gothic Quatrefoil Center Medallion
    const medPts = [];
    const medSegs = 24;
    for (let i = 0; i < medSegs; i++) {
        const a = (i / medSegs) * Math.PI * 2;
        const lobe = 1.0 + 0.14 * Math.cos(4 * a) + 0.05 * Math.cos(8 * a);
        medPts.push([Math.cos(a) * L.rMedallion * lobe, Math.sin(a) * L.rMedallion * lobe]);
    }
    const medallionGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(medPts, L.medH, 0.003 * S, { axis: 'y', bevelSegments: 2 }));
    const medallionMesh = markNamedPart(makeMesh('rug_center_medallion', medallionGeo, matBorder));
    medallionMesh.position.set(0, L.medTopY - L.medH * 0.5, 0);
    animGroup.add(medallionMesh);

    const medRingGeo = makeLatheProfile([
        [0, 0],
        [L.rMedallion * 0.86, 0],
        [L.rMedallion * 0.88, 0.005 * S],
        [L.rMedallion * 0.78, 0.006 * S],
        [L.rMedallion * 0.76, 0.002 * S],
        [0, 0.002 * S]
    ], 24);
    const medRingMesh = markNamedPart(makeMesh('rug_medallion_gold_ring', medRingGeo, matGold));
    medRingMesh.position.set(0, L.medTopY - 0.001 * S, 0);
    animGroup.add(medRingMesh);

    mountSurfaceDecal('rug_rosette_decal', medallionMesh, matRosetteDecal, [L.rMedallion * 1.44, L.rMedallion * 1.44], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0055, conformToSurface: 'auto'
    });

    // Secondary: Braided Gold Piping Rails & End Hem Binding Bars
    const pipeX = L.fieldW * 0.5 + 0.010 * S;
    const pipeZ = L.fieldD * 0.5 + 0.010 * S;
    const pipeY = L.borderTopY + 0.002 * S;
    const pipingPairs = [
        { name: 'rug_piping_front', p0: [-pipeX + 0.03 * S, pipeY, pipeZ], p1: [pipeX - 0.03 * S, pipeY, pipeZ] },
        { name: 'rug_piping_back', p0: [-pipeX + 0.03 * S, pipeY, -pipeZ], p1: [pipeX - 0.03 * S, pipeY, -pipeZ] },
        { name: 'rug_piping_left', p0: [pipeX, pipeY, -pipeZ + 0.03 * S], p1: [pipeX, pipeY, pipeZ - 0.03 * S] },
        { name: 'rug_piping_right', p0: [-pipeX, pipeY, -pipeZ + 0.03 * S], p1: [-pipeX, pipeY, pipeZ - 0.03 * S] }
    ];
    for (const pp of pipingPairs) {
        const pGeo = makeTaperedTube([pp.p0, pp.p1], L.rPiping, 6, 8, { capEnds: true });
        animGroup.add(makeMesh(pp.name, pGeo, matGold));
    }

    for (const sz of [-1, 1]) {
        const tag = sz > 0 ? 'front' : 'back';
        const hemBar = markNamedPart(makeMesh(
            `rug_hem_binding_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.rugW - 0.06 * S, L.hemBarH, L.hemBarD, 0.008 * S, 2, 2.5)),
            matBorder
        ));
        hemBar.position.set(0, L.hemBarH * 0.5 + 0.003 * S, sz * (L.rugD * 0.5 - L.hemBarD * 0.35));
        animGroup.add(hemBar);
    }

    // Secondary: 4 Gothic Corner Spandrels & Brass Hem Studs
    const spandrelPts = [
        [0, 0], [0.11 * S, 0], [0.095 * S, 0.030 * S],
        [0.045 * S, 0.045 * S], [0.030 * S, 0.095 * S], [0, 0.11 * S]
    ];
    const spandrelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(spandrelPts, 0.011 * S, 0.0025 * S, { axis: 'y', bevelSegments: 2 }));
    const studGeo = makeLatheProfile([
        [0, 0], [L.rStud, 0], [L.rStud * 0.92, 0.007 * S], [L.rStud * 0.45, 0.011 * S], [0, 0.012 * S]
    ], 10);

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const sp = markNamedPart(makeMesh(`rug_spandrel_${tag}`, spandrelGeo, matGold));
            sp.position.set(sx * (pipeX + 0.018 * S), L.borderTopY + 0.004 * S, sz * (pipeZ + 0.018 * S));
            sp.rotation.y = (sx > 0 ? (sz > 0 ? Math.PI : Math.PI * 0.5) : (sz > 0 ? -Math.PI * 0.5 : 0));
            animGroup.add(sp);

            for (const offsetFrac of [0.22, 0.52]) {
                const st = makeMesh(`rug_hem_stud_${tag}_${offsetFrac > 0.3 ? 'outer' : 'inner'}`, studGeo, matGold);
                st.position.set(sx * (L.rugW * 0.5 * offsetFrac), L.hemBarH + 0.001 * S, sz * (L.rugD * 0.5 - L.hemBarD * 0.35));
                animGroup.add(st);
            }
        }
    }

    // Back-3/4 Asymmetric Storytelling Detail: Stitched Brass Weaver's Guild Plate on Rear-Right Hem
    const plateX = -L.rugW * 0.28;
    const plateZ = -L.rugD * 0.5 + L.borderBand * 0.48;
    const guildPlate = markNamedPart(makeMesh(
        'rug_guild_plate',
        bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.008 * S, 0.056 * S, 0.003 * S, 1, 2.5)),
        matGold
    ));
    guildPlate.position.set(plateX, L.borderTopY + 0.003 * S, plateZ);
    guildPlate.rotation.y = 0.04;
    animGroup.add(guildPlate);

    for (const rx of [-1, 1]) {
        const rivet = makeMesh(`rug_guild_rivet_${rx > 0 ? 'l' : 'r'}`, studGeo, matIron);
        rivet.scale.set(0.55, 0.55, 0.55);
        rivet.position.set(plateX + rx * 0.054 * S, L.borderTopY + 0.006 * S, plateZ);
        animGroup.add(rivet);
    }

    // Structure Knob 1: Sculpted Fringe Tassels along Front (+Z) & Back (-Z) Hems
    if (hasFringeTassels) {
        const tasselGeo = makeLatheProfile([
            [0, 0],
            [L.rTassel * 0.55, 0.004 * S],
            [L.rTassel * 0.90, 0.022 * S],
            [L.rTassel * 0.62, 0.036 * S],
            [L.rTassel * 1.15, L.tasselLen * 0.85],
            [L.rTassel * 0.95, L.tasselLen],
            [0, L.tasselLen]
        ], 8);
        const collarGeo = makeLatheProfile([
            [0, 0.012 * S],
            [L.rTassel * 1.02, 0.014 * S],
            [L.rTassel * 1.02, 0.036 * S],
            [0, 0.038 * S]
        ], 8);

        const count = 9;
        const spanW = L.rugW - 0.24 * S;
        for (const sz of [-1, 1]) {
            const endTag = sz > 0 ? 'f' : 'b';
            const baseZ = sz * (L.rugD * 0.5 - 0.010 * S);
            for (let i = 0; i < count; i++) {
                const u = count > 1 ? i / (count - 1) - 0.5 : 0;
                const tx = u * spanW;
                const yawJitter = (rand() - 0.5) * 0.12;
                const tMesh = makeMesh(`rug_fringe_${endTag}_${i + 1}`, tasselGeo, matTassel);
                tMesh.position.set(tx, L.rTassel * 0.92, baseZ);
                tMesh.rotation.set(sz > 0 ? Math.PI * 0.5 : -Math.PI * 0.5, yawJitter, 0);
                animGroup.add(tMesh);

                if (i % 2 === 0) {
                    const cMesh = makeMesh(`rug_fringe_collar_${endTag}_${i + 1}`, collarGeo, matGold);
                    cMesh.position.set(tx, L.rTassel * 0.92, baseZ);
                    cMesh.rotation.set(sz > 0 ? Math.PI * 0.5 : -Math.PI * 0.5, yawJitter, 0);
                    animGroup.add(cMesh);
                }
            }
        }
        tasselGeo.dispose();
        collarGeo.dispose();
    }

    // Structure Knob 2: Ornate Wrought-Iron & Brass Gothic Corner Clasp Weights + Night Ember Gems
    if (hasCornerWeights) {
        const claspPts = [
            [-0.03 * S, -0.03 * S],
            [0.14 * S, -0.03 * S],
            [0.16 * S, 0.02 * S],
            [0.05 * S, 0.05 * S],
            [0.02 * S, 0.16 * S],
            [-0.03 * S, 0.14 * S]
        ];
        const claspGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(claspPts, 0.022 * S, 0.004 * S, { axis: 'y', bevelSegments: 2 }));
        const finialGeo = makeLatheProfile([
            [0, 0],
            [0.034 * S, 0],
            [0.038 * S, 0.012 * S],
            [0.026 * S, 0.024 * S],
            [0.028 * S, 0.034 * S],
            [0.016 * S, 0.044 * S],
            [0, 0.048 * S]
        ], 10);
        const gemGeo = makeLatheProfile([
            [0, 0],
            [L.rGem, 0.003 * S],
            [L.rGem * 0.85, 0.014 * S],
            [L.rGem * 0.40, 0.020 * S],
            [0, 0.022 * S]
        ], 10);

        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
                const cx = sx * (L.rugW * 0.5 - 0.032 * S);
                const cz = sz * (L.rugD * 0.5 - 0.032 * S);
                const clasp = markNamedPart(makeMesh(`rug_corner_clasp_${tag}`, claspGeo, matIron));
                clasp.position.set(cx, L.borderTopY - 0.002 * S, cz);
                clasp.rotation.y = (sx > 0 ? (sz > 0 ? Math.PI : Math.PI * 0.5) : (sz > 0 ? -Math.PI * 0.5 : 0));
                animGroup.add(clasp);

                const fx = sx * (L.rugW * 0.5 - 0.046 * S);
                const fz = sz * (L.rugD * 0.5 - 0.046 * S);
                const finial = markNamedPart(makeMesh(`rug_corner_finial_${tag}`, finialGeo, matGold));
                finial.position.set(fx, L.borderTopY + 0.006 * S, fz);
                animGroup.add(finial);

                const gem = makeMesh(`rug_corner_ember_${tag}`, gemGeo, matGlow, false);
                gem.position.set(fx, L.borderTopY + 0.046 * S, fz);
                animGroup.add(gem);
            }
        }
        claspGeo.dispose();
        finialGeo.dispose();
        gemGeo.dispose();
    }

    spandrelGeo.dispose();
    studGeo.dispose();

    addSocket('top_stack', animGroup, [0, L.medTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('tile_center', animGroup, [0, L.topY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addAutoCollider(animGroup, { name: 'col_rug_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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