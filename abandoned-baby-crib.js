// Asset: abandoned_baby_crib | Pack: interior | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
    id: 'abandoned_baby_crib',
    name: 'Abandoned Baby Crib',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.90, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['nursery_crib', 'drop_side_rail', 'openable_drawer', 'surface_placement'],
    sceneTags: ['crib', 'abandoned', 'nursery', 'furniture', 'interior', 'weathered', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'peeling_ivory', options: ['peeling_ivory', 'weathered_walnut', 'dusty_sage'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        cribLength: { type: 'number', group: 'proportion', default: 1.34, min: 1.18, max: 1.52, step: 0.06 },
        hasCribMobile: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.25, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Peeling Ivory Crib', values: { colorway: 'peeling_ivory', accentColor: '', cribLength: 1.34, hasCribMobile: true, openAmount: 0.25, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Dusty Crib', values: { colorway: 'dusty_sage', accentColor: '', cribLength: 1.18, hasCribMobile: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Wide Open Walnut', values: { colorway: 'weathered_walnut', accentColor: '', cribLength: 1.52, hasCribMobile: true, openAmount: 0.85, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Moonlit Nursery', values: { colorway: 'peeling_ivory', accentColor: '#7CE8FF', cribLength: 1.34, hasCribMobile: true, openAmount: 0.50, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Bare Heirloom Frame', values: { colorway: 'weathered_walnut', accentColor: '#FF9E2C', cribLength: 1.44, hasCribMobile: false, openAmount: 0.40, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['dusty_rocking_chair', 'weathered_nursery_dresser', 'forgotten_plush_bear', 'cracked_music_box'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeSubdividedSheet, makeSmoothBlob, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['peeling_ivory', 'weathered_walnut', 'dusty_sage'], 'peeling_ivory');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const cribLength = clamp(options.cribLength, 1.18, 1.52, 1.34);
    const hasCribMobile = options.hasCribMobile !== undefined ? Boolean(options.hasCribMobile) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.25);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, cribLength, hasCribMobile, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        peeling_ivory: { wood: '#D8CEBE', darkWood: '#7D6652', mattress: '#C9BFA9', blanket: '#7C93A6', plush: '#A67C58', brass: '#B6914A', iron: '#434850', glow: '#9BE7FF' },
        weathered_walnut: { wood: '#6E4C34', darkWood: '#4B3222', mattress: '#BFAEA0', blanket: '#8F5854', plush: '#9A8268', brass: '#C49A4B', iron: '#383C44', glow: '#FFB85C' },
        dusty_sage: { wood: '#8FA091', darkWood: '#5D6B5E', mattress: '#CFC8B6', blanket: '#B89B72', plush: '#9D7B63', brass: '#B89650', iron: '#3E4648', glow: '#B4F0A7' }
    };
    const pal = PALETTES[colorway] || PALETTES.peeling_ivory;
    const glowHex = resolveHex(accentColor, pal.glow);

    const cribW = cribLength * S;
    const cribD = 0.76 * S;
    const L = strictLayout({
        S,
        cribW,
        cribD,
        halfW: cribW * 0.5,
        halfD: cribD * 0.5,
        casterH: 0.065 * S,
        postH: 1.12 * S,
        rPost: 0.030 * S,
        postInset: 0.048 * S,
        lowerRailY: 0.42 * S,
        upperRailY: 0.96 * S,
        railThick: 0.036 * S,
        railH: 0.046 * S,
        deckY: 0.44 * S,
        deckThick: 0.032 * S,
        mattressH: 0.115 * S,
        mattressTopY: 0.44 * S + 0.032 * S * 0.5 + 0.115 * S,
        drawerW: cribW - 0.24 * S,
        drawerH: 0.185 * S,
        drawerD: cribD - 0.14 * S,
        drawerY: 0.215 * S,
        drawerStroke: 0.34 * S,
        spindleCount: Math.max(7, Math.round((cribLength - 0.16) / 0.115)),
        rSpindle: 0.011 * S,
        hasCribMobile: hasCribMobile ? 1 : 0
    });

    const sm = roleProfile.smoothness || 2.35;
    const matWood = makeMat('mat_crib_wood', 'wood_natural', { color: pal.wood, roughness: 0.76, metalness: 0.02, weathering: 'subtle' });
    const matWoodDark = makeMat('mat_crib_wood_dark', 'secondary_trim', { color: pal.darkWood, roughness: 0.72, metalness: 0.02, microKind: 'wood', weathering: 'subtle' });
    const matMattress = makeMat('mat_crib_mattress', 'primary_surface', { color: pal.mattress, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold', weathering: 'subtle' });
    const matBlanket = makeMat('mat_crib_blanket', 'cloth_accent', { color: pal.blanket, roughness: 0.86, metalness: 0.0, microKind: 'cloth_fold' });
    const matPlush = makeMat('mat_crib_plush', 'organic_skin', { color: pal.plush, roughness: 0.84, metalness: 0.0, microKind: 'cloth' });
    const matBrass = makeMat('mat_crib_brass', 'metal_hardware', { color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, weathering: 'subtle' });
    const matIron = makeMat('mat_crib_iron', 'metal_hardware', { color: pal.iron, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.82 });
    const matEye = makeMat('mat_crib_eye', 'glass_clear', { color: '#1B1F26', roughness: 0.10, metalness: 0.14 });
    const matGlow = makeMat('mat_crib_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const decalMattress = makeCanvasDecal('decal_mattress_quilt', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = 'rgba(110, 96, 78, 0.38)';
        ctx.lineWidth = 3;
        const step = 48;
        for (let x = -h; x < w + h; x += step) {
            ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x + h, h); ctx.stroke();
            ctx.beginPath(); ctx.moveTo(x, h); ctx.lineTo(x + h, 0); ctx.stroke();
        }
        const patches = [[0.28, 0.36, 74, 52], [0.70, 0.62, 62, 46], [0.52, 0.24, 42, 34]];
        for (const [px, py, rx, ry] of patches) {
            const grad = ctx.createRadialGradient(w * px, h * py, 4, w * px, h * py, rx);
            grad.addColorStop(0, 'rgba(122, 102, 74, 0.34)');
            grad.addColorStop(1, 'rgba(122, 102, 74, 0)');
            ctx.fillStyle = grad;
            ctx.beginPath();
            ctx.ellipse(w * px, h * py, rx, ry, 0.35, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.strokeStyle = 'rgba(92, 78, 60, 0.45)';
        ctx.lineWidth = 5;
        ctx.strokeRect(14, 14, w - 28, h - 28);
    }, { width: 512, height: 256, roughness: 0.88, metalness: 0.0, transparent: true });

    const decalPlaque = makeCanvasDecal('decal_nursery_plaque', (ctx, w, h) => {
        ctx.fillStyle = '#5B432C';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#C9A255';
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#E8D9BE';
        ctx.font = 'bold 42px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('LULLABY', w * 0.5, h * 0.42, w - 44);
        ctx.font = '24px Georgia, serif';
        ctx.fillStyle = '#C9B38D';
        ctx.fillText('EST. 1984', w * 0.5, h * 0.72, w - 56);
    }, { width: 256, height: 128, roughness: 0.62, metalness: 0.12, transparent: false });

    const decalBlock = makeCanvasDecal('decal_toy_block', (ctx, w, h) => {
        ctx.fillStyle = '#D9C29B';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#9E4B42';
        ctx.lineWidth = 18;
        ctx.strokeRect(16, 16, w - 32, h - 32);
        ctx.fillStyle = '#9E4B42';
        ctx.font = 'bold 148px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('A', w * 0.5, h * 0.54, w - 64);
    }, { width: 256, height: 256, roughness: 0.74, metalness: 0.02, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.peeling_ivory;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_crib_wood) matByName.mat_crib_wood.color.set(p.wood);
        if (matByName.mat_crib_wood_dark) matByName.mat_crib_wood_dark.color.set(p.darkWood);
        if (matByName.mat_crib_mattress) matByName.mat_crib_mattress.color.set(p.mattress);
        if (matByName.mat_crib_blanket) matByName.mat_crib_blanket.color.set(p.blanket);
        if (matByName.mat_crib_plush) matByName.mat_crib_plush.color.set(p.plush);
        if (matByName.mat_crib_brass) matByName.mat_crib_brass.color.set(p.brass);
        if (matByName.mat_crib_glow) {
            matByName.mat_crib_glow.color.set(g);
            setDayEmissive(matByName.mat_crib_glow, g, 0.18);
            setNightEmissive(matByName.mat_crib_glow, g, 1.45);
        }
    });

    // ---- 1. Corner Posts & Brass Caster Wheels ----
    const postGeo = makeLatheProfile([
        [0, L.casterH - 0.008 * S],
        [L.rPost * 0.78, L.casterH],
        [L.rPost * 0.96, L.casterH + 0.05 * S],
        [L.rPost * 0.88, L.lowerRailY - 0.04 * S],
        [L.rPost * 1.05, L.lowerRailY],
        [L.rPost * 0.92, L.upperRailY - 0.04 * S],
        [L.rPost * 1.08, L.upperRailY + 0.02 * S],
        [L.rPost * 0.65, L.postH - 0.068 * S],
        [L.rPost * 1.18, L.postH - 0.034 * S],
        [L.rPost * 0.72, L.postH - 0.006 * S],
        [0, L.postH]
    ], 12);
    const wheelGeo = makeLatheProfile([
        [0, -0.011 * S], [0.026 * S, -0.011 * S], [0.028 * S, 0], [0.026 * S, 0.011 * S], [0, 0.011 * S]
    ], 12);
    const collarGeo = makeLatheProfile([
        [0, 0], [L.rPost * 0.92, 0], [L.rPost * 0.98, 0.026 * S], [0, 0.026 * S]
    ], 10);

    const pxOff = L.halfW - L.postInset;
    const pzOff = L.halfD - L.postInset;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx < 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const px = sx * pxOff;
            const pz = sz * pzOff;
            const post = markNamedPart(makeMesh(`crib_post_${tag}`, postGeo, matWood));
            post.position.set(px, 0, pz);
            const collar = makeMesh(`crib_caster_collar_${tag}`, collarGeo, matBrass);
            collar.position.set(px, L.casterH - 0.014 * S, pz);
            const fork = makeMesh(`crib_caster_fork_${tag}`, makeRoundedBox(0.028 * S, 0.042 * S, 0.036 * S, 0.006 * S, 1, 2.5), matBrass);
            fork.position.set(px, 0.034 * S, pz);
            const wheel = makeMesh(`crib_caster_wheel_${tag}`, wheelGeo, matIron);
            wheel.rotation.z = Math.PI * 0.5;
            wheel.rotation.y = (sx > 0 && sz < 0) ? 0.55 : (rand() - 0.5) * 0.25;
            wheel.position.set(px, 0.028 * S, pz);
            animGroup.add(post, collar, fork, wheel);
        }
    }
    postGeo.dispose(); wheelGeo.dispose(); collarGeo.dispose();

    // ---- 2. Headboard (-X) & Footboard (+X) Arched Panels ----
    const endSpanZ = cribD - L.postInset * 2;
    const panelH = L.upperRailY - L.lowerRailY + 0.04 * S;
    const archPts = [
        [-endSpanZ * 0.5, 0],
        [endSpanZ * 0.5, 0],
        [endSpanZ * 0.5, panelH * 0.72],
        [endSpanZ * 0.34, panelH * 0.92],
        [0, panelH * 1.06],
        [-endSpanZ * 0.34, panelH * 0.92],
        [-endSpanZ * 0.5, panelH * 0.72]
    ];
    const endPanelGeo = makeBeveledExtrude(archPts, 0.030 * S, 0.006 * S, { axis: 'x', cornerRadius: 0.025 * S, bevelSegments: 2 });
    const wainscotGeo = makeRecessedPanel(0.036 * S, panelH * 0.58, endSpanZ * 0.74, 0.032 * S, 0.014 * S, 0.005 * S, { upAxis: '+x' });
    const wainscotGeoNeg = makeRecessedPanel(0.036 * S, panelH * 0.58, endSpanZ * 0.74, 0.032 * S, 0.014 * S, 0.005 * S, { upAxis: '-x' });

    for (const sx of [-1, 1]) {
        const sideTag = sx < 0 ? 'headboard' : 'footboard';
        const ex = sx * pxOff;
        const endPanel = markNamedPart(makeMesh(`crib_${sideTag}_panel`, endPanelGeo, matWood));
        endPanel.position.set(ex, L.lowerRailY - 0.01 * S, 0);
        const outerRecess = makeMesh(`crib_${sideTag}_wainscot_out`, sx < 0 ? wainscotGeoNeg : wainscotGeo, matWoodDark);
        outerRecess.position.set(ex + sx * 0.006 * S, L.lowerRailY + panelH * 0.38, 0);
        const lowerCross = makeMesh(`crib_${sideTag}_lower_beam`, makeRoundedBox(0.038 * S, 0.042 * S, endSpanZ + 0.02 * S, 0.008 * S, 2, sm), matWoodDark);
        lowerCross.position.set(ex, L.drawerY - L.drawerH * 0.5 - 0.018 * S, 0);
        const runner = makeMesh(`crib_drawer_runner_${sx < 0 ? 'l' : 'r'}`, makeRoundedBox(0.030 * S, 0.026 * S, endSpanZ - 0.02 * S, 0.005 * S, 1, 2.5), matIron);
        runner.position.set(ex - sx * 0.024 * S, L.drawerY - L.drawerH * 0.5 - 0.006 * S, 0);
        animGroup.add(endPanel, outerRecess, lowerCross, runner);
    }
    endPanelGeo.dispose(); wainscotGeo.dispose(); wainscotGeoNeg.dispose();

    // ---- 3. Back Rail (-Z), Turned Balusters & Rear Nursery Plaque ----
    const railSpanW = cribW - L.postInset * 2 + 0.016 * S;
    const backTopRail = markNamedPart(makeMesh('crib_back_top_rail', bakeConvexEdgeHighlight(makeRoundedBox(railSpanW, L.railH, L.railThick, 0.010 * S, 2, sm)), matWood));
    backTopRail.position.set(0, L.upperRailY, -pzOff);
    const backBotRail = markNamedPart(makeMesh('crib_back_bot_rail', makeRoundedBox(railSpanW, L.railH, L.railThick, 0.008 * S, 2, sm), matWood));
    backBotRail.position.set(0, L.lowerRailY, -pzOff);
    const backLowStretcher = makeMesh('crib_back_stretcher', makeRoundedBox(railSpanW, 0.036 * S, 0.030 * S, 0.007 * S, 1, 2.5), matWoodDark);
    backLowStretcher.position.set(0, L.drawerY - L.drawerH * 0.5 - 0.018 * S, -pzOff);
    animGroup.add(backTopRail, backBotRail, backLowStretcher);

    const spindleLen = (L.upperRailY - L.lowerRailY) + 0.024 * S;
    const spindleGeo = makeLatheProfile([
        [0, 0], [L.rSpindle, 0], [L.rSpindle * 0.88, spindleLen * 0.16],
        [L.rSpindle * 1.15, spindleLen * 0.5], [L.rSpindle * 0.88, spindleLen * 0.84],
        [L.rSpindle, spindleLen], [0, spindleLen]
    ], 8);
    const usableW = cribW - L.postInset * 2 - 0.08 * S;
    for (let i = 0; i < L.spindleCount; i++) {
        const u = L.spindleCount > 1 ? (i / (L.spindleCount - 1)) - 0.5 : 0;
        const sxPos = u * usableW;
        const sp = makeMesh(`crib_back_spindle_${i}`, spindleGeo, matWood);
        sp.position.set(sxPos, L.lowerRailY - 0.012 * S, -pzOff);
        if (i === 2) {
            sp.rotation.z = 0.085;
            sp.rotation.x = -0.04;
        }
        animGroup.add(sp);
    }

    const rearPlaque = markNamedPart(makeMesh('crib_rear_plaque', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.11 * S, 0.018 * S, 0.005 * S, 2, 2.5)), matWoodDark));
    mountOnBounds(rearPlaque, backTopRail, '-z', 0.002 * S, [0, -0.042 * S, 0], animGroup);
    mountSurfaceDecal('crib_rear_plaque_decal', rearPlaque, decalPlaque, [0.21 * S, 0.092 * S], { face: '-z', surfaceOffset: 0.0045 });

    // ---- 4. Mattress Deck, Slumped Quilted Mattress & Abandoned Nursery Props ----
    const deckFrame = markNamedPart(makeMesh('crib_mattress_deck', makeRoundedBox(cribW - 0.10 * S, L.deckThick, cribD - 0.10 * S, 0.008 * S, 2, 2.5), matWoodDark));
    deckFrame.position.set(0, L.deckY, 0);
    animGroup.add(deckFrame);

    const mattressW = cribW - 0.15 * S;
    const mattressD = cribD - 0.15 * S;
    const mattressMesh = markNamedPart(makeMesh('crib_mattress', makeRoundedBox(mattressW, L.mattressH, mattressD, 0.042 * S, 3, 2.2), matMattress));
    mattressMesh.position.set(0, L.deckY + L.deckThick * 0.5 + L.mattressH * 0.5 - 0.012 * S, 0);
    mattressMesh.rotation.z = -0.018;
    animGroup.add(mattressMesh);
    mountSurfaceDecal('crib_mattress_stain_decal', mattressMesh, decalMattress, [mattressW * 0.88, mattressD * 0.84], {
        face: '+y', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // Rumpled abandoned baby blanket draped across left-rear corner
    const blanketGeo = makeSubdividedSheet(0.46 * S, 0.42 * S, 0.018 * S, {
        segX: 10, segY: 10, topWidthRatio: 0.94, bottomWidthRatio: 1.06,
        curveZ: 0.025 * S, pleatAmp: 0.014 * S, pleatCount: 4, centered: true
    });
    const blanket = markNamedPart(makeMesh('crib_rumpled_blanket', blanketGeo, matBlanket));
    blanket.rotation.set(Math.PI * 0.5 - 0.06, 0.24, 0.05);
    blanket.position.set(-L.halfW * 0.42, L.mattressTopY + 0.004 * S, -0.04 * S);
    animGroup.add(blanket);

    // Forgotten slumped vinyl plush bear in right-back corner
    const bearX = L.halfW * 0.44, bearY = L.mattressTopY - 0.010 * S, bearZ = -0.10 * S;
    const bearBody = markNamedPart(makeMesh('crib_plush_bear_body', makeSmoothBlob(0.068 * S, { scaleX: 0.92, scaleY: 1.12, scaleZ: 0.86, amp: 0.04, seed: 11 }), matPlush));
    bearBody.position.set(bearX, bearY + 0.068 * S, bearZ);
    bearBody.rotation.set(0.18, -0.52, 0.14);
    const bearHead = makeMesh('crib_plush_bear_head', makeSmoothBlob(0.058 * S, { scaleX: 1.05, scaleY: 0.96, scaleZ: 0.98, amp: 0.03, seed: 23 }), matPlush);
    bearHead.position.set(bearX - 0.010 * S, bearY + 0.156 * S, bearZ + 0.014 * S);
    bearHead.rotation.set(0.22, -0.45, 0.24);
    const bearSnout = makeMesh('crib_plush_bear_snout', makeSmoothBlob(0.022 * S, { scaleX: 1.15, scaleY: 0.85, scaleZ: 0.9, amp: 0.02, seed: 5 }), matMattress);
    bearSnout.position.set(bearX - 0.036 * S, bearY + 0.144 * S, bearZ + 0.052 * S);
    animGroup.add(bearBody, bearHead, bearSnout);

    const earGeo = makeSmoothBlob(0.020 * S, { scaleX: 1.0, scaleY: 1.0, scaleZ: 0.55, amp: 0.02, seed: 7 });
    const eyeGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
    for (const [idx, sgn] of [-1, 1].entries()) {
        const ear = makeMesh(`crib_plush_bear_ear_${idx}`, earGeo, matPlush);
        ear.position.set(bearX - 0.010 * S + sgn * 0.040 * S, bearY + 0.204 * S - (sgn > 0 ? 0.008 * S : 0), bearZ + 0.008 * S);
        const eye = makeMesh(`crib_plush_bear_eye_${idx}`, eyeGeo, matEye);
        eye.position.set(bearX - 0.034 * S + sgn * 0.020 * S, bearY + 0.162 * S + (sgn > 0 ? 0.004 * S : -0.003 * S), bearZ + 0.056 * S);
        const leg = makeMesh(`crib_plush_bear_leg_${idx}`, makeRoundedBox(0.038 * S, 0.038 * S, 0.072 * S, 0.016 * S, 2, 2.2), matPlush);
        leg.position.set(bearX - 0.022 * S + sgn * 0.034 * S, bearY + 0.024 * S, bearZ + 0.052 * S);
        leg.rotation.y = -0.45 + sgn * 0.28;
        animGroup.add(ear, eye, leg);
    }
    earGeo.dispose(); eyeGeo.dispose();

    // Tilted wooden alphabet block on mattress
    const toyBlock = markNamedPart(makeMesh('crib_toy_block', bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.068 * S, 0.068 * S, 0.008 * S, 2, 2.5)), matWood));
    toyBlock.position.set(0.06 * S, L.mattressTopY + 0.022 * S, 0.10 * S);
    toyBlock.rotation.set(0.04, 0.42, -0.05);
    animGroup.add(toyBlock);
    mountSurfaceDecal('crib_toy_block_letter', toyBlock, decalBlock, [0.056 * S, 0.056 * S], { face: '+z', surfaceOffset: 0.0045 });

    // Dusty headboard lullaby box with tiny brass key and night indicator LED
    const musicBox = markNamedPart(makeMesh('crib_music_box', bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.12 * S, 0.15 * S, 0.010 * S, 2, 2.4)), matWoodDark));
    musicBox.position.set(-pxOff + 0.032 * S, L.mattressTopY + 0.16 * S, -0.02 * S);
    const musicKey = makeMesh('crib_music_box_key', makeRoundedBox(0.024 * S, 0.034 * S, 0.010 * S, 0.003 * S, 1, 2.5), matBrass);
    musicKey.position.set(-pxOff + 0.062 * S, L.mattressTopY + 0.16 * S, 0.02 * S);
    const musicLed = makeMesh('crib_music_box_led', new THREE.SphereGeometry(0.010 * S, 8, 6), matGlow, false);
    musicLed.position.set(-pxOff + 0.054 * S, L.mattressTopY + 0.19 * S, -0.05 * S);
    animGroup.add(musicBox, musicKey, musicLed);

    // ---- 5. Hinged Front Drop-Side Rail (+Z, opens outward +X rot) ----
    const frontRailSpan = cribW - L.postInset * 2 - L.rPost * 2 - 0.014 * S;
    const frontRailPivot = markNamedPart(mountPivotAtLocal('front_rail_pivot', animGroup, [0, L.lowerRailY, pzOff], {
        role: 'drop_side_rail', kind: 'rigid_pivot', axes: ['x'],
        limitsDeg: { x: [0, 85] }, defaultOpenRatio: openAmount
    }));
    const railTiltRad = openAmount * (68 * Math.PI / 180);
    const frontRailOff = makeOffsetGroup(frontRailPivot, 'front_rail_offset', { rot: [railTiltRad, 0, 0] });

    const frontBotRail = markNamedPart(makeMesh('crib_front_bot_rail', makeRoundedBox(frontRailSpan, L.railH, L.railThick, 0.008 * S, 2, sm), matWood));
    frontBotRail.position.set(0, 0, 0);
    const frontTopRail = markNamedPart(makeMesh('crib_front_top_rail', bakeConvexEdgeHighlight(makeRoundedBox(frontRailSpan, L.railH + 0.006 * S, L.railThick + 0.004 * S, 0.012 * S, 2, sm)), matWood));
    frontTopRail.position.set(0, L.upperRailY - L.lowerRailY, 0);
    frontRailOff.add(frontBotRail, frontTopRail);

    const stubLen = 0.11 * S;
    const brokenStubGeo = makeLatheProfile([
        [0, 0], [L.rSpindle, 0], [L.rSpindle * 0.92, stubLen * 0.78], [L.rSpindle * 0.35, stubLen], [0, stubLen]
    ], 8);
    const frontUsableW = frontRailSpan - 0.09 * S;
    const brokenIdx = Math.floor(L.spindleCount * 0.62);
    for (let i = 0; i < L.spindleCount; i++) {
        const u = L.spindleCount > 1 ? (i / (L.spindleCount - 1)) - 0.5 : 0;
        const fx = u * frontUsableW;
        if (i === brokenIdx) {
            const botStub = makeMesh('crib_front_spindle_broken_bot', brokenStubGeo, matWoodDark);
            botStub.position.set(fx, -0.010 * S, 0);
            botStub.rotation.z = -0.14;
            const topStub = makeMesh('crib_front_spindle_broken_top', brokenStubGeo, matWoodDark);
            topStub.position.set(fx, (L.upperRailY - L.lowerRailY) + 0.010 * S, 0);
            topStub.rotation.z = Math.PI + 0.11;
            frontRailOff.add(botStub, topStub);
        } else {
            const sp = makeMesh(`crib_front_spindle_${i}`, spindleGeo, matWood);
            sp.position.set(fx, -0.012 * S, 0);
            if (i === brokenIdx - 1) sp.rotation.z = 0.055;
            frontRailOff.add(sp);
        }
    }
    spindleGeo.dispose(); brokenStubGeo.dispose();

    for (const sgn of [-1, 1]) {
        const hingeTag = sgn < 0 ? 'l' : 'r';
        const hingePlate = makeMesh(`crib_front_hinge_${hingeTag}`, makeRoundedBox(0.032 * S, 0.044 * S, 0.022 * S, 0.004 * S, 1, 2.5), matBrass);
        hingePlate.position.set(sgn * (frontRailSpan * 0.5 + 0.004 * S), L.lowerRailY, pzOff);
        const latchPin = makeMesh(`crib_front_latch_${hingeTag}`, makeRoundedBox(0.026 * S, 0.032 * S, 0.028 * S, 0.005 * S, 1, 2.5), matBrass);
        latchPin.position.set(sgn * (frontRailSpan * 0.5 - 0.010 * S), L.upperRailY - L.lowerRailY, 0);
        animGroup.add(hingePlate);
        frontRailOff.add(latchPin);
    }

    // ---- 6. Under-Crib Storage Drawer (Prismatic Slide +Z) ----
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_under_pivot', animGroup, [0, L.drawerY, pzOff - 0.01 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_under_offset', { pos: [0, 0, openAmount * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh('crib_drawer_box', makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.024 * S, L.drawerH * 0.76, 0.006 * S, { upAxis: '+y' }), matWoodDark));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);
    const drawerFront = makeMesh('crib_drawer_front', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.020 * S, L.drawerH + 0.012 * S, 0.026 * S, 0.008 * S, 2, sm)), matWood);
    drawerFront.position.set(0, 0, 0.008 * S);
    const foldedQuilt = makeMesh('crib_drawer_quilt', makeRoundedBox(L.drawerW * 0.56, L.drawerH * 0.48, L.drawerD * 0.62, 0.024 * S, 2, 2.2), matBlanket);
    foldedQuilt.position.set(-L.drawerW * 0.14, -0.012 * S, -L.drawerD * 0.50);
    foldedQuilt.rotation.y = 0.06;
    drawerOff.add(drawerBox, drawerFront, foldedQuilt);

    const knobGeo = makeLatheProfile([[0, 0], [0.010 * S, 0], [0.008 * S, 0.012 * S], [0.020 * S, 0.024 * S], [0.014 * S, 0.032 * S], [0, 0.034 * S]], 10);
    for (const sgn of [-1, 1]) {
        const knob = makeMesh(`crib_drawer_knob_${sgn < 0 ? 'l' : 'r'}`, knobGeo, matBrass);
        knob.rotation.x = Math.PI * 0.5;
        knob.position.set(sgn * L.drawerW * 0.26, 0, 0.018 * S);
        drawerOff.add(knob);
    }
    knobGeo.dispose();

    // ---- 7. Optional Crooked Crib Mobile (Structure Knob) ----
    if (hasCribMobile) {
        const clampX = -pxOff * 0.48;
        const clampZ = -pzOff;
        const clampMesh = markNamedPart(makeMesh('crib_mobile_clamp', bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.072 * S, 0.068 * S, 0.010 * S, 2, 2.5)), matWoodDark));
        clampMesh.position.set(clampX, L.upperRailY, clampZ);
        animGroup.add(clampMesh);

        const armPts = [
            [clampX, L.upperRailY + 0.02 * S, clampZ],
            [clampX + 0.03 * S, L.upperRailY + 0.28 * S, clampZ - 0.02 * S],
            [clampX + 0.14 * S, L.upperRailY + 0.52 * S, clampZ + 0.14 * S],
            [clampX + 0.26 * S, L.upperRailY + 0.54 * S, clampZ + 0.34 * S],
            [clampX + 0.29 * S, L.upperRailY + 0.46 * S, clampZ + 0.36 * S]
        ];
        const armMesh = markNamedPart(makeMesh('crib_mobile_arm', makeTaperedTube(armPts, [0.014 * S, 0.013 * S, 0.011 * S, 0.010 * S, 0.009 * S], 16, 8), matWood));
        animGroup.add(armMesh);

        const mobileOrigin = [clampX + 0.29 * S, L.upperRailY + 0.45 * S, clampZ + 0.36 * S];
        const mobilePivot = markNamedPart(mountPivotAtLocal('mobile_pivot', animGroup, mobileOrigin, {
            role: 'mobile_spinner', kind: 'rigid_pivot', axes: ['y'],
            limitsDeg: { y: [-360, 360] }, idleMotion: { spinRpm: 4, spinAxis: 'y' }
        }));
        const mobileTilt = makeOffsetGroup(mobilePivot, 'mobile_tilt_offset', { rot: [0.08, 0.35, -0.09] });
        const hub = makeMesh('crib_mobile_hub', makeSmoothBlob(0.024 * S, { amp: 0.02, seed: 3 }), matBrass);
        const barA = makeMesh('crib_mobile_bar_a', makeRoundedBox(0.32 * S, 0.012 * S, 0.016 * S, 0.004 * S, 1, 2.5), matWoodDark);
        barA.position.set(0, -0.006 * S, 0);
        const barB = makeMesh('crib_mobile_bar_b', makeRoundedBox(0.016 * S, 0.012 * S, 0.32 * S, 0.004 * S, 1, 2.5), matWoodDark);
        barB.position.set(0, -0.018 * S, 0);
        mobileTilt.add(hub, barA, barB);

        const starPts = [];
        for (let k = 0; k < 10; k++) {
            const ang = (k / 10) * Math.PI * 2 - Math.PI * 0.5;
            const r = (k % 2 === 0 ? 0.036 : 0.016) * S;
            starPts.push([Math.cos(ang) * r, Math.sin(ang) * r]);
        }
        const starGeo = makeBeveledExtrude(starPts, 0.012 * S, 0.003 * S, { axis: 'z', bevelSegments: 1 });
        const moonPts = [
            [0.010 * S, 0.044 * S], [-0.022 * S, 0.032 * S], [-0.036 * S, 0.0],
            [-0.022 * S, -0.032 * S], [0.010 * S, -0.044 * S], [-0.006 * S, -0.022 * S],
            [-0.012 * S, 0.0], [-0.006 * S, 0.022 * S]
        ];
        const moonGeo = makeBeveledExtrude(moonPts, 0.014 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 });

        const charms = [
            { tag: 'moon', pos: [0.145 * S, -0.175 * S, 0], topY: -0.006 * S, geo: moonGeo, mat: matGlow },
            { tag: 'star_1', pos: [-0.145 * S, -0.150 * S, 0], topY: -0.006 * S, geo: starGeo, mat: matBrass },
            { tag: 'star_2', pos: [0, -0.190 * S, 0.145 * S], topY: -0.018 * S, geo: starGeo, mat: matGlow },
            { tag: 'star_3', pos: [0, -0.140 * S, -0.145 * S], topY: -0.018 * S, geo: starGeo, mat: matBrass }
        ];
        for (const ch of charms) {
            makeStrutBetween(`crib_mobile_cord_${ch.tag}`, [ch.pos[0], ch.topY, ch.pos[2]], ch.pos, 0.003 * S, matIron, { parent: mobileTilt, embed: 0.008 * S, radialSeg: 6 });
            const charmMesh = makeMesh(`crib_mobile_charm_${ch.tag}`, ch.geo, ch.mat, ch.mat !== matGlow);
            charmMesh.position.set(ch.pos[0], ch.pos[1], ch.pos[2]);
            charmMesh.rotation.y = (rand() - 0.5) * 0.8;
            mobileTilt.add(charmMesh);
        }
        starGeo.dispose(); moonGeo.dispose();
    }

    // ---- 8. Sockets & Analytical Collider ----
    addSocket('seat_point', animGroup, [0, L.mattressTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'vfx_status'] });
    addSocket('interior_socket', drawerOff, [0, -0.02 * S, -L.drawerD * 0.42], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('top_stack', animGroup, [-pxOff, L.postH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addAutoCollider(animGroup, { name: 'col_crib_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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