// Asset: rerebraces_upper_arm | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Articulated Gothic/Paladin upper-arm plate rerebrace with telescoping deltoid lames, hinged inner clamshell & brass-buckled leather straps.
// Rig: hinge_mechanism | Pivot: attach-point (humerus center) | 100% K.* procedural geometry

export const meta = {
    id: 'rerebraces_upper_arm',
    name: 'Plate Rerebraces (Upper Arm)',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.22, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_arm_armor', 'hinged_clamshell', 'articulated_lames'],
    sceneTags: ['rerebraces', 'arm_armor', 'paladin', 'knight', 'medieval', 'wearable'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'royal_steel', options: ['royal_steel', 'obsidian_knight', 'gilded_paladin'] },
        fitClearance: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.2, step: 0.05 },
        lameTiers: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        hasWingGuard: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Plate Hero', values: { colorway: 'royal_steel', fitClearance: 1.0, lameTiers: 2, hasWingGuard: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Light Skirmisher', values: { colorway: 'royal_steel', fitClearance: 0.9, lameTiers: 1, hasWingGuard: false, openAmount: 0.0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Paladin Plate', values: { colorway: 'gilded_paladin', fitClearance: 1.15, lameTiers: 3, hasWingGuard: true, openAmount: 0.0, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Obsidian Open Clasp', values: { colorway: 'obsidian_knight', fitClearance: 1.05, lameTiers: 2, hasWingGuard: true, openAmount: 0.8, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Tourney Unwinged', values: { colorway: 'gilded_paladin', fitClearance: 1.0, lameTiers: 3, hasWingGuard: false, openAmount: 0.2, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['couters_elbow_armor', 'vambraces_forearm_armor', 'paladin_pauldrons', 'knight_gauntlets'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, strictLayout,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeLatheProfile, makeLoftSurface, makeTaperedTube, makeBeveledExtrude,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['royal_steel', 'obsidian_knight', 'gilded_paladin'], 'royal_steel');
    const fitClearance = clamp(options.fitClearance, 0.9, 1.2, 1.0);
    const lameTiers = clampInt(options.lameTiers, 1, 3, 2);
    const hasWingGuard = options.hasWingGuard !== undefined ? Boolean(options.hasWingGuard) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, fitClearance, lameTiers, hasWingGuard, openAmount, nightMode, scale: S });

    const PALETTES = {
        royal_steel: { plate: '#B8C4D0', trim: '#D4A24C', iron: '#3A414A', leather: '#5A3A22', cloth: '#2F4878', rune: '#00E5FF' },
        obsidian_knight: { plate: '#3A414A', trim: '#B8C4D0', iron: '#252A31', leather: '#3F281A', cloth: '#6E2B38', rune: '#FF3B6B' },
        gilded_paladin: { plate: '#D4A24C', trim: '#FFF6E5', iron: '#4B443B', leather: '#6E4726', cloth: '#C93B4B', rune: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.royal_steel;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('cape_gear', {
        fitClearance,
        buildWidth: roleProfile.hostBuildWidth,
        pauldronsTier: roleProfile.recommendedPauldronsTier
    });

    const armFitMul = fitClearance * (0.94 + Math.min(0.14, (clr.collarHalfW || 0.22) * 0.25));
    const rArm = 0.068 * S * armFitMul;
    const rLiner = rArm + 0.009 * S;
    const rCannon = rLiner + 0.011 * S;
    const hingeAng = (104 * Math.PI) / 180;

    const L = strictLayout({
        S,
        rArm,
        rLiner,
        rCannon,
        tPlate: 0.011 * S,
        cannonH: 0.195 * S,
        linerH: 0.225 * S,
        hingeAng,
        hingeX: Math.sin(hingeAng) * rCannon,
        hingeZ: Math.cos(hingeAng) * rCannon,
        rHinge: 0.0085 * S,
        rRivet: 0.0062 * S,
        rMedallion: 0.032 * S,
        lameStepY: 0.034 * S,
        lameStepR: 0.0085 * S,
        lameTiers
    });

    const matPlate = makeMat('mat_rerebrace_plate', 'primary_surface', {
        color: pal.plate, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90,
        microTexture: true, microKind: 'metal', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_rerebrace_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92,
        weathering: 'subtle'
    });
    const matIron = makeMat('mat_rerebrace_iron', 'secondary_trim', {
        color: pal.iron, roughness: 0.42, metalness: 0.52, hdrMetalness: 0.84,
        microTexture: true, microKind: 'metal'
    });
    const matLeather = makeMat('mat_rerebrace_leather', 'cloth_accent', {
        color: pal.leather, roughness: 0.76, metalness: 0.03,
        microTexture: true, microKind: 'leather'
    });
    const matCloth = makeMat('mat_rerebrace_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'cloth_fold'
    });
    const matRune = makeMat('mat_rerebrace_rune', 'emissive_core', {
        color: pal.rune, roughness: 0.12, metalness: 0.12,
        emissive: pal.rune, emissiveIntensity: nightMode ? 1.5 : 0.25,
        dayEmissive: pal.rune, dayEmissiveIntensity: 0.25,
        nightEmissive: pal.rune, nightEmissiveIntensity: 1.5, nightUseAccent: true
    });

    const decalHeraldry = makeCanvasDecal('decal_rerebrace_heraldry', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', {
            bgColor: pal.cloth, primaryColor: pal.trim, accentColor: pal.plate, transparentBg: false
        });
        ctx.strokeStyle = pal.trim;
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
        ctx.stroke();
    }, { size: 256, clipCircle: true, roughness: 0.34, metalness: 0.28 });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_steel;
        if (matByName.mat_rerebrace_plate) matByName.mat_rerebrace_plate.color.set(p.plate);
        if (matByName.mat_rerebrace_trim) matByName.mat_rerebrace_trim.color.set(p.trim);
        if (matByName.mat_rerebrace_iron) matByName.mat_rerebrace_iron.color.set(p.iron);
        if (matByName.mat_rerebrace_leather) matByName.mat_rerebrace_leather.color.set(p.leather);
        if (matByName.mat_rerebrace_cloth) matByName.mat_rerebrace_cloth.color.set(p.cloth);
        if (matByName.mat_rerebrace_rune) {
            matByName.mat_rerebrace_rune.color.set(p.rune);
            setDayEmissive(matByName.mat_rerebrace_rune, p.rune, 0.25);
            setNightEmissive(matByName.mat_rerebrace_rune, p.rune, 1.5);
        }
    });

    const buildArcPlateGeo = (rad, aStart, aEnd, hMid, hEdge, thick, yCenter, originShift = [0, 0, 0], segs = 14) => {
        const pts = [];
        const stations = [];
        for (let i = 0; i <= segs; i++) {
            const t = i / segs;
            const a = aStart + (aEnd - aStart) * t;
            const arch = Math.sin(t * Math.PI);
            pts.push([
                Math.sin(a) * rad - originShift[0],
                yCenter - originShift[1],
                Math.cos(a) * rad - originShift[2]
            ]);
            stations.push({
                t,
                profile: 'rect',
                scaleX: hEdge + (hMid - hEdge) * arch,
                scaleY: thick
            });
        }
        return makeLoftSurface(pts, stations, {
            tubularSeg: segs, radialSeg: 8, normalHint: [0, 1, 0], smoothCapNormals: false
        });
    };

    const buildArcRimGeo = (rad, aStart, aEnd, yMid, yDrop, rTube, originShift = [0, 0, 0], segs = 14) => {
        const pts = [];
        for (let i = 0; i <= segs; i++) {
            const t = i / segs;
            const a = aStart + (aEnd - aStart) * t;
            const arch = Math.sin(t * Math.PI);
            pts.push([
                Math.sin(a) * rad - originShift[0],
                yMid + yDrop * (1 - arch) - originShift[1],
                Math.cos(a) * rad - originShift[2]
            ]);
        }
        return makeTaperedTube(pts, rTube, segs, 7, { profile: 'd_trim', normalHint: [0, 1, 0] });
    };

    const makeRivetGeo = () => makeLatheProfile([
        [0, 0],
        [L.rRivet, 0],
        [L.rRivet * 0.92, L.rRivet * 0.42],
        [L.rRivet * 0.55, L.rRivet * 0.78],
        [0, L.rRivet * 0.88]
    ], 10);

    // 1. Padded Gambeson / Leather Inner Arming Sleeve (watertight double-walled cuff)
    const linerGeo = makeLatheProfile([
        [L.rArm, -L.linerH * 0.48],
        [L.rArm + 0.004 * S, -L.linerH * 0.50],
        [L.rLiner - 0.003 * S, -L.linerH * 0.50],
        [L.rLiner, -L.linerH * 0.46],
        [L.rLiner + 0.002 * S, 0],
        [L.rLiner, L.linerH * 0.46],
        [L.rLiner - 0.003 * S, L.linerH * 0.50],
        [L.rArm + 0.004 * S, L.linerH * 0.50],
        [L.rArm, L.linerH * 0.48],
        [L.rArm, -L.linerH * 0.48]
    ], 24);
    const linerMesh = markNamedPart(makeMesh('rerebrace_padded_liner', linerGeo, matCloth));
    animGroup.add(linerMesh);

    const upperCuffTrim = makeMesh('rerebrace_liner_cuff_top', makeLatheProfile([
        [L.rArm + 0.001 * S, L.linerH * 0.44],
        [L.rLiner + 0.004 * S, L.linerH * 0.44],
        [L.rLiner + 0.005 * S, L.linerH * 0.51],
        [L.rArm + 0.001 * S, L.linerH * 0.51],
        [L.rArm + 0.001 * S, L.linerH * 0.44]
    ], 24), matLeather);
    const lowerCuffTrim = makeMesh('rerebrace_liner_cuff_bot', makeLatheProfile([
        [L.rArm + 0.001 * S, -L.linerH * 0.51],
        [L.rLiner + 0.005 * S, -L.linerH * 0.51],
        [L.rLiner + 0.004 * S, -L.linerH * 0.44],
        [L.rArm + 0.001 * S, -L.linerH * 0.44],
        [L.rArm + 0.001 * S, -L.linerH * 0.51]
    ], 24), matLeather);
    animGroup.add(upperCuffTrim, lowerCuffTrim);

    // 2. Main Outer Cannon Plate (+Z hero face, wrapping -104° to +104°)
    const mainCannon = markNamedPart(makeMesh(
        'rerebrace_main_cannon',
        bakeConvexEdgeHighlight(buildArcPlateGeo(L.rCannon, -L.hingeAng, L.hingeAng, L.cannonH, L.cannonH * 0.76, L.tPlate, 0, [0, 0, 0], 16), 0.14),
        matPlate
    ));
    animGroup.add(mainCannon);

    // Rolled brass top & bottom borders on main cannon
    const mainRimTop = makeMesh('rerebrace_main_rim_top', buildArcRimGeo(L.rCannon + L.tPlate * 0.35, -L.hingeAng, L.hingeAng, L.cannonH * 0.49, -L.cannonH * 0.11, 0.0065 * S), matTrim);
    const mainRimBot = makeMesh('rerebrace_main_rim_bot', buildArcRimGeo(L.rCannon + L.tPlate * 0.35, -L.hingeAng, L.hingeAng, -L.cannonH * 0.49, L.cannonH * 0.11, 0.0065 * S), matTrim);
    animGroup.add(mainRimTop, mainRimBot);

    // Sculpted vertical fluted center ridge & flanking Gothic ribs on +Z face
    const centerRidge = markNamedPart(makeMesh('rerebrace_center_ridge', makeTaperedTube([
        [0, -L.cannonH * 0.48, L.rCannon + L.tPlate * 0.52],
        [0, 0, L.rCannon + L.tPlate * 0.92],
        [0, L.cannonH * 0.48, L.rCannon + L.tPlate * 0.52]
    ], [0.005 * S, 0.011 * S, 0.005 * S], 12, 6, { profile: 'd_trim', normalHint: [0, 0, 1] }), matTrim));
    animGroup.add(centerRidge);

    for (const sgn of [-1, 1]) {
        const ribAng = sgn * 0.46;
        const ribR = L.rCannon + L.tPlate * 0.46;
        const rib = makeMesh(`rerebrace_flute_rib_${sgn > 0 ? 'l' : 'r'}`, makeTaperedTube([
            [Math.sin(ribAng) * ribR, -L.cannonH * 0.38, Math.cos(ribAng) * ribR],
            [Math.sin(ribAng * 1.08) * (ribR + 0.004 * S), 0, Math.cos(ribAng * 1.08) * (ribR + 0.004 * S)],
            [Math.sin(ribAng) * ribR, L.cannonH * 0.38, Math.cos(ribAng) * ribR]
        ], [0.0035 * S, 0.0065 * S, 0.0035 * S], 10, 6, { profile: 'd_trim', normalHint: [Math.sin(ribAng), 0, Math.cos(ribAng)] }), matIron);
        animGroup.add(rib);
    }

    // 3. Heraldic Medallion + Circular Canvas Decal on +Z upper crest
    const crestBossGeo = makeLatheProfile([
        [0, 0],
        [L.rMedallion * 1.08, 0],
        [L.rMedallion * 1.08, 0.006 * S],
        [L.rMedallion * 0.96, 0.011 * S],
        [0, 0.011 * S]
    ], 18);
    crestBossGeo.rotateX(Math.PI * 0.5);
    const crestMedallion = markNamedPart(makeMesh('rerebrace_crest_medallion', crestBossGeo, matTrim));
    crestMedallion.position.set(0, L.cannonH * 0.14, L.rCannon + L.tPlate * 0.35);
    animGroup.add(crestMedallion);
    mountSurfaceDecal('decal_crest_emblem', crestMedallion, decalHeraldry, [L.rMedallion * 1.68, L.rMedallion * 1.68], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // 4. Vertical Barrel Hinge Assembly (+X seam at +hingeAng) + Articulated Inner Clamshell
    const hingePlate = makeMesh('rerebrace_hinge_leaf', makeRoundedBox(0.014 * S, L.cannonH * 0.68, 0.022 * S, 0.004 * S, 2, 2.3), matIron);
    hingePlate.position.set(L.hingeX, 0, L.hingeZ);
    hingePlate.rotation.y = L.hingeAng;
    animGroup.add(hingePlate);

    for (const [kIdx, ky] of [-0.048 * S, 0, 0.048 * S].entries()) {
        const knuckle = makeMesh(`rerebrace_hinge_knuckle_${kIdx + 1}`, makeLatheProfile([
            [0, -0.013 * S], [L.rHinge, -0.013 * S], [L.rHinge, 0.013 * S], [0, 0.013 * S]
        ], 10), matTrim);
        knuckle.position.set(L.hingeX + Math.sin(L.hingeAng) * 0.005 * S, ky, L.hingeZ + Math.cos(L.hingeAng) * 0.005 * S);
        animGroup.add(knuckle);
    }
    const hingePin = makeMesh('rerebrace_hinge_pin', makeLatheProfile([
        [0, -L.cannonH * 0.36], [L.rHinge * 0.58, -L.cannonH * 0.36],
        [L.rHinge * 0.58, L.cannonH * 0.36], [0, L.cannonH * 0.36]
    ], 10), matIron);
    hingePin.position.set(L.hingeX + Math.sin(L.hingeAng) * 0.005 * S, 0, L.hingeZ + Math.cos(L.hingeAng) * 0.005 * S);
    animGroup.add(hingePin);

    const clamshellPivot = markNamedPart(mountPivotAtLocal('clamshell_pivot', animGroup, [L.hingeX, 0, L.hingeZ], {
        role: 'armor_clamshell', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [0, 62] }, defaultOpenRatio: openAmount
    }));
    const clamshellOffset = makeOffsetGroup(clamshellPivot, 'clamshell_offset', { rot: [0, openAmount * 0.92, 0] });

    const clamStart = L.hingeAng + 0.04;
    const clamEnd = Math.PI * 2 - L.hingeAng - 0.14;
    const innerClamshell = markNamedPart(makeMesh(
        'rerebrace_inner_clamshell',
        buildArcPlateGeo(L.rCannon - 0.002 * S, clamStart, clamEnd, L.cannonH * 0.72, L.cannonH * 0.64, L.tPlate * 0.88, 0, [L.hingeX, 0, L.hingeZ], 12),
        matIron
    ));
    const innerRimTop = makeMesh('rerebrace_clamshell_rim_top', buildArcRimGeo(L.rCannon + L.tPlate * 0.25, clamStart, clamEnd, L.cannonH * 0.35, -0.006 * S, 0.005 * S, [L.hingeX, 0, L.hingeZ], 10), matTrim);
    const innerRimBot = makeMesh('rerebrace_clamshell_rim_bot', buildArcRimGeo(L.rCannon + L.tPlate * 0.25, clamStart, clamEnd, -L.cannonH * 0.35, 0.006 * S, 0.005 * S, [L.hingeX, 0, L.hingeZ], 10), matTrim);
    clamshellOffset.add(innerClamshell, innerRimTop, innerRimBot);

    // 5. Dual Leather Cinch Straps + Sculpted Brass Roller Buckles (-X clasp side)
    for (const [sIdx, sy] of [0.046 * S, -0.046 * S].entries()) {
        const tag = sIdx === 0 ? 'upper' : 'lower';
        // Rear strap segment mounted on clamshellOffset
        const rearPts = [];
        for (let i = 0; i <= 10; i++) {
            const a = clamStart + 0.12 + ((clamEnd - 0.04) - (clamStart + 0.12)) * (i / 10);
            const rS = L.rCannon + L.tPlate * 0.62;
            rearPts.push([Math.sin(a) * rS - L.hingeX, sy, Math.cos(a) * rS - L.hingeZ]);
        }
        clamshellOffset.add(makeMesh(`strap_rear_${tag}`, makeTaperedTube(rearPts, 0.0095 * S, 10, 6, { profile: 'strap', aspect: 0.42, normalHint: [0, 1, 0] }), matLeather));

        // Clasp buckle & keeper anchored on main cannon (-X edge)
        const bAng = -L.hingeAng + 0.12;
        const rB = L.rCannon + L.tPlate * 0.72;
        const bx = Math.sin(bAng) * rB;
        const bz = Math.cos(bAng) * rB;
        const anchorPts = [];
        for (let i = 0; i <= 6; i++) {
            const a = bAng - 0.22 + 0.48 * (i / 6);
            const rA = L.rCannon + L.tPlate * 0.65;
            anchorPts.push([Math.sin(a) * rA, sy, Math.cos(a) * rA]);
        }
        animGroup.add(makeMesh(`strap_anchor_${tag}`, makeTaperedTube(anchorPts, 0.0095 * S, 8, 6, { profile: 'strap', aspect: 0.42, normalHint: [0, 1, 0] }), matLeather));

        const buckleFrame = makeMesh(`buckle_frame_${tag}`, makeRoundedBox(0.024 * S, 0.026 * S, 0.011 * S, 0.003 * S, 2, 2.3), matTrim);
        buckleFrame.position.set(bx, sy, bz);
        buckleFrame.rotation.y = bAng;
        const bucklePin = makeMesh(`buckle_pin_${tag}`, makeRoundedBox(0.018 * S, 0.004 * S, 0.013 * S, 0.0015 * S, 2, 2.2), matIron);
        bucklePin.position.set(bx, sy, bz);
        bucklePin.rotation.y = bAng;
        const chape = makeMesh(`strap_chape_${tag}`, makeRoundedBox(0.016 * S, 0.018 * S, 0.009 * S, 0.003 * S, 2, 2.3), matTrim);
        chape.position.set(Math.sin(bAng + 0.26) * rB, sy, Math.cos(bAng + 0.26) * rB);
        chape.rotation.y = bAng + 0.26;
        animGroup.add(buckleFrame, bucklePin, chape);
    }

    // 6. Articulated Upper Deltoid Lames (1–3 telescoping overlapping plates)
    const upperLamePivot = markNamedPart(mountPivotAtLocal('upper_lame_pivot', animGroup, [0, L.cannonH * 0.42, L.rCannon * 0.25], {
        role: 'upper_lame_flex', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-22, 12] }, defaultOpenRatio: openAmount
    }));
    const upperLameOffset = makeOffsetGroup(upperLamePivot, 'upper_lame_offset', { rot: [-openAmount * 0.22, 0, 0] });

    for (let t = 0; t < L.lameTiers; t++) {
        const tierR = L.rCannon + L.lameStepR * (t + 1);
        const tierY = 0.018 * S + t * L.lameStepY;
        const span = ((88 - t * 10) * Math.PI) / 180;
        const lameMesh = markNamedPart(makeMesh(
            `upper_lame_tier_${t + 1}`,
            buildArcPlateGeo(tierR, -span, span, 0.052 * S, 0.036 * S, L.tPlate * 0.90, tierY, [0, 0, L.rCannon * 0.25], 12),
            t % 2 === 1 ? matIron : matPlate
        ));
        const lameRim = makeMesh(
            `upper_lame_rim_${t + 1}`,
            buildArcRimGeo(tierR + L.tPlate * 0.32, -span, span, tierY + 0.025 * S, -0.008 * S, 0.0048 * S, [0, 0, L.rCannon * 0.25], 12),
            matTrim
        );
        upperLameOffset.add(lameMesh, lameRim);

        for (const sgn of [-1, 1]) {
            const rvAng = sgn * (span * 0.72);
            const rvR = tierR + L.tPlate * 0.42;
            const rivet = makeMesh(`upper_lame_rivet_${t + 1}_${sgn > 0 ? 'l' : 'r'}`, makeRivetGeo(), matTrim);
            rivet.position.set(Math.sin(rvAng) * rvR, tierY, Math.cos(rvAng) * rvR - L.rCannon * 0.25);
            rivet.rotation.set(Math.PI * 0.5, 0, -rvAng);
            upperLameOffset.add(rivet);
        }
    }

    // Top Leather Arming Tab & Brass Grommet (for tying to doublet/pauldron — top-down detail)
    const topLameY = 0.044 * S + (L.lameTiers - 1) * L.lameStepY;
    const armingTab = makeMesh('rerebrace_arming_tab', makeRoundedBox(0.036 * S, 0.034 * S, 0.008 * S, 0.003 * S, 2, 2.3), matLeather);
    armingTab.position.set(0, topLameY, L.rCannon + L.lameStepR * L.lameTiers - L.rCannon * 0.25 - 0.006 * S);
    const armingGrommet = makeMesh('rerebrace_arming_grommet', makeLatheProfile([
        [0, -0.006 * S], [0.009 * S, -0.006 * S], [0.009 * S, 0.006 * S], [0, 0.006 * S]
    ], 12), matTrim);
    armingGrommet.rotation.x = Math.PI * 0.5;
    armingGrommet.position.set(0, topLameY + 0.006 * S, armingTab.position.z);
    upperLameOffset.add(armingTab, armingGrommet);

    // 7. Articulated Lower Elbow-Bridge Lame
    const lowerLamePivot = markNamedPart(mountPivotAtLocal('lower_lame_pivot', animGroup, [0, -L.cannonH * 0.42, L.rCannon * 0.25], {
        role: 'lower_lame_flex', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-12, 24] }, defaultOpenRatio: openAmount
    }));
    const lowerLameOffset = makeOffsetGroup(lowerLamePivot, 'lower_lame_offset', { rot: [openAmount * 0.20, 0, 0] });

    const lowSpan = (84 * Math.PI) / 180;
    const lowR = L.rCannon + L.lameStepR;
    const lowerLame = markNamedPart(makeMesh(
        'lower_lame_guard',
        buildArcPlateGeo(lowR, -lowSpan, lowSpan, 0.054 * S, 0.036 * S, L.tPlate * 0.92, -0.018 * S, [0, 0, L.rCannon * 0.25], 12),
        matPlate
    ));
    const lowerRim = makeMesh(
        'lower_lame_rim',
        buildArcRimGeo(lowR + L.tPlate * 0.34, -lowSpan, lowSpan, -0.044 * S, 0.009 * S, 0.0052 * S, [0, 0, L.rCannon * 0.25], 12),
        matTrim
    );
    lowerLameOffset.add(lowerLame, lowerRim);

    for (const [rIdx, rvAng] of [-lowSpan * 0.72, 0, lowSpan * 0.72].entries()) {
        const rvR = lowR + L.tPlate * 0.44;
        const rivet = makeMesh(`lower_lame_rivet_${rIdx + 1}`, makeRivetGeo(), matTrim);
        rivet.position.set(Math.sin(rvAng) * rvR, -0.018 * S, Math.cos(rvAng) * rvR - L.rCannon * 0.25);
        rivet.rotation.set(Math.PI * 0.5, 0, -rvAng);
        lowerLameOffset.add(rivet);
    }

    // 8. Optional Asymmetric Lateral Wing Guard & Arcane Rune Core (Structure Knob)
    if (hasWingGuard) {
        const wingPts = [
            [-0.010 * S, -0.052 * S],
            [0.056 * S, -0.032 * S],
            [0.088 * S, 0.022 * S],
            [0.068 * S, 0.072 * S],
            [0.012 * S, 0.058 * S],
            [-0.012 * S, 0.010 * S]
        ];
        const wingFin = markNamedPart(makeMesh('rerebrace_wing_guard', bakeConvexEdgeHighlight(makeBeveledExtrude(wingPts, 0.012 * S, 0.003 * S, {
            axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2
        }), 0.16), matPlate));
        wingFin.position.set(L.rCannon * 0.72, 0.012 * S, L.rCannon * 0.68);
        wingFin.rotation.set(0, 0.52, -0.18);
        animGroup.add(wingFin);

        const wingTrimPts = [
            [0.018 * S, -0.038 * S],
            [0.058 * S, -0.018 * S],
            [0.076 * S, 0.024 * S],
            [0.058 * S, 0.058 * S],
            [0.024 * S, 0.044 * S]
        ];
        const wingTrim = makeMesh('rerebrace_wing_trim', makeBeveledExtrude(wingTrimPts, 0.015 * S, 0.002 * S, {
            axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 2
        }), matTrim);
        wingTrim.position.copy(wingFin.position);
        wingTrim.rotation.copy(wingFin.rotation);
        animGroup.add(wingTrim);

        // Localized Rune Crystal Core on Wing Boss
        const runeBezel = makeMesh('rerebrace_rune_bezel', makeRoundedBox(0.022 * S, 0.034 * S, 0.022 * S, 0.005 * S, 2, 2.4), matTrim);
        runeBezel.position.set(L.rCannon * 0.88, 0.018 * S, L.rCannon * 0.90);
        runeBezel.rotation.set(0, 0.52, -0.18);
        animGroup.add(runeBezel);

        const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [L.rCannon * 0.94, 0.020 * S, L.rCannon * 0.96], {
            role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
            limitsDeg: { z: [-360, 360] }, idleMotion: { spinRpm: 16, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
        }));
        const runeCrystal = makeMesh('rerebrace_rune_crystal', makeFaceted(new THREE.OctahedronGeometry(0.014 * S, 0)), matRune, false);
        runeCrystal.scale.set(0.85, 1.35, 0.72);
        corePivot.add(runeCrystal);
    }

    // Main cannon perimeter rivets
    for (const [idx, ang] of [-1.25, -0.68, 0.68, 1.25].entries()) {
        for (const [rowIdx, ry] of [L.cannonH * 0.30, -L.cannonH * 0.30].entries()) {
            const rvR = L.rCannon + L.tPlate * 0.42;
            const rivet = makeMesh(`main_cannon_rivet_${idx + 1}_${rowIdx + 1}`, makeRivetGeo(), matTrim);
            rivet.position.set(Math.sin(ang) * rvR, ry, Math.cos(ang) * rvR);
            rivet.rotation.set(Math.PI * 0.5, 0, -ang);
            animGroup.add(rivet);
        }
    }

    // 9. Sockets & Analytical Colliders
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'cape_gear' });
    addSocket('custom_pauldron_link', upperLameOffset, [0, topLameY + 0.012 * S, 0], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });

    addAutoCollider([linerMesh, mainCannon], { name: 'col_rerebrace_main', type: 'capsule', axis: 'y', layer: 'equipment', pad: 0.008 * S });
    addAutoCollider([innerClamshell], { name: 'col_rerebrace_clamshell', type: 'box', parentNode: clamshellPivot, layer: 'equipment', pad: 0.005 * S });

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