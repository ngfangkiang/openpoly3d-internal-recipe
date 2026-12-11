// Asset: artisan_wooden_chair | Pack: interior | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: static_diorama | Pivot: bottom-center

export const meta = {
    id: 'artisan_wooden_chair',
    name: 'Artisan Wooden Chair',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.42, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating_chair', 'ergonomic_seating', 'interior_furniture'],
    sceneTags: ['chair', 'wooden', 'furniture', 'interior', 'seating', 'artisan', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'warm_oak', options: ['warm_oak', 'dark_walnut', 'nordic_birch'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        seatWidth: { type: 'number', group: 'proportion', default: 0.48, min: 0.42, max: 0.56, step: 0.02 },
        backStyle: { type: 'select', group: 'structure', default: 'spindle', options: ['spindle', 'ladder'] },
        hasArmrests: { type: 'boolean', group: 'structure', default: true },
        hasCushion: { type: 'boolean', group: 'structure', default: true },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Artisan Oak Armchair',
            values: { colorway: 'warm_oak', accentColor: '', seatWidth: 0.48, backStyle: 'spindle', hasArmrests: true, hasCushion: true, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Cafe Side Chair',
            values: { colorway: 'nordic_birch', accentColor: '', seatWidth: 0.42, backStyle: 'spindle', hasArmrests: false, hasCushion: false, scale: 0.90 }
        },
        grand_max: {
            label: 'Grand Walnut Captain Chair',
            values: { colorway: 'dark_walnut', accentColor: '', seatWidth: 0.56, backStyle: 'ladder', hasArmrests: true, hasCushion: true, scale: 1.10 }
        },
        night_or_state: {
            label: 'Fireside Study Chair',
            values: { colorway: 'dark_walnut', accentColor: '#C93B4B', seatWidth: 0.50, backStyle: 'spindle', hasArmrests: true, hasCushion: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Nordic Ladder-Back Chair',
            values: { colorway: 'nordic_birch', accentColor: '#2F6FD6', seatWidth: 0.46, backStyle: 'ladder', hasArmrests: false, hasCushion: true, scale: 1.0 }
        }
    },
    relatedAssets: ['artisan_dining_table', 'cozy_wood_footstool', 'vintage_bookshelf', 'warm_floor_lamp'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal,
        makeRoundedBox, makeLatheProfile, makeTaperedTube, makeCurvedPatch, makeStrutBetween,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['warm_oak', 'dark_walnut', 'nordic_birch'], 'warm_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const seatWidth = clamp(options.seatWidth, 0.42, 0.56, 0.48);
    const backStyle = pick(options.backStyle, ['spindle', 'ladder'], 'spindle');
    const hasArmrests = options.hasArmrests !== undefined ? Boolean(options.hasArmrests) : true;
    const hasCushion = options.hasCushion !== undefined ? Boolean(options.hasCushion) : true;
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, seatWidth, backStyle, hasArmrests, hasCushion, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        warm_oak: { wood: '#9C6B3F', woodDark: '#6E4726', cushion: '#3B8C5A', leather: '#5A3A22', brass: '#D4A24C', rubber: '#2E333B' },
        dark_walnut: { wood: '#6E4726', woodDark: '#472C17', cushion: '#C93B4B', leather: '#3E2514', brass: '#D4A24C', rubber: '#252930' },
        nordic_birch: { wood: '#D6B68B', woodDark: '#A88255', cushion: '#2F6FD6', leather: '#7A5434', brass: '#B8C4D0', rubber: '#3A414A' }
    };
    const pal = PALETTES[colorway] || PALETTES.warm_oak;
    const cushionHex = resolveHex(accentColor, pal.cushion);

    const seatW = seatWidth * S;
    const seatD = 0.46 * S;
    const seatTopY = 0.45 * S;
    const seatThick = 0.040 * S;
    const seatBotY = seatTopY - seatThick;
    const apronH = 0.056 * S;
    const apronY = seatBotY - apronH * 0.5 + 0.008 * S;
    const legTopX = seatW * 0.5 - 0.052 * S;
    const legTopZ = seatD * 0.5 - 0.054 * S;
    const legBotX = legTopX + 0.024 * S;
    const legBotZ = legTopZ + 0.026 * S;
    const backH = 0.47 * S;
    const backTopY = seatTopY + backH;
    const backRakeZ = -0.075 * S;
    const backRakeRad = Math.atan2(-backRakeZ, backH);
    const stileX = seatW * 0.5 - 0.044 * S;
    const stileBaseZ = -seatD * 0.5 + 0.044 * S;
    const crestY = backTopY - 0.046 * S;
    const crestZ = stileBaseZ + backRakeZ * ((crestY - seatTopY) / backH);
    const crestThick = 0.026 * S;
    const cushionH = 0.044 * S;
    const armH = 0.21 * S;
    const armY = seatTopY + armH;

    const L = strictLayout({
        S, seatW, seatD, seatTopY, seatThick, seatBotY,
        apronH, apronY, legTopX, legTopZ, legBotX, legBotZ,
        backH, backTopY, backRakeZ, backRakeRad,
        stileX, stileBaseZ, crestY, crestZ, crestThick,
        cushionH, armH, armY,
        smoothness: roleProfile.smoothness || 2.35,
        rLegTop: 0.024 * S, rLegBot: 0.015 * S,
        rStile: 0.019 * S, rSpindle: 0.011 * S, rStretcher: 0.012 * S
    });

    const matWood = makeMat('mat_chair_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02, microKind: 'wood', aoMode: 'warm'
    });
    const matWoodDark = makeMat('mat_chair_wood_dark', 'wood_natural', {
        color: pal.woodDark, roughness: 0.76, metalness: 0.02, microKind: 'wood', aoMode: 'warm'
    });
    const matCushion = makeMat('mat_chair_cushion', 'cloth_accent', {
        color: cushionHex, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold', aoMode: 'warm'
    });
    const matLeather = makeMat('mat_chair_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.66, metalness: 0.03, microKind: 'leather', aoMode: 'warm'
    });
    const matBrass = makeMat('mat_chair_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoMode: 'warm'
    });
    const matRubber = makeMat('mat_chair_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.90, metalness: 0.0, microKind: 'rubber'
    });

    const matPlaqueDecal = makeCanvasDecal('mat_chair_plaque_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#B8893A';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#4A3114';
        ctx.lineWidth = 6;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#3B250D';
        ctx.font = 'bold 26px serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ARTISAN WORKSHOP', w * 0.5, h * 0.42, w - 32);
        ctx.font = 'bold 16px sans-serif';
        ctx.fillText('EST. 1924 · HANDCRAFTED', w * 0.5, h * 0.72, w - 36);
    }, { width: 256, height: 96, roughness: 0.28, metalness: 0.52, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex }) => {
        const p = PALETTES[applied.colorway] || PALETTES.warm_oak;
        const cHex = rHex(applied.accentColor, p.cushion);
        if (matByName.mat_chair_wood) matByName.mat_chair_wood.color.set(p.wood);
        if (matByName.mat_chair_wood_dark) matByName.mat_chair_wood_dark.color.set(p.woodDark);
        if (matByName.mat_chair_cushion) matByName.mat_chair_cushion.color.set(cHex);
        if (matByName.mat_chair_leather) matByName.mat_chair_leather.color.set(p.leather);
        if (matByName.mat_chair_brass) matByName.mat_chair_brass.color.set(p.brass);
        if (matByName.mat_chair_rubber) matByName.mat_chair_rubber.color.set(p.rubber);
    });

    // 1. Sculpted Seat Pan & Front Waterfall Lip
    const seatGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.seatW, L.seatThick, L.seatD, 0.016 * S, 3, L.smoothness));
    const seatMesh = markNamedPart(makeMesh('chair_seat_pan', seatGeo, matWood));
    seatMesh.position.set(0, L.seatTopY - L.seatThick * 0.5, 0);
    animGroup.add(seatMesh);

    const lipGeo = makeTaperedTube(
        [[-L.seatW * 0.44, L.seatTopY - L.seatThick * 0.48, L.seatD * 0.48], [0, L.seatTopY - L.seatThick * 0.44, L.seatD * 0.50], [L.seatW * 0.44, L.seatTopY - L.seatThick * 0.48, L.seatD * 0.48]],
        [0.014 * S, 0.017 * S, 0.014 * S], 12, 8
    );
    const lipMesh = makeMesh('chair_seat_lip_front', lipGeo, matWoodDark);
    animGroup.add(lipMesh);

    // 2. Continuous 4-Sided Structural Apron Frame & Brass Corner Brackets
    const apronFrontGeo = makeRoundedBox(L.legTopX * 2, L.apronH, 0.026 * S, 0.006 * S, 2, 2.5);
    const apronSideGeo = makeRoundedBox(0.026 * S, L.apronH, L.legTopZ * 2, 0.006 * S, 2, 2.5);
    const apronFront = markNamedPart(makeMesh('chair_apron_front', apronFrontGeo, matWoodDark));
    apronFront.position.set(0, L.apronY, L.legTopZ);
    const apronBack = markNamedPart(makeMesh('chair_apron_back', apronFrontGeo, matWoodDark));
    apronBack.position.set(0, L.apronY, -L.legTopZ);
    const apronL = markNamedPart(makeMesh('chair_apron_l', apronSideGeo, matWoodDark));
    apronL.position.set(L.legTopX, L.apronY, 0);
    const apronR = markNamedPart(makeMesh('chair_apron_r', apronSideGeo, matWoodDark));
    apronR.position.set(-L.legTopX, L.apronY, 0);
    animGroup.add(apronFront, apronBack, apronL, apronR);
    apronFrontGeo.dispose();
    apronSideGeo.dispose();

    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.030 * S, 0.036 * S, 0.005 * S, 1, 2.5));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const brk = makeMesh(`chair_bracket_${tag}`, bracketGeo, matBrass);
            brk.position.set(sx * (L.legTopX - 0.010 * S), L.apronY - 0.004 * S, sz * (L.legTopZ - 0.010 * S));
            animGroup.add(brk);
        }
    }
    bracketGeo.dispose();

    // 3. Turned Splayed Legs, Brass Ferrules, Floor Glides & H-Stretcher
    const legSpanY = L.seatBotY + 0.018 * S;
    const dxSplay = L.legBotX - L.legTopX;
    const dzSplay = L.legBotZ - L.legTopZ;
    const legLen = Math.hypot(dxSplay, legSpanY, dzSplay);
    const legGeo = makeLatheProfile([
        [0, 0],
        [L.rLegBot, 0.004 * S],
        [L.rLegBot * 1.12, 0.065 * S],
        [L.rLegTop * 0.86, legLen * 0.55],
        [L.rLegTop * 1.08, legLen * 0.80],
        [L.rLegTop * 0.96, legLen * 0.86],
        [L.rLegTop, legLen],
        [0, legLen]
    ], 12);
    const ferruleGeo = makeLatheProfile([
        [0, 0],
        [L.rLegBot * 1.08, 0.003 * S],
        [L.rLegBot * 1.20, 0.056 * S],
        [0, 0.058 * S]
    ], 12);
    const glideGeo = makeLatheProfile([
        [0, 0],
        [L.rLegBot * 1.16, 0.002 * S],
        [L.rLegBot * 1.12, 0.012 * S],
        [0, 0.014 * S]
    ], 10);

    const upVec = new THREE.Vector3(0, 1, 0);
    const dirVec = new THREE.Vector3();
    const legQuat = new THREE.Quaternion();
    const stretcherY = 0.145 * S;
    const stretchFrac = stretcherY / legSpanY;
    const stretchX = L.legBotX - dxSplay * stretchFrac;
    const stretchZ = L.legBotZ - dzSplay * stretchFrac;

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const bx = sx * L.legBotX;
            const bz = sz * L.legBotZ;
            const tx = sx * L.legTopX;
            const tz = sz * L.legTopZ;
            dirVec.set(tx - bx, legSpanY, tz - bz).normalize();
            legQuat.setFromUnitVectors(upVec, dirVec);

            const leg = markNamedPart(makeMesh(`chair_leg_${tag}`, legGeo, matWood));
            leg.position.set(bx, 0.006 * S, bz);
            leg.quaternion.copy(legQuat);

            const fer = makeMesh(`chair_ferrule_${tag}`, ferruleGeo, matBrass);
            fer.position.set(bx, 0.006 * S, bz);
            fer.quaternion.copy(legQuat);

            const glide = makeMesh(`chair_glide_${tag}`, glideGeo, matRubber);
            glide.position.set(bx, 0, bz);

            animGroup.add(leg, fer, glide);
        }
        makeStrutBetween(
            `chair_stretcher_${sx > 0 ? 'l' : 'r'}`,
            [sx * stretchX, stretcherY, -stretchZ],
            [sx * stretchX, stretcherY, stretchZ],
            L.rStretcher, matWoodDark, { parent: animGroup, embed: 0.016 * S }
        );
    }
    makeStrutBetween(
        'chair_stretcher_mid',
        [-stretchX, stretcherY + 0.006 * S, -0.02 * S],
        [stretchX, stretcherY + 0.006 * S, -0.02 * S],
        L.rStretcher * 1.05, matWoodDark, { parent: animGroup, embed: 0.016 * S }
    );
    legGeo.dispose();
    ferruleGeo.dispose();
    glideGeo.dispose();

    // 4. Swept Ergonomic Backrest Stiles, Turned Finials & Curved Crest Rail
    const finialGeo = makeLatheProfile([
        [0, 0],
        [L.rStile * 0.92, 0.006 * S],
        [L.rStile * 1.24, 0.024 * S],
        [L.rStile * 0.78, 0.046 * S],
        [0, 0.056 * S]
    ], 12);

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const pts = [
            [sx * L.stileX, L.seatBotY + 0.006 * S, L.stileBaseZ],
            [sx * (L.stileX + 0.006 * S), L.seatTopY + L.backH * 0.35, L.stileBaseZ + L.backRakeZ * 0.28],
            [sx * (L.stileX + 0.014 * S), L.seatTopY + L.backH * 0.72, L.stileBaseZ + L.backRakeZ * 0.68],
            [sx * (L.stileX + 0.018 * S), L.backTopY, L.stileBaseZ + L.backRakeZ]
        ];
        const stileGeo = makeTaperedTube(pts, [L.rStile * 1.12, L.rStile, L.rStile * 0.94, L.rStile * 0.88], 16, 10);
        const stile = markNamedPart(makeMesh(`chair_stile_${tag}`, stileGeo, matWood));
        const finial = makeMesh(`chair_finial_${tag}`, finialGeo, matBrass);
        finial.position.set(sx * (L.stileX + 0.018 * S), L.backTopY - 0.004 * S, L.stileBaseZ + L.backRakeZ);
        finial.rotation.x = -L.backRakeRad;
        animGroup.add(stile, finial);
    }
    finialGeo.dispose();

    const crestW = (L.stileX + 0.018 * S) * 2 + 0.032 * S;
    const crestGeo = bakeConvexEdgeHighlight(makeCurvedPatch(crestW, 0.082 * S, L.crestThick, -0.58, 0.0, { segX: 14, segY: 4 }));
    const crestRail = markNamedPart(makeMesh('chair_crest_rail', crestGeo, matWood));
    crestRail.position.set(0, L.crestY, L.crestZ);
    crestRail.rotation.x = -L.backRakeRad;
    animGroup.add(crestRail);

    const lumbarY = L.seatTopY + 0.068 * S;
    const lumbarZ = L.stileBaseZ + L.backRakeZ * 0.11;
    const lumbarGeo = makeCurvedPatch(L.stileX * 2 + 0.012 * S, 0.034 * S, 0.022 * S, -0.45, 0.0, { segX: 10, segY: 2 });
    const lumbarRail = markNamedPart(makeMesh('chair_lumbar_rail', lumbarGeo, matWoodDark));
    lumbarRail.position.set(0, lumbarY, lumbarZ);
    lumbarRail.rotation.x = -L.backRakeRad;
    animGroup.add(lumbarRail);

    // 5. Backrest Infill: Turned Spindles OR Curved Ladder Slats
    if (backStyle === 'spindle') {
        const spindleCount = 5;
        const spanW = L.stileX * 1.56;
        const spindleLen = Math.hypot(L.crestY - lumbarY + 0.02 * S, L.crestZ - lumbarZ);
        const spindleGeo = makeLatheProfile([
            [0, 0],
            [L.rSpindle * 0.82, 0.008 * S],
            [L.rSpindle * 1.18, spindleLen * 0.38],
            [L.rSpindle * 1.32, spindleLen * 0.50],
            [L.rSpindle * 1.14, spindleLen * 0.62],
            [L.rSpindle * 0.78, spindleLen],
            [0, spindleLen]
        ], 10);
        for (let i = 0; i < spindleCount; i++) {
            const frac = (i / (spindleCount - 1)) - 0.5;
            const px = frac * spanW;
            const curveZ = -0.014 * S * (1 - 4 * frac * frac);
            const sp = makeMesh(`chair_spindle_${i + 1}`, spindleGeo, matWoodDark);
            sp.position.set(px, lumbarY - 0.008 * S, lumbarZ + curveZ);
            sp.rotation.x = -L.backRakeRad;
            animGroup.add(sp);
        }
        spindleGeo.dispose();
    } else {
        const slatFracs = [0.34, 0.56, 0.78];
        const pinGeo = new THREE.CylinderGeometry(0.006 * S, 0.006 * S, 0.028 * S, 8);
        pinGeo.rotateX(Math.PI * 0.5);
        for (const [idx, u] of slatFracs.entries()) {
            const sy = L.seatTopY + L.backH * u;
            const sz = L.stileBaseZ + L.backRakeZ * u;
            const sw = (L.stileX + 0.014 * S * u) * 2 + 0.012 * S;
            const slatGeo = bakeConvexEdgeHighlight(makeCurvedPatch(sw, 0.054 * S, 0.020 * S, -0.52, 0.0, { segX: 12, segY: 3 }));
            const slat = makeMesh(`chair_ladder_slat_${idx + 1}`, slatGeo, matWood);
            slat.position.set(0, sy, sz);
            slat.rotation.x = -L.backRakeRad;
            animGroup.add(slat);
            for (const sx of [-1, 1]) {
                const pin = makeMesh(`chair_slat_pin_${idx + 1}_${sx > 0 ? 'l' : 'r'}`, pinGeo, matBrass);
                pin.position.set(sx * (L.stileX + 0.014 * S * u), sy, sz - 0.004 * S);
                animGroup.add(pin);
            }
        }
        pinGeo.dispose();
    }

    // 6. Rear Story Detail: Brass Artisan Maker's Plaque (BACK 3/4 Polish)
    const plaqueFrame = markNamedPart(makeMesh(
        'chair_rear_plaque_frame',
        bakeConvexEdgeHighlight(makeRoundedBox(0.104 * S, 0.042 * S, 0.012 * S, 0.003 * S, 1, 2.6)),
        matBrass
    ));
    plaqueFrame.position.set(0, L.crestY, L.crestZ - L.crestThick * 0.5 - 0.006 * S);
    plaqueFrame.rotation.x = -L.backRakeRad;
    animGroup.add(plaqueFrame);
    mountSurfaceDecal('chair_rear_plaque_decal', plaqueFrame, matPlaqueDecal, [0.092 * S, 0.032 * S], {
        face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // 7. Optional Sculpted Armrests & Turned Front Posts
    if (hasArmrests) {
        const postH = L.armH + 0.012 * S;
        const postGeo = makeLatheProfile([
            [0, 0],
            [0.015 * S, 0.006 * S],
            [0.018 * S, postH * 0.45],
            [0.014 * S, postH * 0.85],
            [0.017 * S, postH],
            [0, postH]
        ], 10);
        const collarGeo = makeLatheProfile([
            [0, 0],
            [0.019 * S, 0.004 * S],
            [0.020 * S, 0.018 * S],
            [0, 0.020 * S]
        ], 10);
        const armFrac = L.armH / L.backH;
        const armBackZ = L.stileBaseZ + L.backRakeZ * armFrac;
        const armFrontZ = L.seatD * 0.5 - 0.056 * S;

        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            const ax = sx * (L.seatW * 0.5 - 0.032 * S);
            const armPts = [
                [sx * (L.stileX + 0.008 * S), L.armY, armBackZ],
                [ax, L.armY + 0.006 * S, 0.0],
                [ax, L.armY + 0.002 * S, armFrontZ + 0.028 * S]
            ];
            const armGeo = makeTaperedTube(armPts, [0.020 * S, 0.024 * S, 0.022 * S], 14, 10, {
                profile: 'rect', aspect: 0.56, normalHint: [0, 1, 0]
            });
            const armRail = markNamedPart(makeMesh(`chair_armrest_${tag}`, armGeo, matWood));
            const armPost = markNamedPart(makeMesh(`chair_arm_post_${tag}`, postGeo, matWoodDark));
            armPost.position.set(ax, L.seatTopY - 0.012 * S, armFrontZ);
            const postCollar = makeMesh(`chair_arm_collar_${tag}`, collarGeo, matBrass);
            postCollar.position.set(ax, L.seatTopY - 0.004 * S, armFrontZ);
            animGroup.add(armRail, armPost, postCollar);
        }
        postGeo.dispose();
        collarGeo.dispose();
    }

    // 8. Optional Plump Quilted Seat Cushion, Tuft Button & Rear Leather Ties
    if (hasCushion) {
        const cushW = L.seatW - 0.056 * S;
        const cushD = L.seatD - 0.068 * S;
        const cushY = L.seatTopY + L.cushionH * 0.44;
        const cushGeo = makeRoundedBox(cushW, L.cushionH, cushD, 0.020 * S, 3, 2.2);
        const cushion = markNamedPart(makeMesh('chair_seat_cushion', cushGeo, matCushion));
        cushion.position.set(0, cushY, 0.014 * S);

        const pipingGeo = makeRoundedBox(cushW + 0.006 * S, 0.012 * S, cushD + 0.006 * S, 0.006 * S, 2, 2.4);
        const piping = makeMesh('chair_cushion_piping', pipingGeo, matLeather);
        piping.position.set(0, cushY - 0.004 * S, 0.014 * S);

        const tuftGeo = makeLatheProfile([[0, 0], [0.014 * S, 0.003 * S], [0.012 * S, 0.009 * S], [0, 0.011 * S]], 10);
        const tuft = makeMesh('chair_cushion_tuft', tuftGeo, matBrass);
        tuft.position.set(0, cushY + L.cushionH * 0.44, 0.014 * S);
        animGroup.add(cushion, piping, tuft);
        tuftGeo.dispose();

        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            makeStrutBetween(
                `chair_cushion_tie_${tag}`,
                [sx * (cushW * 0.44), cushY, -cushD * 0.44 + 0.014 * S],
                [sx * L.stileX, L.seatTopY + 0.022 * S, L.stileBaseZ],
                0.007 * S, matLeather, { parent: animGroup, embed: 0.010 * S }
            );
        }
    }

    // 9. Sockets & Analytical Physics Colliders
    const seatSurfaceY = L.seatTopY + (hasCushion ? 0.016 * S : 0);
    addSocket('seat_point', animGroup, [0, seatSurfaceY, 0.02 * S], [0, 0, 0], {
        accepts: ['character_rider', 'prop_small', 'pickup']
    });

    addCollider({
        name: 'col_chair_base_seat',
        type: 'box',
        parentNode: animGroup,
        center: [0, (L.seatTopY + (hasCushion ? L.cushionH * 0.8 : 0)) * 0.5, 0],
        halfExtents: [L.seatW * 0.52, (L.seatTopY + (hasCushion ? L.cushionH * 0.8 : 0)) * 0.5, L.seatD * 0.54],
        layer: 'prop'
    });
    addCollider({
        name: 'col_chair_backrest',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.seatTopY + L.backH * 0.5, L.stileBaseZ + L.backRakeZ * 0.5],
        rot: [-L.backRakeRad, 0, 0],
        halfExtents: [L.seatW * 0.52, L.backH * 0.52, 0.042 * S],
        layer: 'prop'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}