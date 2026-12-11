// Asset: office_lounge_sofa | Pack: office_tech | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture (#10) | Rig: static_diorama | Pivot: bottom-center

export const meta = {
    id: 'office_lounge_sofa',
    name: 'Office Lounge Sofa',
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
    affordances: ['seating_lounge', 'multi_seat', 'acoustic_pod', 'surface_placement'],
    sceneTags: ['sofa', 'lounge', 'office', 'furniture', 'seating', 'modern', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'slate_walnut',
            options: ['slate_walnut', 'sage_oak', 'cognac_charcoal']
        },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.95, min: 1.45, max: 2.35, step: 0.15 },
        hasAcousticHood: { type: 'boolean', group: 'structure', default: false },
        hasThrowPillows: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Executive Slate 3-Seater',
            values: { colorway: 'slate_walnut', accentColor: '', widthSpan: 1.95, hasAcousticHood: false, hasThrowPillows: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Sage Loveseat',
            values: { colorway: 'sage_oak', accentColor: '', widthSpan: 1.45, hasAcousticHood: false, hasThrowPillows: false, nightMode: false, scale: 0.90 }
        },
        grand_max: {
            label: 'Grand Cognac Acoustic Pod',
            values: { colorway: 'cognac_charcoal', accentColor: '', widthSpan: 2.35, hasAcousticHood: true, hasThrowPillows: true, nightMode: false, scale: 1.10 }
        },
        night_or_state: {
            label: 'After-Hours Lounge Pod',
            values: { colorway: 'slate_walnut', accentColor: '#FF9E2C', widthSpan: 1.95, hasAcousticHood: true, hasThrowPillows: false, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Mid-Size Acoustic Booth',
            values: { colorway: 'sage_oak', accentColor: '#00E5FF', widthSpan: 1.65, hasAcousticHood: true, hasThrowPillows: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: [
        'office_coffee_table',
        'office_lounge_armchair',
        'office_floor_lamp',
        'office_acoustic_divider'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeStrutBetween, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['slate_walnut', 'sage_oak', 'cognac_charcoal'], 'slate_walnut');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.45, 2.35, 1.95);
    const hasAcousticHood = options.hasAcousticHood !== undefined ? Boolean(options.hasAcousticHood) : false;
    const hasThrowPillows = options.hasThrowPillows !== undefined ? Boolean(options.hasThrowPillows) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasAcousticHood, hasThrowPillows, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        slate_walnut: {
            fabric: '#465466',
            pillow: '#D67D4B',
            hood: '#364150',
            wood: '#7C512E',
            frame: '#2B3038',
            brass: '#D4A24C',
            mug: '#F3ECE1',
            glow: '#FF9E2C',
            micro: 'cloth_fold'
        },
        sage_oak: {
            fabric: '#557A66',
            pillow: '#E2C285',
            hood: '#415E4E',
            wood: '#C8A575',
            frame: '#3A414A',
            brass: '#B8C4D0',
            mug: '#FFF6E5',
            glow: '#00E5FF',
            micro: 'cloth_fold'
        },
        cognac_charcoal: {
            fabric: '#9B5833',
            pillow: '#3A4A5E',
            hood: '#383E46',
            wood: '#4E3524',
            frame: '#23272E',
            brass: '#D9A752',
            mug: '#EAE2D6',
            glow: '#FFB347',
            micro: 'leather'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.slate_walnut;
    const glowHex = resolveHex(accentColor, pal.glow);

    const cushionCount = widthSpan >= 1.85 ? 3 : 2;
    const hasCenterLeg = widthSpan >= 2.05;

    const L = strictLayout({
        S,
        sofaW: widthSpan * S,
        sofaD: 0.88 * S,
        legH: 0.18 * S,
        plinthH: 0.095 * S,
        plinthTopY: 0.275 * S,
        subdeckH: 0.025 * S,
        seatCushH: 0.16 * S,
        seatTopY: 0.45 * S,
        armW: 0.16 * S,
        armH: 0.37 * S,
        armD: 0.84 * S,
        backThick: 0.14 * S,
        backH: 0.56 * S,
        backTopY: 0.835 * S,
        hoodH: 0.50 * S,
        hoodThick: 0.075 * S,
        innerW: (widthSpan - 0.32) * S,
        seatCushD: 0.66 * S,
        backCushH: 0.40 * S,
        backCushD: 0.16 * S,
        rLegBot: 0.017 * S,
        rLegTop: 0.030 * S,
        rButton: 0.014 * S,
        rMug: 0.038 * S,
        cushionCount,
        hasCenterLeg
    });

    const smoothVal = roleProfile.smoothness || 2.3;
    const matFabric = makeMat('mat_sofa_fabric', 'primary_surface', {
        color: pal.fabric,
        roughness: pal.micro === 'leather' ? 0.68 : 0.86,
        metalness: 0.02,
        microKind: pal.micro
    });
    const matHood = makeMat('mat_sofa_hood', 'cloth_accent', {
        color: pal.hood,
        roughness: 0.88,
        metalness: 0.02,
        microKind: 'cloth_fold'
    });
    const matPillow = makeMat('mat_sofa_pillow', 'cloth_accent', {
        color: pal.pillow,
        roughness: 0.84,
        metalness: 0.02,
        microKind: 'cloth_fold'
    });
    const matWood = makeMat('mat_sofa_wood', 'wood_natural', {
        color: pal.wood,
        roughness: 0.68,
        metalness: 0.03,
        microKind: 'wood'
    });
    const matFrame = makeMat('mat_sofa_frame', 'secondary_trim', {
        color: pal.frame,
        roughness: 0.34,
        metalness: 0.52,
        hdrMetalness: 0.86
    });
    const matBrass = makeMat('mat_sofa_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.22,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matCeramic = makeMat('mat_sofa_ceramic', 'secondary_trim', {
        color: pal.mug,
        roughness: 0.16,
        metalness: 0.04
    });
    const matGlow = makeMat('mat_sofa_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.14,
        metalness: 0.05,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const decalPower = makeCanvasDecal('decal_sofa_power', (ctx, w, h) => {
        ctx.fillStyle = '#1D222A';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#6B7787';
        ctx.lineWidth = 6;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = '#0D1014';
        ctx.fillRect(36, 48, 72, 26);
        ctx.fillRect(36, 92, 72, 26);
        ctx.fillStyle = '#D4A24C';
        ctx.fillRect(46, 57, 52, 8);
        ctx.fillRect(46, 101, 52, 8);
        ctx.beginPath();
        ctx.arc(178, 84, 34, 0, Math.PI * 2);
        ctx.fillStyle = '#11151B';
        ctx.fill();
        ctx.lineWidth = 5;
        ctx.strokeStyle = '#B8C4D0';
        ctx.stroke();
        ctx.fillStyle = '#D4A24C';
        ctx.fillRect(164, 70, 8, 18);
        ctx.fillRect(184, 70, 8, 18);
        ctx.fillRect(174, 96, 8, 10);
        ctx.fillStyle = '#C8D3E0';
        ctx.font = 'bold 20px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('USB-C  PD 65W', w * 0.5, h - 24, w - 36);
    }, { width: 256, height: 192, roughness: 0.35, metalness: 0.20, transparent: false });

    const decalPlaque = makeCanvasDecal('decal_sofa_plaque', (ctx, w, h) => {
        ctx.fillStyle = '#242A33';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#F2E5C6';
        ctx.font = 'bold 30px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('LOUNGE SERIES 04', w * 0.5, 58, w - 32);
        ctx.fillStyle = '#A8B6C6';
        ctx.font = 'bold 18px sans-serif';
        ctx.fillText('ACOUSTIC STUDIO GRADE', w * 0.5, 96, w - 32);
    }, { width: 256, height: 128, roughness: 0.28, metalness: 0.45, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.slate_walnut;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_sofa_fabric) matByName.mat_sofa_fabric.color.set(p.fabric);
        if (matByName.mat_sofa_hood) matByName.mat_sofa_hood.color.set(p.hood);
        if (matByName.mat_sofa_pillow) matByName.mat_sofa_pillow.color.set(p.pillow);
        if (matByName.mat_sofa_wood) matByName.mat_sofa_wood.color.set(p.wood);
        if (matByName.mat_sofa_frame) matByName.mat_sofa_frame.color.set(p.frame);
        if (matByName.mat_sofa_brass) matByName.mat_sofa_brass.color.set(p.brass);
        if (matByName.mat_sofa_ceramic) matByName.mat_sofa_ceramic.color.set(p.mug);
        if (matByName.mat_sofa_glow) {
            matByName.mat_sofa_glow.color.set(g);
            setDayEmissive(matByName.mat_sofa_glow, g, 0.18);
            setNightEmissive(matByName.mat_sofa_glow, g, 1.45);
        }
    });

    const seatColliderNodes = [];
    const backColliderNodes = [];

    // 1. Plinth Deck & Under-Frame Steel Structure
    const plinth = markNamedPart(makeMesh(
        'sofa_plinth_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(L.sofaW, L.plinthH, L.sofaD, 0.022 * S, 2, 2.4)),
        matWood
    ));
    plinth.position.set(0, L.legH + L.plinthH * 0.5, 0);
    animGroup.add(plinth);
    seatColliderNodes.push(plinth);

    const subdeck = makeMesh(
        'sofa_seat_subdeck',
        makeRoundedBox(L.sofaW - 0.04 * S, L.subdeckH, L.sofaD - 0.04 * S, 0.010 * S, 1, 2.5),
        matFabric
    );
    subdeck.position.set(0, L.plinthTopY + L.subdeckH * 0.5 - 0.008 * S, 0);
    animGroup.add(subdeck);

    const railY = L.legH - 0.014 * S;
    const legOffX = L.sofaW * 0.5 - 0.11 * S;
    const legOffZ = L.sofaD * 0.5 - 0.11 * S;
    makeStrutBetween('sofa_rail_front', [-legOffX, railY, legOffZ], [legOffX, railY, legOffZ], 0.018 * S, matFrame, { parent: animGroup, embed: 0.016 * S });
    makeStrutBetween('sofa_rail_back', [-legOffX, railY, -legOffZ], [legOffX, railY, -legOffZ], 0.018 * S, matFrame, { parent: animGroup, embed: 0.016 * S });
    makeStrutBetween('sofa_rail_l', [legOffX, railY, -legOffZ], [legOffX, railY, legOffZ], 0.018 * S, matFrame, { parent: animGroup, embed: 0.016 * S });
    makeStrutBetween('sofa_rail_r', [-legOffX, railY, -legOffZ], [-legOffX, railY, legOffZ], 0.018 * S, matFrame, { parent: animGroup, embed: 0.016 * S });

    // Under-plinth ambient cove LED strip
    const ledHousing = makeMesh(
        'sofa_led_housing',
        makeRoundedBox(L.sofaW - 0.34 * S, 0.016 * S, 0.028 * S, 0.005 * S, 1, 2.5),
        matFrame
    );
    ledHousing.position.set(0, L.legH - 0.006 * S, L.sofaD * 0.5 - 0.055 * S);
    const ledStrip = makeMesh(
        'sofa_led_strip',
        makeRoundedBox(L.sofaW - 0.38 * S, 0.008 * S, 0.014 * S, 0.003 * S, 1, 2.6),
        matGlow,
        false
    );
    ledStrip.position.set(0, L.legH - 0.014 * S, L.sofaD * 0.5 - 0.055 * S);
    animGroup.add(ledHousing, ledStrip);

    // Turned splayed hardwood legs + brass ferrules + steel mounting plates
    const legLen = L.legH + 0.018 * S;
    const legGeo = makeLatheProfile([
        [0, 0], [L.rLegBot, 0], [L.rLegBot * 1.15, 0.045 * S], [L.rLegTop, legLen], [0, legLen]
    ], 10);
    const ferruleGeo = makeLatheProfile([
        [0, 0], [L.rLegBot * 1.08, 0], [L.rLegBot * 1.24, 0.052 * S], [0, 0.052 * S]
    ], 10);
    const plateGeo = makeRoundedBox(0.085 * S, 0.016 * S, 0.085 * S, 0.004 * S, 1, 2.6);

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const lx = sx * legOffX;
            const lz = sz * legOffZ;
            const leg = markNamedPart(makeMesh(`sofa_leg_${tag}`, legGeo, matWood));
            leg.position.set(lx, 0, lz);
            leg.rotation.set(sz * 0.06, 0, -sx * 0.07);
            const fer = makeMesh(`sofa_ferrule_${tag}`, ferruleGeo, matBrass);
            fer.position.set(lx, 0, lz);
            fer.rotation.set(sz * 0.06, 0, -sx * 0.07);
            const plate = makeMesh(`sofa_leg_plate_${tag}`, plateGeo, matFrame);
            plate.position.set(lx - sx * 0.008 * S, L.legH - 0.006 * S, lz - sz * 0.008 * S);
            animGroup.add(leg, fer, plate);
        }
    }
    if (L.hasCenterLeg) {
        makeStrutBetween('sofa_rail_mid', [0, railY, -legOffZ], [0, railY, legOffZ], 0.018 * S, matFrame, { parent: animGroup, embed: 0.016 * S });
        const midLeg = makeMesh('sofa_leg_center', legGeo, matFrame);
        midLeg.position.set(0, 0, 0);
        const midFer = makeMesh('sofa_ferrule_center', ferruleGeo, matBrass);
        midFer.position.set(0, 0, 0);
        animGroup.add(midLeg, midFer);
    }
    legGeo.dispose();
    ferruleGeo.dispose();
    plateGeo.dispose();

    // 2. Ergonomic Seat Cushions & Tufted Buttons
    const gapCush = 0.014 * S;
    const singleCushW = (L.innerW - gapCush * (L.cushionCount - 1)) / L.cushionCount;
    const seatCenterY = L.seatTopY - L.seatCushH * 0.5;
    const seatCenterZ = 0.075 * S;
    const buttonGeo = makeLatheProfile([[0, 0], [L.rButton, 0.004 * S], [L.rButton * 0.85, 0.011 * S], [0, 0.013 * S]], 10);

    for (let i = 0; i < L.cushionCount; i++) {
        const cx = -L.innerW * 0.5 + singleCushW * (i + 0.5) + gapCush * i;
        const cush = markNamedPart(makeMesh(
            `sofa_seat_cushion_${i + 1}`,
            makeRoundedBox(singleCushW, L.seatCushH, L.seatCushD, 0.056 * S, 3, smoothVal),
            matFabric
        ));
        cush.position.set(cx, seatCenterY, seatCenterZ);
        animGroup.add(cush);
        seatColliderNodes.push(cush);

        const frontPiping = makeMesh(
            `sofa_seat_piping_${i + 1}`,
            makeTaperedTube(
                [
                    [cx - singleCushW * 0.44, L.seatTopY - 0.012 * S, seatCenterZ + L.seatCushD * 0.47],
                    [cx, L.seatTopY - 0.008 * S, seatCenterZ + L.seatCushD * 0.49],
                    [cx + singleCushW * 0.44, L.seatTopY - 0.012 * S, seatCenterZ + L.seatCushD * 0.47]
                ],
                0.006 * S,
                10,
                6
            ),
            matPillow
        );
        const tuft = makeMesh(`sofa_seat_tuft_${i + 1}`, buttonGeo, matBrass);
        tuft.position.set(cx, L.seatTopY - 0.006 * S, seatCenterZ + 0.02 * S);
        animGroup.add(frontPiping, tuft);
    }

    // 3. Sculpted Armrests & Top Bolster Pads
    const armY = L.plinthTopY + L.armH * 0.5 - 0.015 * S;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const ax = sgn * (L.sofaW * 0.5 - L.armW * 0.5 - 0.008 * S);
        const arm = markNamedPart(makeMesh(
            `sofa_arm_${tag}`,
            makeRoundedBox(L.armW, L.armH, L.armD, 0.044 * S, 3, 2.3),
            matFabric
        ));
        arm.position.set(ax, armY, -0.01 * S);
        const armPad = makeMesh(
            `sofa_arm_pad_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.armW * 0.84, 0.028 * S, L.armD * 0.82, 0.012 * S, 2, 2.4)),
            matWood
        );
        armPad.position.set(ax, armY + L.armH * 0.5 + 0.006 * S, 0.01 * S);
        const armTrim = makeMesh(
            `sofa_arm_trim_${tag}`,
            makeRoundedBox(0.014 * S, 0.026 * S, L.armD * 0.72, 0.005 * S, 1, 2.5),
            matBrass
        );
        armTrim.position.set(ax + sgn * (L.armW * 0.5 + 0.003 * S), L.plinthTopY + 0.08 * S, 0.02 * S);
        animGroup.add(arm, armPad, armTrim);
        seatColliderNodes.push(arm);
    }

    // 4. Ergonomic Backrest Shell & Plump Back Cushions
    const backShellZ = -L.sofaD * 0.5 + L.backThick * 0.5 + 0.01 * S;
    const backShell = markNamedPart(makeMesh(
        'sofa_backrest_shell',
        makeRoundedBox(L.sofaW - 0.02 * S, L.backH, L.backThick, 0.042 * S, 3, 2.35),
        matFabric
    ));
    backShell.position.set(0, L.plinthTopY + L.backH * 0.5 - 0.018 * S, backShellZ);
    backShell.rotation.x = -0.09;
    animGroup.add(backShell);
    backColliderNodes.push(backShell);

    const backCushY = L.seatTopY + L.backCushH * 0.5 - 0.032 * S;
    const backCushZ = backShellZ + L.backThick * 0.5 + L.backCushD * 0.42;
    for (let i = 0; i < L.cushionCount; i++) {
        const cx = -L.innerW * 0.5 + singleCushW * (i + 0.5) + gapCush * i;
        const bc = markNamedPart(makeMesh(
            `sofa_back_cushion_${i + 1}`,
            makeRoundedBox(singleCushW - 0.006 * S, L.backCushH, L.backCushD, 0.058 * S, 3, 2.15),
            matFabric
        ));
        bc.position.set(cx, backCushY, backCushZ);
        bc.rotation.x = -0.14;
        const bTuft = makeMesh(`sofa_back_tuft_${i + 1}`, buttonGeo, matBrass);
        bTuft.position.set(cx, backCushY + 0.01 * S, backCushZ + L.backCushD * 0.48);
        bTuft.rotation.x = Math.PI * 0.5 - 0.14;
        animGroup.add(bc, bTuft);
        backColliderNodes.push(bc);
    }
    buttonGeo.dispose();

    // 5. Rear Architectural Paneling, Wood Slats & Plaque (Back 3/4 Polish)
    const rearRecess = markNamedPart(makeMesh(
        'sofa_back_recess',
        makeRecessedPanel(L.sofaW - 0.18 * S, L.backH * 0.72, 0.032 * S, 0.028 * S, 0.018 * S, 0.006 * S),
        matWood
    ));
    rearRecess.rotation.set(0.09, Math.PI, 0);
    rearRecess.position.set(0, L.plinthTopY + L.backH * 0.48, backShellZ - L.backThick * 0.5 - 0.006 * S);
    animGroup.add(rearRecess);

    const slatCount = 5;
    const slatSpan = L.sofaW - 0.36 * S;
    for (let i = 0; i < slatCount; i++) {
        const sx = -slatSpan * 0.5 + (slatSpan / (slatCount - 1)) * i;
        const slat = makeMesh(
            `sofa_back_slat_${i + 1}`,
            makeRoundedBox(0.028 * S, L.backH * 0.60, 0.020 * S, 0.005 * S, 1, 2.5),
            matWood
        );
        slat.position.set(sx, L.plinthTopY + L.backH * 0.48, backShellZ - L.backThick * 0.5 - 0.014 * S);
        slat.rotation.x = -0.09;
        animGroup.add(slat);
    }

    const rearPlaque = makeMesh(
        'sofa_rear_plaque',
        bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.075 * S, 0.016 * S, 0.004 * S, 1, 2.6)),
        matBrass
    );
    rearPlaque.position.set(0, L.plinthTopY + 0.09 * S, -L.sofaD * 0.5 - 0.004 * S);
    animGroup.add(rearPlaque);
    mountSurfaceDecal('sofa_rear_plaque_decal', rearPlaque, decalPlaque, [0.16 * S, 0.062 * S], {
        face: '-z',
        surfaceOffset: 0.0035,
        parent: animGroup
    });

    const cablePort = makeMesh(
        'sofa_rear_cable_port',
        makeRoundedBox(0.14 * S, 0.048 * S, 0.024 * S, 0.006 * S, 1, 2.5),
        matFrame
    );
    cablePort.position.set(L.sofaW * 0.30, L.legH + L.plinthH * 0.48, -L.sofaD * 0.5 - 0.006 * S);
    animGroup.add(cablePort);

    // 6. Integrated Right-Armrest USB-C / AC Power Dock
    const dockX = -(L.sofaW * 0.5 - 0.004 * S);
    const dockY = L.plinthTopY + 0.21 * S;
    const dockZ = 0.16 * S;
    const powerDock = markNamedPart(makeMesh(
        'sofa_power_dock',
        bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.095 * S, 0.135 * S, 0.007 * S, 2, 2.5)),
        matFrame
    ));
    powerDock.position.set(dockX, dockY, dockZ);
    const powerLed = makeMesh(
        'sofa_power_led',
        makeRoundedBox(0.008 * S, 0.012 * S, 0.095 * S, 0.003 * S, 1, 2.5),
        matGlow,
        false
    );
    powerLed.position.set(dockX - 0.013 * S, dockY + 0.036 * S, dockZ);
    animGroup.add(powerDock, powerLed);
    mountSurfaceDecal('sofa_power_dock_decal', powerDock, decalPower, [0.115 * S, 0.072 * S], {
        face: '-x',
        surfaceOffset: 0.0035,
        parent: animGroup
    });

    // 7. Optional High-Back Acoustic Privacy Hood (Structure Knob 1)
    if (hasAcousticHood) {
        const hoodBaseY = L.backTopY - 0.04 * S;
        const hoodCenterY = hoodBaseY + L.hoodH * 0.5;
        const hoodBackZ = backShellZ - 0.02 * S;
        const hoodBack = markNamedPart(makeMesh(
            'sofa_hood_back',
            makeRoundedBox(L.sofaW + 0.02 * S, L.hoodH, L.hoodThick, 0.032 * S, 3, 2.3),
            matHood
        ));
        hoodBack.position.set(0, hoodCenterY, hoodBackZ);
        animGroup.add(hoodBack);
        backColliderNodes.push(hoodBack);

        const hoodCap = makeMesh(
            'sofa_hood_cap',
            makeRoundedBox(L.sofaW + 0.04 * S, 0.042 * S, 0.26 * S, 0.018 * S, 2, 2.4),
            matHood
        );
        hoodCap.position.set(0, hoodBaseY + L.hoodH - 0.01 * S, hoodBackZ + 0.09 * S);
        const hoodLight = makeMesh(
            'sofa_hood_light',
            makeRoundedBox(L.sofaW * 0.62, 0.012 * S, 0.024 * S, 0.004 * S, 1, 2.5),
            matGlow,
            false
        );
        hoodLight.position.set(0, hoodBaseY + L.hoodH - 0.032 * S, hoodBackZ + 0.14 * S);
        animGroup.add(hoodCap, hoodLight);
        backColliderNodes.push(hoodCap);

        const wingD = L.sofaD * 0.56;
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const wing = markNamedPart(makeMesh(
                `sofa_hood_wing_${tag}`,
                makeRoundedBox(L.hoodThick, L.hoodH + 0.18 * S, wingD, 0.028 * S, 3, 2.3),
                matHood
            ));
            wing.position.set(
                sgn * (L.sofaW * 0.5 - L.hoodThick * 0.35),
                hoodCenterY - 0.09 * S,
                hoodBackZ + wingD * 0.5 - 0.02 * S
            );
            const wingTrim = makeMesh(
                `sofa_hood_trim_${tag}`,
                makeRoundedBox(0.016 * S, L.hoodH + 0.12 * S, 0.022 * S, 0.006 * S, 1, 2.5),
                matBrass
            );
            wingTrim.position.set(
                sgn * (L.sofaW * 0.5 - L.hoodThick * 0.35),
                hoodCenterY - 0.09 * S,
                hoodBackZ + wingD - 0.015 * S
            );
            animGroup.add(wing, wingTrim);
            backColliderNodes.push(wing);
        }

        const ribCount = 6;
        const ribSpan = L.sofaW - 0.32 * S;
        for (let i = 0; i < ribCount; i++) {
            const rx = -ribSpan * 0.5 + (ribSpan / (ribCount - 1)) * i;
            const rib = makeMesh(
                `sofa_hood_rib_${i + 1}`,
                makeRoundedBox(0.024 * S, L.hoodH * 0.78, 0.022 * S, 0.008 * S, 1, 2.4),
                matWood
            );
            rib.position.set(rx, hoodCenterY, hoodBackZ + L.hoodThick * 0.5 + 0.004 * S);
            animGroup.add(rib);
        }
    }

    // 8. Optional Asymmetric Throw Pillows & Armrest Swivel Coffee Tray (Structure Knob 2)
    let trayTopY = 0;
    let trayX = 0;
    let trayZ = 0;
    if (hasThrowPillows) {
        const pilL = markNamedPart(makeMesh(
            'sofa_pillow_l',
            makeRoundedBox(0.32 * S, 0.28 * S, 0.11 * S, 0.048 * S, 3, 2.15),
            matPillow
        ));
        pilL.position.set(L.innerW * 0.5 - 0.19 * S, L.seatTopY + 0.12 * S, -0.05 * S);
        pilL.rotation.set(-0.24, -0.34, 0.08);

        const pilR = markNamedPart(makeMesh(
            'sofa_pillow_r',
            makeRoundedBox(0.28 * S, 0.24 * S, 0.10 * S, 0.044 * S, 3, 2.15),
            matPillow
        ));
        pilR.position.set(-L.innerW * 0.5 + 0.18 * S, L.seatTopY + 0.105 * S, -0.04 * S);
        pilR.rotation.set(-0.22, 0.28, -0.10);
        animGroup.add(pilL, pilR);

        // Cantilevered Left-Armrest Laptop/Coffee Tray + Ceramic Mug
        trayX = L.sofaW * 0.5 - L.armW * 0.5 - 0.01 * S;
        trayZ = 0.22 * S;
        const armTopY = armY + L.armH * 0.5 + 0.018 * S;
        trayTopY = armTopY + 0.095 * S;
        const trayPost = makeMesh(
            'sofa_arm_tray_post',
            makeLatheProfile([[0, 0], [0.022 * S, 0], [0.016 * S, 0.11 * S], [0, 0.11 * S]], 10),
            matBrass
        );
        trayPost.position.set(trayX, armTopY - 0.02 * S, trayZ);
        const trayTop = markNamedPart(makeMesh(
            'sofa_arm_tray_top',
            bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.022 * S, 0.32 * S, 0.010 * S, 2, 2.4)),
            matWood
        ));
        trayTop.position.set(trayX - 0.03 * S, trayTopY - 0.011 * S, trayZ);

        const mugGeo = makeLatheProfile([
            [0, 0], [L.rMug, 0], [L.rMug * 1.04, 0.082 * S], [L.rMug * 0.88, 0.082 * S], [L.rMug * 0.86, 0.015 * S], [0, 0.015 * S]
        ], 12);
        const mug = makeMesh('sofa_mug_body', mugGeo, matCeramic);
        mug.position.set(trayX + 0.02 * S, trayTopY - 0.002 * S, trayZ - 0.04 * S);
        const mugHandle = makeMesh(
            'sofa_mug_handle',
            makeTaperedTube(
                [
                    [trayX + 0.02 * S + L.rMug * 0.92, trayTopY + 0.064 * S, trayZ - 0.04 * S],
                    [trayX + 0.02 * S + L.rMug * 1.48, trayTopY + 0.044 * S, trayZ - 0.04 * S],
                    [trayX + 0.02 * S + L.rMug * 0.92, trayTopY + 0.022 * S, trayZ - 0.04 * S]
                ],
                0.006 * S,
                8,
                6
            ),
            matCeramic
        );
        animGroup.add(trayPost, trayTop, mug, mugHandle);
        mugGeo.dispose();
    }

    // 9. Sockets & Analytical Colliders
    addSocket('seat_point', animGroup, [0, L.seatTopY, seatCenterZ], [0, 0, 0], {
        accepts: ['character_rider', 'prop_small']
    });
    for (let i = 0; i < L.cushionCount; i++) {
        const sx = -L.innerW * 0.5 + singleCushW * (i + 0.5) + gapCush * i;
        addSocket(`seat_point_${i + 1}`, animGroup, [sx, L.seatTopY, seatCenterZ], [0, 0, 0], {
            accepts: ['character_rider', 'prop_small']
        });
    }
    if (hasThrowPillows) {
        addSocket('tabletop_center', animGroup, [trayX - 0.03 * S, trayTopY, trayZ], [0, 0, 0], {
            accepts: ['prop_small', 'pickup']
        });
    }

    addAutoCollider(seatColliderNodes, {
        name: 'col_sofa_seat',
        type: 'box',
        parentNode: animGroup,
        layer: 'prop'
    });
    addAutoCollider(backColliderNodes, {
        name: 'col_sofa_back',
        type: 'box',
        parentNode: animGroup,
        layer: 'prop'
    });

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