// Asset: directors_folding_chair | Pack: creator_studio | OpenPoly3D V1.0 Recipe
// Ergonomic Cinema Director's Folding Chair with X-Scissor Hardwood Frame, Canvas Sling, Hinged Footrest & Fold-Down Utility Tray

export const meta = {
    id: 'directors_folding_chair',
    name: "Director's Folding Chair",
    pack: 'creator_studio',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'floor',
        clearanceRadius: 0.58,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['seating', 'folding_mechanism', 'studio_furniture'],
    sceneTags: ['chair', 'director', 'folding', 'cinema', 'studio', 'furniture', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'hollywood_classic',
            options: ['hollywood_classic', 'cinema_crimson', 'indie_olive']
        },
        accentColor: { type: 'color', group: 'style', default: '' },
        seatWidth: { type: 'number', group: 'proportion', default: 0.50, min: 0.44, max: 0.58, step: 0.02 },
        hasSideTray: { type: 'boolean', group: 'structure', default: true },
        foldAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Hollywood Classic',
            values: {
                colorway: 'hollywood_classic',
                accentColor: '',
                seatWidth: 0.50,
                hasSideTray: true,
                foldAmount: 0.0,
                nightMode: false,
                scale: 1.0
            }
        },
        compact_min: {
            label: 'Compact Location Chair',
            values: {
                colorway: 'indie_olive',
                accentColor: '',
                seatWidth: 0.44,
                hasSideTray: false,
                foldAmount: 0.0,
                nightMode: false,
                scale: 0.90
            }
        },
        grand_max: {
            label: 'Wide Studio Deluxe',
            values: {
                colorway: 'cinema_crimson',
                accentColor: '',
                seatWidth: 0.58,
                hasSideTray: true,
                foldAmount: 0.2,
                nightMode: false,
                scale: 1.10
            }
        },
        night_or_state: {
            label: 'Night Shoot Mode',
            values: {
                colorway: 'hollywood_classic',
                accentColor: '#FF9E2C',
                seatWidth: 0.52,
                hasSideTray: true,
                foldAmount: 0.8,
                nightMode: true,
                scale: 1.0
            }
        },
        alt_silhouette: {
            label: 'Minimalist Cast Chair',
            values: {
                colorway: 'cinema_crimson',
                accentColor: '#00E5FF',
                seatWidth: 0.54,
                hasSideTray: false,
                foldAmount: 0.4,
                nightMode: false,
                scale: 1.0
            }
        }
    },
    relatedAssets: [
        'studio_clapperboard_stand',
        'cinema_key_light_tripod',
        'director_script_caddy',
        'studio_monitor_cart'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeCurvedPatch,
        makeLatheProfile, makeStrutBetween, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['hollywood_classic', 'cinema_crimson', 'indie_olive'], 'hollywood_classic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const seatWidth = clamp(options.seatWidth, 0.44, 0.58, 0.50);
    const hasSideTray = options.hasSideTray !== undefined ? Boolean(options.hasSideTray) : true;
    const foldAmount = clamp(options.foldAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, seatWidth, hasSideTray, foldAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        hollywood_classic: {
            wood: '#6E4726',
            canvas: '#272C35',
            canvasTrim: '#FFF6E5',
            brass: '#D4A24C',
            iron: '#3A414A',
            rubber: '#22262C',
            pouch: '#5A3A22',
            paper: '#F4EBD6',
            glow: '#FF9E2C'
        },
        cinema_crimson: {
            wood: '#9C6B3F',
            canvas: '#A82E3D',
            canvasTrim: '#FFF6E5',
            brass: '#D4A24C',
            iron: '#323842',
            rubber: '#23272E',
            pouch: '#6E4726',
            paper: '#FFF6E5',
            glow: '#FF9E2C'
        },
        indie_olive: {
            wood: '#8A5E36',
            canvas: '#3B6349',
            canvasTrim: '#E2C285',
            brass: '#B8C4D0',
            iron: '#2E333B',
            rubber: '#20242A',
            pouch: '#4F3622',
            paper: '#F2E7D0',
            glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.hollywood_classic;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        seatW: seatWidth * S,
        seatD: 0.43 * S,
        seatH: 0.46 * S,
        armH: 0.66 * S,
        backTopY: 0.88 * S,
        backBandH: 0.195 * S,
        backBandY: 0.765 * S,
        postW: 0.032 * S,
        legHalfX: seatWidth * 0.5 * S + 0.022 * S,
        legFrontZ: 0.21 * S,
        legRearZ: -0.21 * S,
        xPivotY: 0.235 * S,
        stretcherY: 0.14 * S,
        trayW: 0.24 * S,
        trayD: 0.34 * S,
        trayThick: 0.024 * S,
        smooth: clamp(roleProfile.smoothness, 2.2, 2.6, 2.38),
        hasSideTray
    });

    const matWood = makeMat('mat_chair_wood', 'wood_natural', {
        color: pal.wood,
        roughness: 0.72,
        metalness: 0.03,
        weathering: 'subtle'
    });
    const matCanvas = makeMat('mat_chair_canvas', 'cloth_accent', {
        color: pal.canvas,
        roughness: 0.86,
        metalness: 0.02,
        microKind: 'cloth_fold'
    });
    const matTrim = makeMat('mat_chair_trim', 'cloth_accent', {
        color: pal.canvasTrim,
        roughness: 0.84,
        metalness: 0.02,
        microKind: 'cloth_fold'
    });
    const matBrass = makeMat('mat_chair_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matIron = makeMat('mat_chair_iron', 'metal_hardware', {
        color: pal.iron,
        roughness: 0.34,
        metalness: 0.50,
        hdrMetalness: 0.84
    });
    const matRubber = makeMat('mat_chair_rubber', 'secondary_trim', {
        color: pal.rubber,
        roughness: 0.88,
        metalness: 0.02,
        microKind: 'rubber'
    });
    const matPouch = makeMat('mat_chair_pouch', 'secondary_trim', {
        color: pal.pouch,
        roughness: 0.78,
        metalness: 0.02,
        microKind: 'leather'
    });
    const matPaper = makeMat('mat_chair_paper', 'primary_surface', {
        color: pal.paper,
        roughness: 0.82,
        metalness: 0.0
    });
    const matGlow = makeMat('mat_chair_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.05,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matDirectorBackDecal = makeCanvasDecal('mat_director_back_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.canvasTrim;
        ctx.lineWidth = 6;
        ctx.strokeRect(24, 24, w - 48, h - 48);
        ctx.fillStyle = pal.brass;
        ctx.fillRect(42, 42, w - 84, 6);
        ctx.fillRect(42, h - 48, w - 84, 6);
        ctx.fillStyle = pal.canvasTrim;
        ctx.font = 'bold 84px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('DIRECTOR', w * 0.5, h * 0.52, w - 96);
    }, { width: 512, height: 192, roughness: 0.82, metalness: 0.02 });

    const matStudioBadgeDecal = makeCanvasDecal('mat_studio_badge_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#1E222A';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 10;
        ctx.stroke();
        ctx.fillStyle = pal.canvasTrim;
        ctx.font = 'bold 46px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('TAKE 1', w * 0.5, h * 0.52, w * 0.72);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.45, metalness: 0.15 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.hollywood_classic;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_chair_wood) matByName.mat_chair_wood.color.set(p.wood);
        if (matByName.mat_chair_canvas) matByName.mat_chair_canvas.color.set(p.canvas);
        if (matByName.mat_chair_trim) matByName.mat_chair_trim.color.set(p.canvasTrim);
        if (matByName.mat_chair_brass) matByName.mat_chair_brass.color.set(p.brass);
        if (matByName.mat_chair_iron) matByName.mat_chair_iron.color.set(p.iron);
        if (matByName.mat_chair_pouch) matByName.mat_chair_pouch.color.set(p.pouch);
        if (matByName.mat_chair_glow) {
            matByName.mat_chair_glow.color.set(g);
            setDayEmissive(matByName.mat_chair_glow, g, 0.22);
            setNightEmissive(matByName.mat_chair_glow, g, 1.55);
        }
    });

    const rFootTop = 0.022 * S;
    const footCapGeo = makeLatheProfile([
        [0, 0],
        [0.020 * S, 0],
        [rFootTop, 0.012 * S],
        [rFootTop * 0.96, 0.036 * S],
        [0, 0.036 * S]
    ], 10);

    const finialGeo = makeLatheProfile([
        [0, 0],
        [0.019 * S, 0],
        [0.021 * S, 0.014 * S],
        [0.015 * S, 0.028 * S],
        [0.008 * S, 0.036 * S],
        [0, 0.038 * S]
    ], 10);

    const boltGeo = makeLatheProfile([
        [0, -0.024 * S],
        [0.014 * S, -0.024 * S],
        [0.014 * S, -0.018 * S],
        [0.009 * S, -0.018 * S],
        [0.009 * S, 0.018 * S],
        [0.014 * S, 0.018 * S],
        [0.014 * S, 0.024 * S],
        [0, 0.024 * S]
    ], 10);

    const rivetGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * L.legHalfX;

        const frontPostH = L.armH - 0.024 * S;
        const frontPost = markNamedPart(makeMesh(
            `chair_post_front_${tag}`,
            makeRoundedBox(L.postW, frontPostH, L.postW, 0.008 * S, 2, L.smooth),
            matWood
        ));
        frontPost.position.set(px, 0.020 * S + frontPostH * 0.5, L.legFrontZ);
        animGroup.add(frontPost);

        const rearPostH = L.backTopY - 0.020 * S;
        const rearPost = markNamedPart(makeMesh(
            `chair_post_rear_${tag}`,
            makeRoundedBox(L.postW, rearPostH, L.postW, 0.008 * S, 2, L.smooth),
            matWood
        ));
        rearPost.position.set(px, 0.020 * S + rearPostH * 0.5, L.legRearZ);
        animGroup.add(rearPost);

        const finial = makeMesh(`chair_finial_${tag}`, finialGeo, matBrass);
        finial.position.set(px, L.backTopY - 0.004 * S, L.legRearZ);
        animGroup.add(finial);

        for (const [fTag, fz] of [['f', L.legFrontZ], ['b', L.legRearZ]]) {
            const footCap = makeMesh(`chair_foot_${tag}_${fTag}`, footCapGeo, matRubber);
            footCap.position.set(px, 0, fz);
            animGroup.add(footCap);
        }

        const seatRailLen = L.legFrontZ - L.legRearZ + 0.020 * S;
        const seatRail = markNamedPart(makeMesh(
            `chair_seat_rail_${tag}`,
            makeRoundedBox(L.postW * 0.92, 0.032 * S, seatRailLen, 0.007 * S, 2, L.smooth),
            matWood
        ));
        seatRail.position.set(px, L.seatH - 0.016 * S, 0);
        animGroup.add(seatRail);

        const sideStretcher = makeMesh(
            `chair_stretcher_side_${tag}`,
            makeRoundedBox(L.postW * 0.78, 0.024 * S, seatRailLen - 0.02 * S, 0.006 * S, 1, 2.5),
            matWood
        );
        sideStretcher.position.set(px, L.stretcherY, 0);
        animGroup.add(sideStretcher);

        const armLen = seatRailLen + 0.055 * S;
        const armrest = markNamedPart(makeMesh(
            `chair_armrest_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.026 * S, armLen, 0.010 * S, 2, L.smooth)),
            matWood
        ));
        armrest.position.set(px, L.armH, 0.014 * S);
        animGroup.add(armrest);

        for (const [bTag, bz] of [['f', L.legFrontZ], ['b', L.legRearZ]]) {
            const bracket = makeMesh(
                `chair_arm_bracket_${tag}_${bTag}`,
                bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.010 * S, 0.034 * S, L.postW + 0.010 * S, 0.005 * S, 1, 2.5)),
                matBrass
            );
            bracket.position.set(px, L.armH - 0.024 * S, bz);
            animGroup.add(bracket);

            const rivet = makeMesh(`chair_arm_rivet_${tag}_${bTag}`, rivetGeo, matBrass);
            rivet.position.set(px + sgn * (L.postW * 0.5 + 0.005 * S), L.armH - 0.024 * S, bz);
            animGroup.add(rivet);
        }
    }

    const rScissor = 0.014 * S;
    for (const [zTag, baseZ] of [['front', L.legFrontZ], ['rear', L.legRearZ]]) {
        const zOff = 0.015 * S;
        makeStrutBetween(
            `chair_x_strut_${zTag}_a`,
            [-L.legHalfX, 0.05 * S, baseZ - zOff],
            [L.legHalfX, L.seatH - 0.025 * S, baseZ - zOff],
            rScissor,
            matWood,
            { parent: animGroup, embed: 0.016 * S, radialSeg: 8 }
        );
        makeStrutBetween(
            `chair_x_strut_${zTag}_b`,
            [L.legHalfX, 0.05 * S, baseZ + zOff],
            [-L.legHalfX, L.seatH - 0.025 * S, baseZ + zOff],
            rScissor,
            matWood,
            { parent: animGroup, embed: 0.016 * S, radialSeg: 8 }
        );

        const pivotBolt = markNamedPart(makeMesh(`chair_x_pivot_bolt_${zTag}`, boltGeo, matBrass));
        pivotBolt.rotation.x = Math.PI * 0.5;
        pivotBolt.position.set(0, L.xPivotY, baseZ);
        animGroup.add(pivotBolt);

        const centerCollar = makeMesh(
            `chair_x_collar_${zTag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.044 * S, 0.036 * S, 0.008 * S, 1, 2.4)),
            matIron
        );
        centerCollar.position.set(0, L.xPivotY, baseZ);
        animGroup.add(centerCollar);
    }

    const rearLockBar = markNamedPart(makeMesh(
        'chair_rear_lock_latch',
        bakeConvexEdgeHighlight(makeRoundedBox(L.seatW * 0.68, 0.022 * S, 0.018 * S, 0.005 * S, 1, 2.5)),
        matIron
    ));
    rearLockBar.position.set(0, L.seatH - 0.048 * S, L.legRearZ - 0.016 * S);
    animGroup.add(rearLockBar);

    const rearBadgeDiscGeo = makeLatheProfile([
        [0, 0],
        [0.036 * S, 0],
        [0.038 * S, 0.006 * S],
        [0.034 * S, 0.012 * S],
        [0, 0.012 * S]
    ], 14);
    const rearBadgeDisc = makeMesh('chair_rear_badge_disc', rearBadgeDiscGeo, matBrass);
    rearBadgeDisc.rotation.x = -Math.PI * 0.5;
    rearBadgeDisc.position.set(0, L.seatH - 0.048 * S, L.legRearZ - 0.024 * S);
    animGroup.add(rearBadgeDisc);
    mountSurfaceDecal('chair_rear_badge_decal', rearBadgeDisc, matStudioBadgeDecal, [0.062 * S, 0.062 * S], {
        face: '-z',
        shape: 'circle',
        surfaceOffset: 0.0045
    });

    const seatCanvasW = L.seatW + 0.012 * S;
    const seatCanvas = markNamedPart(makeMesh(
        'chair_seat_canvas',
        makeRoundedBox(seatCanvasW, 0.028 * S, L.seatD, 0.011 * S, 3, 2.2),
        matCanvas
    ));
    seatCanvas.position.set(0, L.seatH, 0.004 * S);
    animGroup.add(seatCanvas);

    for (const [eTag, ez] of [['front', L.seatD * 0.5 - 0.014 * S], ['rear', -L.seatD * 0.5 + 0.014 * S]]) {
        const hemTrim = makeMesh(
            `chair_seat_trim_${eTag}`,
            makeRoundedBox(seatCanvasW - 0.02 * S, 0.010 * S, 0.016 * S, 0.004 * S, 1, 2.4),
            matTrim
        );
        hemTrim.position.set(0, L.seatH + 0.012 * S, 0.004 * S + ez);
        animGroup.add(hemTrim);
    }

    const backCanvas = markNamedPart(makeMesh(
        'chair_backrest_canvas',
        makeCurvedPatch(L.seatW + 0.010 * S, L.backBandH, 0.020 * S, 0.22, 0.0, { segX: 12, segY: 6 }),
        matCanvas
    ));
    backCanvas.position.set(0, L.backBandY, L.legRearZ + 0.008 * S);
    animGroup.add(backCanvas);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sleeve = makeMesh(
            `chair_back_sleeve_${tag}`,
            makeRoundedBox(L.postW + 0.018 * S, L.backBandH + 0.008 * S, L.postW + 0.018 * S, 0.009 * S, 2, 2.25),
            matCanvas
        );
        sleeve.position.set(sgn * L.legHalfX, L.backBandY, L.legRearZ);
        animGroup.add(sleeve);

        const sleeveTrim = makeMesh(
            `chair_back_sleeve_trim_${tag}`,
            makeRoundedBox(L.postW + 0.022 * S, 0.012 * S, L.postW + 0.022 * S, 0.004 * S, 1, 2.4),
            matTrim
        );
        sleeveTrim.position.set(sgn * L.legHalfX, L.backBandY + L.backBandH * 0.44, L.legRearZ);
        animGroup.add(sleeveTrim);
    }

    mountSurfaceDecal('chair_director_back_text', backCanvas, matDirectorBackDecal, [L.seatW * 0.82, L.backBandH * 0.72], {
        face: '-z',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto'
    });

    const footrestPivot = markNamedPart(mountPivotAtLocal('footrest_pivot', animGroup, [0, L.stretcherY, L.legFrontZ], {
        role: 'hinge_footrest',
        kind: 'rigid_pivot',
        axes: ['x'],
        limitsDeg: { x: [-85, 0] },
        defaultOpenRatio: foldAmount
    }));
    const footrestOff = makeOffsetGroup(footrestPivot, 'footrest_fold_offset', {
        rot: [-foldAmount * 1.38, 0, 0]
    });
    const footBar = markNamedPart(makeMesh(
        'chair_footrest_bar',
        bakeConvexEdgeHighlight(makeRoundedBox(L.seatW + 0.010 * S, 0.022 * S, 0.068 * S, 0.007 * S, 2, L.smooth)),
        matWood
    ));
    footBar.position.set(0, 0, 0.078 * S);
    footrestOff.add(footBar);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const armBar = makeMesh(
            `chair_footrest_arm_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.020 * S, 0.095 * S, 0.005 * S, 1, 2.5)),
            matIron
        );
        armBar.position.set(sgn * (L.legHalfX - 0.024 * S), 0, 0.044 * S);
        const hingeKnuckle = makeMesh(`chair_footrest_hinge_${tag}`, rivetGeo, matBrass);
        hingeKnuckle.position.set(sgn * (L.legHalfX - 0.024 * S), 0, 0);
        footrestOff.add(armBar, hingeKnuckle);
    }

    const pouchX = L.legHalfX + 0.024 * S;
    const sidePouch = markNamedPart(makeMesh(
        'chair_script_pouch',
        makeRecessedPanel(0.056 * S, 0.19 * S, 0.24 * S, 0.012 * S, 0.14 * S, 0.006 * S, { upAxis: '+y' }),
        matPouch
    ));
    sidePouch.position.set(pouchX, L.seatH - 0.095 * S, -0.02 * S);
    animGroup.add(sidePouch);

    for (const [sTag, sz] of [['f', 0.075 * S], ['b', -0.075 * S]]) {
        const strap = makeMesh(
            `chair_pouch_strap_${sTag}`,
            makeRoundedBox(0.018 * S, 0.055 * S, 0.024 * S, 0.004 * S, 1, 2.4),
            matPouch
        );
        strap.position.set(L.legHalfX + 0.008 * S, L.seatH - 0.008 * S, -0.02 * S + sz);
        const snap = makeMesh(`chair_pouch_snap_${sTag}`, rivetGeo, matBrass);
        snap.position.set(pouchX + 0.026 * S, L.seatH - 0.025 * S, -0.02 * S + sz);
        animGroup.add(strap, snap);
    }

    const scriptRollGeo = makeLatheProfile([
        [0, 0],
        [0.018 * S, 0],
        [0.020 * S, 0.23 * S],
        [0, 0.23 * S]
    ], 12);
    const scriptRoll = markNamedPart(makeMesh('chair_rolled_script', scriptRollGeo, matPaper));
    scriptRoll.position.set(pouchX, L.seatH - 0.14 * S, 0.03 * S);
    scriptRoll.rotation.set(0.14, 0, -0.08);
    const scriptBand = makeMesh(
        'chair_script_band',
        makeRoundedBox(0.044 * S, 0.016 * S, 0.044 * S, 0.005 * S, 1, 2.4),
        matBrass
    );
    scriptBand.position.set(pouchX + 0.010 * S, L.seatH - 0.01 * S, 0.048 * S);
    scriptBand.rotation.set(0.14, 0, -0.08);
    animGroup.add(scriptRoll, scriptBand);

    const lampClamp = markNamedPart(makeMesh(
        'chair_clip_lamp_clamp',
        bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.036 * S, 0.048 * S, 0.006 * S, 1, 2.5)),
        matIron
    ));
    lampClamp.position.set(L.legHalfX, L.backTopY - 0.022 * S, L.legRearZ);
    animGroup.add(lampClamp);

    makeStrutBetween(
        'chair_clip_lamp_neck_a',
        [L.legHalfX, L.backTopY - 0.010 * S, L.legRearZ],
        [L.legHalfX + 0.055 * S, L.backTopY + 0.085 * S, L.legRearZ + 0.035 * S],
        0.007 * S,
        matBrass,
        { parent: animGroup, embed: 0.010 * S }
    );
    makeStrutBetween(
        'chair_clip_lamp_neck_b',
        [L.legHalfX + 0.055 * S, L.backTopY + 0.085 * S, L.legRearZ + 0.035 * S],
        [L.legHalfX + 0.015 * S, L.backTopY + 0.105 * S, L.legRearZ + 0.105 * S],
        0.0065 * S,
        matBrass,
        { parent: animGroup, embed: 0.010 * S }
    );

    const lampHoodGeo = makeLatheProfile([
        [0, 0.048 * S],
        [0.014 * S, 0.048 * S],
        [0.034 * S, 0.0],
        [0.028 * S, 0.0],
        [0, 0.038 * S]
    ], 12);
    const lampHood = markNamedPart(makeMesh('chair_clip_lamp_hood', lampHoodGeo, matIron));
    lampHood.position.set(L.legHalfX + 0.010 * S, L.backTopY + 0.072 * S, L.legRearZ + 0.118 * S);
    lampHood.rotation.set(0.42, 0, 0.18);
    const lampLens = makeMesh('chair_clip_lamp_lens', new THREE.SphereGeometry(0.018 * S, 10, 8), matGlow, false);
    lampLens.position.set(L.legHalfX + 0.006 * S, L.backTopY + 0.082 * S, L.legRearZ + 0.124 * S);
    animGroup.add(lampHood, lampLens);

    let sideTrayOff = null;
    if (L.hasSideTray) {
        const trayPivotX = -L.legHalfX - L.postW * 0.5 - 0.006 * S;
        const sideTrayPivot = markNamedPart(mountPivotAtLocal('side_tray_pivot', animGroup, [trayPivotX, L.seatH + 0.035 * S, 0.01 * S], {
            role: 'hinge_side_tray',
            kind: 'rigid_pivot',
            axes: ['z'],
            limitsDeg: { z: [0, 88] },
            defaultOpenRatio: foldAmount
        }));
        sideTrayOff = makeOffsetGroup(sideTrayPivot, 'side_tray_fold_offset', {
            rot: [0, 0, foldAmount * 1.46]
        });

        const trayDeck = markNamedPart(makeMesh(
            'chair_side_tray_deck',
            makeRecessedPanel(L.trayW, L.trayThick, L.trayD, 0.018 * S, 0.012 * S, 0.005 * S, { upAxis: '+y' }),
            matWood
        ));
        trayDeck.position.set(-L.trayW * 0.5 - 0.004 * S, 0, 0);
        sideTrayOff.add(trayDeck);

        const cupRingGeo = makeLatheProfile([
            [0.034 * S, 0],
            [0.044 * S, 0],
            [0.044 * S, 0.018 * S],
            [0.034 * S, 0.018 * S],
            [0.034 * S, 0]
        ], 14);
        const cupRing = makeMesh('chair_tray_cup_ring', cupRingGeo, matBrass);
        cupRing.position.set(-L.trayW * 0.52, 0.006 * S, 0.085 * S);
        sideTrayOff.add(cupRing);
        cupRingGeo.dispose();

        const penRail = makeMesh(
            'chair_tray_pen_rail',
            bakeConvexEdgeHighlight(makeRoundedBox(L.trayW * 0.65, 0.012 * S, 0.014 * S, 0.004 * S, 1, 2.5)),
            matBrass
        );
        penRail.position.set(-L.trayW * 0.52, 0.012 * S, -0.095 * S);
        sideTrayOff.add(penRail);

        for (const [hTag, hz] of [['f', 0.10 * S], ['b', -0.10 * S]]) {
            const strapHinge = makeMesh(
                `chair_tray_hinge_${hTag}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.010 * S, 0.026 * S, 0.003 * S, 1, 2.5)),
                matBrass
            );
            strapHinge.position.set(-0.006 * S, L.trayThick * 0.5 + 0.002 * S, hz);
            sideTrayOff.add(strapHinge);
        }

        addSocket('cup_slot', sideTrayOff, [-L.trayW * 0.52, 0.016 * S, 0.085 * S], [0, 0, 0], {
            accepts: ['prop_small', 'pickup']
        });
        addAutoCollider(sideTrayOff, { name: 'col_chair_side_tray', type: 'box', parentNode: sideTrayOff, layer: 'prop' });
    }

    footCapGeo.dispose();
    finialGeo.dispose();
    boltGeo.dispose();
    rivetGeo.dispose();
    rearBadgeDiscGeo.dispose();
    scriptRollGeo.dispose();
    lampHoodGeo.dispose();

    addSocket('seat_point', animGroup, [0, L.seatH + 0.014 * S, 0.01 * S], [0, 0, 0], {
        accepts: ['character_driver', 'character_rider', 'pickup', 'prop_small']
    });
    addSocket('top_stack', animGroup, [0, L.seatH + 0.020 * S, 0], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });

    addAutoCollider(animGroup, { name: 'col_chair_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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