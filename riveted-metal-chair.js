// Asset: riveted_metal_chair | Pack: interior | OpenPoly3D V1.0 Recipe
// Industrial riveted sheet-metal chair with splayed tubular legs, X-brace underframe, curved riveted backrest, optional cushion & armrests.

export const meta = {
    id: 'riveted_metal_chair',
    name: 'Riveted Metal Chair',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.42, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating', 'industrial_furniture', 'surface_placement'],
    sceneTags: ['chair', 'metal', 'riveted', 'industrial', 'furniture', 'seating', 'workshop', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'gunmetal_brass', options: ['gunmetal_brass', 'vintage_teal', 'crimson_workshop', 'raw_galvanized'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        seatWidth: { type: 'number', group: 'proportion', default: 0.46, min: 0.40, max: 0.54, step: 0.02 },
        hasArmrests: { type: 'boolean', group: 'structure', default: true },
        hasSeatCushion: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.90, max: 1.10, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Gunmetal Riveted Chair', values: { colorway: 'gunmetal_brass', accentColor: '', seatWidth: 0.46, hasArmrests: true, hasSeatCushion: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Galvanized Stool-Back', values: { colorway: 'raw_galvanized', accentColor: '', seatWidth: 0.40, hasArmrests: false, hasSeatCushion: false, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Wide Workshop Armchair', values: { colorway: 'crimson_workshop', accentColor: '', seatWidth: 0.54, hasArmrests: true, hasSeatCushion: true, nightMode: false, scale: 1.08 } },
        night_or_state: { label: 'Night Shift Foundry Chair', values: { colorway: 'gunmetal_brass', accentColor: '#FF9E2C', seatWidth: 0.48, hasArmrests: true, hasSeatCushion: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Vintage Teal Bistro Chair', values: { colorway: 'vintage_teal', accentColor: '#00E5FF', seatWidth: 0.44, hasArmrests: false, hasSeatCushion: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['riveted_metal_table', 'industrial_bar_stool', 'steel_locker_cabinet', 'workshop_tool_cart'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, mountOnBounds,
        makeRoundedBox, makeLatheProfile, makeCurvedPatch, makeTaperedTube, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['gunmetal_brass', 'vintage_teal', 'crimson_workshop', 'raw_galvanized'], 'gunmetal_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const seatWidth = clamp(options.seatWidth, 0.40, 0.54, 0.46);
    const hasArmrests = options.hasArmrests !== undefined ? Boolean(options.hasArmrests) : true;
    const hasSeatCushion = options.hasSeatCushion !== undefined ? Boolean(options.hasSeatCushion) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.90, 1.10, 1.0);

    setAppliedOptions({ colorway, accentColor, seatWidth, hasArmrests, hasSeatCushion, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        gunmetal_brass: { shell: '#4E5866', frame: '#2E343D', rivet: '#D4A24C', leather: '#5A3A22', rubber: '#262A30', glow: '#FF9E2C' },
        vintage_teal: { shell: '#3C7A78', frame: '#2D3A40', rivet: '#C8CFD8', leather: '#7A4F2B', rubber: '#262A30', glow: '#00E5FF' },
        crimson_workshop: { shell: '#A83842', frame: '#2C3038', rivet: '#D4A24C', leather: '#3D2A20', rubber: '#24282E', glow: '#FF9E2C' },
        raw_galvanized: { shell: '#9AA6B4', frame: '#48505C', rivet: '#B8C4D0', leather: '#4D423A', rubber: '#282C32', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.gunmetal_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        seatW: seatWidth * S,
        seatD: 0.44 * S,
        seatY: 0.435 * S,
        seatThick: 0.036 * S,
        apronH: 0.048 * S,
        apronThick: 0.016 * S,
        cushionH: 0.032 * S,
        backH: 0.25 * S,
        backThick: 0.022 * S,
        backOffsetY: 0.30 * S,
        totalH: 0.86 * S,
        reclineRad: -0.15,
        rLegTop: 0.019 * S,
        rLegBot: 0.013 * S,
        rFoot: 0.019 * S,
        footH: 0.024 * S,
        rStretcher: 0.010 * S,
        stretcherY: 0.145 * S,
        rPost: 0.014 * S,
        rRivet: 0.0068 * S,
        splayX: 0.042 * S,
        splayZ: 0.038 * S,
        armH: 0.205 * S
    });

    const matShell = makeMat('mat_chair_shell', 'primary_surface', {
        color: pal.shell, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88,
        microKind: 'metal', weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matFrame = makeMat('mat_chair_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.38, metalness: 0.50, hdrMetalness: 0.84,
        microKind: 'metal', weathering: 'subtle'
    });
    const matRivets = makeMat('mat_chair_rivets', 'metal_hardware', {
        color: pal.rivet, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matLeather = makeMat('mat_chair_leather', 'cloth_accent', {
        color: pal.leather, roughness: 0.76, metalness: 0.02, microKind: 'leather'
    });
    const matRubber = makeMat('mat_chair_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matGlow = makeMat('mat_chair_led', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_chair_serial_decal', (ctx, w, h) => {
        ctx.fillStyle = '#2A2F36';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.fillStyle = '#D4A24C';
        ctx.font = 'bold 46px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('FORGE NO. 042', w * 0.5, h * 0.38, w - 64);
        ctx.fillStyle = '#C8CFD8';
        ctx.font = 'bold 28px sans-serif';
        ctx.fillText('HEAVY RIVETED STEEL', w * 0.5, h * 0.68, w - 64);
    }, { width: 512, height: 256, roughness: 0.34, metalness: 0.42, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.gunmetal_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_chair_shell) matByName.mat_chair_shell.color.set(p.shell);
        if (matByName.mat_chair_frame) matByName.mat_chair_frame.color.set(p.frame);
        if (matByName.mat_chair_rivets) matByName.mat_chair_rivets.color.set(p.rivet);
        if (matByName.mat_chair_leather) matByName.mat_chair_leather.color.set(p.leather);
        if (matByName.mat_chair_led) {
            matByName.mat_chair_led.color.set(g);
            setDayEmissive(matByName.mat_chair_led, g, 0.18);
            setNightEmissive(matByName.mat_chair_led, g, 1.45);
        }
    });

    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 7, 5);
    const addRivet = (name, parent, x, y, z, sx = 1, sy = 1, sz = 1) => {
        const m = makeMesh(name, rivetGeo, matRivets, false);
        m.position.set(x, y, z);
        m.scale.set(sx, sy, sz);
        parent.add(m);
        return m;
    };

    // 1. Primary Seat Pan & Stamped Ribs
    const seatPan = markNamedPart(makeMesh(
        'chair_seat_pan',
        bakeConvexEdgeHighlight(makeRoundedBox(L.seatW, L.seatThick, L.seatD, 0.018 * S, 3, 2.4)),
        matShell
    ));
    seatPan.position.set(0, L.seatY - L.seatThick * 0.5, 0);
    animGroup.add(seatPan);

    for (let i = -1; i <= 1; i++) {
        const rib = makeMesh(
            `chair_seat_rib_${i + 2}`,
            makeRoundedBox(L.seatW * 0.68, 0.008 * S, 0.032 * S, 0.004 * S, 1, 2.5),
            matFrame
        );
        rib.position.set(0, L.seatY + 0.001 * S, i * 0.085 * S);
        animGroup.add(rib);
    }

    // 2. Rolled Perimeter Seat Apron & Rivet Strips
    const apronY = L.seatY - L.seatThick - L.apronH * 0.5 + 0.012 * S;
    const apronFront = markNamedPart(makeMesh(
        'chair_apron_front',
        bakeConvexEdgeHighlight(makeRoundedBox(L.seatW - 0.024 * S, L.apronH, L.apronThick, 0.006 * S, 2, 2.5)),
        matShell
    ));
    apronFront.position.set(0, apronY, L.seatD * 0.5 - 0.022 * S);
    const apronBack = markNamedPart(makeMesh(
        'chair_apron_back',
        bakeConvexEdgeHighlight(makeRoundedBox(L.seatW - 0.024 * S, L.apronH, L.apronThick, 0.006 * S, 2, 2.5)),
        matShell
    ));
    apronBack.position.set(0, apronY, -L.seatD * 0.5 + 0.022 * S);
    animGroup.add(apronFront, apronBack);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sideApron = markNamedPart(makeMesh(
            `chair_apron_side_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.apronThick, L.apronH - 0.008 * S, L.seatD - 0.044 * S, 0.005 * S, 2, 2.5)),
            matShell
        ));
        sideApron.position.set(sgn * (L.seatW * 0.5 - 0.022 * S), apronY, 0);
        animGroup.add(sideApron);

        for (let r = -2; r <= 2; r++) {
            addRivet(`chair_rivet_side_${tag}_${r + 3}`, animGroup, sgn * (L.seatW * 0.5 - 0.013 * S), apronY, r * 0.078 * S, 0.65, 1.0, 1.0);
        }
    }
    for (let r = -2; r <= 2; r++) {
        const rx = r * (L.seatW * 0.18);
        addRivet(`chair_rivet_front_${r + 3}`, animGroup, rx, apronY, L.seatD * 0.5 - 0.013 * S, 1.0, 1.0, 0.65);
        addRivet(`chair_rivet_back_${r + 3}`, animGroup, rx, apronY, -L.seatD * 0.5 + 0.013 * S, 1.0, 1.0, 0.65);
    }

    // 3. Corner Gussets, Splayed Tubular Legs, Rubber Feet & Under-Seat X-Brace
    const legTopX = L.seatW * 0.5 - 0.046 * S;
    const legTopZ = L.seatD * 0.5 - 0.046 * S;
    const legBotX = legTopX + L.splayX;
    const legBotZ = legTopZ + L.splayZ;
    const legTopY = apronY + 0.012 * S;
    const legBotY = L.footH * 0.65;

    const footGeo = makeLatheProfile([
        [0, 0], [L.rFoot, 0], [L.rFoot * 1.04, L.footH * 0.45],
        [L.rLegBot * 1.18, L.footH], [0, L.footH]
    ], 12);
    const gussetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.054 * S, 0.056 * S, 0.009 * S, 2, 2.5));

    const evalLegPosAtY = (sx, sz, yVal) => {
        const t = (yVal - legBotY) / (legTopY - legBotY);
        return [
            sx * (legBotX + (legTopX - legBotX) * t),
            yVal,
            sz * (legBotZ + (legTopZ - legBotZ) * t)
        ];
    };

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const topPt = [sx * legTopX, legTopY, sz * legTopZ];
            const botPt = [sx * legBotX, legBotY, sz * legBotZ];

            const gusset = makeMesh(`chair_gusset_${tag}`, gussetGeo, matFrame);
            gusset.position.set(sx * (legTopX - 0.004 * S), apronY - 0.006 * S, sz * (legTopZ - 0.004 * S));
            animGroup.add(gusset);

            const leg = markNamedPart(makeStrutBetween(
                `chair_leg_${tag}`, topPt, botPt, [L.rLegTop, L.rLegBot], matFrame,
                { parent: animGroup, embedA: 0.018 * S, embedB: 0.012 * S, radialSeg: 12 }
            ));
            leg.userData.partRole = 'chair_leg';

            const foot = makeMesh(`chair_foot_${tag}`, footGeo, matRubber);
            foot.position.set(sx * legBotX, 0, sz * legBotZ);
            animGroup.add(foot);
        }
    }
    footGeo.dispose();
    gussetGeo.dispose();

    // Under-seat X-brace & riveted center hub
    const xBraceY = apronY - 0.012 * S;
    makeStrutBetween('chair_under_x_1', [-legTopX, xBraceY, -legTopZ], [legTopX, xBraceY, legTopZ], 0.009 * S, matFrame, { parent: animGroup, embed: 0.012 * S, radialSeg: 8 });
    makeStrutBetween('chair_under_x_2', [legTopX, xBraceY - 0.010 * S, -legTopZ], [-legTopX, xBraceY - 0.010 * S, legTopZ], 0.009 * S, matFrame, { parent: animGroup, embed: 0.012 * S, radialSeg: 8 });
    const underHub = makeMesh('chair_under_hub', makeRoundedBox(0.068 * S, 0.024 * S, 0.068 * S, 0.008 * S, 2, 2.5), matRivets);
    underHub.position.set(0, xBraceY - 0.005 * S, 0);
    animGroup.add(underHub);

    // Lower perimeter stretchers (zero-crossing perimeter rectangle)
    const pFL = evalLegPosAtY(1, 1, L.stretcherY);
    const pFR = evalLegPosAtY(-1, 1, L.stretcherY);
    const pBL = evalLegPosAtY(1, -1, L.stretcherY);
    const pBR = evalLegPosAtY(-1, -1, L.stretcherY);
    markNamedPart(makeStrutBetween('chair_stretcher_l', pBL, pFL, L.rStretcher, matFrame, { parent: animGroup, embed: 0.014 * S, radialSeg: 10 }));
    markNamedPart(makeStrutBetween('chair_stretcher_r', pBR, pFR, L.rStretcher, matFrame, { parent: animGroup, embed: 0.014 * S, radialSeg: 10 }));
    markNamedPart(makeStrutBetween('chair_stretcher_f', pFR, pFL, L.rStretcher, matFrame, { parent: animGroup, embed: 0.014 * S, radialSeg: 10 }));
    markNamedPart(makeStrutBetween('chair_stretcher_b', pBR, pBL, L.rStretcher, matFrame, { parent: animGroup, embed: 0.014 * S, radialSeg: 10 }));

    // 4. Optional Stitched Leather Seat Cushion
    const seatTopY = hasSeatCushion ? L.seatY + L.cushionH : L.seatY;
    if (hasSeatCushion) {
        const cushW = L.seatW - 0.044 * S;
        const cushD = L.seatD - 0.044 * S;
        const cushion = markNamedPart(makeMesh(
            'chair_seat_cushion',
            makeRoundedBox(cushW, L.cushionH + 0.008 * S, cushD, 0.018 * S, 3, 2.2),
            matLeather
        ));
        cushion.position.set(0, L.seatY + L.cushionH * 0.5 - 0.002 * S, 0.004 * S);
        animGroup.add(cushion);

        const piping = makeMesh(
            'chair_cushion_piping',
            makeRoundedBox(cushW + 0.008 * S, 0.010 * S, cushD + 0.008 * S, 0.005 * S, 2, 2.4),
            matFrame
        );
        piping.position.set(0, L.seatY + 0.004 * S, 0.004 * S);
        animGroup.add(piping);

        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                addRivet(
                    `chair_cushion_snap_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
                    animGroup, sx * (cushW * 0.38), L.seatY + L.cushionH + 0.001 * S, sz * (cushD * 0.36) + 0.004 * S,
                    1.15, 0.55, 1.15
                );
            }
        }
    }

    // 5. Swept Backrest Uprights, Curved Riveted Backrest & Rear Industrial Detail
    const postX = L.seatW * 0.5 - 0.056 * S;
    const postBaseZ = -L.seatD * 0.5 + 0.042 * S;
    const backSpanH = L.totalH - L.seatY;
    const sinR = Math.sin(L.reclineRad);
    const cosR = Math.cos(L.reclineRad);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pts = [
            [sgn * postX, apronY - 0.010 * S, postBaseZ + 0.006 * S],
            [sgn * postX, L.seatY + 0.04 * S, postBaseZ],
            [sgn * postX, L.seatY + backSpanH * 0.55 * cosR, postBaseZ + backSpanH * 0.55 * sinR],
            [sgn * (postX - 0.008 * S), L.seatY + backSpanH * cosR, postBaseZ + backSpanH * sinR]
        ];
        const postGeo = makeTaperedTube(pts, [L.rPost * 1.15, L.rPost * 1.05, L.rPost, L.rPost * 0.88], 16, 10);
        const postMesh = markNamedPart(makeMesh(`chair_back_post_${tag}`, postGeo, matFrame));
        animGroup.add(postMesh);

        const capPt = pts[pts.length - 1];
        addRivet(`chair_post_cap_${tag}`, animGroup, capPt[0], capPt[1] + 0.004 * S, capPt[2], 1.55, 1.2, 1.55);
    }

    // Backrest group aligned cleanly with upright recline
    const backGroup = makeGroup('chair_backrest_group');
    backGroup.position.set(0, L.seatY + L.backOffsetY * cosR, postBaseZ + L.backOffsetY * sinR + 0.012 * S);
    backGroup.rotation.x = L.reclineRad;
    animGroup.add(backGroup);

    const backW = L.seatW - 0.02 * S;
    const backPanel = markNamedPart(makeMesh(
        'chair_backrest_panel',
        bakeConvexEdgeHighlight(makeCurvedPatch(backW, L.backH, L.backThick, -0.16, 0.03, { segX: 14, segY: 6, oval: 0.16 })),
        matShell
    ));
    backGroup.add(backPanel);

    // Rolled top & bottom flange ribs on backrest
    const backTopTrim = makeMesh(
        'chair_backrest_top_trim',
        makeCurvedPatch(backW - 0.024 * S, 0.024 * S, L.backThick + 0.008 * S, -0.15, 0, { segX: 12, segY: 2 }),
        matFrame
    );
    backTopTrim.position.set(0, L.backH * 0.45, 0);
    const backBotTrim = makeMesh(
        'chair_backrest_bot_trim',
        makeCurvedPatch(backW - 0.024 * S, 0.024 * S, L.backThick + 0.008 * S, -0.15, 0, { segX: 12, segY: 2 }),
        matFrame
    );
    backBotTrim.position.set(0, -L.backH * 0.45, 0);
    backGroup.add(backTopTrim, backBotTrim);

    // Front & rear backrest perimeter rivets
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        for (let r = -1; r <= 1; r++) {
            const ry = r * (L.backH * 0.30);
            addRivet(`chair_rivet_back_f_${tag}_${r + 2}`, backGroup, sgn * (backW * 0.39), ry, L.backThick * 0.5 + 0.006 * S, 1.0, 1.0, 0.65);
            addRivet(`chair_rivet_back_b_${tag}_${r + 2}`, backGroup, sgn * (backW * 0.39), ry, -L.backThick * 0.5 - 0.002 * S, 1.0, 1.0, 0.65);
        }
    }

    // Back 3/4 Structural Detail: Center Vertical Spine, Cross Straps, Serial Plaque & Night LED
    const backSpine = markNamedPart(makeMesh(
        'chair_back_spine',
        bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.backH + 0.08 * S, 0.022 * S, 0.006 * S, 2, 2.5)),
        matFrame
    ));
    backSpine.position.set(0, -0.025 * S, -L.backThick * 0.5 - 0.007 * S);
    backGroup.add(backSpine);

    // Connect spine bottom down to rear seat apron
    const spineBottomWorld = [0, apronY + 0.004 * S, -L.seatD * 0.5 + 0.028 * S];
    const spineMidWorld = [0, L.seatY + (L.backOffsetY - L.backH * 0.45) * cosR, postBaseZ + (L.backOffsetY - L.backH * 0.45) * sinR];
    makeStrutBetween('chair_spine_brace', spineBottomWorld, spineMidWorld, [0.013 * S, 0.011 * S], matFrame, { parent: animGroup, embed: 0.015 * S, radialSeg: 8 });

    const plaqueW = 0.145 * S;
    const plaqueH = 0.072 * S;
    const plaqueFrame = markNamedPart(makeMesh(
        'chair_rear_plaque',
        bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.014 * S, 0.004 * S, 1, 2.6)),
        matRivets
    ));
    mountOnBounds(plaqueFrame, backSpine, '-z', 0.003 * S, [0, 0.025 * S, 0], backGroup);
    mountSurfaceDecal('chair_rear_plaque_decal', plaqueFrame, matPlaqueDecal, [plaqueW * 0.88, plaqueH * 0.80], {
        face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: backGroup
    });

    const ledHousing = makeMesh('chair_rear_led_bezel', makeRoundedBox(0.036 * S, 0.014 * S, 0.012 * S, 0.004 * S, 1, 2.5), matFrame);
    mountOnBounds(ledHousing, backSpine, '-z', 0.002 * S, [0, -0.048 * S, 0], backGroup);
    const ledCore = makeMesh('chair_rear_led_core', makeRoundedBox(0.024 * S, 0.007 * S, 0.008 * S, 0.002 * S, 1, 2.5), matGlow, false);
    mountOnBounds(ledCore, ledHousing, '-z', 0.002 * S, [0, 0, 0], backGroup);

    // 6. Optional Sculpted Metal Armrests with Riveted Brackets & Elbow Pads
    if (hasArmrests) {
        const armY = L.seatY + L.armH;
        const armX = L.seatW * 0.5 + 0.012 * S;
        const armRearZ = postBaseZ + (L.armH) * sinR;
        const armFrontZ = L.seatD * 0.5 - 0.065 * S;

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const railPts = [
                [sgn * postX, armY, armRearZ],
                [sgn * armX, armY, armRearZ + 0.06 * S],
                [sgn * armX, armY, armFrontZ - 0.03 * S],
                [sgn * armX, armY - 0.025 * S, armFrontZ + 0.01 * S],
                [sgn * (L.seatW * 0.5 - 0.020 * S), apronY + 0.005 * S, armFrontZ - 0.015 * S]
            ];
            const railGeo = makeTaperedTube(railPts, [0.013 * S, 0.014 * S, 0.014 * S, 0.013 * S, 0.012 * S], 18, 10, { profile: 'rect', squareness: 0.65 });
            const railMesh = markNamedPart(makeMesh(`chair_armrest_rail_${tag}`, railGeo, matFrame));
            animGroup.add(railMesh);

            const armPad = makeMesh(
                `chair_armrest_pad_${tag}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.018 * S, (armFrontZ - armRearZ) * 0.68, 0.008 * S, 2, 2.4)),
                matLeather
            );
            armPad.position.set(sgn * armX, armY + 0.012 * S, (armRearZ + armFrontZ) * 0.5 + 0.015 * S);
            animGroup.add(armPad);

            const bracket = makeMesh(`chair_armrest_bracket_${tag}`, makeRoundedBox(0.028 * S, 0.034 * S, 0.036 * S, 0.006 * S, 1, 2.5), matShell);
            bracket.position.set(sgn * (L.seatW * 0.5 - 0.016 * S), apronY + 0.004 * S, armFrontZ - 0.015 * S);
            animGroup.add(bracket);
            addRivet(`chair_armrest_rivet_${tag}`, animGroup, sgn * (L.seatW * 0.5 - 0.002 * S), apronY + 0.004 * S, armFrontZ - 0.015 * S, 0.65, 1.0, 1.0);
        }
    }

    rivetGeo.dispose();

    // 7. Standard Sockets & Analytical Colliders
    addSocket('seat_point', animGroup, [0, seatTopY, 0.02 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small', 'pickup'] });
    addSocket('back_hang_slot', animGroup, [0, L.totalH - 0.04 * S, postBaseZ + backSpanH * sinR - 0.03 * S], [0, Math.PI, 0], { accepts: ['prop_small', 'backpack'] });

    const totalW = hasArmrests ? L.seatW + 0.09 * S : L.seatW + 0.04 * S;
    addCollider({
        name: 'col_chair_base', type: 'box', parentNode: animGroup,
        center: [0, seatTopY * 0.5, 0],
        halfExtents: [totalW * 0.5, seatTopY * 0.5, (L.seatD + L.splayZ * 2) * 0.5],
        layer: 'prop'
    });
    addCollider({
        name: 'col_chair_back', type: 'box', parentNode: animGroup,
        center: [0, L.seatY + backSpanH * 0.5, postBaseZ + backSpanH * 0.45 * sinR],
        rot: [L.reclineRad, 0, 0],
        halfExtents: [L.seatW * 0.5, backSpanH * 0.5, 0.045 * S],
        layer: 'prop'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}