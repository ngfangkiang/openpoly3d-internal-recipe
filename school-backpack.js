// Asset: school_backpack | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Archetype: wearable_accessory (#5) | Rig: hinge_mechanism | Pivot: attach-point (locked)
// Features: Host-envelope clearance, torso-conformed straps, hinged top flap + recessed interior, asymmetric gear cluster

export const meta = {
    id: 'school_backpack',
    name: 'Campus School Backpack',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.36, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_back', 'openable_flap', 'storage_pack'],
    sceneTags: ['backpack', 'school', 'campus', 'wearable', 'back_mount'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'classic_navy', options: ['classic_navy', 'crimson_academy', 'forest_scout'] },
        strapMode: { type: 'select', group: 'proportion', default: 'worn', options: ['worn', 'tucked'] },
        packFullness: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.1 },
        hasSideGear: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Classic Campus Pack', values: { colorway: 'classic_navy', strapMode: 'worn', packFullness: 1.0, hasSideGear: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Tucked Slim Pack', values: { colorway: 'classic_navy', strapMode: 'tucked', packFullness: 0.85, hasSideGear: false, openAmount: 0.0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Loaded Academy Pack', values: { colorway: 'crimson_academy', strapMode: 'worn', packFullness: 1.25, hasSideGear: true, openAmount: 0.4, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Commuter', values: { colorway: 'forest_scout', strapMode: 'worn', packFullness: 1.05, hasSideGear: true, openAmount: 0.2, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open Flap Study', values: { colorway: 'crimson_academy', strapMode: 'tucked', packFullness: 1.15, hasSideGear: false, openAmount: 0.6, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['campus_messenger_bag', 'school_desk_chair', 'student_notebook_stack', 'campus_bicycle'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, strictLayout,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeTaperedTube, makeLatheProfile, makeBeveledExtrude, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal,
        inferEquipmentRoleProfile, evalWearableClearance, makeTorsoConformedStrap,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['classic_navy', 'crimson_academy', 'forest_scout'], 'classic_navy');
    const strapMode = pick(options.strapMode, ['worn', 'tucked'], 'worn');
    const packFullness = clamp(options.packFullness, 0.85, 1.25, 1.0);
    const hasSideGear = options.hasSideGear !== undefined ? Boolean(options.hasSideGear) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, strapMode, packFullness, hasSideGear, openAmount, nightMode, scale: S });

    const PALETTES = {
        classic_navy: {
            canvas: '#2B4C7E', canvasDark: '#1F375D', leather: '#9C6B3F',
            meshPad: '#374254', metal: '#D4A24C', cream: '#FFF6E5',
            accent: '#FF9E2C', bottleLiquid: '#3CC6B8', bookA: '#C93B4B', bookB: '#3B8C5A'
        },
        crimson_academy: {
            canvas: '#B83846', canvasDark: '#872430', leather: '#5A3A22',
            meshPad: '#3A353B', metal: '#D4A24C', cream: '#FFF6E5',
            accent: '#FFB84D', bottleLiquid: '#4DA6E8', bookA: '#2F6FD6', bookB: '#D4A24C'
        },
        forest_scout: {
            canvas: '#3B6E52', canvasDark: '#294E3A', leather: '#B07645',
            meshPad: '#36443D', metal: '#C89B4B', cream: '#FFF6E5',
            accent: '#00E5FF', bottleLiquid: '#F09A3E', bookA: '#C93B4B', bookB: '#2F6FD6'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.classic_navy;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('backpack', {
        pauldronsTier: roleProfile.recommendedPauldronsTier || 1,
        buildWidth: roleProfile.hostBuildWidth || 1.0,
        fitClearance: 1.0
    });

    const packW = 0.34 * S;
    const packH = 0.42 * S;
    const packD = 0.165 * S * packFullness;
    const backClearZ = Math.max(0.012 * S, (clr.backClearZ || 0.014) * S);
    const swayPivotY = 0.145 * S;
    const swayPivotZ = backClearZ + 0.014 * S;

    const L = strictLayout({
        S,
        packW,
        packH,
        packD,
        backClearZ,
        swayPivotY,
        swayPivotZ,
        bodyCenterY: -0.155 * S,
        bodyCenterZ: packD * 0.5 + 0.008 * S,
        bootH: 0.095 * S,
        pouchW: packW * 0.78,
        pouchH: packH * 0.36,
        pouchD: 0.052 * S * packFullness,
        strapX: Math.min(packW * 0.33, (clr.torsoHalfW || 0.15) * 0.76 * S),
        strapTopY: swayPivotY - 0.012 * S,
        strapBotY: swayPivotY - packH * 0.76,
        flapHingeY: -0.155 * S + packH * 0.46,
        flapHingeZ: 0.022 * S,
        flapTopLen: packD + 0.024 * S,
        flapFrontDrop: packH * 0.36,
        rBottle: 0.034 * S,
        bottleH: 0.165 * S,
        rScroll: 0.024 * S,
        scrollLen: 0.25 * S,
        rRivet: 0.0075 * S,
        rRing: 0.014 * S
    });

    const matCanvas = makeMat('mat_pack_canvas', 'primary_surface', {
        color: pal.canvas, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matCanvasDark = makeMat('mat_pack_canvas_dark', 'primary_surface', {
        color: pal.canvasDark, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matLeather = makeMat('mat_pack_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.68, metalness: 0.04, microKind: 'leather'
    });
    const matMeshPad = makeMat('mat_pack_mesh', 'cloth_accent', {
        color: pal.meshPad, roughness: 0.90, metalness: 0.01, microKind: 'cloth'
    });
    const matMetal = makeMat('mat_pack_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matCream = makeMat('mat_pack_cream', 'cloth_accent', {
        color: pal.cream, roughness: 0.78, metalness: 0.02, microKind: 'cloth'
    });
    const matReflector = makeMat('mat_pack_reflector', 'emissive_core', {
        color: pal.accent, roughness: 0.24, metalness: 0.12,
        emissive: pal.accent, emissiveIntensity: nightMode ? 1.35 : 0.14,
        dayEmissive: pal.accent, dayEmissiveIntensity: 0.14,
        nightEmissive: pal.accent, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    const matGlass = makeMat('mat_bottle_glass', 'glass_clear', {
        color: '#E6F7FF', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.44, depthWrite: false
    });
    const matLiquid = makeMat('mat_bottle_liquid', 'organic_skin', {
        color: pal.bottleLiquid, roughness: 0.16, metalness: 0.06
    });
    const matBookA = makeMat('mat_book_a', 'cloth_accent', {
        color: pal.bookA, roughness: 0.62, metalness: 0.04
    });
    const matBookB = makeMat('mat_book_b', 'cloth_accent', {
        color: pal.bookB, roughness: 0.62, metalness: 0.04
    });

    const matCrestDecal = makeCanvasDecal('decal_academy_crest', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.44;
        ctx.fillStyle = pal.cream;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.lineWidth = w * 0.045;
        ctx.strokeStyle = pal.metal;
        ctx.stroke();
        ctx.fillStyle = pal.canvas;
        ctx.beginPath();
        ctx.moveTo(cx, cy - r * 0.62);
        ctx.lineTo(cx + r * 0.50, cy - r * 0.34);
        ctx.lineTo(cx + r * 0.42, cy + r * 0.28);
        ctx.lineTo(cx, cy + r * 0.64);
        ctx.lineTo(cx - r * 0.42, cy + r * 0.28);
        ctx.lineTo(cx - r * 0.50, cy - r * 0.34);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = pal.metal;
        ctx.font = `bold ${Math.round(w * 0.26)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('A+', cx, cy + w * 0.02, w * 0.56);
    }, { size: 256, clipCircle: true, roughness: 0.58, metalness: 0.08 });

    const matNameTagDecal = makeCanvasDecal('decal_name_tag', (ctx, w, h) => {
        ctx.fillStyle = '#FFF6E5';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.leather;
        ctx.lineWidth = 10;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#2B3442';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('CLASS 3-A', w * 0.5, h * 0.38, w * 0.82);
        ctx.strokeStyle = '#9BA5B4';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(w * 0.16, h * 0.72);
        ctx.lineTo(w * 0.84, h * 0.72);
        ctx.stroke();
    }, { width: 256, height: 128, roughness: 0.72, metalness: 0.02 });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.classic_navy;
        if (matByName.mat_pack_canvas) matByName.mat_pack_canvas.color.set(p.canvas);
        if (matByName.mat_pack_canvas_dark) matByName.mat_pack_canvas_dark.color.set(p.canvasDark);
        if (matByName.mat_pack_leather) matByName.mat_pack_leather.color.set(p.leather);
        if (matByName.mat_pack_mesh) matByName.mat_pack_mesh.color.set(p.meshPad);
        if (matByName.mat_pack_metal) matByName.mat_pack_metal.color.set(p.metal);
        if (matByName.mat_bottle_liquid) matByName.mat_bottle_liquid.color.set(p.bottleLiquid);
        if (matByName.mat_book_a) matByName.mat_book_a.color.set(p.bookA);
        if (matByName.mat_book_b) matByName.mat_book_b.color.set(p.bookB);
        if (matByName.mat_pack_reflector) {
            matByName.mat_pack_reflector.color.set(p.accent);
            setDayEmissive(matByName.mat_pack_reflector, p.accent, 0.14);
            setNightEmissive(matByName.mat_pack_reflector, p.accent, 1.35);
        }
    });

    // ---- 1. Back-Mount Harness & Torso-Conformed Straps (on animGroup) ----
    const harnessPlate = markNamedPart(makeMesh(
        'back_mount_plate',
        makeRoundedBox(L.packW * 0.78, L.packH * 0.78, 0.020 * S, 0.008 * S, 2, 2.4),
        matMeshPad
    ));
    harnessPlate.position.set(0, L.swayPivotY + L.bodyCenterY + 0.01 * S, L.backClearZ);
    animGroup.add(harnessPlate);

    for (const [idx, sgn] of [-1, 1].entries()) {
        const sideTag = idx === 0 ? 'l' : 'r';
        const startAnchor = [sgn * L.strapX, L.strapTopY, L.backClearZ + 0.004 * S];
        const endAnchor = [sgn * L.strapX, L.strapBotY, L.backClearZ + 0.004 * S];

        const topTab = makeMesh(`strap_anchor_top_${sideTag}`, makeRoundedBox(0.046 * S, 0.036 * S, 0.018 * S, 0.006 * S, 2, 2.3), matLeather);
        topTab.position.set(startAnchor[0], startAnchor[1], startAnchor[2]);
        const botTab = makeMesh(`strap_anchor_bot_${sideTag}`, makeRoundedBox(0.042 * S, 0.032 * S, 0.018 * S, 0.006 * S, 2, 2.3), matLeather);
        botTab.position.set(endAnchor[0], endAnchor[1], endAnchor[2]);
        animGroup.add(topTab, botTab);

        if (strapMode === 'worn') {
            const strapGeo = makeTorsoConformedStrap(clr, startAnchor, endAnchor, {
                mode: 'over_shoulder',
                strapWidth: 0.044 * S,
                strapThick: 0.012 * S,
                clearance: (clr.strapClearance || 0.014) * S,
                inBackMountSpace: true,
                zeroOrigin: false
            });
            const strapMesh = markNamedPart(makeMesh(`shoulder_strap_${sideTag}`, strapGeo, matCanvas));
            animGroup.add(strapMesh);
        } else {
            const tuckedPts = [
                [sgn * L.strapX, L.strapTopY, L.backClearZ - 0.002 * S],
                [sgn * (L.strapX + 0.010 * S), (L.strapTopY + L.strapBotY) * 0.52, L.backClearZ - 0.010 * S],
                [sgn * L.strapX, L.strapBotY, L.backClearZ - 0.002 * S]
            ];
            const tuckedStrap = markNamedPart(makeMesh(
                `tucked_strap_${sideTag}`,
                makeTaperedTube(tuckedPts, [0.022 * S, 0.022 * S, 0.020 * S], 12, 8, { profile: 'strap', aspect: 0.28, normalHint: [0, 0, -1] }),
                matCanvas
            ));
            const keeper = makeMesh(`strap_keeper_${sideTag}`, makeRoundedBox(0.050 * S, 0.020 * S, 0.016 * S, 0.005 * S, 2, 2.3), matLeather);
            keeper.position.set(sgn * (L.strapX + 0.008 * S), (L.strapTopY + L.strapBotY) * 0.52, L.backClearZ - 0.008 * S);
            animGroup.add(tuckedStrap, keeper);
        }
    }

    // ---- 2. Main Pack Sway Pivot (Zeroed Rest Pose, strict -4° X back-clip cap) ----
    const packSwayPivot = markNamedPart(mountPivotAtLocal('pack_sway_pivot', animGroup, [0, L.swayPivotY, L.swayPivotZ], {
        role: 'pack_sway',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x', 'z'],
        limitsDeg: { x: [-4, 14], z: [-5, 5] }
    }));

    // Main canvas body (tapered chunky vinyl-chibi silhouette)
    const mainBody = markNamedPart(makeMesh(
        'pack_main_body',
        makeRoundedBox(L.packW, L.packH * 0.88, L.packD, 0.036 * S, { segments: 2, smoothness: 2.45, taper: 0.90, taperAnchor: 'bottom' }),
        matCanvas
    ));
    mainBody.position.set(0, L.bodyCenterY - 0.012 * S, L.bodyCenterZ);
    packSwayPivot.add(mainBody);

    // Recessed open-top compartment collar (visible when flap opens!)
    const topCavity = markNamedPart(makeMesh(
        'pack_top_cavity',
        makeRecessedPanel(L.packW * 0.84, 0.058 * S, L.packD * 0.84, 0.020 * S, 0.044 * S, 0.006 * S, { upAxis: '+y' }),
        matCanvasDark
    ));
    topCavity.position.set(0, L.bodyCenterY + L.packH * 0.405, L.bodyCenterZ);
    packSwayPivot.add(topCavity);

    // Textbooks inside the open-top compartment (storytelling payload when openAmount > 0)
    const bookA = makeMesh('interior_textbook_a', makeRoundedBox(L.packW * 0.64, 0.072 * S, 0.032 * S, 0.005 * S, 2, 2.2), matBookA);
    bookA.position.set(-0.012 * S, L.bodyCenterY + L.packH * 0.425, L.bodyCenterZ - 0.018 * S);
    bookA.rotation.z = 0.04;
    const bookAPages = makeMesh('interior_textbook_a_pages', makeRoundedBox(L.packW * 0.60, 0.066 * S, 0.024 * S, 0.003 * S, 1, 2.0), matCream);
    bookAPages.position.set(-0.012 * S, L.bodyCenterY + L.packH * 0.432, L.bodyCenterZ - 0.018 * S);
    bookAPages.rotation.z = 0.04;

    const bookB = makeMesh('interior_textbook_b', makeRoundedBox(L.packW * 0.58, 0.068 * S, 0.028 * S, 0.005 * S, 2, 2.2), matBookB);
    bookB.position.set(0.016 * S, L.bodyCenterY + L.packH * 0.420, L.bodyCenterZ + 0.018 * S);
    bookB.rotation.z = -0.05;
    packSwayPivot.add(bookA, bookAPages, bookB);

    // Reinforced leather bottom boot (stepped slightly wider for zero Z-fighting)
    const leatherBoot = markNamedPart(makeMesh(
        'pack_leather_boot',
        makeRoundedBox(L.packW + 0.014 * S, L.bootH, L.packD + 0.014 * S, 0.028 * S, { segments: 2, smoothness: 2.35, taper: 0.96, taperAnchor: 'bottom' }),
        matLeather
    ));
    leatherBoot.position.set(0, L.bodyCenterY - L.packH * 0.44 + L.bootH * 0.42, L.bodyCenterZ);
    packSwayPivot.add(leatherBoot);

    // Quilted lumbar back cushions (back_34 detail)
    for (const [idx, sgn] of [-1, 1].entries()) {
        const tag = idx === 0 ? 'l' : 'r';
        const cushion = makeMesh(`back_cushion_${tag}`, makeRoundedBox(L.packW * 0.34, L.packH * 0.62, 0.022 * S, 0.010 * S, 2, 2.5), matMeshPad);
        cushion.position.set(sgn * L.packW * 0.22, L.bodyCenterY - 0.01 * S, 0.006 * S);
        packSwayPivot.add(cushion);
    }

    // Back collar name-tag window
    const nameTagFrame = makeMesh('back_nametag_frame', makeRoundedBox(0.095 * S, 0.048 * S, 0.010 * S, 0.004 * S, 2, 2.2), matLeather);
    nameTagFrame.position.set(0, L.bodyCenterY + L.packH * 0.33, 0.004 * S);
    packSwayPivot.add(nameTagFrame);
    mountSurfaceDecal('back_nametag_card', nameTagFrame, matNameTagDecal, [0.078 * S, 0.036 * S], {
        face: '-z', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: packSwayPivot
    });

    // Sculpted arched top grab handle (anchored behind flap hinge so 0 -> 110° open never clips!)
    const handlePts = [
        [-0.068 * S, L.flapHingeY - 0.008 * S, L.flapHingeZ - 0.016 * S],
        [-0.056 * S, L.flapHingeY + 0.056 * S, L.flapHingeZ - 0.026 * S],
        [0, L.flapHingeY + 0.072 * S, L.flapHingeZ - 0.030 * S],
        [0.056 * S, L.flapHingeY + 0.056 * S, L.flapHingeZ - 0.026 * S],
        [0.068 * S, L.flapHingeY - 0.008 * S, L.flapHingeZ - 0.016 * S]
    ];
    const topHandle = markNamedPart(makeMesh(
        'pack_top_handle',
        makeTaperedTube(handlePts, [0.011 * S, 0.012 * S, 0.014 * S, 0.012 * S, 0.011 * S], 14, 8),
        matLeather
    ));
    const handleGrip = makeMesh('pack_handle_grip', makeRoundedBox(0.068 * S, 0.026 * S, 0.026 * S, 0.010 * S, 2, 2.4), matCanvasDark);
    handleGrip.position.set(0, L.flapHingeY + 0.070 * S, L.flapHingeZ - 0.030 * S);
    packSwayPivot.add(topHandle, handleGrip);

    // Front zippered pouch + zipper track + tilted pull + localized safety reflector strip
    const frontPouch = markNamedPart(makeMesh(
        'front_zip_pouch',
        makeRoundedBox(L.pouchW, L.pouchH, L.pouchD, 0.020 * S, 2, 2.4),
        matCanvas
    ));
    frontPouch.position.set(0, L.bodyCenterY - L.packH * 0.19, L.bodyCenterZ + L.packD * 0.5 + L.pouchD * 0.34);
    packSwayPivot.add(frontPouch);

    const zipTrack = makeMesh('front_zip_track', makeRoundedBox(L.pouchW * 0.86, 0.014 * S, 0.010 * S, 0.004 * S, 1, 2.0), matMetal);
    zipTrack.position.set(0, L.bodyCenterY - L.packH * 0.19 + L.pouchH * 0.30, L.bodyCenterZ + L.packD * 0.5 + L.pouchD * 0.82);
    const zipPull = makeMesh('front_zip_pull', makeRoundedBox(0.014 * S, 0.030 * S, 0.008 * S, 0.004 * S, 1, 2.2), matMetal);
    zipPull.position.set(L.pouchW * 0.24, L.bodyCenterY - L.packH * 0.19 + L.pouchH * 0.20, L.bodyCenterZ + L.packD * 0.5 + L.pouchD * 0.87);
    zipPull.rotation.z = -0.22;

    const reflectorStrip = markNamedPart(makeMesh(
        'front_safety_reflector',
        makeRoundedBox(L.pouchW * 0.68, 0.018 * S, 0.010 * S, 0.005 * S, 2, 2.3),
        matReflector
    ));
    reflectorStrip.position.set(0, L.bodyCenterY - L.packH * 0.19 - L.pouchH * 0.26, L.bodyCenterZ + L.packD * 0.5 + L.pouchD * 0.82);
    packSwayPivot.add(zipTrack, zipPull, reflectorStrip);

    // Classic leather diamond lash tab (upper-right front)
    const lashPts = [[-0.022 * S, 0], [0, 0.022 * S], [0.022 * S, 0], [0, -0.022 * S]];
    const lashTab = makeMesh('front_lash_tab', makeBeveledExtrude(lashPts, 0.009 * S, 0.0025 * S, { axis: 'z', bevelSegments: 2 }), matLeather);
    lashTab.position.set(L.pouchW * 0.34, L.bodyCenterY - L.packH * 0.19 + L.pouchH * 0.02, L.bodyCenterZ + L.packD * 0.5 + L.pouchD * 0.82);
    packSwayPivot.add(lashTab);

    // Side pockets + brass D-rings on both sides
    for (const [idx, sgn] of [-1, 1].entries()) {
        const tag = idx === 0 ? 'l' : 'r';
        const sidePocket = markNamedPart(makeMesh(
            `side_pocket_${tag}`,
            makeRoundedBox(0.036 * S, L.packH * 0.34, L.packD * 0.70, 0.014 * S, 2, 2.4),
            matMeshPad
        ));
        sidePocket.position.set(sgn * (L.packW * 0.5 + 0.008 * S), L.bodyCenterY - L.packH * 0.22, L.bodyCenterZ);

        const pocketRim = makeMesh(`side_pocket_rim_${tag}`, makeRoundedBox(0.040 * S, 0.016 * S, L.packD * 0.72, 0.006 * S, 2, 2.3), matLeather);
        pocketRim.position.set(sgn * (L.packW * 0.5 + 0.008 * S), L.bodyCenterY - L.packH * 0.06, L.bodyCenterZ);

        const dRing = makeMesh(`side_dring_${tag}`, new THREE.TorusGeometry(L.rRing, 0.0038 * S, 6, 12), matMetal);
        dRing.position.set(sgn * (L.packW * 0.5 + 0.012 * S), L.bodyCenterY + L.packH * 0.18, L.bodyCenterZ + 0.012 * S);
        dRing.rotation.y = Math.PI * 0.5;
        packSwayPivot.add(sidePocket, pocketRim, dRing);
    }

    // ---- 3. Asymmetric Side Gear Cluster (hasSideGear structural knob) ----
    if (hasSideGear) {
        // +X side: Reusable water bottle (opaque liquid core + glass_clear shell + cap + carry loop)
        const bottleGroup = makeGroup('side_water_bottle');
        bottleGroup.position.set(L.packW * 0.5 + 0.016 * S, L.bodyCenterY - L.packH * 0.08, L.bodyCenterZ);
        bottleGroup.rotation.z = -0.06 + (rand() - 0.5) * 0.04;

        const bottleProfile = [
            [0, 0], [L.rBottle * 0.92, 0], [L.rBottle, 0.018 * S],
            [L.rBottle, L.bottleH * 0.76], [L.rBottle * 0.68, L.bottleH * 0.90],
            [L.rBottle * 0.64, L.bottleH], [0, L.bottleH]
        ];
        const bottleShell = markNamedPart(makeMesh('water_bottle_shell', makeLatheProfile(bottleProfile, 14), matGlass, false));
        const liquidProfile = [
            [0, 0.008 * S], [L.rBottle * 0.80, 0.008 * S], [L.rBottle * 0.84, 0.022 * S],
            [L.rBottle * 0.84, L.bottleH * 0.64], [0, L.bottleH * 0.64]
        ];
        const bottleLiquid = makeMesh('water_bottle_liquid', makeLatheProfile(liquidProfile, 12), matLiquid);
        const bottleCap = makeMesh('water_bottle_cap', makeRoundedBox(L.rBottle * 1.42, 0.028 * S, L.rBottle * 1.42, 0.008 * S, 2, 2.3), matLeather);
        bottleCap.position.set(0, L.bottleH + 0.010 * S, 0);
        const bottleLoop = makeMesh('water_bottle_loop', new THREE.TorusGeometry(0.015 * S, 0.0038 * S, 6, 10), matMetal);
        bottleLoop.position.set(0, L.bottleH + 0.032 * S, 0);
        bottleGroup.add(bottleLiquid, bottleShell, bottleCap, bottleLoop);
        packSwayPivot.add(bottleGroup);

        // -X side: Rolled campus sketch scroll + dangling glowing star charm on D-ring
        const scrollGroup = makeGroup('side_sketch_scroll');
        scrollGroup.position.set(-(L.packW * 0.5 + 0.016 * S), L.bodyCenterY - L.packH * 0.02, L.bodyCenterZ - 0.004 * S);
        scrollGroup.rotation.z = 0.09 + (rand() - 0.5) * 0.04;

        const scrollProfile = [
            [0, 0], [L.rScroll, 0], [L.rScroll * 0.96, L.scrollLen * 0.5], [L.rScroll, L.scrollLen], [0, L.scrollLen]
        ];
        const scrollPaper = markNamedPart(makeMesh('sketch_scroll_roll', makeLatheProfile(scrollProfile, 12), matCream));
        const scrollBand = makeMesh('sketch_scroll_band', makeRoundedBox(L.rScroll * 2.25, 0.022 * S, L.rScroll * 2.25, 0.006 * S, 2, 2.2), matBookA);
        scrollBand.position.set(0, L.scrollLen * 0.52, 0);
        scrollGroup.add(scrollPaper, scrollBand);
        packSwayPivot.add(scrollGroup);

        // Dangling star keychain charm on -X D-ring (localized emissive focal accent)
        const charmLink = makeMesh('keychain_link', makeTaperedTube([[0, 0, 0], [0, -0.034 * S, 0.004 * S]], [0.0035 * S, 0.0035 * S], 6, 6), matMetal);
        charmLink.position.set(-(L.packW * 0.5 + 0.014 * S), L.bodyCenterY + L.packH * 0.17, L.bodyCenterZ + 0.014 * S);
        const charmStar = markNamedPart(makeMesh('keychain_star_charm', makeFaceted(new THREE.OctahedronGeometry(0.020 * S, 0)), matReflector, false));
        charmStar.position.set(-(L.packW * 0.5 + 0.014 * S), L.bodyCenterY + L.packH * 0.17 - 0.046 * S, L.bodyCenterZ + 0.018 * S);
        charmStar.scale.set(1.0, 1.15, 0.52);
        packSwayPivot.add(charmLink, charmStar);
    }

    // ---- 4. Hinged Top Flap Lid (Zeroed Rest Pose + makeOffsetGroup for openAmount) ----
    const flapLidPivot = markNamedPart(mountPivotAtLocal('flap_lid_pivot', packSwayPivot, [0, L.flapHingeY, L.flapHingeZ], {
        role: 'lid_hinge',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-110, 0] },
        defaultOpenRatio: openAmount
    }));

    const flapOpenRad = -openAmount * (88 * Math.PI / 180);
    const flapOpenOffset = makeOffsetGroup(flapLidPivot, 'flap_lid_open_offset', { rot: [flapOpenRad, 0, 0] });

    // Top curved flap crown
    const flapCrown = markNamedPart(makeMesh(
        'flap_lid_crown',
        makeRoundedBox(L.packW + 0.020 * S, 0.034 * S, L.flapTopLen, 0.015 * S, 2, 2.45),
        matCanvas
    ));
    flapCrown.position.set(0, 0.016 * S, L.flapTopLen * 0.48);
    flapOpenOffset.add(flapCrown);

    // Front drooping flap apron
    const flapApron = markNamedPart(makeMesh(
        'flap_lid_apron',
        makeRoundedBox(L.packW + 0.018 * S, L.flapFrontDrop, 0.026 * S, 0.012 * S, { segments: 2, smoothness: 2.4, taper: 1.04, taperAnchor: 'bottom' }),
        matCanvas
    ));
    flapApron.position.set(0, -L.flapFrontDrop * 0.44 + 0.012 * S, L.flapTopLen - 0.008 * S);
    flapOpenOffset.add(flapApron);

    // Leather trim piping along flap bottom hem
    const flapHemTrim = makeMesh('flap_hem_trim', makeRoundedBox(L.packW + 0.022 * S, 0.018 * S, 0.030 * S, 0.007 * S, 2, 2.3), matLeather);
    flapHemTrim.position.set(0, -L.flapFrontDrop * 0.88 + 0.012 * S, L.flapTopLen - 0.008 * S);
    flapOpenOffset.add(flapHemTrim);

    // Circular Academy Crest Patch decal on flap front apron
    mountSurfaceDecal('flap_academy_crest', flapApron, matCrestDecal, [0.088 * S, 0.088 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: flapOpenOffset
    });

    // Twin chunky leather buckle straps + oversized brass buckles + rivets on flap
    for (const [idx, sgn] of [-1, 1].entries()) {
        const tag = idx === 0 ? 'l' : 'r';
        const sx = sgn * L.packW * 0.27;

        const strapTop = makeMesh(`flap_strap_top_${tag}`, makeRoundedBox(0.030 * S, 0.012 * S, L.flapTopLen * 0.88, 0.004 * S, 1, 2.2), matLeather);
        strapTop.position.set(sx, 0.034 * S, L.flapTopLen * 0.48);

        const strapFront = makeMesh(`flap_strap_front_${tag}`, makeRoundedBox(0.030 * S, L.flapFrontDrop * 1.02, 0.012 * S, 0.004 * S, 1, 2.2), matLeather);
        strapFront.position.set(sx, -L.flapFrontDrop * 0.44 + 0.012 * S, L.flapTopLen + 0.006 * S);

        const buckleFrame = markNamedPart(makeMesh(
            `flap_buckle_${tag}`,
            makeRecessedPanel(0.042 * S, 0.044 * S, 0.014 * S, 0.008 * S, 0.008 * S, 0.003 * S, { upAxis: '+z' }),
            matMetal
        ));
        buckleFrame.position.set(sx, -L.flapFrontDrop * 0.68 + 0.012 * S, L.flapTopLen + 0.010 * S);

        const bucklePin = makeMesh(`flap_buckle_pin_${tag}`, makeRoundedBox(0.007 * S, 0.024 * S, 0.007 * S, 0.002 * S, 1, 2.0), matMetal);
        bucklePin.position.set(sx, -L.flapFrontDrop * 0.68 + 0.012 * S, L.flapTopLen + 0.016 * S);

        const rivet = makeMesh(`flap_rivet_${tag}`, new THREE.SphereGeometry(L.rRivet, 8, 6), matMetal);
        rivet.position.set(sx, -L.flapFrontDrop * 0.16 + 0.012 * S, L.flapTopLen + 0.012 * S);

        flapOpenOffset.add(strapTop, strapFront, buckleFrame, bucklePin, rivet);
    }

    // ---- 5. Standard Sockets & Analytical Colliders ----
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'backpack' });
    addSocket('interior_socket', packSwayPivot, [0, L.bodyCenterY + L.packH * 0.36, L.bodyCenterZ], [0, 0, 0], {
        accepts: ['pickup', 'prop_small', 'tome']
    });
    addSocket('top_stack', flapOpenOffset, [0, 0.036 * S, L.flapTopLen * 0.48], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });

    addCollider({
        name: 'col_pack_body',
        type: 'box',
        parentNode: packSwayPivot,
        center: [0, L.bodyCenterY, L.bodyCenterZ + 0.01 * S],
        halfExtents: [L.packW * 0.56, L.packH * 0.48, L.packD * 0.62],
        layer: 'equipment'
    });
    addCollider({
        name: 'col_pack_flap',
        type: 'box',
        parentNode: flapOpenOffset,
        center: [0, -L.flapFrontDrop * 0.25, L.flapTopLen * 0.55],
        halfExtents: [L.packW * 0.54, L.flapFrontDrop * 0.52, L.flapTopLen * 0.52],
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