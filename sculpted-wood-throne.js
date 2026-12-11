// Asset: sculpted_wood_throne | Pack: interior | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture (seating_lounge) | Rig: static_diorama | Pivot: bottom-center (+Z front)
// Features: Turned cabriole legs, recessed carved wainscoting, scrolled armrests, tufted velvet, optional crown canopy & footstool

export const meta = {
    id: 'sculpted_wood_throne',
    name: 'Sculpted Wood Throne',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.85, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating', 'royal_throne', 'interactive_sit'],
    sceneTags: ['throne', 'chair', 'wood', 'royal', 'carved', 'seating', 'furniture', 'interior', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'royal_walnut', options: ['royal_walnut', 'ebony_gold', 'ivory_oak'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        backHeight: { type: 'number', group: 'proportion', default: 1.55, min: 1.25, max: 1.85, step: 0.10 },
        hasCrownCanopy: { type: 'boolean', group: 'structure', default: true },
        hasFootstool: { type: 'boolean', group: 'structure', default: false },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Walnut Throne', values: { colorway: 'royal_walnut', accentColor: '', backHeight: 1.55, hasCrownCanopy: true, hasFootstool: false, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Lord Chair', values: { colorway: 'ivory_oak', accentColor: '', backHeight: 1.25, hasCrownCanopy: false, hasFootstool: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Sovereign Dais', values: { colorway: 'ebony_gold', accentColor: '', backHeight: 1.85, hasCrownCanopy: true, hasFootstool: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Candlelit Council', values: { colorway: 'royal_walnut', accentColor: '#FF9E2C', backHeight: 1.65, hasCrownCanopy: true, hasFootstool: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Ivory Hall Seat', values: { colorway: 'ivory_oak', accentColor: '#2F6FD6', backHeight: 1.45, hasCrownCanopy: false, hasFootstool: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['royal_banquet_table', 'carved_wooden_lectern', 'velvet_coronation_footstool', 'gilded_candelabra_stand'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, makeSubdividedSheet, makeFaceted,
        makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        drawCivilizationMotif, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['royal_walnut', 'ebony_gold', 'ivory_oak'], 'royal_walnut');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const backHeight = clamp(options.backHeight, 1.25, 1.85, 1.55);
    const hasCrownCanopy = options.hasCrownCanopy !== undefined ? Boolean(options.hasCrownCanopy) : true;
    const hasFootstool = options.hasFootstool !== undefined ? Boolean(options.hasFootstool) : false;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, backHeight, hasCrownCanopy, hasFootstool, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        royal_walnut: { wood: '#7C4D2B', woodDark: '#523018', velvet: '#9E2334', gold: '#D4A24C', glow: '#FF9E2C' },
        ebony_gold: { wood: '#352A24', woodDark: '#211915', velvet: '#243C7A', gold: '#E0B454', glow: '#00E5FF' },
        ivory_oak: { wood: '#C8A77E', woodDark: '#9A7850', velvet: '#2E6B4E', gold: '#C99A44', glow: '#FFD25A' }
    };
    const pal = PALETTES[colorway] || PALETTES.royal_walnut;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        seatW: 0.72 * S,
        seatD: 0.62 * S,
        seatH: 0.46 * S,
        frameH: 0.375 * S,
        apronH: 0.135 * S,
        legH: 0.36 * S,
        stretcherY: 0.115 * S,
        frontLegX: 0.315 * S,
        frontLegZ: 0.255 * S,
        rearLegZ: -0.255 * S,
        armH: 0.71 * S,
        armW: 0.088 * S,
        armZFront: 0.275 * S,
        totalH: backHeight * S,
        stileX: 0.335 * S,
        backZ: -0.265 * S,
        backPanelW: 0.57 * S,
        backPanelD: 0.056 * S,
        cushionH: 0.095 * S,
        stoolW: 0.48 * S,
        stoolD: 0.32 * S,
        stoolH: 0.21 * S,
        stoolZ: 0.56 * S,
        smooth: roleProfile.smoothness || 2.35
    });

    const matWood = makeMat('mat_throne_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03, microTexture: true, microKind: 'wood', aoMode: 'warm'
    });
    const matWoodDark = makeMat('mat_throne_wood_dark', 'wood_natural', {
        color: pal.woodDark, roughness: 0.78, metalness: 0.02, microTexture: true, microKind: 'wood', aoMode: 'warm'
    });
    const matVelvet = makeMat('mat_throne_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.88, metalness: 0.01, microTexture: true, microKind: 'cloth_fold', aoMode: 'warm'
    });
    const matGold = makeMat('mat_throne_gold', 'metal_hardware', {
        color: pal.gold, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, aoMode: 'warm'
    });
    const matGlow = makeMat('mat_throne_glow', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const decalCrestMat = makeCanvasDecal('decal_throne_crest', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', {
            bgColor: pal.velvet, primaryColor: pal.gold, accentColor: '#FFF6E5'
        });
        ctx.strokeStyle = pal.gold;
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
        ctx.stroke();
    }, { size: 256, clipCircle: true, roughness: 0.34, metalness: 0.42 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_walnut;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_throne_wood) matByName.mat_throne_wood.color.set(p.wood);
        if (matByName.mat_throne_wood_dark) matByName.mat_throne_wood_dark.color.set(p.woodDark);
        if (matByName.mat_throne_velvet) matByName.mat_throne_velvet.color.set(p.velvet);
        if (matByName.mat_throne_gold) matByName.mat_throne_gold.color.set(p.gold);
        if (matByName.mat_throne_glow) {
            matByName.mat_throne_glow.color.set(g);
            setDayEmissive(matByName.mat_throne_glow, g, 0.22);
            setNightEmissive(matByName.mat_throne_glow, g, 1.55);
        }
    });

    const seatColliderNodes = [];
    const backColliderNodes = [];

    // 1. Turned Sculpted Legs, Brass Sabots & Continuous H-Stretcher Frame
    const legGeo = makeLatheProfile([
        [0, 0], [0.036 * S, 0], [0.044 * S, 0.028 * S], [0.030 * S, 0.058 * S],
        [0.025 * S, 0.088 * S], [0.042 * S, 0.145 * S], [0.045 * S, 0.205 * S],
        [0.032 * S, 0.265 * S], [0.044 * S, 0.305 * S], [0.046 * S, L.legH], [0, L.legH]
    ], 14);
    const sabotGeo = makeLatheProfile([
        [0, 0], [0.038 * S, 0], [0.046 * S, 0.030 * S], [0.033 * S, 0.062 * S], [0, 0.062 * S]
    ], 12);

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const lx = sx * L.frontLegX;
            const lz = sz > 0 ? L.frontLegZ : L.rearLegZ;
            const leg = markNamedPart(makeMesh(`throne_leg_${tag}`, legGeo, matWood));
            leg.position.set(lx, 0, lz);
            const sabot = makeMesh(`throne_sabot_${tag}`, sabotGeo, matGold);
            sabot.position.set(lx, 0, lz);
            animGroup.add(leg, sabot);
            seatColliderNodes.push(leg);
        }
        makeStrutBetween(
            `throne_stretcher_${sx > 0 ? 'l' : 'r'}`,
            [sx * L.frontLegX, L.stretcherY, L.rearLegZ],
            [sx * L.frontLegX, L.stretcherY, L.frontLegZ],
            0.020 * S, matWoodDark, { parent: animGroup, embed: 0.020 * S, radialSeg: 8 }
        );
    }
    legGeo.dispose();
    sabotGeo.dispose();

    makeStrutBetween(
        'throne_stretcher_rear',
        [-L.frontLegX, L.stretcherY, L.rearLegZ],
        [L.frontLegX, L.stretcherY, L.rearLegZ],
        0.020 * S, matWoodDark, { parent: animGroup, embed: 0.020 * S, radialSeg: 8 }
    );
    makeStrutBetween(
        'throne_stretcher_center',
        [-L.frontLegX, L.stretcherY + 0.008 * S, 0],
        [L.frontLegX, L.stretcherY + 0.008 * S, 0],
        0.022 * S, matWood, { parent: animGroup, embed: 0.020 * S, radialSeg: 8 }
    );
    const bossGeo = makeLatheProfile([
        [0, 0], [0.036 * S, 0.008 * S], [0.044 * S, 0.026 * S],
        [0.026 * S, 0.052 * S], [0.012 * S, 0.074 * S], [0, 0.082 * S]
    ], 12);
    const stretcherBoss = makeMesh('throne_stretcher_boss', bossGeo, matGold);
    stretcherBoss.position.set(0, L.stretcherY + 0.014 * S, 0);
    animGroup.add(stretcherBoss);
    bossGeo.dispose();

    // 2. Sculpted Seat Base, Carved Apron Panels & Scalloped Front Valance
    const apronY = L.frameH - L.apronH * 0.5;
    const seatBase = markNamedPart(makeMesh(
        'throne_seat_frame',
        bakeConvexEdgeHighlight(makeRoundedBox(L.seatW, L.apronH, L.seatD, 0.020 * S, 2, L.smooth)),
        matWood
    ));
    seatBase.position.set(0, apronY, 0);
    animGroup.add(seatBase);
    seatColliderNodes.push(seatBase);

    const apronFront = markNamedPart(makeMesh(
        'throne_apron_front',
        makeRecessedPanel(L.seatW - 0.14 * S, L.apronH - 0.022 * S, 0.032 * S, 0.022 * S, 0.014 * S, 0.005 * S, { face: '+z' }),
        matWoodDark
    ));
    apronFront.position.set(0, apronY, L.seatD * 0.5 + 0.004 * S);
    const apronRear = makeMesh(
        'throne_apron_rear',
        makeRecessedPanel(L.seatW - 0.14 * S, L.apronH - 0.022 * S, 0.032 * S, 0.022 * S, 0.014 * S, 0.005 * S, { face: '-z' }),
        matWoodDark
    );
    apronRear.position.set(0, apronY, -L.seatD * 0.5 - 0.004 * S);
    animGroup.add(apronFront, apronRear);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sideApron = makeMesh(
            `throne_apron_side_${tag}`,
            makeRecessedPanel(0.030 * S, L.apronH - 0.022 * S, L.seatD - 0.14 * S, 0.022 * S, 0.014 * S, 0.005 * S, { face: sgn > 0 ? '+x' : '-x' }),
            matWoodDark
        );
        sideApron.position.set(sgn * (L.seatW * 0.5 + 0.004 * S), apronY, 0);
        animGroup.add(sideApron);
    }

    const valancePts = [
        [-L.seatW * 0.38, 0.012 * S],
        [-L.seatW * 0.36, -0.026 * S],
        [-L.seatW * 0.22, -0.016 * S],
        [-L.seatW * 0.11, -0.046 * S],
        [0, -0.056 * S],
        [L.seatW * 0.11, -0.046 * S],
        [L.seatW * 0.22, -0.016 * S],
        [L.seatW * 0.36, -0.026 * S],
        [L.seatW * 0.38, 0.012 * S]
    ];
    const valanceMesh = markNamedPart(makeMesh(
        'throne_apron_valance',
        bakeConvexEdgeHighlight(makeBeveledExtrude(valancePts, 0.022 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.010 * S })),
        matWood
    ));
    valanceMesh.position.set(0, apronY - L.apronH * 0.5 + 0.004 * S, L.seatD * 0.5 + 0.006 * S);
    animGroup.add(valanceMesh);

    const studGeo = new THREE.SphereGeometry(0.016 * S, 8, 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const stud = makeMesh(`throne_corner_rosette_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, studGeo, matGold);
            stud.position.set(sx * (L.seatW * 0.5 - 0.045 * S), apronY, sz * (L.seatD * 0.5 + 0.010 * S));
            stud.scale.set(1, 1, 0.55);
            animGroup.add(stud);
        }
    }
    const apronCenterMedallion = makeMesh('throne_apron_gold_boss', studGeo, matGold);
    apronCenterMedallion.position.set(0, apronY - 0.008 * S, L.seatD * 0.5 + 0.020 * S);
    apronCenterMedallion.scale.set(1.6, 1.3, 0.55);
    animGroup.add(apronCenterMedallion);

    // 3. Plump Tufted Velvet Seat Cushion & Gold Piping
    const cushW = L.seatW - 0.095 * S;
    const cushD = L.seatD - 0.11 * S;
    const seatCushion = markNamedPart(makeMesh(
        'throne_seat_cushion',
        makeRoundedBox(cushW, L.cushionH, cushD, 0.040 * S, 3, 2.15),
        matVelvet
    ));
    seatCushion.position.set(0, L.seatH - L.cushionH * 0.5, 0.020 * S);
    animGroup.add(seatCushion);
    seatColliderNodes.push(seatCushion);

    const pipW = cushW * 0.49;
    const pipD = cushD * 0.49;
    const pipY = L.seatH - L.cushionH + 0.016 * S;
    const pipZ = 0.020 * S;
    const pipingPts = [
        [-pipW, pipY, pipZ - pipD], [pipW, pipY, pipZ - pipD],
        [pipW, pipY, pipZ + pipD], [-pipW, pipY, pipZ + pipD]
    ];
    const seatPiping = makeMesh(
        'throne_seat_piping',
        makeTaperedTube(pipingPts, 0.0085 * S, 24, 6, { closed: true }),
        matGold
    );
    animGroup.add(seatPiping);

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tuft = makeMesh(`throne_seat_tuft_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, studGeo, matGold);
            tuft.position.set(sx * cushW * 0.24, L.seatH - 0.003 * S, 0.020 * S + sz * cushD * 0.22);
            tuft.scale.set(0.75, 0.42, 0.75);
            animGroup.add(tuft);
        }
    }

    // 4. Sculpted Scroll Armrests, Baluster Posts, Spindles & Velvet Elbow Pads
    const armProfile = [
        [-L.armZFront + 0.02 * S, 0.008 * S],
        [L.armZFront - 0.015 * S, 0.002 * S],
        [L.armZFront + 0.042 * S, -0.022 * S],
        [L.armZFront + 0.048 * S, -0.068 * S],
        [L.armZFront + 0.005 * S, -0.078 * S],
        [L.armZFront - 0.032 * S, -0.052 * S],
        [-L.armZFront + 0.02 * S, -0.042 * S]
    ];
    const armGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(armProfile, L.armW, 0.014 * S, { axis: 'x', cornerRadius: 0.014 * S }));
    const armPostH = L.armH - L.frameH - 0.030 * S;
    const armPostGeo = makeLatheProfile([
        [0, 0], [0.036 * S, 0], [0.040 * S, 0.028 * S], [0.024 * S, 0.068 * S],
        [0.038 * S, armPostH * 0.50], [0.023 * S, armPostH * 0.80],
        [0.034 * S, armPostH], [0, armPostH]
    ], 12);
    const armFinialGeo = makeLatheProfile([
        [0, 0], [0.026 * S, 0.006 * S], [0.034 * S, 0.024 * S], [0.020 * S, 0.044 * S], [0, 0.048 * S]
    ], 10);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const ax = sgn * (L.seatW * 0.5 - L.armW * 0.35);

        const armMesh = markNamedPart(makeMesh(`throne_armrest_${tag}`, armGeo, matWood));
        armMesh.position.set(ax, L.armH, 0.010 * S);
        animGroup.add(armMesh);
        seatColliderNodes.push(armMesh);

        const armPad = makeMesh(
            `throne_arm_pad_${tag}`,
            makeRoundedBox(L.armW * 0.78, 0.026 * S, L.seatD * 0.52, 0.012 * S, 2, 2.2),
            matVelvet
        );
        armPad.position.set(ax, L.armH + 0.015 * S, -0.015 * S);
        animGroup.add(armPad);

        const armPost = markNamedPart(makeMesh(`throne_arm_post_${tag}`, armPostGeo, matWood));
        armPost.position.set(ax, L.frameH - 0.015 * S, L.armZFront - 0.025 * S);
        animGroup.add(armPost);

        const armCap = makeMesh(`throne_arm_finial_${tag}`, armFinialGeo, matGold);
        armCap.rotation.x = Math.PI * 0.5;
        armCap.position.set(ax, L.armH - 0.036 * S, L.armZFront + 0.042 * S);
        animGroup.add(armCap);

        const sideRail = makeMesh(
            `throne_arm_under_rail_${tag}`,
            makeRoundedBox(0.036 * S, 0.032 * S, L.seatD - 0.14 * S, 0.008 * S, 1, 2.5),
            matWoodDark
        );
        sideRail.position.set(ax, L.frameH + 0.035 * S, -0.01 * S);
        animGroup.add(sideRail);

        for (let k = 0; k < 2; k++) {
            const sz = -0.10 * S + k * 0.17 * S;
            makeStrutBetween(
                `throne_arm_spindle_${tag}_${k + 1}`,
                [ax, L.frameH + 0.032 * S, sz],
                [ax, L.armH - 0.034 * S, sz],
                [0.013 * S, 0.015 * S], matWoodDark, { parent: animGroup, embed: 0.015 * S, radialSeg: 8 }
            );
        }
    }
    armGeo.dispose();
    armPostGeo.dispose();
    armFinialGeo.dispose();

    // 5. Asymmetric Hero Accent: Velvet Royal Sash Draped Over Right Armrest (-X)
    const drapeGeo = makeSubdividedSheet(0.18 * S, 0.24 * S, 0.014 * S, {
        segX: 8, segY: 10, topWidthRatio: 0.92, bottomWidthRatio: 1.08,
        curveZ: 0.025 * S, wrapCurvX: 1.2, pleatAmp: 0.007 * S, pleatCount: 3, centered: false
    });
    const drapeMesh = markNamedPart(makeMesh('throne_arm_drape_r', drapeGeo, matVelvet));
    drapeMesh.rotation.set(0, -Math.PI * 0.5, 0.10);
    drapeMesh.position.set(-(L.seatW * 0.5 + 0.018 * S), L.armH + 0.012 * S, 0.04 * S);
    const drapeFringe = makeMesh(
        'throne_arm_drape_fringe',
        makeRoundedBox(0.016 * S, 0.022 * S, 0.19 * S, 0.005 * S, 1, 2.5),
        matGold
    );
    drapeFringe.position.set(-(L.seatW * 0.5 + 0.044 * S), L.armH - 0.228 * S, 0.04 * S);
    animGroup.add(drapeMesh, drapeFringe);

    // 6. High Sculpted Backrest Stiles, Turned Finials, Carved Panel & Rear Wainscoting
    const stileStartY = L.frameH - 0.04 * S;
    const stileTopY = L.totalH - (hasCrownCanopy ? 0.22 * S : 0.14 * S);
    const stileH = Math.max(0.55 * S, stileTopY - stileStartY);

    const stileGeo = makeLatheProfile([
        [0, 0], [0.046 * S, 0], [0.048 * S, 0.06 * S], [0.038 * S, 0.10 * S],
        [0.040 * S, stileH * 0.45], [0.046 * S, stileH * 0.48], [0.036 * S, stileH * 0.52],
        [0.036 * S, stileH - 0.08 * S], [0.048 * S, stileH - 0.03 * S], [0.044 * S, stileH], [0, stileH]
    ], 14);
    const finialGeo = makeLatheProfile([
        [0, 0], [0.036 * S, 0], [0.040 * S, 0.018 * S], [0.022 * S, 0.042 * S],
        [0.044 * S, 0.088 * S], [0.032 * S, 0.125 * S], [0.014 * S, 0.152 * S], [0, 0.165 * S]
    ], 14);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sx = sgn * L.stileX;
        const stile = markNamedPart(makeMesh(`throne_back_stile_${tag}`, stileGeo, matWood));
        stile.position.set(sx, stileStartY, L.backZ);
        const finial = markNamedPart(makeMesh(`throne_stile_finial_${tag}`, finialGeo, matGold));
        finial.position.set(sx, stileTopY - 0.008 * S, L.backZ);
        animGroup.add(stile, finial);
        backColliderNodes.push(stile);
    }
    stileGeo.dispose();
    finialGeo.dispose();

    const backPanelH = stileH - 0.06 * S;
    const backPanelY = stileStartY + backPanelH * 0.5 + 0.02 * S;
    const backPanel = markNamedPart(makeMesh(
        'throne_back_panel',
        makeRecessedPanel(L.backPanelW, backPanelH, L.backPanelD, 0.048 * S, 0.020 * S, 0.008 * S, { face: '+z' }),
        matWood
    ));
    backPanel.position.set(0, backPanelY, L.backZ);
    animGroup.add(backPanel);
    backColliderNodes.push(backPanel);

    // Backrest Tufted Velvet Cushion
    const backPadW = L.backPanelW - 0.11 * S;
    const backPadH = backPanelH - 0.12 * S;
    const backCushion = markNamedPart(makeMesh(
        'throne_back_cushion',
        makeRoundedBox(backPadW, backPadH, 0.056 * S, 0.026 * S, 3, 2.2),
        matVelvet
    ));
    backCushion.position.set(0, backPanelY, L.backZ + 0.024 * S);
    animGroup.add(backCushion);

    const tuftRows = 3;
    for (let r = 0; r < tuftRows; r++) {
        const ty = backPanelY - backPadH * 0.28 + r * (backPadH * 0.28);
        for (const sx of [-1, 1]) {
            const bTuft = makeMesh(`throne_back_tuft_${r}_${sx > 0 ? 'l' : 'r'}`, studGeo, matGold);
            bTuft.position.set(sx * backPadW * 0.24, ty, L.backZ + 0.050 * S);
            bTuft.scale.set(0.68, 0.68, 0.42);
            animGroup.add(bTuft);
        }
    }

    // Back-3/4 Polish: Rear Carved Wainscoting, Cross Braces & Heraldic Medallion
    const rearWainscot = markNamedPart(makeMesh(
        'throne_back_rear_wainscot',
        makeRecessedPanel(L.backPanelW - 0.05 * S, backPanelH - 0.06 * S, 0.024 * S, 0.036 * S, 0.012 * S, 0.005 * S, { face: '-z' }),
        matWoodDark
    ));
    rearWainscot.position.set(0, backPanelY, L.backZ - L.backPanelD * 0.5 - 0.006 * S);
    animGroup.add(rearWainscot);

    const rearCrestFrame = makeMesh(
        'throne_back_rear_crest',
        makeLatheProfile([[0, 0], [0.095 * S, 0], [0.105 * S, 0.012 * S], [0.095 * S, 0.022 * S], [0, 0.022 * S]], 16),
        matGold
    );
    rearCrestFrame.rotation.x = -Math.PI * 0.5;
    rearCrestFrame.position.set(0, backPanelY + backPanelH * 0.14, L.backZ - L.backPanelD * 0.5 - 0.014 * S);
    animGroup.add(rearCrestFrame);
    mountSurfaceDecal('throne_rear_heraldry_decal', rearCrestFrame, decalCrestMat, [0.16 * S, 0.16 * S], {
        face: '-z', shape: 'circle', surfaceOffset: 0.005 * S
    });

    // 7. Sculpted Arch Crest Rail + Structure Knob: hasCrownCanopy
    if (hasCrownCanopy) {
        const crownW = L.backPanelW + 0.14 * S;
        const crownH = 0.24 * S;
        const crownPts = [
            [-crownW * 0.48, -0.02 * S],
            [-crownW * 0.44, crownH * 0.36],
            [-crownW * 0.28, crownH * 0.55],
            [-crownW * 0.16, crownH * 0.88],
            [0, crownH],
            [crownW * 0.16, crownH * 0.88],
            [crownW * 0.28, crownH * 0.55],
            [crownW * 0.44, crownH * 0.36],
            [crownW * 0.48, -0.02 * S]
        ];
        const crownPediment = markNamedPart(makeMesh(
            'throne_crown_pediment',
            bakeConvexEdgeHighlight(makeBeveledExtrude(crownPts, 0.064 * S, 0.014 * S, { axis: 'z', cornerRadius: 0.018 * S })),
            matWood
        ));
        crownPediment.position.set(0, stileTopY - 0.02 * S, L.backZ);
        animGroup.add(crownPediment);
        backColliderNodes.push(crownPediment);

        const medallionHost = markNamedPart(makeMesh(
            'throne_crest_medallion',
            makeLatheProfile([[0, 0], [0.088 * S, 0], [0.098 * S, 0.014 * S], [0.086 * S, 0.026 * S], [0, 0.026 * S]], 16),
            matGold
        ));
        medallionHost.rotation.x = Math.PI * 0.5;
        medallionHost.position.set(0, stileTopY + crownH * 0.36, L.backZ + 0.032 * S);
        animGroup.add(medallionHost);
        mountSurfaceDecal('throne_front_heraldry_decal', medallionHost, decalCrestMat, [0.15 * S, 0.15 * S], {
            face: '+z', shape: 'circle', surfaceOffset: 0.005 * S
        });

        const spireGeo = makeLatheProfile([
            [0, 0], [0.036 * S, 0], [0.044 * S, 0.022 * S],
            [0.022 * S, 0.058 * S], [0.030 * S, 0.082 * S], [0.012 * S, 0.115 * S], [0, 0.130 * S]
        ], 12);
        const crownSpire = makeMesh('throne_crown_spire', spireGeo, matGold);
        crownSpire.position.set(0, stileTopY + crownH - 0.028 * S, L.backZ);
        animGroup.add(crownSpire);
        spireGeo.dispose();

        const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0)));
        const crestGem = markNamedPart(makeMesh('throne_crest_gem', gemGeo, matGlow, false));
        crestGem.scale.set(0.85, 1.25, 0.65);
        crestGem.position.set(0, stileTopY + crownH * 0.72, L.backZ + 0.036 * S);
        animGroup.add(crestGem);

        const sconceCupGeo = makeLatheProfile([
            [0, 0], [0.016 * S, 0], [0.036 * S, 0.026 * S], [0.042 * S, 0.046 * S], [0, 0.046 * S]
        ], 10);
        const orbGeo = new THREE.SphereGeometry(0.026 * S, 10, 8);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const sx = sgn * (L.stileX + 0.085 * S);
            const sy = stileTopY - 0.14 * S;
            makeStrutBetween(
                `throne_sconce_arm_${tag}`,
                [sgn * L.stileX, sy - 0.02 * S, L.backZ],
                [sx, sy, L.backZ + 0.045 * S],
                0.011 * S, matGold, { parent: animGroup, embed: 0.014 * S, radialSeg: 8 }
            );
            const cup = makeMesh(`throne_sconce_cup_${tag}`, sconceCupGeo, matGold);
            cup.position.set(sx, sy - 0.012 * S, L.backZ + 0.045 * S);
            const orb = makeMesh(`throne_sconce_orb_${tag}`, orbGeo, matGlow, false);
            orb.position.set(sx, sy + 0.042 * S, L.backZ + 0.045 * S);
            animGroup.add(cup, orb);
        }
        sconceCupGeo.dispose();
        orbGeo.dispose();
    } else {
        const capPts = [
            [-L.backPanelW * 0.52, -0.015 * S],
            [-L.backPanelW * 0.42, 0.065 * S],
            [0, 0.115 * S],
            [L.backPanelW * 0.42, 0.065 * S],
            [L.backPanelW * 0.52, -0.015 * S]
        ];
        const simpleCap = markNamedPart(makeMesh(
            'throne_crest_rail_cap',
            bakeConvexEdgeHighlight(makeBeveledExtrude(capPts, 0.060 * S, 0.012 * S, { axis: 'z', cornerRadius: 0.016 * S })),
            matWood
        ));
        simpleCap.position.set(0, stileTopY - 0.02 * S, L.backZ);
        const crestInlay = makeMesh(
            'throne_crest_gold_inlay',
            makeRoundedBox(L.backPanelW * 0.46, 0.022 * S, 0.016 * S, 0.005 * S, 1, 2.6),
            matGold
        );
        crestInlay.position.set(0, stileTopY + 0.032 * S, L.backZ + 0.032 * S);
        animGroup.add(simpleCap, crestInlay);
        backColliderNodes.push(simpleCap);
    }

    // 8. Structure Knob: hasFootstool (Carved Matching Royal Footstool)
    if (hasFootstool) {
        const stoolNodes = [];
        const sFrameH = 0.068 * S;
        const sLegH = L.stoolH - 0.065 * S - sFrameH * 0.4;
        const sFrame = markNamedPart(makeMesh(
            'throne_footstool_frame',
            bakeConvexEdgeHighlight(makeRoundedBox(L.stoolW, sFrameH, L.stoolD, 0.014 * S, 2, L.smooth)),
            matWood
        ));
        sFrame.position.set(0, sLegH + sFrameH * 0.35, L.stoolZ);
        const sCush = markNamedPart(makeMesh(
            'throne_footstool_cushion',
            makeRoundedBox(L.stoolW - 0.04 * S, 0.068 * S, L.stoolD - 0.04 * S, 0.026 * S, 3, 2.15),
            matVelvet
        ));
        sCush.position.set(0, L.stoolH - 0.034 * S, L.stoolZ);
        animGroup.add(sFrame, sCush);
        stoolNodes.push(sFrame, sCush);

        const sLegGeo = makeLatheProfile([
            [0, 0], [0.024 * S, 0], [0.032 * S, 0.032 * S],
            [0.022 * S, sLegH * 0.65], [0.030 * S, sLegH + 0.018 * S], [0, sLegH + 0.018 * S]
        ], 10);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const sLeg = makeMesh(`throne_footstool_leg_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, sLegGeo, matWoodDark);
                sLeg.position.set(sx * (L.stoolW * 0.5 - 0.055 * S), 0, L.stoolZ + sz * (L.stoolD * 0.5 - 0.052 * S));
                const tassel = makeMesh(`throne_footstool_tassel_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, studGeo, matGold);
                tassel.position.set(sx * (L.stoolW * 0.5 - 0.032 * S), L.stoolH - 0.056 * S, L.stoolZ + sz * (L.stoolD * 0.5 - 0.030 * S));
                tassel.scale.set(0.85, 1.35, 0.85);
                animGroup.add(sLeg, tassel);
                stoolNodes.push(sLeg);
            }
        }
        sLegGeo.dispose();
        addAutoCollider(stoolNodes, { name: 'col_throne_footstool', type: 'box', parentNode: animGroup, layer: 'prop' });
    }
    studGeo.dispose();

    // 9. Sockets & Analytical Colliders
    addSocket('seat_point', animGroup, [0, L.seatH, 0.025 * S], [0, 0, 0], {
        accepts: ['character_rider', 'character_driver', 'prop_small']
    });
    addSocket('top_stack', animGroup, [0, L.totalH, L.backZ], [0, 0, 0], {
        accepts: ['prop_small']
    });

    addAutoCollider(seatColliderNodes, { name: 'col_throne_seat', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(backColliderNodes, { name: 'col_throne_back', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}