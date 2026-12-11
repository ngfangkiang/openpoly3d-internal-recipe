// Asset: beret | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi artisan beret with double-walled crown, leather headband, rear bow + skinned ribbons, and optional asymmetric front-left brass emblem badge.
// Kinematics: Zeroed beret_crown_pivot (jaunty tilt sunk in offset), beret_stem_pivot, twin skinned rear ribbons, and optional core_pivot emblem gem.

export const meta = {
    id: 'beret',
    name: 'Classic Vinyl Beret',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'handheld_showcase',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'socket',
        clearanceRadius: 0.34,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y',
        hairOcclusion: 'flatten_crown'
    },
    affordances: ['equippable_head', 'tiltable_crown'],
    sceneTags: ['beret', 'hat', 'headgear', 'wearable', 'artisan', 'fashion', 'chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'paris_crimson', options: ['paris_crimson', 'navy_cadet', 'ochre_atelier', 'emerald_scout'] },
        fitClearance: { type: 'number', group: 'proportion', default: 1.0, min: 0.92, max: 1.15, step: 0.05 },
        crownFullness: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 },
        tiltAmount: { type: 'number', group: 'state', default: 0.45, min: 0.0, max: 1.0, step: 0.15 },
        hasBadge: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Paris Crimson Hero', values: { colorway: 'paris_crimson', fitClearance: 1.0, crownFullness: 1.0, tiltAmount: 0.45, hasBadge: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Snug Cadet Cap', values: { colorway: 'navy_cadet', fitClearance: 0.92, crownFullness: 0.85, tiltAmount: 0.15, hasBadge: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Plush Atelier Beret', values: { colorway: 'ochre_atelier', fitClearance: 1.15, crownFullness: 1.25, tiltAmount: 0.75, hasBadge: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Scout Emblem', values: { colorway: 'emerald_scout', fitClearance: 1.05, crownFullness: 1.1, tiltAmount: 0.6, hasBadge: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Slouched Minimalist', values: { colorway: 'navy_cadet', fitClearance: 1.0, crownFullness: 1.2, tiltAmount: 0.9, hasBadge: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['artist_easel', 'vintage_round_glasses', 'wool_knit_scarf', 'leather_satchel_pack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout, lodSeg,
        makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube, makeBeveledExtrude, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, makeSkinnedTube,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['paris_crimson', 'navy_cadet', 'ochre_atelier', 'emerald_scout'], 'paris_crimson');
    const fitClearance = clamp(options.fitClearance, 0.92, 1.15, 1.0);
    const crownFullness = clamp(options.crownFullness, 0.85, 1.25, 1.0);
    const tiltAmount = clamp(options.tiltAmount, 0.0, 1.0, 0.45);
    const hasBadge = options.hasBadge !== undefined ? Boolean(options.hasBadge) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, fitClearance, crownFullness, tiltAmount, hasBadge, nightMode, scale: S });

    const PALETTES = {
        paris_crimson: { wool: '#B83344', liner: '#3A1D24', leather: '#4B2E1E', ribbon: '#2B2F3A', brass: '#D4A24C', gem: '#FF9E2C' },
        navy_cadet: { wool: '#274472', liner: '#1A2438', leather: '#3A2A22', ribbon: '#1C222D', brass: '#C9B37E', gem: '#00E5FF' },
        ochre_atelier: { wool: '#C88A38', liner: '#4A311B', leather: '#5A3A22', ribbon: '#6E2B38', brass: '#D4A24C', gem: '#FF9E2C' },
        emerald_scout: { wool: '#2E6F50', liner: '#1B3629', leather: '#4F331E', ribbon: '#28362F', brass: '#D4A24C', gem: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.paris_crimson;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const headH = 0.42 * S;
    const clr = evalWearableClearance('hat', {
        headH,
        fitClearance,
        buildWidth: roleProfile.hostBuildWidth,
        hairVolume: 1.0
    });

    const rInnerX = Math.max(0.174 * S * fitClearance, (clr.innerRx || 0.178 * S) * 1.02);
    const rInnerZ = Math.max(0.184 * S * fitClearance, (clr.innerRz || 0.188 * S) * 1.02);
    const bandAspectZ = rInnerZ / rInnerX;
    const crownClearY = Math.max(0.068 * S, clr.crownClearY || 0.074 * S);
    const rCrown = rInnerX * (1.34 + (crownFullness - 1.0) * 0.45);
    const crownTopY = crownClearY + 0.072 * S * crownFullness;

    const L = strictLayout({
        S,
        headH,
        rInnerX,
        rInnerZ,
        bandAspectZ,
        bandH: 0.044 * S,
        bandThick: 0.016 * S,
        linerThick: 0.005 * S,
        crownClearY,
        rCrown,
        crownAspectZ: bandAspectZ * 1.02,
        crownTopY,
        tiltZ: -(0.10 + tiltAmount * 0.24),
        tiltX: 0.03 + tiltAmount * 0.06,
        shiftX: -(0.012 + tiltAmount * 0.024) * S,
        shiftZ: (0.004 + tiltAmount * 0.008) * S,
        rBadge: 0.040 * S,
        badgeThick: 0.012 * S,
        badgeAzRad: 0.58,
        rGrommet: 0.011 * S,
        rStem: 0.012 * S
    });

    const matWool = makeMat('mat_beret_wool', 'primary_surface', {
        color: pal.wool, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold', aoMode: 'warm'
    });
    const matLiner = makeMat('mat_beret_liner', 'secondary_trim', {
        color: pal.liner, roughness: 0.64, metalness: 0.04, microKind: 'cloth', aoMode: 'warm'
    });
    const matLeather = makeMat('mat_beret_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather', aoMode: 'warm'
    });
    const matRibbon = makeMat('mat_beret_ribbon', 'cloth_accent', {
        color: pal.ribbon, roughness: 0.46, metalness: 0.06, microKind: 'cloth', aoMode: 'warm'
    });
    const matBrass = makeMat('mat_beret_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGem = makeMat('mat_beret_gem', 'emissive_core', {
        color: pal.gem, roughness: 0.12, metalness: 0.12,
        emissive: pal.gem, emissiveIntensity: nightMode ? 1.35 : 0.20,
        dayEmissive: pal.gem, dayEmissiveIntensity: 0.20,
        nightEmissive: pal.gem, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matBadgeDecal = makeCanvasDecal('mat_beret_badge_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOut = w * 0.46;
        ctx.fillStyle = '#232732';
        ctx.beginPath();
        ctx.arc(cx, cy, rOut, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, rOut * 0.84, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        for (let i = 0; i < 10; i++) {
            const ang = -Math.PI * 0.5 + (i * Math.PI) / 5;
            const rad = i % 2 === 0 ? rOut * 0.58 : rOut * 0.25;
            const px = cx + Math.cos(ang) * rad;
            const py = cy + Math.sin(ang) * rad;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fill();

        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.025;
        ctx.beginPath();
        ctx.arc(cx, cy, rOut * 0.68, Math.PI * 0.15, Math.PI * 0.85);
        ctx.stroke();
    }, { size: 256, clipCircle: true, roughness: 0.34, metalness: 0.22 });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.paris_crimson;
        if (matByName.mat_beret_wool) matByName.mat_beret_wool.color.set(p.wool);
        if (matByName.mat_beret_liner) matByName.mat_beret_liner.color.set(p.liner);
        if (matByName.mat_beret_leather) matByName.mat_beret_leather.color.set(p.leather);
        if (matByName.mat_beret_ribbon) matByName.mat_beret_ribbon.color.set(p.ribbon);
        if (matByName.mat_beret_brass) matByName.mat_beret_brass.color.set(p.brass);
        if (matByName.mat_beret_gem) {
            matByName.mat_beret_gem.color.set(p.gem);
            setDayEmissive(matByName.mat_beret_gem, p.gem, 0.20);
            setNightEmissive(matByName.mat_beret_gem, p.gem, 1.35);
        }
    });

    const ringSeg = lodSeg(28, 16);
    const bandInnerR = L.rInnerX + L.linerThick + 0.002 * S;
    const bandOuterR = L.rInnerX + L.bandThick;
    const bandProfile = [
        [bandInnerR, 0.0],
        [bandOuterR, 0.0],
        [bandOuterR + 0.003 * S, L.bandH * 0.22],
        [bandOuterR + 0.002 * S, L.bandH * 0.78],
        [bandOuterR - 0.002 * S, L.bandH],
        [bandInnerR, L.bandH],
        [bandInnerR, 0.0]
    ];
    const leatherBand = markNamedPart(makeMesh(
        'beret_leather_band',
        makeLatheProfile(bandProfile, ringSeg, [1, 1, L.bandAspectZ]),
        matLeather
    ));
    animGroup.add(leatherBand);

    const linerProfile = [
        [L.rInnerX, 0.004 * S],
        [L.rInnerX + L.linerThick, 0.004 * S],
        [L.rInnerX + L.linerThick, L.bandH * 0.92],
        [L.rInnerX, L.bandH * 0.92],
        [L.rInnerX, 0.004 * S]
    ];
    animGroup.add(markNamedPart(makeMesh(
        'beret_inner_liner',
        makeLatheProfile(linerProfile, ringSeg, [1, 1, L.bandAspectZ]),
        matLiner
    )));

    const pipingPtsLower = [];
    const pipingPtsUpper = [];
    for (let i = 0; i < 24; i++) {
        const a = (i / 24) * Math.PI * 2;
        const px = Math.cos(a) * (bandOuterR + 0.003 * S);
        const pz = Math.sin(a) * (bandOuterR + 0.003 * S) * L.bandAspectZ;
        pipingPtsLower.push([px, 0.004 * S, pz]);
        pipingPtsUpper.push([px, L.bandH - 0.003 * S, pz]);
    }
    animGroup.add(
        makeMesh('beret_piping_lower', makeTaperedTube(pipingPtsLower, 0.0055 * S, 24, 6, { closed: true }), matRibbon),
        makeMesh('beret_piping_upper', makeTaperedTube(pipingPtsUpper, 0.0055 * S, 24, 6, { closed: true }), matRibbon)
    );

    const grommetAngles = [-0.28, 0.16];
    for (const [idx, ang] of grommetAngles.entries()) {
        const gx = -Math.cos(ang) * (bandOuterR + 0.002 * S);
        const gz = Math.sin(ang) * (bandOuterR + 0.002 * S) * L.bandAspectZ;
        const gromGeo = makeLatheProfile([
            [L.rGrommet * 0.45, -0.005 * S],
            [L.rGrommet, -0.005 * S],
            [L.rGrommet, 0.005 * S],
            [L.rGrommet * 0.45, 0.005 * S],
            [L.rGrommet * 0.45, -0.005 * S]
        ], 12);
        const grom = makeMesh(`beret_grommet_${idx + 1}`, gromGeo, matBrass);
        grom.position.set(gx, L.bandH * 0.52, gz);
        grom.rotation.set(0, -ang, Math.PI * 0.5);
        animGroup.add(grom);
    }

    const rearZ = -(bandOuterR * L.bandAspectZ);
    const rearTab = makeMesh('beret_rear_tab', makeRoundedBox(0.056 * S, 0.036 * S, 0.018 * S, 0.006 * S, 2, 2.4), matLeather);
    rearTab.position.set(0, L.bandH * 0.5, rearZ - 0.004 * S);
    const rearKnot = markNamedPart(makeMesh('beret_rear_knot', makeRoundedBox(0.030 * S, 0.026 * S, 0.022 * S, 0.008 * S, 2, 2.5), matRibbon));
    rearKnot.position.set(0, L.bandH * 0.48, rearZ - 0.014 * S);
    animGroup.add(rearTab, rearKnot);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const loopPts = [
            [0, 0, 0],
            [sgn * 0.030 * S, 0.015 * S, -0.012 * S],
            [sgn * 0.044 * S, 0.002 * S, -0.016 * S],
            [sgn * 0.028 * S, -0.014 * S, -0.010 * S],
            [0, -0.002 * S, 0]
        ];
        const loopMesh = makeMesh(`beret_bow_loop_${side}`, makeTaperedTube(loopPts, [0.006 * S, 0.009 * S, 0.009 * S, 0.008 * S, 0.006 * S], 12, 6, { profile: 'ribbon', aspect: 1.6, normalHint: [0, 0, -1] }), matRibbon);
        loopMesh.position.set(sgn * 0.008 * S, L.bandH * 0.48, rearZ - 0.014 * S);
        loopMesh.rotation.z = sgn * 0.08;
        animGroup.add(loopMesh);

        const ribPivot = markNamedPart(mountPivotAtLocal(`ribbon_${side}_pivot`, animGroup, [sgn * 0.012 * S, L.bandH * 0.40, rearZ - 0.018 * S], {
            role: 'hat_ribbon', kind: 'rigid_pivot', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-12, 42], z: [-22, 22] }
        }));
        const ribLen = (side === 'l' ? 0.115 : 0.098) * S;
        const ribPts = [
            [0, 0.006 * S, 0.006 * S],
            [sgn * 0.014 * S, -ribLen * 0.34, -0.012 * S],
            [sgn * 0.028 * S, -ribLen * 0.70, -0.024 * S],
            [sgn * 0.034 * S, -ribLen, -0.030 * S]
        ];
        const ribRig = makeSkinnedTube(`beret_ribbon_${side}`, ribPts, [0.009 * S, 0.010 * S, 0.011 * S, 0.009 * S], matRibbon, {
            boneCount: 3, bonePrefix: `ribbon_${side}`, parent: ribPivot, pinRoot: true,
            profile: 'ribbon', aspect: 2.2, normalHint: [0, 0, -1], tubularSeg: 10, radialSeg: 6
        });
        const aglet = makeMesh(`beret_aglet_${side}`, makeLatheProfile([
            [0, -0.010 * S], [0.006 * S, -0.008 * S], [0.007 * S, 0.008 * S], [0, 0.010 * S]
        ], 8), matBrass);
        aglet.position.set(ribRig.tipLocalPos[0], ribRig.tipLocalPos[1], ribRig.tipLocalPos[2]);
        ribRig.tipBone.add(aglet);
    }

    const crownPivot = markNamedPart(mountPivotAtLocal('beret_crown_pivot', animGroup, [0, L.bandH * 0.85, 0], {
        role: 'hat_crown', kind: 'rigid_pivot', order: 'YXZ', axes: ['x', 'z'],
        limitsDeg: { x: [-15, 15], z: [-22, 22] }
    }));
    const crownOffset = makeOffsetGroup(crownPivot, 'beret_crown_offset', {
        rot: [L.tiltX, 0, L.tiltZ],
        pos: [L.shiftX, 0, L.shiftZ]
    });

    const crownProfile = [
        [0, L.crownClearY * 0.72],
        [L.rInnerX * 0.68, L.crownClearY * 0.60],
        [L.rInnerX * 0.96, 0.008 * S],
        [L.rInnerX + 0.002 * S, -0.014 * S],
        [bandOuterR, -0.014 * S],
        [L.rInnerX + (L.rCrown - L.rInnerX) * 0.52, 0.010 * S],
        [L.rCrown * 0.94, 0.032 * S],
        [L.rCrown, 0.056 * S],
        [L.rCrown * 0.95, 0.084 * S],
        [L.rCrown * 0.76, L.crownTopY * 0.94],
        [L.rCrown * 0.44, L.crownTopY],
        [L.rCrown * 0.16, L.crownTopY * 0.97],
        [0, L.crownTopY * 0.93]
    ];
    const crownBody = markNamedPart(makeMesh(
        'beret_crown_body',
        makeLatheProfile(crownProfile, ringSeg, [1, 1, L.crownAspectZ]),
        matWool
    ));
    crownOffset.add(crownBody);

    const pleatSpecs = [
        { az0: -2.25, az1: -1.05, yMid: 0.052 * S, rMul: 0.975 },
        { az0: -1.15, az1: -0.15, yMid: 0.068 * S, rMul: 0.955 },
        { az0: 1.75, az1: 2.85, yMid: 0.058 * S, rMul: 0.965 },
        { az0: -3.05, az1: -2.05, yMid: 0.074 * S, rMul: 0.930 }
    ];
    for (const [idx, ps] of pleatSpecs.entries()) {
        const pts = [];
        for (let k = 0; k <= 6; k++) {
            const t = k / 6;
            const a = ps.az0 + (ps.az1 - ps.az0) * t;
            const lift = Math.sin(t * Math.PI) * 0.012 * S;
            pts.push([
                Math.cos(a) * L.rCrown * ps.rMul,
                ps.yMid + lift,
                Math.sin(a) * L.rCrown * ps.rMul * L.crownAspectZ
            ]);
        }
        crownOffset.add(makeMesh(
            `beret_crown_pleat_${idx + 1}`,
            makeTaperedTube(pts, [0.006 * S, 0.015 * S, 0.016 * S, 0.006 * S], 12, 6, { profile: 'd_trim' }),
            matWool
        ));
    }

    const topStitchPts = [];
    for (let i = 0; i < 20; i++) {
        const a = (i / 20) * Math.PI * 2;
        topStitchPts.push([
            Math.cos(a) * L.rCrown * 0.36,
            L.crownTopY * 0.985,
            Math.sin(a) * L.rCrown * 0.36 * L.crownAspectZ
        ]);
    }
    crownOffset.add(makeMesh('beret_top_stitch_ring', makeTaperedTube(topStitchPts, 0.004 * S, 20, 6, { closed: true }), matRibbon));

    const stemBase = makeMesh('beret_stem_base', makeLatheProfile([
        [0, 0], [L.rStem * 1.65, 0], [L.rStem * 1.45, 0.012 * S], [0, 0.015 * S]
    ], 12), matWool);
    stemBase.position.set(0, L.crownTopY * 0.915, 0);
    crownOffset.add(stemBase);

    const stemPivot = markNamedPart(mountPivotAtLocal('beret_stem_pivot', crownOffset, [0, L.crownTopY * 0.93, 0], {
        role: 'hat_stem', kind: 'rigid_pivot', order: 'XYZ', axes: ['x', 'z'],
        limitsDeg: { x: [-25, 25], z: [-25, 25] }
    }));
    const stemPts = [
        [0, -0.006 * S, 0],
        [-0.004 * S, 0.016 * S, -0.003 * S],
        [-0.012 * S, 0.036 * S, -0.008 * S],
        [-0.018 * S, 0.048 * S, -0.012 * S]
    ];
    stemPivot.add(markNamedPart(makeMesh(
        'beret_stem_stalk',
        makeTaperedTube(stemPts, [L.rStem * 0.85, L.rStem * 0.72, L.rStem * 0.68, L.rStem * 0.45], 10, 8),
        matWool
    )));

    if (hasBadge) {
        const badgeGroup = makeGroup('beret_badge_cluster');
        const bx = Math.sin(L.badgeAzRad) * L.rCrown * 0.88;
        const bz = Math.cos(L.badgeAzRad) * L.rCrown * 0.88 * L.crownAspectZ;
        badgeGroup.position.set(bx, 0.062 * S, bz);
        badgeGroup.rotation.set(-0.26, L.badgeAzRad, 0.06);
        crownOffset.add(badgeGroup);

        const badgePts = [];
        for (let i = 0; i < 16; i++) {
            const a = (i / 16) * Math.PI * 2;
            badgePts.push([Math.cos(a) * L.rBadge, Math.sin(a) * L.rBadge]);
        }
        const badgeBacking = markNamedPart(makeMesh(
            'beret_badge_backing',
            makeBeveledExtrude(badgePts, L.badgeThick, 0.003 * S, { axis: 'z', bevelSegments: 2 }),
            matBrass
        ));
        badgeGroup.add(badgeBacking);

        const bezelPts = [];
        for (let i = 0; i < 18; i++) {
            const a = (i / 18) * Math.PI * 2;
            bezelPts.push([Math.cos(a) * L.rBadge * 0.96, Math.sin(a) * L.rBadge * 0.96, L.badgeThick * 0.48]);
        }
        badgeGroup.add(makeMesh('beret_badge_bezel', makeTaperedTube(bezelPts, 0.005 * S, 18, 6, { closed: true }), matBrass));

        mountSurfaceDecal('beret_badge_decal', badgeBacking, matBadgeDecal, [L.rBadge * 1.56, L.rBadge * 1.56], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: badgeGroup
        });

        const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', badgeGroup, [0, 0, L.badgeThick * 0.65], {
            role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
            limitsDeg: { z: [-360, 360] },
            idleMotion: { spinRpm: 14, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
        }));
        corePivot.add(makeMesh('beret_badge_gem', makeFaceted(new THREE.OctahedronGeometry(0.011 * S, 0)), matGem, false));

        const pinBar = makeMesh('beret_pin_bar', makeRoundedBox(0.044 * S, 0.012 * S, 0.010 * S, 0.004 * S, 2, 2.4), matBrass);
        pinBar.position.set(L.rBadge * 1.38, -0.008 * S, -0.004 * S);
        pinBar.rotation.set(0, 0.24, -0.14);
        const pinStud1 = makeMesh('beret_pin_stud_1', makeRoundedBox(0.012 * S, 0.012 * S, 0.012 * S, 0.005 * S, 2, 2.5), matBrass);
        pinStud1.position.set(L.rBadge * 1.24, 0.014 * S, -0.002 * S);
        const pinStud2 = makeMesh('beret_pin_stud_2', makeRoundedBox(0.010 * S, 0.010 * S, 0.010 * S, 0.004 * S, 2, 2.5), matBrass);
        pinStud2.position.set(L.rBadge * 1.52, 0.012 * S, -0.006 * S);
        badgeGroup.add(pinBar, pinStud1, pinStud2);
    }

    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], {
        provides: 'hat',
        hairOcclusion: 'flatten_crown'
    });

    addCollider({
        name: 'col_beret_band',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.bandH * 0.5, 0],
        halfExtents: [bandOuterR, L.bandH * 0.5, bandOuterR * L.bandAspectZ],
        layer: 'equipment'
    });
    addCollider({
        name: 'col_beret_crown',
        type: 'box',
        parentNode: crownPivot,
        center: [L.shiftX, L.crownTopY * 0.52, L.shiftZ],
        rot: [L.tiltX, 0, L.tiltZ],
        halfExtents: [L.rCrown, L.crownTopY * 0.52, L.rCrown * L.crownAspectZ],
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