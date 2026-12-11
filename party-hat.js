// Asset: party_hat | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Archetype: wearable_accessory (hat) | Rig: handheld_showcase | Pivot: attach-point

export const meta = {
    id: 'party_hat',
    name: 'Festive Party Hat',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'handheld_showcase',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'socket',
        clearanceRadius: 0.24,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y',
        hairOcclusion: 'none'
    },
    affordances: ['equippable_head', 'festive_celebration'],
    sceneTags: ['hat', 'party_hat', 'wearable', 'festive', 'celebration', 'chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'confetti_pop', options: ['confetti_pop', 'royal_star', 'neon_rave'] },
        fitClearance: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.2, step: 0.05 },
        coneHeightRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.1 },
        openAmount: { type: 'number', group: 'state', default: 0.15, min: 0.0, max: 1.0, step: 0.15 },
        hasRibbons: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Confetti Pop Hero',
            values: { colorway: 'confetti_pop', fitClearance: 1.0, coneHeightRatio: 1.0, openAmount: 0.15, hasRibbons: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Mini Party Cone',
            values: { colorway: 'confetti_pop', fitClearance: 0.95, coneHeightRatio: 0.75, openAmount: 0.0, hasRibbons: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Royal Spire',
            values: { colorway: 'royal_star', fitClearance: 1.15, coneHeightRatio: 1.35, openAmount: 0.3, hasRibbons: true, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Neon Rave Night',
            values: { colorway: 'neon_rave', fitClearance: 1.05, coneHeightRatio: 1.15, openAmount: 0.6, hasRibbons: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Sleek Royal Cone',
            values: { colorway: 'royal_star', fitClearance: 1.0, coneHeightRatio: 1.25, openAmount: 0.45, hasRibbons: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['birthday_cake_prop', 'confetti_cannon', 'balloon_bouquet', 'festive_crown'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, lodSeg, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeLatheProfile, makeSmoothBlob, makeBeveledExtrude, makeTaperedTube, makeFaceted,
        wrapRibbonOnSurface, makeCanvasDecal, mountSurfaceDecal, makeSkinnedTube,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['confetti_pop', 'royal_star', 'neon_rave'], 'confetti_pop');
    const fitClearance = clamp(options.fitClearance, 0.9, 1.2, 1.0);
    const coneHeightRatio = clamp(options.coneHeightRatio, 0.75, 1.35, 1.0);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.15);
    const hasRibbons = options.hasRibbons !== undefined ? Boolean(options.hasRibbons) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.25, 1.0);

    setAppliedOptions({ colorway, fitClearance, coneHeightRatio, openAmount, hasRibbons, nightMode, scale: S });

    const PALETTES = {
        confetti_pop: {
            cone: '#E0435B',
            ruffle: '#FFF6E5',
            ribbon: '#2F6FD6',
            hardware: '#D4A24C',
            liner: '#3B2332',
            star: '#FF9E2C',
            badgeBg: '#2F6FD6',
            badgeFg: '#FFF6E5'
        },
        royal_star: {
            cone: '#2F6FD6',
            ruffle: '#EEF5FB',
            ribbon: '#E5B24A',
            hardware: '#B8C4D0',
            liner: '#1E2C47',
            star: '#00E5FF',
            badgeBg: '#1E3C72',
            badgeFg: '#FFE082'
        },
        neon_rave: {
            cone: '#3B2854',
            ruffle: '#4CE0B3',
            ribbon: '#FF3B6B',
            hardware: '#D4A24C',
            liner: '#1A1326',
            star: '#00E5FF',
            badgeBg: '#221436',
            badgeFg: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.confetti_pop;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('hat', {
        headH: 0.42,
        fitClearance,
        buildWidth: roleProfile.hostBuildWidth,
        hairVolume: 1.0
    });

    const rInnerBase = Math.max(0.118, clr.innerRx || 0.128, clr.innerRz || 0.128);
    const wallT = 0.012 * S;
    const L = strictLayout({
        S,
        rInner: rInnerBase * S,
        rOuter: rInnerBase * S + wallT,
        rApex: 0.022 * S,
        wallT,
        coneH: 0.34 * S * coneHeightRatio,
        rimH: 0.032 * S,
        rRuffle: 0.024 * S,
        rPom: 0.044 * S,
        rBadge: 0.042 * S,
        tiltZ: -openAmount * 0.24,
        tiltX: openAmount * 0.08
    });

    const matCone = makeMat('mat_cone_primary', 'primary_surface', {
        color: pal.cone, roughness: 0.46, metalness: 0.04, microKind: 'cloth_fold'
    });
    const matRuffle = makeMat('mat_ruffle_trim', 'cloth_accent', {
        color: pal.ruffle, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matRibbon = makeMat('mat_ribbon_stripe', 'secondary_trim', {
        color: pal.ribbon, roughness: 0.34, metalness: 0.16
    });
    const matHardware = makeMat('mat_brass_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matLiner = makeMat('mat_inner_liner', 'cloth_accent', {
        color: pal.liner, roughness: 0.90, metalness: 0.02
    });
    const matStar = makeMat('mat_star_emissive', 'emissive_core', {
        color: pal.star,
        roughness: 0.12,
        metalness: 0.10,
        emissive: pal.star,
        emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: pal.star,
        dayEmissiveIntensity: 0.25,
        nightEmissive: pal.star,
        nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matBadgeDecal = makeCanvasDecal('mat_badge_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.48;
        ctx.fillStyle = pal.badgeBg;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = pal.hardware;
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.88, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = pal.star;
        ctx.beginPath();
        for (let i = 0; i < 10; i++) {
            const ang = -Math.PI * 0.5 + (i * Math.PI) / 5;
            const rad = i % 2 === 0 ? r * 0.44 : r * 0.20;
            const px = cx + Math.cos(ang) * rad;
            const py = cy - r * 0.14 + Math.sin(ang) * rad;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = pal.badgeFg;
        ctx.font = `bold ${Math.round(w * 0.17)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('PARTY!', cx, cy + r * 0.42, w * 0.72);
    }, {
        size: 512,
        clipCircle: true,
        roughness: 0.36,
        metalness: 0.06,
        dayEmissive: pal.star,
        dayEmissiveIntensity: 0.06,
        nightEmissive: pal.star,
        nightEmissiveIntensity: 0.55
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.confetti_pop;
        if (matByName.mat_cone_primary) matByName.mat_cone_primary.color.set(p.cone);
        if (matByName.mat_ruffle_trim) matByName.mat_ruffle_trim.color.set(p.ruffle);
        if (matByName.mat_ribbon_stripe) matByName.mat_ribbon_stripe.color.set(p.ribbon);
        if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.hardware);
        if (matByName.mat_inner_liner) matByName.mat_inner_liner.color.set(p.liner);
        if (matByName.mat_star_emissive) {
            matByName.mat_star_emissive.color.set(p.star);
            setDayEmissive(matByName.mat_star_emissive, p.star, 0.25);
            setNightEmissive(matByName.mat_star_emissive, p.star, 1.45);
        }
        if (matByName.mat_badge_decal) {
            setDayEmissive(matByName.mat_badge_decal, p.star, 0.06);
            setNightEmissive(matByName.mat_badge_decal, p.star, 0.55);
        }
    });

    const evalConeRadiusAtY = (y) => {
        const t = Math.max(0, Math.min(1, y / L.coneH));
        const bulge = Math.sin(t * Math.PI) * 0.008 * S;
        return L.rOuter * (1 - t) + L.rApex * t + bulge;
    };

    const makeStarPoints2D = (rOut, rIn, spikes = 5) => {
        const pts = [];
        for (let i = 0; i < spikes * 2; i++) {
            const ang = (i * Math.PI) / spikes + Math.PI * 0.5;
            const rad = i % 2 === 0 ? rOut : rIn;
            pts.push([Math.cos(ang) * rad, Math.sin(ang) * rad]);
        }
        return pts;
    };

    const hatCrownPivot = markNamedPart(mountPivotAtLocal('hat_crown_pivot', animGroup, [0, 0, 0], {
        role: 'hat_tilt',
        kind: 'rigid_pivot',
        order: 'YXZ',
        axes: ['x', 'z'],
        limitsDeg: { x: [-15, 15], z: [-18, 18] }
    }));
    const hatHost = makeOffsetGroup(hatCrownPivot, 'hat_crown_offset', { rot: [L.tiltX, 0, L.tiltZ] });

    // Primary: watertight double-walled party cone with recessed inner cavity
    const conePts = [
        [0, L.coneH * 0.86],
        [L.rApex * 0.55, L.coneH * 0.80],
        [L.rInner * 0.52, L.coneH * 0.42],
        [L.rInner, L.rimH * 0.35],
        [L.rInner + L.wallT * 0.45, 0],
        [L.rOuter, L.rimH * 0.22],
        [evalConeRadiusAtY(L.coneH * 0.25), L.coneH * 0.25],
        [evalConeRadiusAtY(L.coneH * 0.55), L.coneH * 0.55],
        [evalConeRadiusAtY(L.coneH * 0.82), L.coneH * 0.82],
        [L.rApex, L.coneH],
        [0, L.coneH + 0.004 * S]
    ];
    const coneShell = markNamedPart(makeMesh('hat_cone_shell', makeLatheProfile(conePts, lodSeg(28, 16)), matCone));
    hatHost.add(coneShell);

    // Recessed inner dark liner cap
    const linerPts = [
        [0, L.coneH * 0.82],
        [L.rApex * 0.48, L.coneH * 0.76],
        [L.rInner * 0.94, L.rimH * 0.42],
        [L.rInner * 0.92, L.rimH * 0.32],
        [0, L.coneH * 0.74]
    ];
    hatHost.add(makeMesh('hat_inner_liner', makeLatheProfile(linerPts, lodSeg(20, 12)), matLiner, false));

    // Secondary: chunky rolled brim collar ring
    const collarPts = [
        [L.rOuter - 0.004 * S, L.rimH * 0.10],
        [L.rOuter + 0.014 * S, L.rimH * 0.16],
        [L.rOuter + 0.018 * S, L.rimH * 0.55],
        [L.rOuter + 0.012 * S, L.rimH * 0.95],
        [L.rOuter - 0.006 * S, L.rimH * 1.05]
    ];
    const brimCollar = markNamedPart(makeMesh('hat_brim_collar', makeLatheProfile(collarPts, lodSeg(28, 16)), matRibbon));
    hatHost.add(brimCollar);

    // 12 chunky scalloped vinyl ruffle puffs around the lower rim
    const ruffleCount = 12;
    for (let i = 0; i < ruffleCount; i++) {
        const ang = (i / ruffleCount) * Math.PI * 2;
        const rCenter = L.rOuter + 0.014 * S;
        const puffMat = i % 2 === 0 ? matRuffle : matRibbon;
        const puffGeo = makeSmoothBlob(L.rRuffle, {
            wSeg: lodSeg(12, 8), hSeg: lodSeg(10, 6), amp: 0.09, freq: 2.2,
            scaleX: 1.08, scaleY: 0.88, scaleZ: 1.05, seed: 100 + i * 7
        });
        const puff = makeMesh(`hat_rim_ruffle_${i}`, puffGeo, puffMat);
        puff.position.set(Math.sin(ang) * rCenter, L.rimH * 0.48, Math.cos(ang) * rCenter);
        puff.rotation.y = ang;
        hatHost.add(puff);
    }

    // Secondary: 3D spiral festive ribbon wrapping up the cone
    const spiralGeo = wrapRibbonOnSurface(
        (y) => evalConeRadiusAtY(y),
        L.rimH * 1.05,
        L.coneH * 0.90,
        { turns: 1.75, samples: lodSeg(48, 28), thickness: 0.010 * S, width: 0.022 * S, embed: 0.004 * S, startDeg: 25, profile: 'ribbon' }
    );
    const spiralRibbon = markNamedPart(makeMesh('hat_spiral_ribbon', spiralGeo, matRibbon));
    hatHost.add(spiralRibbon);

    // Front +Z medallion badge + circular 512px canvas decal
    const badgeY = L.coneH * 0.36;
    const badgeR = evalConeRadiusAtY(badgeY);
    const coneSlope = Math.atan2(L.rOuter - L.rApex, L.coneH);
    const badgeBezelGeo = makeLatheProfile([
        [0, -0.008 * S],
        [L.rBadge, -0.008 * S],
        [L.rBadge * 1.04, 0.004 * S],
        [L.rBadge * 0.96, 0.012 * S],
        [0, 0.012 * S]
    ], lodSeg(20, 12));
    badgeBezelGeo.rotateX(Math.PI * 0.5);
    const badgeMesh = markNamedPart(makeMesh('hat_front_badge', badgeBezelGeo, matHardware));
    badgeMesh.position.set(0, badgeY, badgeR - 0.002 * S);
    badgeMesh.rotation.x = -coneSlope;
    hatHost.add(badgeMesh);

    mountSurfaceDecal('hat_front_badge_decal', badgeMesh, matBadgeDecal, [L.rBadge * 1.72, L.rBadge * 1.72], {
        face: '+z',
        shape: 'circle',
        surfaceOffset: 0.0045 * S,
        conformToSurface: 'auto',
        parent: badgeMesh
    });

    // Tertiary: 6 scattered 3D confetti stars around all 4 views (front, sides, back)
    const starSpecs = [
        { yFrac: 0.62, deg: -32, sc: 1.0, glow: true },
        { yFrac: 0.54, deg: 58, sc: 0.9, glow: false },
        { yFrac: 0.34, deg: 122, sc: 1.05, glow: true },
        { yFrac: 0.68, deg: 175, sc: 1.1, glow: true },
        { yFrac: 0.44, deg: -135, sc: 0.95, glow: false },
        { yFrac: 0.74, deg: -92, sc: 0.85, glow: true }
    ];
    for (let i = 0; i < starSpecs.length; i++) {
        const sp = starSpecs[i];
        const yPos = L.coneH * sp.yFrac;
        const rad = evalConeRadiusAtY(yPos) - 0.003 * S;
        const ang = (sp.deg * Math.PI) / 180;
        const starPts = makeStarPoints2D(0.022 * S * sp.sc, 0.010 * S * sp.sc, 5);
        const starGeo = makeFaceted(makeBeveledExtrude(starPts, 0.012 * S, 0.003 * S, { axis: 'z', bevelSegments: 1 }));
        const starMesh = makeMesh(`hat_confetti_star_${i}`, starGeo, sp.glow ? matStar : matHardware);
        starMesh.position.set(Math.sin(ang) * rad, yPos, Math.cos(ang) * rad);
        starMesh.rotation.order = 'YXZ';
        starMesh.rotation.y = ang;
        starMesh.rotation.x = -coneSlope;
        starMesh.rotation.z = (rand() - 0.5) * 0.45;
        hatHost.add(starMesh);
    }

    // Asymmetric hero focal accent: tilted rosette ribbon bow on front-left rim (+38 deg)
    const bowAng = (38 * Math.PI) / 180;
    const bowR = L.rOuter + 0.020 * S;
    const bowGroup = makeOffsetGroup(hatHost, 'hat_bow_anchor', {
        pos: [Math.sin(bowAng) * bowR, L.rimH * 0.82, Math.cos(bowAng) * bowR],
        rot: [-coneSlope * 0.6, bowAng, -0.14]
    });
    const bowKnot = markNamedPart(makeMesh('hat_bow_knot', makeSmoothBlob(0.016 * S, { wSeg: 10, hSeg: 8, amp: 0.06, scaleX: 1.1, scaleY: 0.9, scaleZ: 0.85 }), matHardware));
    bowGroup.add(bowKnot);
    for (const [idx, sgn] of [-1, 1].entries()) {
        const loopPts = [
            [0, 0, 0],
            [sgn * 0.026 * S, 0.016 * S, 0.014 * S],
            [sgn * 0.044 * S, 0.004 * S, 0.008 * S],
            [sgn * 0.028 * S, -0.014 * S, 0.004 * S],
            [0, -0.004 * S, 0]
        ];
        const loopMesh = makeMesh(`hat_bow_loop_${idx === 0 ? 'r' : 'l'}`, makeTaperedTube(loopPts, [0.008 * S, 0.014 * S, 0.015 * S, 0.012 * S, 0.008 * S], 12, 8, { profile: 'ribbon', aspect: 1.8 }), matRibbon);
        bowGroup.add(loopMesh);

        const tailPts = [
            [sgn * 0.006 * S, -0.006 * S, 0.004 * S],
            [sgn * 0.022 * S, -0.032 * S, 0.012 * S],
            [sgn * 0.032 * S, -0.062 * S, 0.018 * S]
        ];
        const tailMesh = makeMesh(`hat_bow_tail_${idx === 0 ? 'r' : 'l'}`, makeTaperedTube(tailPts, [0.009 * S, 0.011 * S, 0.013 * S], 10, 6, { profile: 'ribbon', aspect: 2.0 }), matRibbon);
        bowGroup.add(tailMesh);
    }

    // Side brass grommets & tucked elastic chin-strap loop
    for (const [idx, sgn] of [-1, 1].entries()) {
        const gromGeo = makeLatheProfile([
            [0, -0.006 * S], [0.011 * S, -0.006 * S], [0.013 * S, 0.004 * S], [0.009 * S, 0.008 * S], [0, 0.008 * S]
        ], 10);
        gromGeo.rotateZ(sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5);
        const grom = makeMesh(`hat_strap_grommet_${idx === 0 ? 'r' : 'l'}`, gromGeo, matHardware);
        grom.position.set(sgn * (L.rOuter + 0.006 * S), L.rimH * 0.50, 0);
        hatHost.add(grom);
    }
    const strapPts = [
        [-L.rOuter * 0.98, L.rimH * 0.44, 0],
        [-L.rOuter * 0.92, -0.032 * S, 0.016 * S],
        [0, -0.056 * S, 0.026 * S],
        [L.rOuter * 0.92, -0.032 * S, 0.016 * S],
        [L.rOuter * 0.98, L.rimH * 0.44, 0]
    ];
    const chinStrap = markNamedPart(makeMesh('hat_chin_strap', makeTaperedTube(strapPts, 0.0055 * S, 18, 6, { profile: 'round' }), matRuffle));
    hatHost.add(chinStrap);

    // Apex brass ferrule + articulated crest_plume_pivot
    const ferruleGeo = makeLatheProfile([
        [0, -0.010 * S],
        [L.rApex * 1.18, -0.010 * S],
        [L.rApex * 1.32, 0.006 * S],
        [L.rApex * 1.10, 0.018 * S],
        [0, 0.018 * S]
    ], lodSeg(16, 10));
    const ferrule = markNamedPart(makeMesh('hat_apex_ferrule', ferruleGeo, matHardware));
    ferrule.position.set(0, L.coneH - 0.004 * S, 0);
    hatHost.add(ferrule);

    const crestPlumePivot = markNamedPart(mountPivotAtLocal('crest_plume_pivot', hatHost, [0, L.coneH + 0.008 * S, 0], {
        role: 'hat_plume',
        kind: 'rigid_pivot',
        order: 'YXZ',
        axes: ['x', 'z'],
        limitsDeg: { x: [-28, 28], z: [-28, 28] }
    }));
    const plumeHost = makeOffsetGroup(crestPlumePivot, 'crest_plume_offset', { rot: [openAmount * 0.14, 0, -openAmount * 0.18] });

    // Fluffy multi-tuft pom-pom topper
    const pomCore = markNamedPart(makeMesh('hat_pompom_core', makeSmoothBlob(L.rPom, {
        wSeg: lodSeg(16, 10), hSeg: lodSeg(12, 8), amp: 0.12, freq: 2.8, seed: 42
    }), matRuffle));
    pomCore.position.set(0, L.rPom * 0.72, 0);
    plumeHost.add(pomCore);

    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2 + 0.25;
        const tuft = makeMesh(`hat_pompom_tuft_${i}`, makeSmoothBlob(L.rPom * 0.56, {
            wSeg: 10, hSeg: 8, amp: 0.10, freq: 2.4, seed: 200 + i * 11
        }), i % 2 === 0 ? matRuffle : matRibbon);
        tuft.position.set(
            Math.sin(ang) * L.rPom * 0.62,
            L.rPom * (0.68 + (i % 2) * 0.22),
            Math.cos(ang) * L.rPom * 0.62
        );
        plumeHost.add(tuft);
    }

    if (hasRibbons) {
        // Spinning glowing celebration star topper (core_pivot)
        const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', plumeHost, [0, L.rPom * 1.62, 0], {
            role: 'energy_core',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const topStarPts = makeStarPoints2D(0.040 * S, 0.018 * S, 5);
        const topStarGeo = makeFaceted(makeBeveledExtrude(topStarPts, 0.014 * S, 0.004 * S, { axis: 'z', bevelSegments: 1 }));
        corePivot.add(markNamedPart(makeMesh('hat_top_star', topStarGeo, matStar, false)));

        const starPin = makeMesh('hat_top_star_pin', makeTaperedTube([[0, -L.rPom * 0.55, 0], [0, -0.012 * S, 0]], [0.007 * S, 0.005 * S], 6, 6), matHardware);
        corePivot.add(starPin);

        // Two skinned streamer ribbons trailing toward back/sides for dynamic sway & 4-view polish
        makeSkinnedTube('hat_streamer_a', [
            [0, L.rPom * 0.45, 0],
            [0.055 * S, L.rPom * 0.72, -0.055 * S],
            [0.105 * S, L.rPom * 0.12, -0.115 * S],
            [0.125 * S, -0.065 * S, -0.145 * S]
        ], [0.010 * S, 0.014 * S, 0.015 * S, 0.012 * S], matRibbon, {
            boneCount: 3, bonePrefix: 'plume_a', parent: plumeHost, pinRoot: true,
            tubularSeg: lodSeg(18, 12), radialSeg: 6, profile: 'ribbon', aspect: 2.2
        });

        makeSkinnedTube('hat_streamer_b', [
            [0, L.rPom * 0.45, 0],
            [-0.048 * S, L.rPom * 0.58, -0.062 * S],
            [-0.088 * S, -0.005 * S, -0.125 * S],
            [-0.095 * S, -0.085 * S, -0.155 * S]
        ], [0.009 * S, 0.013 * S, 0.014 * S, 0.011 * S], matStar, {
            boneCount: 3, bonePrefix: 'plume_b', parent: plumeHost, pinRoot: true,
            tubularSeg: lodSeg(18, 12), radialSeg: 6, profile: 'ribbon', aspect: 2.2
        });
    }

    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], {
        provides: 'hat',
        hairOcclusion: 'none'
    });
    addSocket('top_fx', crestPlumePivot, [0, L.rPom * 1.65, 0], [0, 0, 0], {
        accepts: ['vfx_status']
    });

    addCollider({
        name: 'col_hat_cone',
        type: 'capsule',
        parentNode: hatCrownPivot,
        center: [0, L.coneH * 0.5, 0],
        radius: L.rOuter * 0.92,
        height: L.coneH,
        axis: 'y',
        layer: 'equipment'
    });
    addCollider({
        name: 'col_hat_pompom',
        type: 'sphere',
        parentNode: crestPlumePivot,
        center: [0, L.rPom * 0.9, 0],
        radius: L.rPom * 1.15,
        layer: 'equipment'
    });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}