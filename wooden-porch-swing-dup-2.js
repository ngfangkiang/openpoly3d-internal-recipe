// Asset: wooden_porch_swing | Pack: interior | OpenPoly3D V1.0 Recipe
// Blueprint: Grounded A-frame timber pergola stand + pendulum-hinged slatted porch swing
// Features: Optional scalloped fabric canopy & warm porch lanterns, tufted cushions & throw blanket

export const meta = {
    id: 'wooden_porch_swing',
    name: 'Wooden Porch Swing',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating_lounge', 'swing_pendulum', 'outdoor_porch'],
    sceneTags: ['porch_swing', 'swing', 'bench', 'furniture', 'wood', 'garden', 'cozy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cedar_sage', options: ['cedar_sage', 'white_coastal', 'walnut_terracotta'] },
        widthSpan: { type: 'number', group: 'proportion', default: 1.95, min: 1.65, max: 2.25, step: 0.15 },
        hasCanopy: { type: 'boolean', group: 'structure', default: true },
        hasCushions: { type: 'boolean', group: 'structure', default: true },
        swingAngle: { type: 'number', group: 'state', default: 0.0, min: -1.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Cedar Garden Swing',
            values: { colorway: 'cedar_sage', widthSpan: 1.95, hasCanopy: true, hasCushions: true, swingAngle: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Bare Bench',
            values: { colorway: 'white_coastal', widthSpan: 1.65, hasCanopy: false, hasCushions: false, swingAngle: 0.0, nightMode: false, scale: 0.90 }
        },
        grand_max: {
            label: 'Grand Veranda Swing',
            values: { colorway: 'walnut_terracotta', widthSpan: 2.25, hasCanopy: true, hasCushions: true, swingAngle: 0.5, nightMode: false, scale: 1.10 }
        },
        night_or_state: {
            label: 'Evening Porch Glow',
            values: { colorway: 'cedar_sage', widthSpan: 2.10, hasCanopy: true, hasCushions: true, swingAngle: -0.5, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Open Pergola Coastal',
            values: { colorway: 'white_coastal', widthSpan: 1.80, hasCanopy: false, hasCushions: true, swingAngle: 0.25, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['porch_wicker_side_table', 'ceramic_porch_planter', 'hanging_brass_porch_lantern', 'wooden_garden_bench'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, strictLayout, cloneGeoSafe,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeSubdividedSheet,
        makeStrutBetween, makeCanvasDecal, mountSurfaceDecal, mountOnBounds,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cedar_sage', 'white_coastal', 'walnut_terracotta'], 'cedar_sage');
    const widthSpan = clamp(options.widthSpan, 1.65, 2.25, 1.95);
    const hasCanopy = options.hasCanopy !== undefined ? Boolean(options.hasCanopy) : true;
    const hasCushions = options.hasCushions !== undefined ? Boolean(options.hasCushions) : true;
    const swingAngle = clamp(options.swingAngle, -1.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, widthSpan, hasCanopy, hasCushions, swingAngle, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        cedar_sage: {
            wood: '#9E683E', woodDark: '#6A4224', fabric: '#6F8F72', pillow: '#E8D8BE',
            blanket: '#C8784A', iron: '#3A4048', brass: '#D4A24C', glow: '#FF9E2C'
        },
        white_coastal: {
            wood: '#ECE7DC', woodDark: '#B89B74', fabric: '#4E7EA3', pillow: '#F7F3EA',
            blanket: '#D97B66', iron: '#4B5563', brass: '#C8A45D', glow: '#FFE08A'
        },
        walnut_terracotta: {
            wood: '#6E462B', woodDark: '#472B19', fabric: '#C46445', pillow: '#EFE2CB',
            blanket: '#4A6B5D', iron: '#2F343B', brass: '#D9A84E', glow: '#FF942E'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.cedar_sage;

    const L = strictLayout({
        S,
        spanW: widthSpan * S,
        halfSpanX: widthSpan * 0.5 * S,
        standD: 1.38 * S,
        skidW: 0.088 * S,
        skidH: 0.068 * S,
        footZ: (1.38 * 0.5 - 0.11) * S,
        beamY: 1.92 * S,
        beamH: 0.106 * S,
        beamD: 0.094 * S,
        postW: 0.074 * S,
        stretcherY: 0.54 * S,
        upperTieY: 1.56 * S,
        hingeY: (1.92 - 0.106 * 0.5 - 0.022) * S,
        seatY: 0.46 * S,
        benchW: (widthSpan - 0.36) * S,
        benchD: 0.56 * S,
        backH: 0.56 * S,
        armH: 0.23 * S,
        chainX: ((widthSpan - 0.36) * 0.5 + 0.022) * S,
        canopyTopY: (hasCanopy ? 2.18 : 1.98) * S,
        swingRad: swingAngle * (16 * Math.PI / 180)
    });

    const smooth = roleProfile.smoothness || 2.35;
    const matWood = makeMat('mat_swing_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02, weathering: 'subtle'
    });
    const matWoodDark = makeMat('mat_swing_wood_dark', 'secondary_trim', {
        color: pal.woodDark, roughness: 0.76, metalness: 0.02, microKind: 'wood', weathering: 'subtle'
    });
    const matFabric = makeMat('mat_swing_fabric', 'cloth_accent', {
        color: pal.fabric, roughness: 0.86, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matPillow = makeMat('mat_swing_pillow', 'cloth_accent', {
        color: pal.pillow, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matBlanket = makeMat('mat_swing_blanket', 'cloth_accent', {
        color: pal.blanket, roughness: 0.87, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matIron = makeMat('mat_swing_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_swing_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matGlass = makeMat('mat_swing_glass', 'glass_clear', {
        color: '#FFF6E5', roughness: 0.12, metalness: 0.10,
        transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_swing_glow', 'emissive_core', {
        color: pal.glow, roughness: 0.14, metalness: 0.05,
        emissive: pal.glow, emissiveIntensity: nightMode ? 1.65 : 0.18,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.18,
        nightEmissive: pal.glow, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const plaqueDecalMat = makeCanvasDecal('mat_swing_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = '#B8893A';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#6B4916';
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#3B250A';
        ctx.font = 'bold 34px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('VERANDA CRAFT', w * 0.5, h * 0.44, w - 44);
        ctx.font = '600 20px Georgia, serif';
        ctx.fillText('EST. 1924', w * 0.5, h * 0.72, w - 60);
    }, { width: 256, height: 128, roughness: 0.28, metalness: 0.52, transparent: false });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cedar_sage;
        if (matByName.mat_swing_wood) matByName.mat_swing_wood.color.set(p.wood);
        if (matByName.mat_swing_wood_dark) matByName.mat_swing_wood_dark.color.set(p.woodDark);
        if (matByName.mat_swing_fabric) matByName.mat_swing_fabric.color.set(p.fabric);
        if (matByName.mat_swing_pillow) matByName.mat_swing_pillow.color.set(p.pillow);
        if (matByName.mat_swing_blanket) matByName.mat_swing_blanket.color.set(p.blanket);
        if (matByName.mat_swing_iron) matByName.mat_swing_iron.color.set(p.iron);
        if (matByName.mat_swing_brass) matByName.mat_swing_brass.color.set(p.brass);
        if (matByName.mat_swing_glow) {
            matByName.mat_swing_glow.color.set(p.glow);
            setDayEmissive(matByName.mat_swing_glow, p.glow, 0.18);
            setNightEmissive(matByName.mat_swing_glow, p.glow, 1.65);
        }
    });

    // ---- 1. Grounded A-Frame Timber Stand ----
    const frameLeftGrp = makeGroup('frame_side_l_group');
    const frameRightGrp = makeGroup('frame_side_r_group');
    const topBeamGrp = makeGroup('frame_top_beam_group');
    animGroup.add(frameLeftGrp, frameRightGrp, topBeamGrp);

    const pBotY = L.skidH * 0.65;
    const pTopY = L.beamY - L.beamH * 0.15;
    const pTopZ = 0.032 * S;
    const postDy = pTopY - pBotY;
    const postDz = L.footZ - pTopZ;
    const postLen = Math.hypot(postDy, postDz) + 0.04 * S;
    const postTiltRad = Math.atan2(postDz, postDy);

    const boltGeo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.014 * S, 8);
    boltGeo.rotateZ(Math.PI * 0.5);

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const sideGrp = sx > 0 ? frameLeftGrp : frameRightGrp;
        const fx = sx * L.halfSpanX;

        const skid = markNamedPart(makeMesh(
            `frame_skid_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.skidW, L.skidH, L.standD, 0.014 * S, 2, smooth)),
            matWoodDark
        ));
        skid.position.set(fx, L.skidH * 0.5, 0);
        sideGrp.add(skid);

        for (const sz of [-1, 1]) {
            const fTag = sz > 0 ? 'f' : 'b';
            const post = markNamedPart(makeMesh(
                `frame_post_${tag}_${fTag}`,
                bakeConvexEdgeHighlight(makeRoundedBox(L.postW, postLen, L.postW, 0.013 * S, 2, smooth)),
                matWood
            ));
            post.position.set(fx, (pBotY + pTopY) * 0.5, sz * (L.footZ + pTopZ) * 0.5);
            post.rotation.x = -sz * postTiltRad;
            sideGrp.add(post);

            const footPlate = makeMesh(
                `frame_foot_bracket_${tag}_${fTag}`,
                makeRoundedBox(L.skidW + 0.014 * S, 0.046 * S, 0.105 * S, 0.008 * S, 1, 2.5),
                matIron
            );
            footPlate.position.set(fx, L.skidH * 0.72, sz * L.footZ);
            sideGrp.add(footPlate);
        }

        const tLow = (L.stretcherY - pBotY) / postDy;
        const lowHalfZ = L.footZ * (1 - tLow) + pTopZ * tLow;
        const lowStretcher = markNamedPart(makeMesh(
            `frame_stretcher_${tag}`,
            makeRoundedBox(0.056 * S, 0.068 * S, lowHalfZ * 2 + 0.05 * S, 0.010 * S, 2, smooth),
            matWoodDark
        ));
        lowStretcher.position.set(fx, L.stretcherY, 0);
        sideGrp.add(lowStretcher);

        const tUp = (L.upperTieY - pBotY) / postDy;
        const upHalfZ = L.footZ * (1 - tUp) + pTopZ * tUp;
        const upperTie = makeMesh(
            `frame_upper_tie_${tag}`,
            makeRoundedBox(0.060 * S, 0.072 * S, upHalfZ * 2 + 0.06 * S, 0.010 * S, 2, smooth),
            matWood
        );
        upperTie.position.set(fx, L.upperTieY, 0);
        sideGrp.add(upperTie);

        const apexCollar = markNamedPart(makeMesh(
            `frame_apex_collar_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.024 * S, 0.13 * S, 0.16 * S, 0.010 * S, 2, 2.5)),
            matIron
        ));
        apexCollar.position.set(fx, L.beamY - 0.02 * S, 0);
        sideGrp.add(apexCollar);

        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`frame_bolt_${tag}_${sz > 0 ? 'f' : 'b'}`, cloneGeoSafe(boltGeo), matBrass);
            bolt.position.set(fx + sx * (L.postW * 0.5 + 0.014 * S), L.stretcherY, sz * lowHalfZ * 0.92);
            sideGrp.add(bolt);
        }

        makeStrutBetween(
            `frame_knee_brace_${tag}`,
            [fx, L.upperTieY - 0.02 * S, 0],
            [fx - sx * 0.34 * S, L.beamY - 0.01 * S, 0],
            0.026 * S,
            matWoodDark,
            { parent: sideGrp, embed: 0.022 * S, radialSeg: 8 }
        );
    }
    boltGeo.dispose();

    const beamTotalW = L.spanW + 0.44 * S;
    const ridgeBeam = markNamedPart(makeMesh(
        'frame_top_ridge_beam',
        bakeConvexEdgeHighlight(makeRoundedBox(beamTotalW, L.beamH, L.beamD, 0.016 * S, 2, smooth)),
        matWood
    ));
    ridgeBeam.position.set(0, L.beamY, 0);
    topBeamGrp.add(ridgeBeam);

    const beamCapGeo = makeRoundedBox(0.042 * S, L.beamH + 0.012 * S, L.beamD + 0.012 * S, 0.008 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const cap = makeMesh(`frame_beam_cap_${sx > 0 ? 'l' : 'r'}`, cloneGeoSafe(beamCapGeo), matIron);
        cap.position.set(sx * (beamTotalW * 0.5 - 0.022 * S), L.beamY, 0);
        topBeamGrp.add(cap);
    }
    beamCapGeo.dispose();

    // ---- 2. Optional Pergola Canopy, Fabric Awning & Porch Lanterns ----
    if (hasCanopy) {
        const canopyW = beamTotalW + 0.06 * S;
        const canopyD = 1.18 * S;
        const rafterCount = 5;
        const rafterProfile = [
            [-canopyD * 0.5, 0],
            [-canopyD * 0.46, 0.068 * S],
            [0, 0.155 * S],
            [canopyD * 0.46, 0.068 * S],
            [canopyD * 0.5, 0],
            [canopyD * 0.42, -0.018 * S],
            [0, 0.062 * S],
            [-canopyD * 0.42, -0.018 * S]
        ];
        const rafterBaseGeo = makeBeveledExtrude(rafterProfile, 0.036 * S, 0.006 * S, { axis: 'x', cornerRadius: 0.006 * S });
        for (let i = 0; i < rafterCount; i++) {
            const t = rafterCount === 1 ? 0 : (i / (rafterCount - 1)) * 2 - 1;
            const rx = t * (L.halfSpanX + 0.08 * S);
            const rafter = makeMesh(`canopy_rafter_${i + 1}`, cloneGeoSafe(rafterBaseGeo), matWoodDark);
            rafter.position.set(rx, L.beamY + L.beamH * 0.36, 0);
            topBeamGrp.add(rafter);
        }
        rafterBaseGeo.dispose();

        for (const sz of [-1, 1]) {
            const purlin = makeMesh(
                `canopy_purlin_${sz > 0 ? 'f' : 'b'}`,
                makeRoundedBox(canopyW, 0.036 * S, 0.044 * S, 0.007 * S, 1, 2.5),
                matWood
            );
            purlin.position.set(0, L.beamY + 0.112 * S, sz * (canopyD * 0.44));
            topBeamGrp.add(purlin);
        }

        const slopeLen = Math.hypot(canopyD * 0.50, 0.105 * S);
        const slopePitch = Math.atan2(0.105 * S, canopyD * 0.50);
        for (const sz of [-1, 1]) {
            const panelGeo = makeSubdividedSheet(canopyW + 0.04 * S, slopeLen, 0.016 * S, {
                segX: 14, segY: 6, pleatAmp: 0.008 * S, pleatCount: 6, centered: true
            });
            const panel = markNamedPart(makeMesh(`canopy_awning_${sz > 0 ? 'f' : 'b'}`, panelGeo, matFabric));
            panel.position.set(0, L.beamY + 0.168 * S, sz * (canopyD * 0.255));
            panel.rotation.x = sz * (Math.PI * 0.5 - slopePitch);
            topBeamGrp.add(panel);

            const valance = makeMesh(
                `canopy_valance_${sz > 0 ? 'f' : 'b'}`,
                makeSubdividedSheet(canopyW + 0.04 * S, 0.105 * S, 0.012 * S, {
                    segX: 16, segY: 3, pleatAmp: 0.010 * S, pleatCount: 8, centered: false
                }),
                matPillow
            );
            valance.position.set(0, L.beamY + 0.118 * S, sz * (canopyD * 0.505));
            topBeamGrp.add(valance);
        }

        const ridgeCap = makeMesh(
            'canopy_ridge_cap',
            makeRoundedBox(canopyW + 0.05 * S, 0.028 * S, 0.072 * S, 0.010 * S, 2, 2.4),
            matPillow
        );
        ridgeCap.position.set(0, L.beamY + 0.222 * S, 0);
        topBeamGrp.add(ridgeCap);

        const lanternCapGeo = makeLatheProfile([
            [0, 0.075 * S], [0.022 * S, 0.068 * S], [0.056 * S, 0.018 * S], [0.062 * S, 0], [0, 0]
        ], 10);
        const lanternBaseGeo = makeLatheProfile([
            [0, 0], [0.044 * S, 0], [0.048 * S, 0.022 * S], [0, 0.022 * S]
        ], 10);
        const globeGeo = makeLatheProfile([
            [0, 0], [0.036 * S, 0.006 * S], [0.046 * S, 0.055 * S], [0.036 * S, 0.102 * S], [0, 0.108 * S]
        ], 10);
        const bulbGeo = new THREE.SphereGeometry(0.018 * S, 8, 6);

        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            const lx = sx * (L.halfSpanX + 0.155 * S);
            const ly = L.beamY - 0.165 * S;
            makeStrutBetween(`lantern_hook_${tag}`, [lx, L.beamY - 0.04 * S, 0], [lx, ly + 0.125 * S, 0], 0.006 * S, matIron, {
                parent: topBeamGrp, embed: 0.012 * S, radialSeg: 6
            });
            const cap = makeMesh(`lantern_cap_${tag}`, cloneGeoSafe(lanternCapGeo), matBrass);
            cap.position.set(lx, ly + 0.095 * S, 0);
            const base = makeMesh(`lantern_base_${tag}`, cloneGeoSafe(lanternBaseGeo), matIron);
            base.position.set(lx, ly - 0.018 * S, 0);
            const globe = makeMesh(`lantern_globe_${tag}`, cloneGeoSafe(globeGeo), matGlass, false);
            globe.position.set(lx, ly, 0);
            const bulb = makeMesh(`lantern_bulb_${tag}`, cloneGeoSafe(bulbGeo), matGlow, false);
            bulb.position.set(lx, ly + 0.054 * S, 0);
            topBeamGrp.add(cap, base, globe, bulb);
        }
        lanternCapGeo.dispose(); lanternBaseGeo.dispose(); globeGeo.dispose(); bulbGeo.dispose();
    }

    // ---- 3. Overhead Hangers & Zeroed Swing Pendulum Pivot ----
    const clevisGeo = makeRoundedBox(0.048 * S, 0.068 * S, 0.056 * S, 0.008 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const clevis = makeMesh(`frame_clevis_${sx > 0 ? 'l' : 'r'}`, cloneGeoSafe(clevisGeo), matIron);
        clevis.position.set(sx * L.chainX, L.beamY - L.beamH * 0.5 - 0.008 * S, 0);
        topBeamGrp.add(clevis);
    }
    clevisGeo.dispose();

    const swingPivot = markNamedPart(mountPivotAtLocal('swing_pivot', animGroup, [0, L.hingeY, 0], {
        role: 'swing_pendulum',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-20, 20] },
        defaultOpenRatio: swingAngle,
        idleMotion: { swayAmpDeg: 7, swayHz: 0.38 }
    }));
    const swingOff = makeOffsetGroup(swingPivot, 'swing_angle_offset', { rot: [L.swingRad, 0, 0] });

    const seatLocalY = L.seatY - L.hingeY;
    const armLocalY = seatLocalY + L.armH;
    const ySplitLocalY = seatLocalY + 0.64 * S;

    // ---- 4. Forged Suspension Chains ----
    const ringGeo = new THREE.TorusGeometry(0.022 * S, 0.0065 * S, 6, 10);
    const linkBeadGeo = makeRoundedBox(0.015 * S, 0.036 * S, 0.018 * S, 0.005 * S, 1, 2.4);

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const cx = sx * L.chainX;
        const pTop = [cx, 0.012 * S, 0];
        const pSplit = [cx, ySplitLocalY, -0.02 * S];
        const pFront = [sx * (L.benchW * 0.5 + 0.008 * S), armLocalY + 0.015 * S, L.benchD * 0.36];
        const pRear = [sx * (L.benchW * 0.5 + 0.008 * S), seatLocalY + 0.42 * S, -L.benchD * 0.46];

        const topRing = makeMesh(`chain_top_ring_${tag}`, cloneGeoSafe(ringGeo), matBrass);
        topRing.position.set(cx, 0, 0);
        topRing.rotation.y = Math.PI * 0.5;
        const splitRing = makeMesh(`chain_split_ring_${tag}`, cloneGeoSafe(ringGeo), matBrass);
        splitRing.position.set(pSplit[0], pSplit[1], pSplit[2]);
        splitRing.rotation.y = Math.PI * 0.5;
        swingOff.add(topRing, splitRing);

        makeStrutBetween(`chain_upper_${tag}`, pTop, pSplit, 0.0075 * S, matIron, { parent: swingOff, embed: 0.01 * S, radialSeg: 6 });
        makeStrutBetween(`chain_front_${tag}`, pSplit, pFront, 0.0068 * S, matIron, { parent: swingOff, embed: 0.01 * S, radialSeg: 6 });
        makeStrutBetween(`chain_rear_${tag}`, pSplit, pRear, 0.0068 * S, matIron, { parent: swingOff, embed: 0.01 * S, radialSeg: 6 });

        for (let k = 1; k <= 6; k++) {
            const frac = k / 7;
            const link = makeMesh(`chain_link_${tag}_${k}`, cloneGeoSafe(linkBeadGeo), matIron);
            link.position.set(
                pTop[0],
                pTop[1] + (pSplit[1] - pTop[1]) * frac,
                pTop[2] + (pSplit[2] - pTop[2]) * frac
            );
            link.rotation.y = (k % 2) * (Math.PI * 0.5);
            swingOff.add(link);
        }

        const eyeFront = makeMesh(`bench_eyebolt_f_${tag}`, cloneGeoSafe(ringGeo), matBrass);
        eyeFront.position.set(pFront[0], pFront[1], pFront[2]);
        const eyeRear = makeMesh(`bench_eyebolt_b_${tag}`, cloneGeoSafe(ringGeo), matBrass);
        eyeRear.position.set(pRear[0], pRear[1], pRear[2]);
        swingOff.add(eyeFront, eyeRear);
    }
    ringGeo.dispose(); linkBeadGeo.dispose();

    // ---- 5. Sculpted Slatted Wooden Bench (Front & Back 3/4 Detailed) ----
    const benchGrp = makeGroup('swing_bench_group');
    swingOff.add(benchGrp);

    const railH = 0.062 * S;
    const frontRail = markNamedPart(makeMesh(
        'bench_rail_front',
        bakeConvexEdgeHighlight(makeRoundedBox(L.benchW, railH, 0.044 * S, 0.009 * S, 2, smooth)),
        matWoodDark
    ));
    frontRail.position.set(0, seatLocalY - railH * 0.62, L.benchD * 0.42);
    const rearRail = makeMesh(
        'bench_rail_rear',
        makeRoundedBox(L.benchW, railH, 0.044 * S, 0.009 * S, 2, smooth),
        matWoodDark
    );
    rearRail.position.set(0, seatLocalY - railH * 0.62, -L.benchD * 0.42);
    benchGrp.add(frontRail, rearRail);

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const sideApron = makeMesh(
            `bench_apron_side_${tag}`,
            makeRoundedBox(0.044 * S, railH, L.benchD * 0.90, 0.009 * S, 2, smooth),
            matWoodDark
        );
        sideApron.position.set(sx * (L.benchW * 0.5 - 0.026 * S), seatLocalY - railH * 0.62, 0);
        benchGrp.add(sideApron);
    }

    const seatSlatCount = 5;
    for (let i = 0; i < seatSlatCount; i++) {
        const u = i / (seatSlatCount - 1);
        const zPos = (-0.40 + u * 0.82) * L.benchD;
        const yDrop = i === seatSlatCount - 1 ? -0.012 * S : Math.sin(u * Math.PI) * -0.008 * S;
        const slat = makeMesh(
            `bench_seat_slat_${i + 1}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.benchW - 0.03 * S, 0.026 * S, 0.078 * S, 0.008 * S, 2, smooth)),
            matWood
        );
        slat.position.set(0, seatLocalY - 0.014 * S + yDrop, zPos);
        slat.rotation.x = i === seatSlatCount - 1 ? 0.16 : (rand() - 0.5) * 0.02;
        benchGrp.add(slat);
    }

    const backGrp = makeGroup('bench_backrest_group');
    backGrp.position.set(0, seatLocalY - 0.02 * S, -L.benchD * 0.42);
    backGrp.rotation.x = -0.23;
    benchGrp.add(backGrp);

    for (const sx of [-1, 1]) {
        const stile = makeMesh(
            `bench_back_stile_${sx > 0 ? 'l' : 'r'}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, L.backH, 0.044 * S, 0.010 * S, 2, smooth)),
            matWoodDark
        );
        stile.position.set(sx * (L.benchW * 0.5 - 0.028 * S), L.backH * 0.5, 0);
        backGrp.add(stile);
    }

    const crestW = L.benchW * 0.5 - 0.01 * S;
    const crestPts = [
        [-crestW, 0],
        [-crestW, 0.068 * S],
        [-crestW * 0.45, 0.098 * S],
        [0, 0.118 * S],
        [crestW * 0.45, 0.098 * S],
        [crestW, 0.068 * S],
        [crestW, 0]
    ];
    const crestRail = markNamedPart(makeMesh(
        'bench_back_crest_rail',
        bakeConvexEdgeHighlight(makeBeveledExtrude(crestPts, 0.044 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.010 * S })),
        matWood
    ));
    crestRail.position.set(0, L.backH - 0.055 * S, 0);
    backGrp.add(crestRail);

    const lowBackRail = makeMesh(
        'bench_back_rail_low',
        makeRoundedBox(L.benchW - 0.04 * S, 0.052 * S, 0.040 * S, 0.008 * S, 2, smooth),
        matWoodDark
    );
    lowBackRail.position.set(0, 0.075 * S, 0);
    backGrp.add(lowBackRail);

    const backSlatCount = 7;
    const slatSpanW = L.benchW - 0.22 * S;
    for (let i = 0; i < backSlatCount; i++) {
        const t = (i / (backSlatCount - 1)) * 2 - 1;
        const slat = makeMesh(
            `bench_back_slat_${i + 1}`,
            makeRoundedBox(0.072 * S, L.backH - 0.13 * S, 0.022 * S, 0.007 * S, 2, smooth),
            matWood
        );
        slat.position.set(t * slatSpanW * 0.5, L.backH * 0.50, 0);
        slat.rotation.z = (rand() - 0.5) * 0.015;
        backGrp.add(slat);
    }

    const rearBraceBar = makeMesh(
        'bench_back_rear_brace',
        makeRoundedBox(L.benchW - 0.06 * S, 0.042 * S, 0.024 * S, 0.006 * S, 1, 2.5),
        matWoodDark
    );
    rearBraceBar.position.set(0, L.backH * 0.54, -0.024 * S);
    backGrp.add(rearBraceBar);

    const plaqueFrame = makeMesh(
        'bench_maker_plaque',
        makeRoundedBox(0.115 * S, 0.048 * S, 0.012 * S, 0.004 * S, 1, 2.5),
        matBrass
    );
    mountOnBounds(plaqueFrame, crestRail, '+z', 0.002 * S, [0, 0.005 * S, 0], backGrp);
    mountSurfaceDecal('bench_plaque_decal', plaqueFrame, plaqueDecalMat, [0.102 * S, 0.038 * S], {
        face: '+z', surfaceOffset: 0.0035, parent: backGrp
    });

    const balusterGeo = makeLatheProfile([
        [0, 0], [0.022 * S, 0], [0.022 * S, 0.032 * S], [0.015 * S, 0.065 * S],
        [0.024 * S, L.armH * 0.52], [0.015 * S, L.armH - 0.045 * S],
        [0.022 * S, L.armH - 0.015 * S], [0, L.armH - 0.015 * S]
    ], 10);

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const ax = sx * (L.benchW * 0.5 - 0.028 * S);
        const armTop = markNamedPart(makeMesh(
            `bench_armrest_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.038 * S, L.benchD * 0.96, 0.014 * S, 2, 2.25)),
            matWood
        ));
        armTop.position.set(ax, armLocalY, 0.02 * S);
        benchGrp.add(armTop);

        for (const bz of [-0.14 * S, 0.19 * S]) {
            const bal = makeMesh(`bench_baluster_${tag}_${bz > 0 ? 'f' : 'b'}`, cloneGeoSafe(balusterGeo), matWoodDark);
            bal.position.set(ax, seatLocalY - 0.02 * S, bz);
            benchGrp.add(bal);
        }
    }
    balusterGeo.dispose();

    // ---- 6. Optional Tufted Cushions, Throw Pillows & Draped Blanket ----
    const seatSocketY = hasCushions ? seatLocalY + 0.088 * S : seatLocalY + 0.006 * S;
    if (hasCushions) {
        const cushionPad = markNamedPart(makeMesh(
            'bench_seat_cushion',
            makeRoundedBox(L.benchW - 0.12 * S, 0.088 * S, L.benchD * 0.84, 0.036 * S, 3, 2.15),
            matFabric
        ));
        cushionPad.position.set(0, seatLocalY + 0.042 * S, 0.02 * S);
        benchGrp.add(cushionPad);

        const tuftBtnGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
        for (let i = -1; i <= 1; i++) {
            const btn = makeMesh(`cushion_tuft_${i + 2}`, cloneGeoSafe(tuftBtnGeo), matPillow);
            btn.scale.set(1, 0.5, 1);
            btn.position.set(i * (L.benchW * 0.24), seatLocalY + 0.084 * S, 0.02 * S);
            benchGrp.add(btn);
        }
        tuftBtnGeo.dispose();

        const pillowL = markNamedPart(makeMesh(
            'bench_pillow_l',
            makeRoundedBox(0.32 * S, 0.29 * S, 0.115 * S, 0.048 * S, 3, 2.15),
            matPillow
        ));
        pillowL.position.set(L.benchW * 0.30, seatLocalY + 0.20 * S, -L.benchD * 0.24);
        pillowL.rotation.set(-0.22, -0.34, -0.10);

        const pillowR = markNamedPart(makeMesh(
            'bench_pillow_r',
            makeRoundedBox(0.28 * S, 0.26 * S, 0.105 * S, 0.044 * S, 3, 2.15),
            matBlanket
        ));
        pillowR.position.set(-L.benchW * 0.31, seatLocalY + 0.185 * S, -L.benchD * 0.23);
        pillowR.rotation.set(-0.26, 0.28, 0.14);
        benchGrp.add(pillowL, pillowR);

        const blanketFold = makeMesh(
            'bench_throw_blanket',
            makeRoundedBox(0.11 * S, 0.26 * S, 0.28 * S, 0.032 * S, 2, 2.2),
            matBlanket
        );
        blanketFold.position.set(L.benchW * 0.5 - 0.022 * S, armLocalY - 0.065 * S, 0.08 * S);
        blanketFold.rotation.z = -0.10;
        benchGrp.add(blanketFold);
    }

    // ---- 7. Sockets & Analytical Colliders ----
    addSocket('seat_point', swingOff, [0, seatSocketY, 0.04 * S], [0, 0, 0], {
        accepts: ['character_rider', 'prop_small', 'pickup']
    });
    addSocket('seat_point_1', swingOff, [L.benchW * 0.22, seatSocketY, 0.04 * S], [0, 0, 0], {
        accepts: ['character_rider', 'prop_small', 'pickup']
    });
    addSocket('seat_point_2', swingOff, [-L.benchW * 0.22, seatSocketY, 0.04 * S], [0, 0, 0], {
        accepts: ['character_rider', 'prop_small', 'pickup']
    });
    addSocket('top_stack', animGroup, [0, L.canopyTopY, 0], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });

    addAutoCollider(frameLeftGrp, { name: 'col_frame_l', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(frameRightGrp, { name: 'col_frame_r', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(topBeamGrp, { name: 'col_top_beam', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(benchGrp, { name: 'col_swing_bench', type: 'box', parentNode: swingOff, layer: 'prop' });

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