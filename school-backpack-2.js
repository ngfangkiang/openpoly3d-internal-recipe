// Asset: school_backpack | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Archetype: wearable_accessory (backpack) | Rig: hinge_mechanism | Pivot: attach-point
export const meta = {
    id: 'school_backpack',
    name: 'School Backpack',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.36, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_back', 'openable_flap', 'storage_pack'],
    sceneTags: ['backpack', 'school', 'wearable', 'campus', 'back_mount'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'campus_crimson', options: ['campus_crimson', 'academy_navy', 'mint_pastel'] },
        strapMode: { type: 'select', group: 'structure', default: 'worn', options: ['worn', 'tucked'] },
        packDepthRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.1 },
        hasSideAccessories: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Campus Crimson Worn', values: { colorway: 'campus_crimson', strapMode: 'worn', packDepthRatio: 1.0, openAmount: 0.0, hasSideAccessories: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Tucked', values: { colorway: 'mint_pastel', strapMode: 'tucked', packDepthRatio: 0.8, openAmount: 0.0, hasSideAccessories: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Academy Pack', values: { colorway: 'academy_navy', strapMode: 'worn', packDepthRatio: 1.25, openAmount: 0.3, hasSideAccessories: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Safety Open', values: { colorway: 'academy_navy', strapMode: 'worn', packDepthRatio: 1.05, openAmount: 0.6, hasSideAccessories: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Mint Open Display', values: { colorway: 'mint_pastel', strapMode: 'tucked', packDepthRatio: 1.1, openAmount: 0.8, hasSideAccessories: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['student_desk_chair', 'campus_chalkboard', 'school_locker_unit', 'vinyl_academy_student'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeTaperedTube, makeLatheProfile, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal,
        inferEquipmentRoleProfile, evalWearableClearance, makeTorsoConformedStrap,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['campus_crimson', 'academy_navy', 'mint_pastel'], 'campus_crimson');
    const strapMode = pick(options.strapMode, ['worn', 'tucked'], 'worn');
    const packDepthRatio = clamp(options.packDepthRatio, 0.8, 1.25, 1.0);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const hasSideAccessories = options.hasSideAccessories !== undefined ? Boolean(options.hasSideAccessories) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, strapMode, packDepthRatio, openAmount, hasSideAccessories, nightMode, scale: S });

    const PALETTES = {
        campus_crimson: {
            canvas: '#C93B4B', leather: '#6E4726', liner: '#3A414A',
            brass: '#D4A24C', bottle: '#8FD3F4', accent: '#FF9E2C', crestBg: '#FFF6E5'
        },
        academy_navy: {
            canvas: '#2F5597', leather: '#5A3A22', liner: '#2E333B',
            brass: '#D4A24C', bottle: '#F4C6A8', accent: '#00E5FF', crestBg: '#FFF6E5'
        },
        mint_pastel: {
            canvas: '#58B49A', leather: '#9C6B3F', liner: '#3E4B52',
            brass: '#E2C285', bottle: '#FF8A80', accent: '#FFE066', crestBg: '#FFF6E5'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.campus_crimson;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('backpack', {
        fitClearance: 1.0,
        buildWidth: roleProfile.hostBuildWidth,
        pauldronsTier: roleProfile.recommendedPauldronsTier
    });

    const L = strictLayout({
        S,
        mountZ: (clr.mountZ || 0) * S,
        backPadThick: 0.024 * S,
        packW: 0.34 * S,
        packH: 0.42 * S,
        packD: 0.17 * S * packDepthRatio,
        swayPivotY: 0.14 * S,
        swayPivotZ: (clr.backClearZ || 0.022) * S,
        packCenterY: -0.17 * S,
        pouchW: 0.25 * S,
        pouchH: 0.16 * S,
        pouchD: 0.055 * S,
        lidThick: 0.032 * S,
        lidLipH: 0.13 * S,
        strapAnchorX: 0.105 * S,
        strapTopY: 0.135 * S,
        strapBotY: -0.175 * S,
        rBottle: 0.034 * S,
        bottleH: 0.175 * S,
        rPin: 0.022 * S,
        rFoot: 0.018 * S,
        torsoHalfW: (clr.torsoHalfW || 0.16) * S,
        torsoDepth: (clr.torsoDepth || 0.22) * S,
        shoulderBridgeY: (clr.shoulderBridgeY || 0.14) * S,
        strapClearance: (clr.strapClearance || 0.012) * S
    });

    const matCanvas = makeMat('mat_pack_canvas', 'primary_surface', {
        color: pal.canvas, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold', weathering: 'subtle'
    });
    const matLeather = makeMat('mat_pack_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.64, metalness: 0.04, microKind: 'leather', weathering: 'subtle'
    });
    const matLiner = makeMat('mat_pack_liner', 'cloth_accent', {
        color: pal.liner, roughness: 0.86, metalness: 0.02, microKind: 'cloth'
    });
    const matBrass = makeMat('mat_pack_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBottle = makeMat('mat_pack_bottle', 'cloth_accent', {
        color: pal.bottle, roughness: 0.36, metalness: 0.08
    });
    const matGlassCap = makeMat('mat_bottle_cap', 'glass_clear', {
        color: '#EEF5FB', roughness: 0.14, metalness: 0.12, transparent: true, opacity: 0.82, depthWrite: false
    });
    const matBookA = makeMat('mat_book_cover_a', 'cloth_accent', { color: '#2F6FD6', roughness: 0.74, metalness: 0.02 });
    const matBookB = makeMat('mat_book_cover_b', 'cloth_accent', { color: '#3B8C5A', roughness: 0.74, metalness: 0.02 });
    const matPages = makeMat('mat_book_pages', 'secondary_trim', { color: '#FFF6E5', roughness: 0.88, metalness: 0.0 });
    const matReflector = makeMat('mat_pack_reflector', 'emissive_core', {
        color: pal.accent, roughness: 0.18, metalness: 0.12,
        emissive: pal.accent, emissiveIntensity: nightMode ? 1.35 : 0.14,
        dayEmissive: pal.accent, dayEmissiveIntensity: 0.14,
        nightEmissive: pal.accent, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const decalCrest = makeCanvasDecal('decal_school_crest', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOuter = w * 0.46;
        ctx.fillStyle = pal.crestBg;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx.fill();
        ctx.lineWidth = w * 0.06;
        ctx.strokeStyle = pal.brass;
        ctx.stroke();
        ctx.fillStyle = pal.canvas;
        ctx.beginPath();
        ctx.moveTo(cx - w * 0.22, cy - h * 0.18);
        ctx.lineTo(cx + w * 0.22, cy - h * 0.18);
        ctx.lineTo(cx + w * 0.18, cy + h * 0.12);
        ctx.lineTo(cx, cy + h * 0.25);
        ctx.lineTo(cx - w * 0.18, cy + h * 0.12);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = pal.crestBg;
        ctx.font = `bold ${Math.round(w * 0.22)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('A+', cx, cy - h * 0.01, w * 0.34);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.72, metalness: 0.04 });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.campus_crimson;
        if (matByName.mat_pack_canvas) matByName.mat_pack_canvas.color.set(p.canvas);
        if (matByName.mat_pack_leather) matByName.mat_pack_leather.color.set(p.leather);
        if (matByName.mat_pack_liner) matByName.mat_pack_liner.color.set(p.liner);
        if (matByName.mat_pack_brass) matByName.mat_pack_brass.color.set(p.brass);
        if (matByName.mat_pack_bottle) matByName.mat_pack_bottle.color.set(p.bottle);
        if (matByName.mat_pack_reflector) {
            matByName.mat_pack_reflector.color.set(p.accent);
            setDayEmissive(matByName.mat_pack_reflector, p.accent, 0.14);
            setNightEmissive(matByName.mat_pack_reflector, p.accent, 1.35);
        }
    });

    // ---- 1. Stationary Back Harness & Straps on animGroup ----
    const backPadZ = L.mountZ + L.backPadThick * 0.5;
    const backPlate = markNamedPart(makeMesh('back_mount_plate', makeRoundedBox(L.packW * 0.86, L.packH * 0.84, L.backPadThick, 0.012 * S, 2, 2.4), matLiner));
    backPlate.position.set(0, L.swayPivotY + L.packCenterY, backPadZ);
    animGroup.add(backPlate);

    for (const [idx, sgn] of [-1, 1].entries()) {
        const cushion = makeMesh(`back_lumbar_pad_${idx}`, makeRoundedBox(L.packW * 0.32, L.packH * 0.66, 0.016 * S, 0.008 * S, 2, 2.4), matLiner);
        cushion.position.set(sgn * L.packW * 0.22, L.swayPivotY + L.packCenterY, L.mountZ + 0.008 * S);
        animGroup.add(cushion);

        const topLug = makeMesh(`strap_lug_top_${idx}`, makeRoundedBox(0.036 * S, 0.026 * S, 0.024 * S, 0.006 * S, 2, 2.3), matBrass);
        topLug.position.set(sgn * L.strapAnchorX, L.strapTopY, backPadZ + 0.006 * S);
        const botLug = makeMesh(`strap_lug_bot_${idx}`, makeRoundedBox(0.034 * S, 0.024 * S, 0.024 * S, 0.006 * S, 2, 2.3), matBrass);
        botLug.position.set(sgn * L.strapAnchorX, L.strapBotY, backPadZ + 0.006 * S);
        animGroup.add(topLug, botLug);

        if (strapMode === 'worn') {
            const strapGeo = makeTorsoConformedStrap(
                { torsoHalfW: L.torsoHalfW, torsoDepth: L.torsoDepth, shoulderBridgeY: L.shoulderBridgeY, strapClearance: L.strapClearance },
                [sgn * L.strapAnchorX, L.strapTopY, backPadZ],
                [sgn * L.strapAnchorX, L.strapBotY, backPadZ],
                { mode: 'over_shoulder', strapWidth: 0.042 * S, strapThick: 0.012 * S, inBackMountSpace: true, zeroOrigin: false }
            );
            animGroup.add(markNamedPart(makeMesh(`shoulder_strap_${idx}`, strapGeo, matLeather)));
        } else {
            const tuckedGeo = makeTaperedTube([
                [sgn * L.strapAnchorX, L.strapTopY, backPadZ],
                [sgn * (L.strapAnchorX + 0.012 * S), L.strapTopY - 0.08 * S, L.mountZ + 0.006 * S],
                [sgn * (L.strapAnchorX + 0.012 * S), L.strapBotY + 0.08 * S, L.mountZ + 0.006 * S],
                [sgn * L.strapAnchorX, L.strapBotY, backPadZ]
            ], [0.020 * S, 0.022 * S, 0.022 * S, 0.018 * S], 14, 8, { profile: 'strap', aspect: 0.35, normalHint: [0, 0, -1] });
            animGroup.add(markNamedPart(makeMesh(`tucked_strap_${idx}`, tuckedGeo, matLeather)));
        }
    }

    // ---- 2. Articulated Pack Body under pack_sway_pivot ----
    const packSwayPivot = markNamedPart(mountPivotAtLocal('pack_sway_pivot', animGroup, [0, L.swayPivotY, L.swayPivotZ], {
        role: 'pack_sway', kind: 'rigid_pivot', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-4, 14], z: [-5, 5] }
    }));

    const packCenterZ = L.packD * 0.5;
    const bodyShell = markNamedPart(makeMesh('pack_main_body', makeRoundedBox(L.packW, L.packH * 0.86, L.packD, 0.036 * S, { segments: 3, smoothness: 2.45, taper: 0.94 }), matCanvas));
    bodyShell.position.set(0, L.packCenterY - L.packH * 0.07, packCenterZ);
    packSwayPivot.add(bodyShell);

    // Openable recessed top compartment bay (real interior cavity when flap opens)
    const bayH = L.packH * 0.24;
    const topBay = markNamedPart(makeMesh('pack_top_bay', makeRecessedPanel(L.packW * 0.92, bayH, L.packD * 0.92, 0.022 * S, bayH * 0.78, 0.008 * S, { upAxis: '+y' }), matLiner));
    topBay.position.set(0, L.packCenterY + L.packH * 0.38, packCenterZ);
    packSwayPivot.add(topBay);

    // Textbooks & pencil nestled inside the openable top bay
    const bookY = L.packCenterY + L.packH * 0.43;
    const book1 = makeMesh('interior_book_a', makeRoundedBox(L.packW * 0.62, 0.08 * S, 0.034 * S, 0.005 * S, 2, 2.2), matBookA);
    book1.position.set(-0.02 * S, bookY, packCenterZ - 0.022 * S);
    book1.rotation.z = 0.06;
    const pages1 = makeMesh('interior_pages_a', makeRoundedBox(L.packW * 0.58, 0.074 * S, 0.026 * S, 0.003 * S, 1, 2.1), matPages);
    pages1.position.set(-0.015 * S, bookY + 0.006 * S, packCenterZ - 0.022 * S);
    pages1.rotation.z = 0.06;

    const book2 = makeMesh('interior_book_b', makeRoundedBox(L.packW * 0.56, 0.075 * S, 0.030 * S, 0.005 * S, 2, 2.2), matBookB);
    book2.position.set(0.025 * S, bookY - 0.005 * S, packCenterZ + 0.022 * S);
    book2.rotation.z = -0.05;
    const pages2 = makeMesh('interior_pages_b', makeRoundedBox(L.packW * 0.52, 0.068 * S, 0.022 * S, 0.003 * S, 1, 2.1), matPages);
    pages2.position.set(0.028 * S, bookY + 0.001 * S, packCenterZ + 0.022 * S);
    pages2.rotation.z = -0.05;
    packSwayPivot.add(book1, pages1, book2, pages2);

    // Reinforced leather bottom boot + protective brass feet
    const bootH = 0.072 * S;
    const bottomBoot = markNamedPart(makeMesh('pack_bottom_boot', makeRoundedBox(L.packW + 0.012 * S, bootH, L.packD + 0.010 * S, 0.026 * S, 2, 2.4), matLeather));
    bottomBoot.position.set(0, L.packCenterY - L.packH * 0.44, packCenterZ);
    packSwayPivot.add(bottomBoot);

    for (const [idx, sgn] of [-1, 1].entries()) {
        const footGeo = makeLatheProfile([[0, 0], [L.rFoot, 0], [L.rFoot * 0.85, 0.012 * S], [0, 0.012 * S]], 10);
        const foot = makeMesh(`bottom_stud_${idx}`, footGeo, matBrass);
        foot.position.set(sgn * L.packW * 0.30, L.packCenterY - L.packH * 0.525, packCenterZ);
        packSwayPivot.add(foot);
    }

    // Front zippered accessory pouch + zipper track + pulls + crest decal + safety reflector strip
    const pouchZ = L.packD + L.pouchD * 0.5 - 0.015 * S;
    const pouchY = L.packCenterY - L.packH * 0.14;
    const frontPouch = markNamedPart(makeMesh('front_zip_pouch', makeRoundedBox(L.pouchW, L.pouchH, L.pouchD, 0.020 * S, 2, 2.45), matCanvas));
    frontPouch.position.set(0, pouchY, pouchZ);
    packSwayPivot.add(frontPouch);

    const zipTrack = makeMesh('front_zip_track', makeRoundedBox(L.pouchW * 0.86, 0.012 * S, 0.014 * S, 0.004 * S, 1, 2.2), matBrass);
    zipTrack.position.set(0, pouchY + L.pouchH * 0.34, pouchZ + L.pouchD * 0.42);
    const zipPull = makeMesh('front_zip_pull', makeRoundedBox(0.016 * S, 0.032 * S, 0.010 * S, 0.004 * S, 1, 2.2), matBrass);
    zipPull.position.set(L.pouchW * 0.24, pouchY + L.pouchH * 0.24, pouchZ + L.pouchD * 0.50);
    zipPull.rotation.z = -0.18;
    packSwayPivot.add(zipTrack, zipPull);

    const reflectorStrip = markNamedPart(makeMesh('night_reflector_strip', makeRoundedBox(L.pouchW * 0.78, 0.016 * S, 0.012 * S, 0.005 * S, 1, 2.2), matReflector));
    reflectorStrip.position.set(0, pouchY - L.pouchH * 0.32, pouchZ + L.pouchD * 0.44);
    packSwayPivot.add(reflectorStrip);

    // School crest embroidered decal on front pouch
    mountSurfaceDecal('school_crest_patch', frontPouch, decalCrest, [0.088 * S, 0.088 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', offsetUV: [0, 0.004 * S], parent: packSwayPivot
    });

    // Asymmetric enamel pin button on upper-left (-X) of front pouch
    const pinGeo = makeLatheProfile([[0, 0], [L.rPin, 0], [L.rPin * 0.92, 0.009 * S], [0, 0.011 * S]], 12);
    pinGeo.rotateX(Math.PI * 0.5);
    const enamelPin = makeMesh('asymmetric_enamel_pin', pinGeo, matBrass);
    enamelPin.position.set(-L.pouchW * 0.34, pouchY + L.pouchH * 0.16, pouchZ + L.pouchD * 0.46);
    packSwayPivot.add(enamelPin);

    // Twin front leather vertical buckle straps
    for (const [idx, sgn] of [-1, 1].entries()) {
        const fStrap = makeMesh(`front_buckle_strap_${idx}`, makeRoundedBox(0.032 * S, L.packH * 0.54, 0.014 * S, 0.005 * S, 2, 2.3), matLeather);
        fStrap.position.set(sgn * L.packW * 0.27, L.packCenterY - L.packH * 0.06, L.packD + 0.004 * S);
        const fBuckle = makeMesh(`front_brass_buckle_${idx}`, makeRoundedBox(0.042 * S, 0.036 * S, 0.018 * S, 0.006 * S, 2, 2.3), matBrass);
        fBuckle.position.set(sgn * L.packW * 0.27, L.packCenterY + L.packH * 0.04, L.packD + 0.010 * S);
        packSwayPivot.add(fStrap, fBuckle);
    }

    // Curved top carry handle (positioned behind lid hinge so open lid clears it cleanly)
    const handleY = L.packCenterY + L.packH * 0.49;
    const handleGeo = makeTaperedTube([
        [-0.068 * S, handleY - 0.015 * S, 0.018 * S],
        [-0.056 * S, handleY + 0.058 * S, 0.008 * S],
        [0, handleY + 0.072 * S, 0.006 * S],
        [0.056 * S, handleY + 0.058 * S, 0.008 * S],
        [0.068 * S, handleY - 0.015 * S, 0.018 * S]
    ], [0.013 * S, 0.015 * S, 0.016 * S, 0.015 * S, 0.013 * S], 16, 8, { profile: 'strap', aspect: 0.65, normalHint: [0, 0, 1] });
    packSwayPivot.add(markNamedPart(makeMesh('top_carry_handle', handleGeo, matLeather)));

    // Side elastic mesh/fabric pockets on both -X and +X
    for (const [idx, sgn] of [-1, 1].entries()) {
        const sidePocket = makeMesh(`side_pocket_${idx}`, makeRoundedBox(0.038 * S, 0.135 * S, L.packD * 0.68, 0.014 * S, 2, 2.4), matLiner);
        sidePocket.position.set(sgn * (L.packW * 0.5 + 0.008 * S), L.packCenterY - L.packH * 0.16, packCenterZ);
        const sideRim = makeMesh(`side_pocket_rim_${idx}`, makeRoundedBox(0.042 * S, 0.016 * S, L.packD * 0.70, 0.006 * S, 1, 2.2), matLeather);
        sideRim.position.set(sgn * (L.packW * 0.5 + 0.008 * S), L.packCenterY - L.packH * 0.16 + 0.064 * S, packCenterZ);
        packSwayPivot.add(sidePocket, sideRim);
    }

    // Asymmetric side accessories: insulated water bottle (-X) + dangling star charm (+X)
    if (hasSideAccessories) {
        const bottleGroup = makeGroup('side_water_bottle');
        const bottleGeo = makeLatheProfile([
            [0, 0],
            [L.rBottle * 0.92, 0],
            [L.rBottle, 0.016 * S],
            [L.rBottle, L.bottleH * 0.74],
            [L.rBottle * 0.62, L.bottleH * 0.86],
            [L.rBottle * 0.62, L.bottleH],
            [0, L.bottleH]
        ], 16);
        const bottleBody = markNamedPart(makeMesh('water_bottle_body', bottleGeo, matBottle));
        const capGeo = makeLatheProfile([
            [0, L.bottleH * 0.88],
            [L.rBottle * 0.72, L.bottleH * 0.88],
            [L.rBottle * 0.72, L.bottleH * 1.12],
            [L.rBottle * 0.58, L.bottleH * 1.16],
            [0, L.bottleH * 1.16]
        ], 14);
        const bottleCap = makeMesh('water_bottle_cap', capGeo, matGlassCap, false);
        bottleGroup.add(bottleBody, bottleCap);
        bottleGroup.position.set(-(L.packW * 0.5 + 0.012 * S), L.packCenterY - L.packH * 0.28, packCenterZ);
        bottleGroup.rotation.z = 0.08;
        packSwayPivot.add(bottleGroup);

        const charmPivot = markNamedPart(mountPivotAtLocal('charm_sway_pivot', packSwayPivot, [L.packW * 0.5 + 0.014 * S, L.packCenterY + L.packH * 0.08, packCenterZ + 0.025 * S], {
            role: 'charm_pendulum', kind: 'rigid_pivot', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-25, 25], z: [-25, 25] }
        }));
        const charmCord = makeMesh('charm_cord', makeTaperedTube([[0, 0, 0], [0.008 * S, -0.055 * S, 0]], [0.004 * S, 0.004 * S], 6, 6), matBrass);
        const starCharm = markNamedPart(makeMesh('safety_star_charm', makeFaceted(new THREE.OctahedronGeometry(0.028 * S, 0)), matReflector, false));
        starCharm.position.set(0.008 * S, -0.072 * S, 0);
        starCharm.scale.set(1.0, 1.0, 0.55);
        charmPivot.add(charmCord, starCharm);
    }

    // ---- 3. Articulated Top Flap Lid under flap_lid_pivot ----
    const lidHingeY = L.packCenterY + L.packH * 0.48;
    const lidHingeZ = 0.032 * S;
    const flapLidPivot = markNamedPart(mountPivotAtLocal('flap_lid_pivot', packSwayPivot, [0, lidHingeY, lidHingeZ], {
        role: 'lid_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-88, 0] }, defaultOpenRatio: 0
    }));
    const openRad = -openAmount * (82 * Math.PI / 180);
    const flapLidOffset = makeOffsetGroup(flapLidPivot, 'flap_lid_offset', { rot: [openRad, 0, 0], pos: [0, 0, 0] });

    const lidSpanZ = L.packD - lidHingeZ + 0.016 * S;
    const lidTop = markNamedPart(makeMesh('flap_lid_top', makeRoundedBox(L.packW + 0.014 * S, L.lidThick, lidSpanZ, 0.016 * S, 2, 2.5), matCanvas));
    lidTop.position.set(0, L.lidThick * 0.42, lidSpanZ * 0.5);

    const lidFrontLip = markNamedPart(makeMesh('flap_lid_front_lip', makeRoundedBox(L.packW + 0.014 * S, L.lidLipH, 0.028 * S, 0.014 * S, 2, 2.45), matCanvas));
    lidFrontLip.position.set(0, -L.lidLipH * 0.46 + L.lidThick * 0.35, lidSpanZ - 0.010 * S);
    lidFrontLip.rotation.x = -0.08;

    const lidTrim = makeMesh('flap_lid_piping', makeRoundedBox(L.packW + 0.020 * S, 0.018 * S, 0.032 * S, 0.008 * S, 2, 2.3), matLeather);
    lidTrim.position.set(0, -L.lidLipH + L.lidThick * 0.45, lidSpanZ - 0.004 * S);
    flapLidOffset.add(lidTop, lidFrontLip, lidTrim);

    for (const [idx, sgn] of [-1, 1].entries()) {
        const claspTab = makeMesh(`lid_clasp_tab_${idx}`, makeRoundedBox(0.034 * S, 0.068 * S, 0.014 * S, 0.005 * S, 2, 2.3), matLeather);
        claspTab.position.set(sgn * L.packW * 0.27, -L.lidLipH * 0.65, lidSpanZ + 0.008 * S);
        const snapStud = makeMesh(`lid_snap_stud_${idx}`, makeLatheProfile([[0, 0], [0.011 * S, 0], [0.011 * S, 0.008 * S], [0, 0.010 * S]], 10), matBrass);
        snapStud.rotation.x = Math.PI * 0.5;
        snapStud.position.set(sgn * L.packW * 0.27, -L.lidLipH * 0.80, lidSpanZ + 0.014 * S);
        flapLidOffset.add(claspTab, snapStud);
    }

    // ---- 4. Sockets & Colliders ----
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'backpack' });
    addSocket('interior_socket', packSwayPivot, [0, L.packCenterY + L.packH * 0.36, packCenterZ], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'tome'] });
    addSocket('top_stack', flapLidOffset, [0, L.lidThick * 0.92, lidSpanZ * 0.5], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addCollider({
        name: 'col_pack_body', type: 'box', parentNode: packSwayPivot,
        center: [0, L.packCenterY, packCenterZ + 0.012 * S],
        halfExtents: [L.packW * 0.54, L.packH * 0.52, (L.packD + L.pouchD) * 0.52], layer: 'equipment'
    });
    addCollider({
        name: 'col_pack_lid', type: 'box', parentNode: flapLidOffset,
        center: [0, 0, lidSpanZ * 0.5],
        halfExtents: [L.packW * 0.54, L.lidThick * 0.8, lidSpanZ * 0.54], layer: 'equipment'
    });
    addCollider({
        name: 'col_back_harness', type: 'box', parentNode: animGroup,
        center: [0, L.swayPivotY + L.packCenterY, backPadZ],
        halfExtents: [L.packW * 0.46, L.packH * 0.44, L.backPadThick * 0.8], layer: 'equipment'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked',
        rigMetrics: {}
    });
}