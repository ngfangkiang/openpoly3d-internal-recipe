// Asset: adventurer_utility_belt | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Host-fitted vinyl leather utility belt with recessed brass buckle, hinged satchel pouches, rear scroll case & swaying potion vial.
export const meta = {
    id: 'adventurer_utility_belt',
    name: 'Adventurer Utility Belt',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.34, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_waist', 'openable_pouch', 'storage_belt'],
    sceneTags: ['belt', 'wearable', 'utility', 'leather', 'adventurer', 'fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ranger_leather', options: ['ranger_leather', 'paladin_gilded', 'shadow_rogue'] },
        fitClearance: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.2, step: 0.05 },
        pouchCount: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        hasPotionVial: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Ranger Standard', values: { colorway: 'ranger_leather', fitClearance: 1.0, pouchCount: 2, hasPotionVial: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Light Scout', values: { colorway: 'shadow_rogue', fitClearance: 0.9, pouchCount: 1, hasPotionVial: false, openAmount: 0.0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Paladin Expedition', values: { colorway: 'paladin_gilded', fitClearance: 1.15, pouchCount: 3, hasPotionVial: true, openAmount: 0.2, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Inspect Open', values: { colorway: 'ranger_leather', fitClearance: 1.0, pouchCount: 2, hasPotionVial: true, openAmount: 0.8, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Shadow Courier', values: { colorway: 'shadow_rogue', fitClearance: 1.05, pouchCount: 3, hasPotionVial: false, openAmount: 0.4, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['golden_vinyl_ranger', 'explorer_leather_backpack', 'alchemist_potion_flask', 'ranger_leather_quiver'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, strictLayout,
        makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ranger_leather', 'paladin_gilded', 'shadow_rogue'], 'ranger_leather');
    const fitClearance = clamp(options.fitClearance, 0.9, 1.2, 1.0);
    const pouchCount = clampInt(options.pouchCount, 1, 3, 2);
    const hasPotionVial = options.hasPotionVial !== undefined ? Boolean(options.hasPotionVial) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, fitClearance, pouchCount, hasPotionVial, openAmount, nightMode, scale: S });

    const PALETTES = {
        ranger_leather: { leather: '#6E4726', trim: '#9C6B3F', metal: '#D4A24C', cloth: '#FFF6E5', core: '#00E5FF', decalBg: '#4E3119' },
        paladin_gilded: { leather: '#5A3A22', trim: '#C93B4B', metal: '#E0B454', cloth: '#FFF6E5', core: '#FF9E2C', decalBg: '#3E2616' },
        shadow_rogue: { leather: '#343A42', trim: '#525964', metal: '#B8C4D0', cloth: '#D8DEE6', core: '#FF3B6B', decalBg: '#23282E' }
    };
    const pal = PALETTES[colorway] || PALETTES.ranger_leather;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('backpack', {
        fitClearance,
        buildWidth: roleProfile.hostBuildWidth,
        pauldronsTier: roleProfile.recommendedPauldronsTier
    });

    const rawRx = (clr.torsoHalfW ? clr.torsoHalfW * 0.94 : 0.21) * fitClearance * S;
    const rawRz = (clr.torsoDepth ? clr.torsoDepth * 0.56 : 0.165) * fitClearance * S;

    const L = strictLayout({
        S,
        waistRx: clamp(rawRx, 0.175 * S, 0.275 * S, 0.215 * S),
        waistRz: clamp(rawRz, 0.135 * S, 0.220 * S, 0.168 * S),
        beltH: 0.088 * S,
        strapThick: 0.026 * S,
        buckleW: 0.118 * S,
        buckleH: 0.108 * S,
        buckleD: 0.022 * S,
        satchelW: 0.145 * S,
        satchelH: 0.132 * S,
        satchelD: 0.072 * S,
        pouchLW: 0.108 * S,
        pouchLH: 0.104 * S,
        pouchLD: 0.058 * S,
        rScroll: 0.034 * S,
        scrollLen: 0.185 * S,
        rVial: 0.026 * S,
        rRivet: 0.0065 * S,
        rGrommet: 0.0085 * S,
        rGem: 0.020 * S,
        pouchCount,
        hasPotionVial: hasPotionVial ? 1 : 0
    });

    const evalBeltPt = (ang, radialOffset = 0) => [
        Math.sin(ang) * (L.waistRx + radialOffset),
        0,
        Math.cos(ang) * (L.waistRz + radialOffset)
    ];

    const matLeather = makeMat('mat_belt_leather', 'primary_surface', {
        color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_belt_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.64, metalness: 0.05, microKind: 'leather'
    });
    const matMetal = makeMat('mat_belt_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, weathering: 'subtle'
    });
    const matCloth = makeMat('mat_belt_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matCork = makeMat('mat_belt_cork', 'wood_natural', {
        color: '#B5895A', roughness: 0.88, metalness: 0.02, microKind: 'cork'
    });
    const matGlass = makeMat('mat_belt_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
    });
    const matCore = makeMat('mat_belt_core', 'emissive_core', {
        color: pal.core, roughness: 0.14, metalness: 0.10,
        emissive: pal.core, emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: pal.core, dayEmissiveIntensity: 0.25,
        nightEmissive: pal.core, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_satchel_crest', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.44;
        ctx.fillStyle = pal.decalBg;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.metal;
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.88, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = pal.metal;
        for (let i = 0; i < 4; i++) {
            ctx.save();
            ctx.translate(cx, cy);
            ctx.rotate((i * Math.PI) / 2);
            ctx.beginPath();
            ctx.moveTo(0, -r * 0.68);
            ctx.lineTo(r * 0.14, -r * 0.14);
            ctx.lineTo(0, 0);
            ctx.lineTo(-r * 0.14, -r * 0.14);
            ctx.closePath();
            ctx.fill();
            ctx.restore();
        }
        ctx.fillStyle = pal.cloth;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.12, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.46, metalness: 0.32 });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ranger_leather;
        if (matByName.mat_belt_leather) matByName.mat_belt_leather.color.set(p.leather);
        if (matByName.mat_belt_trim) matByName.mat_belt_trim.color.set(p.trim);
        if (matByName.mat_belt_metal) matByName.mat_belt_metal.color.set(p.metal);
        if (matByName.mat_belt_cloth) matByName.mat_belt_cloth.color.set(p.cloth);
        if (matByName.mat_belt_core) {
            matByName.mat_belt_core.color.set(p.core);
            setDayEmissive(matByName.mat_belt_core, p.core, 0.25);
            setNightEmissive(matByName.mat_belt_core, p.core, 1.45);
        }
    });

    // 1. Primary Waist Belt Loop + Layered Welts
    const strapPts = [];
    const weltTopPts = [];
    const weltBotPts = [];
    const segRing = 36;
    for (let i = 0; i < segRing; i++) {
        const a = (i / segRing) * Math.PI * 2;
        const pMain = evalBeltPt(a, 0);
        const pOut = evalBeltPt(a, L.strapThick * 0.42);
        strapPts.push(pMain);
        weltTopPts.push([pOut[0], L.beltH * 0.37, pOut[2]]);
        weltBotPts.push([pOut[0], -L.beltH * 0.37, pOut[2]]);
    }

    const strapMesh = markNamedPart(makeMesh(
        'belt_strap_main',
        makeTaperedTube(strapPts, L.strapThick * 0.5, 40, 10, {
            profile: 'strap', aspect: L.beltH / L.strapThick, closed: true, normalHint: [0, 1, 0]
        }),
        matLeather
    ));
    const weltTop = makeMesh(
        'belt_welt_top',
        makeTaperedTube(weltTopPts, 0.0055 * S, 40, 6, { profile: 'round', closed: true, normalHint: [0, 1, 0] }),
        matTrim
    );
    const weltBot = makeMesh(
        'belt_welt_bot',
        makeTaperedTube(weltBotPts, 0.0055 * S, 40, 6, { profile: 'round', closed: true, normalHint: [0, 1, 0] }),
        matTrim
    );
    animGroup.add(strapMesh, weltTop, weltBot);

    // 2. Hero Front Buckle Assembly (+Z)
    const buckleGroup = makeGroup('buckle_assembly');
    buckleGroup.position.set(0, 0, L.waistRz + L.strapThick * 0.42);
    animGroup.add(buckleGroup);

    const bw = L.buckleW * 0.5;
    const bh = L.buckleH * 0.5;
    const ch = 0.018 * S;
    const outerBuckle2D = [
        [-bw + ch, -bh], [bw - ch, -bh], [bw, -bh + ch], [bw, bh - ch],
        [bw - ch, bh], [-bw + ch, bh], [-bw, bh - ch], [-bw, -bh + ch]
    ];
    const iw = bw - 0.019 * S;
    const ih = bh - 0.019 * S;
    const innerHole2D = [
        [-iw, -ih], [-iw, ih], [iw, ih], [iw, -ih]
    ];
    const buckleFrame = markNamedPart(makeMesh(
        'buckle_frame',
        makeBeveledExtrude(outerBuckle2D, L.buckleD, 0.004 * S, {
            axis: 'z', bevelSegments: 2, holes: [innerHole2D]
        }),
        matMetal
    ));
    buckleFrame.position.set(0, 0, 0.006 * S);

    const buckleBackplate = makeMesh(
        'buckle_backplate',
        makeRoundedBox(L.buckleW * 0.88, L.buckleH * 0.86, 0.012 * S, 0.004 * S, 2, 2.4),
        matTrim
    );
    buckleBackplate.position.set(0, 0, -0.004 * S);

    const buckleBar = makeMesh(
        'buckle_bar',
        makeRoundedBox(0.014 * S, L.buckleH * 0.84, 0.014 * S, 0.004 * S, 2, 2.3),
        matMetal
    );
    buckleBar.position.set(0, 0, 0.006 * S);

    const buckleProng = makeMesh(
        'buckle_prong',
        makeTaperedTube([[0, 0, 0.008 * S], [-L.buckleW * 0.36, 0, 0.014 * S]], [0.0065 * S, 0.004 * S], 6, 6),
        matMetal
    );

    const gemBezel = makeMesh(
        'buckle_gem_bezel',
        makeRoundedBox(0.036 * S, 0.044 * S, 0.016 * S, 0.008 * S, 2, 2.4),
        matMetal
    );
    gemBezel.position.set(0, 0, 0.010 * S);

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', buckleGroup, [0, 0, 0.020 * S], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-180, 180] }
    }));
    const emblemGem = makeMesh('buckle_emblem_gem', makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)), matCore, false);
    emblemGem.scale.set(0.85, 1.15, 0.65);
    corePivot.add(emblemGem);

    buckleGroup.add(buckleFrame, buckleBackplate, buckleBar, buckleProng, gemBezel);

    // Corner buckle rivets
    for (const [idx, [rx, ry]] of [[-1, 1], [1, 1], [-1, -1], [1, -1]].entries()) {
        const riv = makeMesh(`buckle_rivet_${idx + 1}`, makeLatheProfile([
            [0, 0], [L.rRivet, 0], [L.rRivet * 0.9, 0.005 * S], [0, 0.007 * S]
        ], 8), matMetal);
        riv.rotation.x = Math.PI * 0.5;
        riv.position.set(rx * (bw - 0.011 * S), ry * (bh - 0.011 * S), 0.015 * S);
        buckleGroup.add(riv);
    }

    // 3. Flanking Leather Keepers, Sizing Grommets & Asymmetric Belt Tail
    for (const [tag, ang] of [['l', 0.36], ['r', -0.36]]) {
        const kp = evalBeltPt(ang, 0);
        const keeper = markNamedPart(makeMesh(
            `keeper_loop_${tag}`,
            makeRoundedBox(0.026 * S, L.beltH + 0.014 * S, L.strapThick + 0.014 * S, 0.006 * S, 2, 2.4),
            matTrim
        ));
        keeper.position.set(kp[0], 0, kp[2]);
        keeper.rotation.y = ang;
        animGroup.add(keeper);

        const kStud = makeMesh(`keeper_stud_${tag}`, makeLatheProfile([
            [0, 0], [L.rRivet * 1.1, 0], [L.rRivet * 0.9, 0.005 * S], [0, 0.007 * S]
        ], 8), matMetal);
        kStud.rotation.x = Math.PI * 0.5;
        kStud.position.set(0, 0, (L.strapThick + 0.014 * S) * 0.5 - 0.002 * S);
        keeper.add(kStud);
    }

    // Sizing brass grommets on +X front strap
    for (let i = 0; i < 3; i++) {
        const ang = 0.54 + i * 0.16;
        const gp = evalBeltPt(ang, L.strapThick * 0.44);
        const grom = makeMesh(`belt_grommet_${i + 1}`, makeLatheProfile([
            [0, 0], [L.rGrommet, 0], [L.rGrommet, 0.005 * S], [L.rGrommet * 0.5, 0.006 * S], [0, 0.003 * S]
        ], 10), matMetal);
        grom.position.set(gp[0], 0, gp[2]);
        grom.rotation.set(Math.PI * 0.5, 0, -ang);
        animGroup.add(grom);
    }

    // Asymmetric hanging belt tail tongue emerging from -X keeper
    const tailAnchor = evalBeltPt(-0.42, L.strapThick * 0.56);
    const tailPts = [
        [tailAnchor[0], 0.008 * S, tailAnchor[2]],
        [tailAnchor[0] - 0.032 * S, -0.026 * S, tailAnchor[2] + 0.020 * S],
        [tailAnchor[0] - 0.052 * S, -0.088 * S, tailAnchor[2] + 0.026 * S],
        [tailAnchor[0] - 0.058 * S, -0.155 * S, tailAnchor[2] + 0.016 * S]
    ];
    const tailTongue = markNamedPart(makeMesh(
        'belt_tail_tongue',
        makeTaperedTube(tailPts, [0.009 * S, 0.0085 * S, 0.008 * S, 0.007 * S], 14, 8, {
            profile: 'strap', aspect: 3.2, normalHint: [0.6, 0, 0.8]
        }),
        matLeather
    ));
    const tailTip = makeMesh(
        'belt_tail_tip',
        makeRoundedBox(0.044 * S, 0.034 * S, 0.018 * S, 0.006 * S, 2, 2.4),
        matMetal
    );
    tailTip.position.set(tailAnchor[0] - 0.058 * S, -0.158 * S, tailAnchor[2] + 0.016 * S);
    tailTip.rotation.set(0.12, -0.52, -0.08);
    animGroup.add(tailTongue, tailTip);

    // 4. Rear Spine Reinforcement Plate & Brass D-Ring (-Z, guarantees back_34 detail)
    const backMount = makeGroup('belt_back_plate_mount');
    backMount.position.set(0, 0, -(L.waistRz + L.strapThick * 0.36));
    backMount.rotation.y = Math.PI;
    animGroup.add(backMount);

    const backPlate = markNamedPart(makeMesh(
        'belt_back_plate',
        makeRoundedBox(0.125 * S, L.beltH + 0.010 * S, 0.016 * S, 0.005 * S, 2, 2.4),
        matTrim
    ));
    backMount.add(backPlate);
    for (const [idx, sx] of [-0.044 * S, 0.044 * S].entries()) {
        const bRiv = makeMesh(`back_plate_rivet_${idx + 1}`, makeLatheProfile([
            [0, 0], [L.rRivet, 0], [L.rRivet * 0.85, 0.005 * S], [0, 0.007 * S]
        ], 8), matMetal);
        bRiv.rotation.x = Math.PI * 0.5;
        bRiv.position.set(sx, 0, 0.007 * S);
        backMount.add(bRiv);
    }
    const backDRing = makeMesh(
        'belt_back_dring',
        makeTaperedTube([
            [-0.018 * S, -0.022 * S, 0.010 * S],
            [-0.020 * S, -0.052 * S, 0.016 * S],
            [0, -0.062 * S, 0.018 * S],
            [0.020 * S, -0.052 * S, 0.016 * S],
            [0.018 * S, -0.022 * S, 0.010 * S]
        ], 0.0045 * S, 12, 6, { closed: true }),
        matMetal
    );
    backMount.add(backDRing);

    // 5. Right-Hip Hero Satchel Pouch (-X side, hinged lid_pivot + recessed interior)
    const satchelAng = -Math.PI * 0.5;
    const satchelAnchor = evalBeltPt(satchelAng, L.strapThick * 0.42);
    const satchelMount = makeGroup('satchel_mount');
    satchelMount.position.set(satchelAnchor[0], -0.058 * S, satchelAnchor[2]);
    satchelMount.rotation.y = satchelAng;
    animGroup.add(satchelMount);

    // Dual leather hanger loops connecting satchel to main belt strap
    for (const [idx, lx] of [-L.satchelW * 0.30, L.satchelW * 0.30].entries()) {
        const hLoop = makeMesh(
            `satchel_loop_${idx + 1}`,
            makeRoundedBox(0.024 * S, L.beltH + 0.026 * S, 0.024 * S, 0.006 * S, 2, 2.3),
            matTrim
        );
        hLoop.position.set(lx, 0.054 * S, -0.004 * S);
        satchelMount.add(hLoop);
    }

    // Recessed open-top satchel body
    const satchelBody = markNamedPart(makeMesh(
        'satchel_body',
        makeRecessedPanel(L.satchelW, L.satchelH, L.satchelD, 0.014 * S, L.satchelH * 0.55, 0.008 * S, { upAxis: '+y' }),
        matLeather
    ));
    satchelBody.position.set(0, 0, L.satchelD * 0.5 + 0.004 * S);
    satchelMount.add(satchelBody);

    // Brass corner guards on satchel bottom
    for (const [idx, sx] of [-1, 1].entries()) {
        const guard = makeMesh(
            `satchel_corner_guard_${idx + 1}`,
            makeRoundedBox(0.026 * S, 0.026 * S, L.satchelD + 0.008 * S, 0.005 * S, 2, 2.3),
            matMetal
        );
        guard.position.set(sx * (L.satchelW * 0.5 - 0.008 * S), -L.satchelH * 0.5 + 0.008 * S, L.satchelD * 0.5 + 0.004 * S);
        satchelMount.add(guard);
    }

    // Interior loot inside recessed satchel cavity (visible when openAmount > 0)
    const satchelScroll = makeMesh(
        'satchel_interior_scroll',
        makeLatheProfile([
            [0, -0.044 * S], [0.016 * S, -0.044 * S], [0.017 * S, 0], [0.016 * S, 0.044 * S], [0, 0.044 * S]
        ], 10),
        matCloth
    );
    satchelScroll.rotation.z = Math.PI * 0.5;
    satchelScroll.position.set(-0.006 * S, L.satchelH * 0.24, L.satchelD * 0.5 + 0.004 * S);
    satchelMount.add(satchelScroll);

    const satchelCoins = makeMesh(
        'satchel_interior_coins',
        makeLatheProfile([
            [0, 0], [0.018 * S, 0], [0.018 * S, 0.024 * S], [0, 0.024 * S]
        ], 10),
        matMetal
    );
    satchelCoins.position.set(0.030 * S, L.satchelH * 0.06, L.satchelD * 0.5 + 0.004 * S);
    satchelMount.add(satchelCoins);

    // Hinged satchel lid (Zeroed Rest Pose + makeOffsetGroup for openAmount)
    const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', satchelMount, [0, L.satchelH * 0.48, 0.008 * S], {
        role: 'pouch_lid', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-85, 0] }, defaultOpenRatio: openAmount
    }));
    const lidOpenOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.25, 0, 0] });

    const flapTop = makeMesh(
        'satchel_flap_top',
        makeRoundedBox(L.satchelW + 0.010 * S, 0.016 * S, L.satchelD + 0.014 * S, 0.006 * S, 2, 2.4),
        matTrim
    );
    flapTop.position.set(0, 0.006 * S, (L.satchelD + 0.008 * S) * 0.5);

    const flapFront = markNamedPart(makeMesh(
        'satchel_flap_front',
        makeRoundedBox(L.satchelW + 0.006 * S, L.satchelH * 0.54, 0.016 * S, 0.006 * S, 2, 2.4),
        matTrim
    ));
    flapFront.position.set(0, -L.satchelH * 0.24, L.satchelD + 0.009 * S);

    const claspPlate = makeMesh(
        'satchel_clasp_plate',
        makeRoundedBox(0.032 * S, 0.036 * S, 0.014 * S, 0.004 * S, 2, 2.3),
        matMetal
    );
    claspPlate.position.set(0, -L.satchelH * 0.46, L.satchelD + 0.015 * S);

    const claspStud = makeMesh(
        'satchel_clasp_stud',
        makeLatheProfile([[0, 0], [0.008 * S, 0], [0.007 * S, 0.007 * S], [0, 0.009 * S]], 8),
        matMetal
    );
    claspStud.rotation.x = Math.PI * 0.5;
    claspStud.position.set(0, -L.satchelH * 0.46, L.satchelD + 0.020 * S);

    lidOpenOffset.add(flapTop, flapFront, claspPlate, claspStud);

    mountSurfaceDecal('satchel_emblem_decal', flapFront, matCrestDecal, [0.050 * S, 0.050 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, offsetUV: [0, 0.008 * S], parent: lidOpenOffset
    });

    // 6. Left-Hip Secondary Utility Pouch (+X side, when pouchCount >= 2)
    let pouchLMount = null;
    if (pouchCount >= 2) {
        const pAng = Math.PI * 0.54;
        const pAnchor = evalBeltPt(pAng, L.strapThick * 0.42);
        pouchLMount = makeGroup('pouch_l_mount');
        pouchLMount.position.set(pAnchor[0], -0.050 * S, pAnchor[2]);
        pouchLMount.rotation.y = pAng;
        animGroup.add(pouchLMount);

        for (const [idx, lx] of [-L.pouchLW * 0.28, L.pouchLW * 0.28].entries()) {
            const pLoop = makeMesh(
                `pouch_l_loop_${idx + 1}`,
                makeRoundedBox(0.020 * S, L.beltH + 0.022 * S, 0.022 * S, 0.005 * S, 2, 2.3),
                matTrim
            );
            pLoop.position.set(lx, 0.048 * S, -0.004 * S);
            pouchLMount.add(pLoop);
        }

        const pouchLBody = markNamedPart(makeMesh(
            'pouch_l_body',
            makeRecessedPanel(L.pouchLW, L.pouchLH, L.pouchLD, 0.012 * S, L.pouchLH * 0.50, 0.006 * S, { upAxis: '+y' }),
            matLeather
        ));
        pouchLBody.position.set(0, 0, L.pouchLD * 0.5 + 0.004 * S);
        pouchLMount.add(pouchLBody);

        const pouchLLidPivot = markNamedPart(mountPivotAtLocal('pouch_l_lid_pivot', pouchLMount, [0, L.pouchLH * 0.48, 0.006 * S], {
            role: 'pouch_lid', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
            limitsDeg: { x: [-80, 0] }, defaultOpenRatio: openAmount
        }));
        const pouchLOpenOffset = makeOffsetGroup(pouchLLidPivot, 'pouch_l_open_offset', { rot: [-openAmount * 1.05, 0, 0] });

        const pFlapTop = makeMesh(
            'pouch_l_flap_top',
            makeRoundedBox(L.pouchLW + 0.008 * S, 0.014 * S, L.pouchLD + 0.012 * S, 0.005 * S, 2, 2.4),
            matTrim
        );
        pFlapTop.position.set(0, 0.005 * S, (L.pouchLD + 0.006 * S) * 0.5);

        const pFlapFront = makeMesh(
            'pouch_l_flap_front',
            makeRoundedBox(L.pouchLW + 0.004 * S, L.pouchLH * 0.50, 0.014 * S, 0.005 * S, 2, 2.4),
            matTrim
        );
        pFlapFront.position.set(0, -L.pouchLH * 0.22, L.pouchLD + 0.008 * S);

        const pStud = makeMesh(
            'pouch_l_clasp_stud',
            makeLatheProfile([[0, 0], [0.009 * S, 0], [0.008 * S, 0.008 * S], [0, 0.010 * S]], 8),
            matMetal
        );
        pStud.rotation.x = Math.PI * 0.5;
        pStud.position.set(0, -L.pouchLH * 0.36, L.pouchLD + 0.014 * S);
        pouchLOpenOffset.add(pFlapTop, pFlapFront, pStud);
    }

    // 7. Rear Horizontal Scroll Case (-Z side, when pouchCount >= 3)
    if (pouchCount >= 3) {
        const rearPack = makeGroup('rear_scroll_mount');
        rearPack.position.set(0, -0.012 * S, -(L.waistRz + L.strapThick * 0.5 + L.rScroll * 0.92));
        animGroup.add(rearPack);

        const scrollBody = markNamedPart(makeMesh(
            'rear_scroll_case',
            makeLatheProfile([
                [0, -L.scrollLen * 0.5],
                [L.rScroll * 0.96, -L.scrollLen * 0.5],
                [L.rScroll, -L.scrollLen * 0.44],
                [L.rScroll, L.scrollLen * 0.44],
                [L.rScroll * 0.96, L.scrollLen * 0.5],
                [0, L.scrollLen * 0.5]
            ], 14),
            matTrim
        ));
        scrollBody.rotation.z = Math.PI * 0.5;
        rearPack.add(scrollBody);

        for (const [tag, sx] of [['l', -1], ['r', 1]]) {
            const cap = makeMesh(
                `rear_scroll_cap_${tag}`,
                makeLatheProfile([
                    [0, -0.014 * S], [L.rScroll * 1.10, -0.014 * S],
                    [L.rScroll * 1.12, 0.012 * S], [L.rScroll * 0.95, 0.018 * S], [0, 0.018 * S]
                ], 14),
                matMetal
            );
            cap.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
            cap.position.set(sx * (L.scrollLen * 0.5 - 0.006 * S), 0, 0);
            rearPack.add(cap);

            const cinch = makeMesh(
                `rear_cinch_strap_${tag}`,
                makeRoundedBox(0.022 * S, L.rScroll * 2.35, L.rScroll * 2.25, 0.008 * S, 2, 2.3),
                matLeather
            );
            cinch.position.set(sx * L.scrollLen * 0.27, 0.006 * S, 0.008 * S);
            rearPack.add(cinch);

            const cinchBuckle = makeMesh(
                `rear_cinch_buckle_${tag}`,
                makeRoundedBox(0.026 * S, 0.022 * S, 0.012 * S, 0.004 * S, 2, 2.3),
                matMetal
            );
            cinchBuckle.position.set(sx * L.scrollLen * 0.27, 0.006 * S, -L.rScroll * 1.12);
            rearPack.add(cinchBuckle);
        }
    }

    // 8. Front-Left Alchemical Potion Vial Holster (+X/+Z hip, when hasPotionVial === true)
    if (hasPotionVial) {
        const vAng = 0.94;
        const vAnchor = evalBeltPt(vAng, L.strapThick * 0.45);
        const vialHanger = makeMesh(
            'vial_holster_strap',
            makeRoundedBox(0.022 * S, L.beltH + 0.018 * S, 0.022 * S, 0.005 * S, 2, 2.3),
            matTrim
        );
        vialHanger.position.set(vAnchor[0], -0.006 * S, vAnchor[2]);
        vialHanger.rotation.y = vAng;
        animGroup.add(vialHanger);

        const vialPivot = markNamedPart(mountPivotAtLocal(
            'vial_sway_pivot',
            animGroup,
            [vAnchor[0] + Math.sin(vAng) * 0.028 * S, -0.036 * S, vAnchor[2] + Math.cos(vAng) * 0.028 * S],
            { role: 'hanging_charm', kind: 'rigid_pivot', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-12, 12], z: [-10, 10] } }
        ));

        const collarRing = makeMesh(
            'vial_holster_ring',
            makeLatheProfile([
                [0, -0.008 * S], [L.rVial * 0.72, -0.008 * S],
                [L.rVial * 0.76, 0.008 * S], [0, 0.008 * S]
            ], 12),
            matMetal
        );
        collarRing.position.set(0, -0.004 * S, 0);

        const flaskGlass = markNamedPart(makeMesh(
            'vial_glass_flask',
            makeLatheProfile([
                [0, -0.082 * S],
                [L.rVial * 0.75, -0.080 * S],
                [L.rVial, -0.056 * S],
                [L.rVial * 0.96, -0.030 * S],
                [L.rVial * 0.44, -0.014 * S],
                [L.rVial * 0.42, 0.010 * S],
                [L.rVial * 0.56, 0.015 * S],
                [0, 0.015 * S]
            ], 14),
            matGlass,
            false
        ));

        const flaskLiquid = makeMesh(
            'vial_glow_liquid',
            makeLatheProfile([
                [0, -0.076 * S],
                [L.rVial * 0.66, -0.074 * S],
                [L.rVial * 0.86, -0.054 * S],
                [L.rVial * 0.82, -0.036 * S],
                [0, -0.036 * S]
            ], 12),
            matCore,
            false
        );

        const flaskCork = makeMesh(
            'vial_cork_stopper',
            makeLatheProfile([
                [0, 0.010 * S], [L.rVial * 0.36, 0.010 * S],
                [L.rVial * 0.44, 0.032 * S], [0, 0.034 * S]
            ], 10),
            matCork
        );

        vialPivot.add(collarRing, flaskGlass, flaskLiquid, flaskCork);
    }

    // 9. Sockets & Analytical Colliders
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'backpack' });
    addSocket('interior_socket', satchelMount, [0, L.satchelH * 0.12, L.satchelD * 0.5 + 0.004 * S], [0, 0, 0], {
        accepts: ['pickup', 'prop_small', 'tome']
    });
    const sheathAnchor = evalBeltPt(Math.PI * 0.74, L.strapThick * 0.5);
    addSocket('hip_sheath_l', animGroup, [sheathAnchor[0], -0.02 * S, sheathAnchor[2]], [0, Math.PI * 0.74, 0], {
        accepts: ['weapon_melee', 'tool']
    });

    addCollider({
        name: 'col_belt_ring', type: 'box', parentNode: animGroup,
        center: [0, 0, 0], halfExtents: [L.waistRx + L.strapThick, L.beltH * 0.65, L.waistRz + L.strapThick], layer: 'equipment'
    });
    addCollider({
        name: 'col_satchel_r', type: 'box', parentNode: satchelMount,
        center: [0, 0, L.satchelD * 0.5 + 0.004 * S],
        halfExtents: [L.satchelW * 0.54, L.satchelH * 0.54, L.satchelD * 0.58], layer: 'equipment'
    });
    if (pouchLMount) {
        addCollider({
            name: 'col_pouch_l', type: 'box', parentNode: pouchLMount,
            center: [0, 0, L.pouchLD * 0.5 + 0.004 * S],
            halfExtents: [L.pouchLW * 0.54, L.pouchLH * 0.54, L.pouchLD * 0.58], layer: 'equipment'
        });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}