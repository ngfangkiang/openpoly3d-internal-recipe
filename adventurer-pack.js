// Asset: adventurer_pack | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Host-envelope-aware wearable rucksack with conformed straps, hinged top flap, recessed interior, bottom bedroll sling & asymmetric swinging camp lantern.

export const meta = {
    id: 'adventurer_pack',
    name: 'Adventurer Pack',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_back', 'openable_flap', 'detachable_gear'],
    sceneTags: ['backpack', 'adventurer', 'wearable', 'fantasy', 'back_mount', 'camping'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ranger_leather', options: ['ranger_leather', 'royal_expedition', 'ember_scout'] },
        strapMode: { type: 'select', group: 'structure', default: 'worn', options: ['worn', 'tucked'] },
        hasBedroll: { type: 'boolean', group: 'structure', default: true },
        hasLantern: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Ranger Standard', values: { colorway: 'ranger_leather', strapMode: 'worn', hasBedroll: true, hasLantern: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Tucked', values: { colorway: 'ranger_leather', strapMode: 'tucked', hasBedroll: false, hasLantern: false, openAmount: 0.0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Expedition', values: { colorway: 'royal_expedition', strapMode: 'worn', hasBedroll: true, hasLantern: true, openAmount: 0.2, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Night Camp Open', values: { colorway: 'ember_scout', strapMode: 'worn', hasBedroll: true, hasLantern: true, openAmount: 0.6, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Light Scout', values: { colorway: 'royal_expedition', strapMode: 'tucked', hasBedroll: true, hasLantern: false, openAmount: 0.4, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['golden_vinyl_ranger', 'explorer_compass_pickup', 'camp_lantern_prop', 'ranger_bedroll_quiver'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal,
        inferEquipmentRoleProfile, evalWearableClearance, makeTorsoConformedStrap,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ranger_leather', 'royal_expedition', 'ember_scout'], 'ranger_leather');
    const strapMode = pick(options.strapMode, ['worn', 'tucked'], 'worn');
    const hasBedroll = options.hasBedroll !== undefined ? Boolean(options.hasBedroll) : true;
    const hasLantern = options.hasLantern !== undefined ? Boolean(options.hasLantern) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, strapMode, hasBedroll, hasLantern, openAmount, nightMode, scale: S });

    const PALETTES = {
        ranger_leather: { canvas: '#3B8C5A', leather: '#8C5832', darkLeather: '#52321C', bedroll: '#D9C29C', brass: '#D4A24C', flame: '#FF9E2C' },
        royal_expedition: { canvas: '#2F6FD6', leather: '#7A4D2B', darkLeather: '#3E2718', bedroll: '#E8DFCF', brass: '#E0B45A', flame: '#00E5FF' },
        ember_scout: { canvas: '#8E323C', leather: '#6E4726', darkLeather: '#3A2316', bedroll: '#C8B08A', brass: '#D49A48', flame: '#FF6E3B' }
    };
    const pal = PALETTES[colorway] || PALETTES.ranger_leather;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('backpack', {
        pauldronsTier: roleProfile.recommendedPauldronsTier,
        buildWidth: roleProfile.hostBuildWidth,
        fitClearance: 1.0
    });

    const L = strictLayout({
        S,
        backPlateW: 0.30 * S,
        backPlateH: 0.42 * S,
        backPlateD: 0.026 * S,
        backPlateZ: 0.013 * S,
        swayPivotY: 0.14 * S,
        swayPivotZ: 0.024 * S,
        bodyW: 0.34 * S,
        bodyH: 0.40 * S,
        bodyD: 0.21 * S,
        bodyCenterY: -0.15 * S,
        bodyCenterZ: 0.118 * S,
        lidHingeY: 0.048 * S,
        lidHingeZ: 0.026 * S,
        rBedroll: 0.068 * S,
        bedrollLen: 0.40 * S,
        rCanteen: 0.046 * S,
        rScroll: 0.024 * S,
        rLantern: 0.046 * S,
        lanternH: 0.14 * S,
        strapHalfX: Math.min(0.115 * S, (clr.torsoHalfW || 0.14) * 0.78 * S),
        strapClear: (clr.strapClearance || 0.014) * S
    });

    const matCanvas = makeMat('mat_pack_canvas', 'primary_surface', {
        color: pal.canvas, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold', weathering: 'subtle'
    });
    const matLeather = makeMat('mat_pack_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.68, metalness: 0.04, microKind: 'leather', weathering: 'subtle'
    });
    const matDarkLeather = makeMat('mat_pack_dark_leather', 'secondary_trim', {
        color: pal.darkLeather, roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matBedroll = makeMat('mat_pack_bedroll', 'cloth_accent', {
        color: pal.bedroll, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matBrass = makeMat('mat_pack_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matWood = makeMat('mat_pack_wood', 'wood_natural', {
        color: '#9C6B3F', roughness: 0.74, metalness: 0.02, microKind: 'wood'
    });
    const matParchment = makeMat('mat_pack_parchment', 'cloth_accent', {
        color: '#EFE2C6', roughness: 0.82, metalness: 0.01
    });
    const matGlass = makeMat('mat_pack_glass', 'glass_clear', {
        color: '#D8F2FF', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
    });
    const matFlame = makeMat('mat_pack_flame', 'emissive_core', {
        color: pal.flame, roughness: 0.14, metalness: 0.08,
        emissive: pal.flame, emissiveIntensity: nightMode ? 1.6 : 0.35,
        dayEmissive: pal.flame, dayEmissiveIntensity: 0.35,
        nightEmissive: pal.flame, nightEmissiveIntensity: 1.6, nightUseAccent: true
    });
    const matEmblem = makeCanvasDecal('mat_pack_emblem', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.fillStyle = '#4B2E1A';
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#E0B45A';
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.41, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#E0B45A';
        for (let i = 0; i < 4; i++) {
            const ang = (i * Math.PI) / 2;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(ang) * w * 0.31, cy + Math.sin(ang) * w * 0.31);
            ctx.lineTo(cx + Math.cos(ang + 0.35) * w * 0.09, cy + Math.sin(ang + 0.35) * w * 0.09);
            ctx.lineTo(cx + Math.cos(ang - 0.35) * w * 0.09, cy + Math.sin(ang - 0.35) * w * 0.09);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.06, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.55, metalness: 0.18 });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ranger_leather;
        if (matByName.mat_pack_canvas) matByName.mat_pack_canvas.color.set(p.canvas);
        if (matByName.mat_pack_leather) matByName.mat_pack_leather.color.set(p.leather);
        if (matByName.mat_pack_dark_leather) matByName.mat_pack_dark_leather.color.set(p.darkLeather);
        if (matByName.mat_pack_bedroll) matByName.mat_pack_bedroll.color.set(p.bedroll);
        if (matByName.mat_pack_brass) matByName.mat_pack_brass.color.set(p.brass);
        if (matByName.mat_pack_flame) {
            matByName.mat_pack_flame.color.set(p.flame);
            setDayEmissive(matByName.mat_pack_flame, p.flame, 0.35);
            setNightEmissive(matByName.mat_pack_flame, p.flame, 1.6);
        }
    });

    // 1. Stationary backplate & harness frame mounted on anim_root (z = 0 against host back)
    const backPad = markNamedPart(makeMesh(
        'pack_backplate_pad',
        makeRoundedBox(L.backPlateW, L.backPlateH, L.backPlateD, 0.012 * S, 2, 2.4),
        matDarkLeather
    ));
    backPad.position.set(0, -0.02 * S, L.backPlateZ);
    animGroup.add(backPad);

    for (const [idx, sgn] of [-1, 1].entries()) {
        const tag = idx === 0 ? 'l' : 'r';
        const rail = makeMesh(
            `pack_frame_rail_${tag}`,
            makeRoundedBox(0.026 * S, L.backPlateH + 0.02 * S, 0.022 * S, 0.008 * S, 2, 2.3),
            matWood
        );
        rail.position.set(sgn * (L.backPlateW * 0.44), -0.02 * S, L.backPlateZ + 0.006 * S);
        animGroup.add(rail);

        const topClasp = makeMesh(
            `strap_clasp_top_${tag}`,
            makeRoundedBox(0.048 * S, 0.024 * S, 0.018 * S, 0.006 * S, 2, 2.4),
            matBrass
        );
        topClasp.position.set(sgn * L.strapHalfX, 0.14 * S, L.backPlateZ);
        const botClasp = makeMesh(
            `strap_clasp_bot_${tag}`,
            makeRoundedBox(0.048 * S, 0.024 * S, 0.018 * S, 0.006 * S, 2, 2.4),
            matBrass
        );
        botClasp.position.set(sgn * (L.strapHalfX + 0.014 * S), -0.17 * S, L.backPlateZ);
        animGroup.add(topClasp, botClasp);

        if (strapMode === 'worn') {
            const strapGeo = makeTorsoConformedStrap(
                clr,
                [sgn * L.strapHalfX, 0.14 * S, L.backPlateZ],
                [sgn * (L.strapHalfX + 0.014 * S), -0.17 * S, L.backPlateZ],
                { mode: 'over_shoulder', strapWidth: 0.042 * S, strapThick: 0.012 * S, clearance: L.strapClear, inBackMountSpace: true }
            );
            animGroup.add(markNamedPart(makeMesh(`strap_shoulder_${tag}`, strapGeo, matLeather)));
        } else {
            const tuckedPts = [
                [sgn * L.strapHalfX, 0.14 * S, L.backPlateZ],
                [sgn * (L.strapHalfX + 0.01 * S), 0.04 * S, L.backPlateZ - 0.012 * S],
                [sgn * (L.strapHalfX + 0.014 * S), -0.17 * S, L.backPlateZ]
            ];
            animGroup.add(markNamedPart(makeMesh(
                `strap_tucked_${tag}`,
                makeTaperedTube(tuckedPts, 0.016 * S, 12, 8, { profile: 'strap', aspect: 0.35 }),
                matLeather
            )));
        }
    }

    // 2. Pack sway pivot (upper-back strap anchor, strict -4 deg cap prevents back clip)
    const packSwayPivot = markNamedPart(mountPivotAtLocal('pack_sway_pivot', animGroup, [0, L.swayPivotY, L.swayPivotZ], {
        role: 'pack_sway', kind: 'rigid_pivot', order: 'XYZ', axes: ['x', 'z'],
        limitsDeg: { x: [-4, 14], z: [-5, 5] }
    }));

    // Main rucksack body with real recessed top cavity (zero blind sealed lid)
    const bodyMain = markNamedPart(makeMesh(
        'pack_body_main',
        makeRecessedPanel(L.bodyW, L.bodyH, L.bodyD, 0.028 * S, 0.095 * S, 0.016 * S, { upAxis: '+y' }),
        matCanvas
    ));
    bodyMain.position.set(0, L.bodyCenterY, L.bodyCenterZ);
    packSwayPivot.add(bodyMain);

    // Interior rolled map & supply bundle visible when top flap opens
    const interiorMap = makeMesh(
        'interior_map_roll',
        makeLatheProfile([
            [0, -0.11 * S], [0.028 * S, -0.11 * S], [0.030 * S, 0.11 * S], [0, 0.11 * S]
        ], 14),
        matParchment
    );
    interiorMap.rotation.z = Math.PI * 0.5;
    interiorMap.rotation.y = 0.12;
    interiorMap.position.set(-0.02 * S, L.lidHingeY - 0.055 * S, L.bodyCenterZ - 0.018 * S);
    const interiorPouch = makeMesh(
        'interior_supply_bundle',
        makeRoundedBox(0.11 * S, 0.065 * S, 0.075 * S, 0.022 * S, 2, 2.5),
        matLeather
    );
    interiorPouch.position.set(0.065 * S, L.lidHingeY - 0.058 * S, L.bodyCenterZ + 0.028 * S);
    packSwayPivot.add(interiorMap, interiorPouch);

    // Reinforced leather bottom boot & brass corner studs
    const baseLeather = markNamedPart(makeMesh(
        'pack_base_leather',
        makeRoundedBox(L.bodyW + 0.016 * S, 0.088 * S, L.bodyD + 0.016 * S, 0.020 * S, 2, 2.4),
        matDarkLeather
    ));
    baseLeather.position.set(0, L.bodyCenterY - L.bodyH * 0.5 + 0.038 * S, L.bodyCenterZ);
    packSwayPivot.add(baseLeather);

    const studCoords = [
        [-1, -1, 'bl'], [1, -1, 'br'], [-1, 1, 'fl'], [1, 1, 'fr']
    ];
    for (const [sx, sz, tag] of studCoords) {
        const stud = makeMesh(
            `pack_corner_stud_${tag}`,
            makeRoundedBox(0.022 * S, 0.022 * S, 0.022 * S, 0.008 * S, 2, 2.5),
            matBrass
        );
        stud.position.set(
            sx * (L.bodyW * 0.5 + 0.002 * S),
            L.bodyCenterY - L.bodyH * 0.5 + 0.038 * S,
            L.bodyCenterZ + sz * (L.bodyD * 0.5 + 0.002 * S)
        );
        packSwayPivot.add(stud);
    }

    // Front leather utility pocket + stitched emblem badge
    const frontPocket = markNamedPart(makeMesh(
        'pack_front_pocket',
        makeRoundedBox(0.21 * S, 0.145 * S, 0.064 * S, 0.018 * S, 2, 2.45),
        matLeather
    ));
    frontPocket.position.set(0, L.bodyCenterY - 0.045 * S, L.bodyCenterZ + L.bodyD * 0.5 + 0.022 * S);
    packSwayPivot.add(frontPocket);

    const frontPocketFlap = makeMesh(
        'pack_front_pocket_flap',
        makeRoundedBox(0.22 * S, 0.048 * S, 0.072 * S, 0.014 * S, 2, 2.4),
        matDarkLeather
    );
    frontPocketFlap.position.set(0, L.bodyCenterY + 0.022 * S, L.bodyCenterZ + L.bodyD * 0.5 + 0.024 * S);
    const frontPocketClasp = makeMesh(
        'pack_front_pocket_clasp',
        makeRoundedBox(0.034 * S, 0.032 * S, 0.018 * S, 0.006 * S, 2, 2.4),
        matBrass
    );
    frontPocketClasp.position.set(0, L.bodyCenterY + 0.002 * S, L.bodyCenterZ + L.bodyD * 0.5 + 0.058 * S);
    packSwayPivot.add(frontPocketFlap, frontPocketClasp);

    mountSurfaceDecal('pack_guild_emblem', frontPocket, matEmblem, [0.082 * S, 0.082 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, offsetUV: [0, -0.022 * S], parent: packSwayPivot
    });

    // Twin front leather cinch straps & brass buckles
    for (const [idx, sgn] of [-1, 1].entries()) {
        const tag = idx === 0 ? 'l' : 'r';
        const cinch = makeMesh(
            `pack_cinch_strap_${tag}`,
            makeRoundedBox(0.032 * S, L.bodyH - 0.04 * S, 0.016 * S, 0.005 * S, 2, 2.3),
            matDarkLeather
        );
        cinch.position.set(sgn * 0.118 * S, L.bodyCenterY + 0.01 * S, L.bodyCenterZ + L.bodyD * 0.5 + 0.004 * S);
        const buckle = makeMesh(
            `pack_cinch_buckle_${tag}`,
            makeRoundedBox(0.042 * S, 0.036 * S, 0.020 * S, 0.006 * S, 2, 2.4),
            matBrass
        );
        buckle.position.set(sgn * 0.118 * S, L.bodyCenterY + 0.045 * S, L.bodyCenterZ + L.bodyD * 0.5 + 0.012 * S);
        packSwayPivot.add(cinch, buckle);
    }

    // 3. Asymmetric Left Gear Cluster (-X in back-mount space): utility pouch, canteen & tucked map scroll
    const sidePouchL = markNamedPart(makeMesh(
        'pouch_side_l',
        makeRoundedBox(0.078 * S, 0.165 * S, 0.125 * S, 0.018 * S, 2, 2.4),
        matLeather
    ));
    sidePouchL.position.set(-L.bodyW * 0.5 - 0.028 * S, L.bodyCenterY - 0.05 * S, L.bodyCenterZ + 0.01 * S);
    const sidePouchCapL = makeMesh(
        'pouch_side_cap_l',
        makeRoundedBox(0.084 * S, 0.044 * S, 0.132 * S, 0.014 * S, 2, 2.4),
        matDarkLeather
    );
    sidePouchCapL.position.set(-L.bodyW * 0.5 - 0.028 * S, L.bodyCenterY + 0.032 * S, L.bodyCenterZ + 0.01 * S);
    const sideBuckleL = makeMesh(
        'pouch_side_buckle_l',
        makeRoundedBox(0.016 * S, 0.030 * S, 0.030 * S, 0.005 * S, 2, 2.4),
        matBrass
    );
    sideBuckleL.position.set(-L.bodyW * 0.5 - 0.068 * S, L.bodyCenterY + 0.012 * S, L.bodyCenterZ + 0.01 * S);
    packSwayPivot.add(sidePouchL, sidePouchCapL, sideBuckleL);

    // Tucked rolled parchment scroll above left pouch
    const scrollTube = markNamedPart(makeMesh(
        'scroll_tube_l',
        makeLatheProfile([
            [0, -0.095 * S], [L.rScroll, -0.095 * S], [L.rScroll, 0.095 * S], [0, 0.095 * S]
        ], 14),
        matParchment
    ));
    scrollTube.rotation.z = 0.18;
    scrollTube.position.set(-L.bodyW * 0.5 - 0.026 * S, L.bodyCenterY + 0.105 * S, L.bodyCenterZ - 0.022 * S);
    const scrollBand = makeMesh(
        'scroll_tie_band_l',
        makeLatheProfile([
            [0, -0.014 * S], [L.rScroll + 0.006 * S, -0.014 * S], [L.rScroll + 0.006 * S, 0.014 * S], [0, 0.014 * S]
        ], 12),
        matDarkLeather
    );
    scrollBand.rotation.z = 0.18;
    scrollBand.position.set(-L.bodyW * 0.5 - 0.026 * S, L.bodyCenterY + 0.105 * S, L.bodyCenterZ - 0.022 * S);
    packSwayPivot.add(scrollTube, scrollBand);

    // Leather-wrapped water canteen slung forward of left pouch
    const canteenBody = markNamedPart(makeMesh(
        'canteen_body_l',
        makeLatheProfile([
            [0, -0.026 * S], [L.rCanteen * 0.85, -0.024 * S], [L.rCanteen, 0],
            [L.rCanteen * 0.85, 0.024 * S], [0, 0.026 * S]
        ], 16),
        matLeather
    ));
    canteenBody.rotation.z = Math.PI * 0.5;
    canteenBody.position.set(-L.bodyW * 0.5 - 0.068 * S, L.bodyCenterY - 0.08 * S, L.bodyCenterZ + 0.048 * S);
    const canteenCork = makeMesh(
        'canteen_cork_l',
        makeLatheProfile([
            [0, 0], [0.015 * S, 0], [0.018 * S, 0.028 * S], [0, 0.028 * S]
        ], 10),
        matWood
    );
    canteenCork.position.set(-L.bodyW * 0.5 - 0.068 * S, L.bodyCenterY - 0.036 * S, L.bodyCenterZ + 0.048 * S);
    packSwayPivot.add(canteenBody, canteenCork);

    // 4. Asymmetric Right Gear Cluster (+X in back-mount space): side pocket + optional swinging brass lantern
    const sidePouchR = markNamedPart(makeMesh(
        'pouch_side_r',
        makeRoundedBox(0.072 * S, 0.135 * S, 0.115 * S, 0.016 * S, 2, 2.4),
        matLeather
    ));
    sidePouchR.position.set(L.bodyW * 0.5 + 0.025 * S, L.bodyCenterY - 0.065 * S, L.bodyCenterZ + 0.008 * S);
    const sideBuckleR = makeMesh(
        'pouch_side_buckle_r',
        makeRoundedBox(0.016 * S, 0.028 * S, 0.028 * S, 0.005 * S, 2, 2.4),
        matBrass
    );
    sideBuckleR.position.set(L.bodyW * 0.5 + 0.062 * S, L.bodyCenterY - 0.025 * S, L.bodyCenterZ + 0.008 * S);
    packSwayPivot.add(sidePouchR, sideBuckleR);

    let lanternPivot = null;
    if (hasLantern) {
        const hookPos = [L.bodyW * 0.5 + 0.064 * S, L.bodyCenterY + 0.085 * S, L.bodyCenterZ + 0.018 * S];
        const hookBracket = makeStrutBetween(
            'lantern_hook_bracket_r',
            [L.bodyW * 0.5 - 0.012 * S, hookPos[1] + 0.01 * S, hookPos[2]],
            hookPos,
            [0.012 * S, 0.009 * S],
            matBrass,
            { parent: packSwayPivot }
        );
        void hookBracket;

        lanternPivot = markNamedPart(mountPivotAtLocal('lantern_pivot', packSwayPivot, hookPos, {
            role: 'lantern_pendulum', kind: 'rigid_pivot', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-18, 18], z: [-18, 18] },
            idleMotion: { swayAmpDeg: 6, swayHz: 0.9 }
        }));

        const lanternBail = makeMesh(
            'lantern_bail_ring',
            makeRoundedBox(0.026 * S, 0.032 * S, 0.014 * S, 0.005 * S, 2, 2.4),
            matBrass
        );
        lanternBail.position.set(0, -0.012 * S, 0);
        const lanternTop = markNamedPart(makeMesh(
            'lantern_cap_top',
            makeLatheProfile([
                [0, 0.024 * S], [0.018 * S, 0.022 * S], [L.rLantern * 1.08, 0],
                [L.rLantern * 0.95, -0.014 * S], [0, -0.014 * S]
            ], 14),
            matBrass
        ));
        lanternTop.position.set(0, -0.032 * S, 0);

        const lanternGlass = makeMesh(
            'lantern_glass_globe',
            makeLatheProfile([
                [0, -0.038 * S], [L.rLantern * 0.78, -0.038 * S], [L.rLantern * 0.90, 0],
                [L.rLantern * 0.76, 0.038 * S], [0, 0.038 * S]
            ], 14),
            matGlass,
            false
        );
        lanternGlass.position.set(0, -0.082 * S, 0);

        const lanternBase = makeMesh(
            'lantern_base_cup',
            makeLatheProfile([
                [0, -0.022 * S], [L.rLantern * 1.02, -0.020 * S], [L.rLantern * 0.88, 0.010 * S], [0, 0.010 * S]
            ], 14),
            matBrass
        );
        lanternBase.position.set(0, -0.126 * S, 0);
        lanternPivot.add(lanternBail, lanternTop, lanternGlass, lanternBase);

        for (let i = 0; i < 4; i++) {
            const ang = (i * Math.PI) / 2 + Math.PI * 0.25;
            const gx = Math.cos(ang) * L.rLantern * 0.92;
            const gz = Math.sin(ang) * L.rLantern * 0.92;
            makeStrutBetween(
                `lantern_guard_bar_${i + 1}`,
                [gx, -0.042 * S, gz],
                [gx, -0.122 * S, gz],
                0.0045 * S,
                matBrass,
                { embed: 0.008 * S, parent: lanternPivot }
            );
        }

        const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', lanternPivot, [0, -0.084 * S, 0], {
            role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.004 * S, bobHz: 1.6 }
        }));
        const flameGeo = makeLatheProfile([
            [0, -0.018 * S], [0.016 * S, -0.008 * S], [0.014 * S, 0.008 * S], [0, 0.026 * S]
        ], 10);
        corePivot.add(makeMesh('lantern_flame_core', flameGeo, matFlame, false));
    }

    // 5. Optional bottom slung bedroll (mounted below pack base so top flap swings 110 deg unobstructed)
    if (hasBedroll) {
        const bedrollY = L.bodyCenterY - L.bodyH * 0.5 - L.rBedroll * 0.78;
        const bedrollMain = markNamedPart(makeMesh(
            'bedroll_cylinder',
            makeLatheProfile([
                [0, -L.bedrollLen * 0.5], [L.rBedroll * 0.94, -L.bedrollLen * 0.5],
                [L.rBedroll, -L.bedrollLen * 0.42], [L.rBedroll, L.bedrollLen * 0.42],
                [L.rBedroll * 0.94, L.bedrollLen * 0.5], [0, L.bedrollLen * 0.5]
            ], 18),
            matBedroll
        ));
        bedrollMain.rotation.z = Math.PI * 0.5;
        bedrollMain.position.set(0, bedrollY, L.bodyCenterZ);
        packSwayPivot.add(bedrollMain);

        for (const [idx, sgn] of [-1, 1].entries()) {
            const tag = idx === 0 ? 'l' : 'r';
            const slingStrap = makeMesh(
                `bedroll_sling_strap_${tag}`,
                makeLatheProfile([
                    [0, -0.016 * S], [L.rBedroll + 0.009 * S, -0.016 * S],
                    [L.rBedroll + 0.009 * S, 0.016 * S], [0, 0.016 * S]
                ], 16),
                matDarkLeather
            );
            slingStrap.rotation.z = Math.PI * 0.5;
            slingStrap.position.set(sgn * 0.118 * S, bedrollY, L.bodyCenterZ);
            const slingBuckle = makeMesh(
                `bedroll_sling_buckle_${tag}`,
                makeRoundedBox(0.036 * S, 0.026 * S, 0.016 * S, 0.005 * S, 2, 2.4),
                matBrass
            );
            slingBuckle.position.set(sgn * 0.118 * S, bedrollY, L.bodyCenterZ + L.rBedroll + 0.010 * S);
            packSwayPivot.add(slingStrap, slingBuckle);
        }
    }

    // 6. Hinged Top Flap (upper-rear rim hinge, -X opens upward; openAmount sunk into flap_lid_offset)
    const flapLidPivot = markNamedPart(mountPivotAtLocal('flap_lid_pivot', packSwayPivot, [0, L.lidHingeY, L.lidHingeZ], {
        role: 'flap_lid', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-110, 0] }, defaultOpenRatio: openAmount
    }));
    const flapLidOffset = makeOffsetGroup(flapLidPivot, 'flap_lid_offset', { rot: [-openAmount * 1.45, 0, 0] });

    const flapCrown = markNamedPart(makeMesh(
        'flap_lid_crown',
        makeRoundedBox(L.bodyW + 0.024 * S, 0.044 * S, L.bodyD + 0.026 * S, 0.016 * S, 2, 2.45),
        matLeather
    ));
    flapCrown.position.set(0, 0.014 * S, L.bodyD * 0.48);

    const flapFrontLip = makeMesh(
        'flap_lid_front_lip',
        makeRoundedBox(L.bodyW + 0.020 * S, 0.088 * S, 0.030 * S, 0.012 * S, 2, 2.4),
        matLeather
    );
    flapFrontLip.position.set(0, -0.024 * S, L.bodyD + 0.008 * S);

    const flapTrim = makeMesh(
        'flap_lid_trim_band',
        makeRoundedBox(L.bodyW + 0.028 * S, 0.020 * S, 0.034 * S, 0.007 * S, 2, 2.4),
        matDarkLeather
    );
    flapTrim.position.set(0, -0.056 * S, L.bodyD + 0.010 * S);

    const handlePts = [
        [-0.068 * S, 0.028 * S, L.bodyD * 0.42],
        [-0.048 * S, 0.072 * S, L.bodyD * 0.42],
        [0.048 * S, 0.072 * S, L.bodyD * 0.42],
        [0.068 * S, 0.028 * S, L.bodyD * 0.42]
    ];
    const carryHandle = makeMesh(
        'flap_carry_handle',
        makeTaperedTube(handlePts, 0.013 * S, 14, 8, { profile: 'strap', aspect: 0.6 }),
        matDarkLeather
    );
    flapLidOffset.add(flapCrown, flapFrontLip, flapTrim, carryHandle);

    for (const [idx, sgn] of [-1, 1].entries()) {
        const tag = idx === 0 ? 'l' : 'r';
        const tongue = makeMesh(
            `flap_tongue_${tag}`,
            makeRoundedBox(0.030 * S, 0.062 * S, 0.014 * S, 0.005 * S, 2, 2.3),
            matDarkLeather
        );
        tongue.position.set(sgn * 0.118 * S, -0.076 * S, L.bodyD + 0.016 * S);
        const tip = makeMesh(
            `flap_tongue_tip_${tag}`,
            makeRoundedBox(0.032 * S, 0.018 * S, 0.016 * S, 0.005 * S, 2, 2.4),
            matBrass
        );
        tip.position.set(sgn * 0.118 * S, -0.104 * S, L.bodyD + 0.016 * S);
        flapLidOffset.add(tongue, tip);
    }

    // 7. Standard Sockets & Analytical Colliders
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'backpack' });
    addSocket('interior_socket', packSwayPivot, [0, L.lidHingeY - 0.04 * S, L.bodyCenterZ], [0, 0, 0], {
        accepts: ['pickup', 'prop_small', 'tome']
    });
    addSocket('top_stack', flapLidOffset, [0, 0.038 * S, L.bodyD * 0.48], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });

    addCollider({
        name: 'col_pack_backplate', type: 'box', parentNode: animGroup,
        center: [0, -0.02 * S, L.backPlateZ], halfExtents: [L.backPlateW * 0.5, L.backPlateH * 0.5, L.backPlateD * 0.6],
        layer: 'equipment'
    });
    addCollider({
        name: 'col_pack_body', type: 'box', parentNode: packSwayPivot,
        center: [0, L.bodyCenterY, L.bodyCenterZ + 0.01 * S],
        halfExtents: [L.bodyW * 0.62, L.bodyH * 0.54, L.bodyD * 0.62],
        layer: 'equipment'
    });
    if (hasBedroll) {
        addCollider({
            name: 'col_pack_bedroll', type: 'capsule', axis: 'x', parentNode: packSwayPivot,
            center: [0, L.bodyCenterY - L.bodyH * 0.5 - L.rBedroll * 0.78, L.bodyCenterZ],
            radius: L.rBedroll * 1.05, height: L.bedrollLen, layer: 'equipment'
        });
    }
    if (lanternPivot) {
        addCollider({
            name: 'col_pack_lantern', type: 'capsule', axis: 'y', parentNode: lanternPivot,
            center: [0, -0.075 * S, 0], radius: L.rLantern * 1.1, height: L.lanternH, layer: 'equipment'
        });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}