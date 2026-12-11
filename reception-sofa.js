// Asset: reception_sofa | Pack: office_tech | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi modern office reception sofa with turned splayed walnut legs,
// tufted lounge cushions, rear wainscoting with brass ribs, and optional side console.

export const meta = {
    id: 'reception_sofa',
    name: 'Reception Sofa',
    pack: 'office_tech',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'floor',
        clearanceRadius: 1.25,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['seating_lounge', 'reception_waiting', 'surface_placement'],
    sceneTags: ['sofa', 'couch', 'reception', 'lobby', 'seating', 'lounge', 'furniture', 'office', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'emerald_walnut',
            options: ['emerald_walnut', 'cognac_leather', 'nordic_oat']
        },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 2.05, min: 1.55, max: 2.40, step: 0.05 },
        seatCount: { type: 'integer', group: 'structure', default: 3, min: 2, max: 3, step: 1 },
        hasSideConsole: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Emerald Lobby 3-Seater',
            values: { colorway: 'emerald_walnut', accentColor: '', widthSpan: 2.05, seatCount: 3, hasSideConsole: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Waiting Loveseat',
            values: { colorway: 'nordic_oat', accentColor: '', widthSpan: 1.55, seatCount: 2, hasSideConsole: false, nightMode: false, scale: 0.90 }
        },
        grand_max: {
            label: 'Executive Cognac Lounge',
            values: { colorway: 'cognac_leather', accentColor: '', widthSpan: 2.40, seatCount: 3, hasSideConsole: true, nightMode: false, scale: 1.10 }
        },
        night_or_state: {
            label: 'After-Hours Cove Glow',
            values: { colorway: 'emerald_walnut', accentColor: '#FF9E2C', widthSpan: 2.10, seatCount: 3, hasSideConsole: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Boutique 2-Seater Console',
            values: { colorway: 'cognac_leather', accentColor: '#00E5FF', widthSpan: 1.80, seatCount: 2, hasSideConsole: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['reception_desk_modern', 'lobby_coffee_table', 'office_potted_monstera', 'modern_floor_lamp'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['emerald_walnut', 'cognac_leather', 'nordic_oat'], 'emerald_walnut');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.55, 2.40, 2.05);
    const seatCount = clampInt(options.seatCount, 2, 3, 3);
    const hasSideConsole = options.hasSideConsole !== undefined ? Boolean(options.hasSideConsole) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, seatCount, hasSideConsole, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        emerald_walnut: {
            fabric: '#2E6B5E',
            pillow: '#E8CFA8',
            wood: '#7A4F2B',
            brass: '#D4A24C',
            frame: '#2C313A',
            ceramic: '#FFF6E5',
            brochure: '#2F6FD6',
            glow: '#FF9E2C'
        },
        cognac_leather: {
            fabric: '#A85C32',
            pillow: '#36454F',
            wood: '#4E3320',
            brass: '#CFA049',
            frame: '#23272E',
            ceramic: '#EEF3F7',
            brochure: '#C93B4B',
            glow: '#FFAE42'
        },
        nordic_oat: {
            fabric: '#D9CEBD',
            pillow: '#3D6E70',
            wood: '#C8A375',
            brass: '#B8C4D0',
            frame: '#434A56',
            ceramic: '#F7EFE4',
            brochure: '#3B8C5A',
            glow: '#FFE49E'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.emerald_walnut;
    const glowHex = resolveHex(accentColor, pal.glow);
    const isLeather = colorway === 'cognac_leather';
    const smoothVal = clamp(roleProfile.smoothness, 2.15, 2.55, 2.30);

    const sofaW = widthSpan * S;
    const sofaD = 0.86 * S;
    const armW = 0.145 * S;
    const innerW = sofaW - armW * 2;
    const legH = 0.165 * S;
    const plinthY0 = 0.145 * S;
    const plinthH = 0.105 * S;
    const plinthTopY = plinthY0 + plinthH;
    const seatH = 0.20 * S;
    const seatTopY = plinthTopY + seatH;
    const backShellThick = 0.11 * S;
    const backShellH = 0.62 * S;
    const armH = 0.40 * S;

    const L = strictLayout({
        S,
        sofaW,
        sofaD,
        armW,
        innerW,
        legH,
        plinthY0,
        plinthH,
        plinthTopY,
        seatH,
        seatTopY,
        seatD: sofaD - backShellThick - 0.04 * S,
        backShellThick,
        backShellH,
        armH,
        armTopY: plinthTopY + armH,
        cushionGap: 0.016 * S,
        consoleW: 0.30 * S,
        consoleD: 0.42 * S,
        consoleThick: 0.028 * S,
        rLegBot: 0.017 * S,
        rLegTop: 0.032 * S,
        rButton: 0.014 * S
    });

    const matFabric = makeMat('mat_sofa_fabric', 'primary_surface', {
        color: pal.fabric,
        roughness: isLeather ? 0.68 : 0.86,
        metalness: 0.02,
        microKind: isLeather ? 'leather' : 'cloth_fold'
    });
    const matPillow = makeMat('mat_sofa_pillow', 'cloth_accent', {
        color: pal.pillow,
        roughness: 0.88,
        metalness: 0.02,
        microKind: 'cloth_fold'
    });
    const matWood = makeMat('mat_sofa_wood', 'wood_natural', {
        color: pal.wood,
        roughness: 0.72,
        metalness: 0.03
    });
    const matBrass = makeMat('mat_sofa_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matFrame = makeMat('mat_sofa_frame', 'secondary_trim', {
        color: pal.frame,
        roughness: 0.42,
        metalness: 0.52,
        hdrMetalness: 0.84
    });
    const matCeramic = makeMat('mat_sofa_ceramic', 'secondary_trim', {
        color: pal.ceramic,
        roughness: 0.14,
        metalness: 0.06
    });
    const matBrochure = makeMat('mat_sofa_brochure', 'cloth_accent', {
        color: pal.brochure,
        roughness: 0.62,
        metalness: 0.02
    });
    const matGlow = makeMat('mat_sofa_cove_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.16,
        metalness: 0.04,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.45 : 0.15,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.15,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const plaqueDecalMat = makeCanvasDecal('mat_reception_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = '#23272E';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = Math.max(4, Math.floor(h * 0.08));
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#F5E6C8';
        ctx.font = `bold ${Math.floor(h * 0.42)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('RECEPTION', w * 0.5, h * 0.52, w * 0.84);
    }, { width: 256, height: 64, roughness: 0.30, metalness: 0.35, transparent: false });

    const brochureDecalMat = makeCanvasDecal('mat_brochure_cover_decal', (ctx, w, h) => {
        ctx.fillStyle = '#FFF8EE';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = pal.brochure;
        ctx.fillRect(0, 0, w, h * 0.34);
        ctx.fillStyle = '#FFF8EE';
        ctx.font = `bold ${Math.floor(h * 0.13)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('WELCOME', w * 0.5, h * 0.18, w * 0.86);
        ctx.fillStyle = '#2C313A';
        ctx.font = `bold ${Math.floor(h * 0.10)}px sans-serif`;
        ctx.fillText('LOUNGE GUIDE', w * 0.5, h * 0.54, w * 0.84);
        ctx.fillStyle = '#D4A24C';
        ctx.fillRect(w * 0.18, h * 0.68, w * 0.64, h * 0.05);
        ctx.fillStyle = '#6D7682';
        ctx.fillRect(w * 0.24, h * 0.78, w * 0.52, h * 0.04);
    }, { width: 256, height: 320, roughness: 0.55, metalness: 0.02, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.emerald_walnut;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_sofa_fabric) matByName.mat_sofa_fabric.color.set(p.fabric);
        if (matByName.mat_sofa_pillow) matByName.mat_sofa_pillow.color.set(p.pillow);
        if (matByName.mat_sofa_wood) matByName.mat_sofa_wood.color.set(p.wood);
        if (matByName.mat_sofa_brass) matByName.mat_sofa_brass.color.set(p.brass);
        if (matByName.mat_sofa_frame) matByName.mat_sofa_frame.color.set(p.frame);
        if (matByName.mat_sofa_ceramic) matByName.mat_sofa_ceramic.color.set(p.ceramic);
        if (matByName.mat_sofa_brochure) matByName.mat_sofa_brochure.color.set(p.brochure);
        if (matByName.mat_sofa_cove_glow) {
            matByName.mat_sofa_cove_glow.color.set(g);
            setDayEmissive(matByName.mat_sofa_cove_glow, g, 0.15);
            setNightEmissive(matByName.mat_sofa_cove_glow, g, 1.45);
        }
    });

    // Primary timber plinth & continuous structural under-frame
    const plinth = markNamedPart(makeMesh(
        'sofa_plinth_base',
        bakeConvexEdgeHighlight(makeRoundedBox(L.sofaW, L.plinthH, L.sofaD, 0.020 * S, 2, smoothVal)),
        matWood
    ));
    plinth.position.set(0, L.plinthY0 + L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const frontTrimBar = makeMesh(
        'sofa_plinth_brass_trim',
        bakeConvexEdgeHighlight(makeRoundedBox(L.sofaW - 0.10 * S, 0.016 * S, 0.014 * S, 0.005 * S, 1, 2.5)),
        matBrass
    );
    frontTrimBar.position.set(0, L.plinthY0 + L.plinthH * 0.36, L.sofaD * 0.5 + 0.003 * S);
    animGroup.add(frontTrimBar);

    const coveStrip = markNamedPart(makeMesh(
        'sofa_under_cove_led',
        makeRoundedBox(L.sofaW * 0.68, 0.012 * S, 0.018 * S, 0.004 * S, 1, 2.4),
        matGlow,
        false
    ));
    coveStrip.position.set(0, L.plinthY0 - 0.004 * S, L.sofaD * 0.5 - 0.065 * S);
    animGroup.add(coveStrip);

    // Front-left reception nameplate mounted cleanly proud of plinth
    const plaqueFrame = makeMesh(
        'sofa_reception_plaque',
        bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.042 * S, 0.014 * S, 0.004 * S, 1, 2.5)),
        matBrass
    );
    mountOnBounds(plaqueFrame, plinth, '+z', 0.002 * S, [L.sofaW * 0.36, 0.012 * S, 0], animGroup);
    mountSurfaceDecal('sofa_reception_plaque_text', plaqueFrame, plaqueDecalMat, [0.144 * S, 0.032 * S], {
        face: '+z',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto',
        parent: animGroup
    });

    // Turned splayed walnut legs + brass ferrules + continuous steel under-stretchers
    const legGeo = makeLatheProfile([
        [0, 0],
        [L.rLegBot, 0],
        [L.rLegBot * 1.15, 0.045 * S],
        [L.rLegTop, L.legH],
        [0, L.legH]
    ], 10);
    const ferruleGeo = makeLatheProfile([
        [0, 0],
        [L.rLegBot * 1.06, 0],
        [L.rLegBot * 1.20, 0.048 * S],
        [0, 0.048 * S]
    ], 10);

    const legX = L.sofaW * 0.5 - 0.13 * S;
    const legZ = L.sofaD * 0.5 - 0.12 * S;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const px = sx * legX;
            const pz = sz * legZ;
            const leg = markNamedPart(makeMesh(`sofa_leg_${tag}`, legGeo, matWood));
            leg.position.set(px, 0, pz);
            leg.rotation.set(sz * 0.06, 0, -sx * 0.07);
            const fer = makeMesh(`sofa_ferrule_${tag}`, ferruleGeo, matBrass);
            fer.position.set(px, 0, pz);
            fer.rotation.set(sz * 0.06, 0, -sx * 0.07);
            animGroup.add(leg, fer);
        }
        makeStrutBetween(
            `sofa_side_stretcher_${sx > 0 ? 'l' : 'r'}`,
            [sx * legX, L.plinthY0 - 0.010 * S, -legZ],
            [sx * legX, L.plinthY0 - 0.010 * S, legZ],
            0.016 * S,
            matFrame,
            { parent: animGroup, embed: 0.015 * S }
        );
    }
    makeStrutBetween(
        'sofa_long_stretcher_center',
        [-legX, L.plinthY0 - 0.010 * S, 0],
        [legX, L.plinthY0 - 0.010 * S, 0],
        0.018 * S,
        matFrame,
        { parent: animGroup, embed: 0.015 * S }
    );
    if (widthSpan >= 2.0) {
        const midLeg = makeMesh('sofa_leg_center_support', legGeo, matFrame);
        midLeg.position.set(0, 0, 0);
        animGroup.add(midLeg);
    }
    legGeo.dispose();
    ferruleGeo.dispose();

    // Sculpted rear backrest timber shell + recessed back wainscoting & brass ribs (BACK 3/4 polish)
    const backShellZ = -L.sofaD * 0.5 + L.backShellThick * 0.5;
    const backShell = markNamedPart(makeMesh(
        'sofa_backrest_shell',
        bakeConvexEdgeHighlight(makeRoundedBox(L.sofaW - 0.016 * S, L.backShellH, L.backShellThick, 0.026 * S, 2, smoothVal)),
        matWood
    ));
    backShell.position.set(0, L.plinthTopY + L.backShellH * 0.5 - 0.015 * S, backShellZ);
    animGroup.add(backShell);

    const rearWainscot = markNamedPart(makeMesh(
        'sofa_rear_wainscot_panel',
        makeRecessedPanel(L.sofaW - 0.22 * S, L.backShellH - 0.14 * S, 0.028 * S, 0.032 * S, 0.014 * S, 0.006 * S, { upAxis: '-z' }),
        matWood
    ));
    rearWainscot.position.set(0, L.plinthTopY + L.backShellH * 0.5 - 0.015 * S, -L.sofaD * 0.5 - 0.006 * S);
    animGroup.add(rearWainscot);

    const ribCount = seatCount === 3 ? 4 : 3;
    for (let i = 0; i < ribCount; i++) {
        const u = ribCount > 1 ? i / (ribCount - 1) - 0.5 : 0;
        const rib = makeMesh(
            `sofa_rear_brass_rib_${i + 1}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, L.backShellH - 0.22 * S, 0.014 * S, 0.004 * S, 1, 2.5)),
            matBrass
        );
        rib.position.set(u * (L.sofaW - 0.52 * S), L.plinthTopY + L.backShellH * 0.5 - 0.015 * S, -L.sofaD * 0.5 - 0.016 * S);
        animGroup.add(rib);
    }

    // Wrap-around chunky armrests with walnut outer fascia & inlaid brass accent
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const armX = sx * (L.sofaW * 0.5 - L.armW * 0.5);
        const armY = L.plinthTopY + L.armH * 0.5 - 0.012 * S;
        const armBody = markNamedPart(makeMesh(
            `sofa_armrest_${tag}`,
            makeRoundedBox(L.armW, L.armH, L.sofaD - 0.024 * S, 0.036 * S, 3, 2.15),
            matFabric
        ));
        armBody.position.set(armX, armY, 0.006 * S);

        const armFascia = makeMesh(
            `sofa_arm_fascia_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, L.armH * 0.72, L.sofaD - 0.14 * S, 0.008 * S, 2, smoothVal)),
            matWood
        );
        armFascia.position.set(sx * (L.sofaW * 0.5 + 0.002 * S), armY - 0.015 * S, 0.006 * S);

        const armBrassInlay = makeMesh(
            `sofa_arm_brass_inlay_${tag}`,
            makeRoundedBox(0.010 * S, 0.016 * S, L.sofaD - 0.24 * S, 0.004 * S, 1, 2.5),
            matBrass
        );
        armBrassInlay.position.set(sx * (L.sofaW * 0.5 + 0.012 * S), armY + 0.04 * S, 0.006 * S);
        animGroup.add(armBody, armFascia, armBrassInlay);
    }

    // Plump tufted seat cushions & ergonomic angled backrest cushions
    const bayW = (L.innerW - L.cushionGap * (seatCount + 1)) / seatCount;
    const buttonGeo = makeLatheProfile([
        [0, 0],
        [L.rButton, 0.004 * S],
        [L.rButton * 0.82, 0.012 * S],
        [0, 0.014 * S]
    ], 10);

    for (let i = 0; i < seatCount; i++) {
        const cx = -L.innerW * 0.5 + L.cushionGap + bayW * 0.5 + i * (bayW + L.cushionGap);
        const seatZ = 0.055 * S;
        const seatCushion = markNamedPart(makeMesh(
            `sofa_seat_cushion_${i + 1}`,
            makeRoundedBox(bayW, L.seatH, L.seatD, 0.052 * S, 3, 2.15),
            matFabric
        ));
        seatCushion.position.set(cx, L.plinthTopY + L.seatH * 0.5 - 0.008 * S, seatZ);

        const seatPiping = makeMesh(
            `sofa_seat_piping_${i + 1}`,
            makeRoundedBox(bayW - 0.03 * S, 0.014 * S, 0.014 * S, 0.005 * S, 1, 2.3),
            matBrass
        );
        seatPiping.position.set(cx, L.plinthTopY + 0.016 * S, seatZ + L.seatD * 0.5 - 0.018 * S);
        animGroup.add(seatCushion, seatPiping);

        for (const bx of [-0.24, 0.24]) {
            const seatBtn = makeMesh(`sofa_seat_tuft_${i + 1}_${bx > 0 ? 'l' : 'r'}`, buttonGeo, matBrass);
            seatBtn.position.set(cx + bx * bayW, L.seatTopY - 0.014 * S, seatZ + 0.02 * S);
            animGroup.add(seatBtn);
        }

        const backCushH = 0.42 * S;
        const backCushD = 0.165 * S;
        const backCushion = markNamedPart(makeMesh(
            `sofa_back_cushion_${i + 1}`,
            makeRoundedBox(bayW - 0.010 * S, backCushH, backCushD, 0.048 * S, 3, 2.15),
            matFabric
        ));
        const backZ = -L.sofaD * 0.5 + L.backShellThick + backCushD * 0.5 - 0.016 * S;
        const backY = L.seatTopY + backCushH * 0.46;
        backCushion.position.set(cx, backY, backZ);
        backCushion.rotation.x = -0.14;
        animGroup.add(backCushion);

        for (const bx of [-0.22, 0.22]) {
            const backBtn = makeMesh(`sofa_back_tuft_${i + 1}_${bx > 0 ? 'l' : 'r'}`, buttonGeo, matBrass);
            backBtn.position.set(cx + bx * bayW, backY + 0.02 * S, backZ + backCushD * 0.5 - 0.014 * S);
            backBtn.rotation.x = Math.PI * 0.5 - 0.14;
            animGroup.add(backBtn);
        }
    }
    buttonGeo.dispose();

    // Optional reception side console tray + espresso cup + welcome brochure + asymmetric throw pillows
    let consoleCenterX = 0;
    let consoleTopY = 0;
    let consoleCenterZ = 0;
    if (hasSideConsole) {
        consoleCenterX = -(L.sofaW * 0.5 + L.consoleW * 0.5 - 0.025 * S);
        consoleTopY = L.armTopY - 0.045 * S;
        consoleCenterZ = 0.04 * S;

        const consoleTop = markNamedPart(makeMesh(
            'sofa_side_console_top',
            bakeConvexEdgeHighlight(makeRoundedBox(L.consoleW, L.consoleThick, L.consoleD, 0.010 * S, 2, smoothVal)),
            matWood
        ));
        consoleTop.position.set(consoleCenterX, consoleTopY - L.consoleThick * 0.5, consoleCenterZ);

        const consoleRim = makeMesh(
            'sofa_side_console_rim',
            makeRoundedBox(L.consoleW + 0.008 * S, 0.010 * S, L.consoleD + 0.008 * S, 0.004 * S, 1, 2.5),
            matBrass
        );
        consoleRim.position.set(consoleCenterX, consoleTopY - L.consoleThick + 0.006 * S, consoleCenterZ);
        animGroup.add(consoleTop, consoleRim);

        makeStrutBetween(
            'sofa_console_support_strut',
            [-(L.sofaW * 0.5 - 0.02 * S), L.plinthY0 + L.plinthH * 0.5, consoleCenterZ],
            [consoleCenterX - 0.04 * S, consoleTopY - L.consoleThick + 0.006 * S, consoleCenterZ],
            0.015 * S,
            matFrame,
            { parent: animGroup, embed: 0.015 * S }
        );

        // Coaster & ceramic espresso cup
        const cupX = consoleCenterX + 0.02 * S;
        const cupZ = consoleCenterZ - 0.09 * S;
        const coasterGeo = makeLatheProfile([
            [0, 0],
            [0.052 * S, 0],
            [0.054 * S, 0.007 * S],
            [0, 0.007 * S]
        ], 14);
        const coaster = makeMesh('sofa_console_coaster', coasterGeo, matBrass);
        coaster.position.set(cupX, consoleTopY - 0.001 * S, cupZ);
        coasterGeo.dispose();

        const cupGeo = makeLatheProfile([
            [0, 0],
            [0.028 * S, 0],
            [0.038 * S, 0.068 * S],
            [0.034 * S, 0.072 * S],
            [0.028 * S, 0.066 * S],
            [0.022 * S, 0.014 * S],
            [0, 0.014 * S]
        ], 14);
        const cupMesh = markNamedPart(makeMesh('sofa_console_cup', cupGeo, matCeramic));
        cupMesh.position.set(cupX, consoleTopY + 0.005 * S, cupZ);
        cupGeo.dispose();

        const handleGeo = makeTaperedTube([
            [0.032 * S, 0.054 * S, 0],
            [0.054 * S, 0.048 * S, 0],
            [0.052 * S, 0.024 * S, 0],
            [0.028 * S, 0.020 * S, 0]
        ], 0.005 * S, 10, 8);
        const cupHandle = makeMesh('sofa_console_cup_handle', handleGeo, matCeramic);
        cupHandle.position.set(cupX, consoleTopY + 0.005 * S, cupZ);
        animGroup.add(coaster, cupMesh, cupHandle);

        // Tilted reception welcome brochure with canvas cover decal
        const brochureW = 0.15 * S;
        const brochureD = 0.19 * S;
        const brochureH = 0.010 * S;
        const brochure = markNamedPart(makeMesh(
            'sofa_welcome_brochure',
            makeRoundedBox(brochureW, brochureH, brochureD, 0.003 * S, 1, 2.5),
            matBrochure
        ));
        brochure.position.set(consoleCenterX - 0.01 * S, consoleTopY + brochureH * 0.5 - 0.001 * S, consoleCenterZ + 0.08 * S);
        brochure.rotation.y = 0.16;
        animGroup.add(brochure);
        mountSurfaceDecal('sofa_welcome_brochure_cover', brochure, brochureDecalMat, [brochureW * 0.90, brochureD * 0.90], {
            face: '+y',
            surfaceOffset: 0.0045,
            conformToSurface: 'auto',
            parent: animGroup
        });

        // Two cozy asymmetric throw pillows nestled against armrests & backrest
        const pillowL = markNamedPart(makeMesh(
            'sofa_throw_pillow_l',
            makeRoundedBox(0.32 * S, 0.30 * S, 0.12 * S, 0.052 * S, 3, 2.05),
            matPillow
        ));
        pillowL.position.set(L.innerW * 0.5 - 0.17 * S, L.seatTopY + 0.13 * S, -0.06 * S);
        pillowL.rotation.set(-0.26, -0.52, 0.12);

        const pillowR = markNamedPart(makeMesh(
            'sofa_throw_pillow_r',
            makeRoundedBox(0.28 * S, 0.27 * S, 0.11 * S, 0.048 * S, 3, 2.05),
            matPillow
        ));
        pillowR.position.set(-L.innerW * 0.5 + 0.16 * S, L.seatTopY + 0.115 * S, -0.07 * S);
        pillowR.rotation.set(-0.22, 0.44, -0.10);
        animGroup.add(pillowL, pillowR);
    }

    // Standard seating & placement sockets
    addSocket('seat_point', animGroup, [0, L.seatTopY, 0.06 * S], [0, 0, 0], {
        accepts: ['character_rider']
    });
    for (let i = 0; i < seatCount; i++) {
        const sxPos = -L.innerW * 0.5 + L.cushionGap + bayW * 0.5 + i * (bayW + L.cushionGap);
        addSocket(`seat_point_${i + 1}`, animGroup, [sxPos, L.seatTopY, 0.06 * S], [0, 0, 0], {
            accepts: ['character_rider']
        });
    }
    if (hasSideConsole) {
        addSocket('cup_slot', animGroup, [consoleCenterX, consoleTopY, consoleCenterZ], [0, 0, 0], {
            accepts: ['prop_small', 'pickup']
        });
    }

    // Analytical physics colliders (2-3 clean AABBs)
    addCollider({
        name: 'col_sofa_seat_base',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.seatTopY * 0.5, 0],
        halfExtents: [L.sofaW * 0.5, L.seatTopY * 0.5, L.sofaD * 0.5],
        layer: 'prop'
    });
    addCollider({
        name: 'col_sofa_backrest',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.plinthTopY + L.backShellH * 0.5, -L.sofaD * 0.5 + 0.14 * S],
        halfExtents: [L.sofaW * 0.5, L.backShellH * 0.5, 0.15 * S],
        layer: 'prop'
    });
    if (hasSideConsole) {
        addCollider({
            name: 'col_sofa_side_console',
            type: 'box',
            parentNode: animGroup,
            center: [consoleCenterX, consoleTopY * 0.5, consoleCenterZ],
            halfExtents: [L.consoleW * 0.5, consoleTopY * 0.5, L.consoleD * 0.5],
            layer: 'prop'
        });
    }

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