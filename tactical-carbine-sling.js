// Asset: tactical_carbine_sling | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Host-envelope-aware tactical carbine sling with torso-conformed Cordura webbing,
// quilted dorsal yoke, hinged rapid-adjust cam buckle, QD swivel clip, and asymmetric MOLLE pouch.

export const meta = {
    id: 'tactical_carbine_sling',
    name: 'Tactical Carbine Sling',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.42, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_back', 'quick_detach_swivel', 'adjustable_buckle'],
    sceneTags: ['tactical', 'sling', 'wearable', 'military', 'back_mount', 'strap'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'coyote_tan', options: ['coyote_tan', 'ranger_olive', 'stealth_black'] },
        pauldronsTier: { type: 'number', group: 'proportion', default: 2, min: 1, max: 3, step: 1 },
        slingConfig: { type: 'select', group: 'structure', default: 'two_point', options: ['two_point', 'single_point'] },
        hasTacticalPouch: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Coyote 2-Point Rig',
            values: { colorway: 'coyote_tan', pauldronsTier: 2, slingConfig: 'two_point', hasTacticalPouch: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Stealth 1-Point Minimal',
            values: { colorway: 'stealth_black', pauldronsTier: 1, slingConfig: 'single_point', hasTacticalPouch: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Armor 2-Point',
            values: { colorway: 'ranger_olive', pauldronsTier: 3, slingConfig: 'two_point', hasTacticalPouch: true, openAmount: 0.35, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Ops Strobe',
            values: { colorway: 'stealth_black', pauldronsTier: 2, slingConfig: 'single_point', hasTacticalPouch: true, openAmount: 0.65, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Ranger Patrol Open',
            values: { colorway: 'ranger_olive', pauldronsTier: 1, slingConfig: 'two_point', hasTacticalPouch: false, openAmount: 0.8, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['tactical_plate_carrier', 'modular_helmet_nvg', 'carbine_compact_rifle', 'molle_utility_pack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, strictLayout,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeTaperedTube, makeLatheProfile,
        makeCanvasDecal, mountSurfaceDecal,
        inferEquipmentRoleProfile, evalWearableClearance, makeTorsoConformedStrap,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['coyote_tan', 'ranger_olive', 'stealth_black'], 'coyote_tan');
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const slingConfig = pick(options.slingConfig, ['two_point', 'single_point'], 'two_point');
    const hasTacticalPouch = options.hasTacticalPouch !== undefined ? Boolean(options.hasTacticalPouch) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, pauldronsTier, slingConfig, hasTacticalPouch, openAmount, nightMode, scale: S });

    const PALETTES = {
        coyote_tan: { cordura: '#9C7E58', foam: '#6E5539', polymer: '#4A3F35', steel: '#3E454E', accent: '#FF9E2C', patchBg: '#5C4A36' },
        ranger_olive: { cordura: '#4C6447', foam: '#354733', polymer: '#2E3630', steel: '#4A525C', accent: '#00E5FF', patchBg: '#324230' },
        stealth_black: { cordura: '#343942', foam: '#252930', polymer: '#474F5C', steel: '#7D8896', accent: '#00E5FF', patchBg: '#232830' }
    };
    const pal = PALETTES[colorway] || PALETTES.coyote_tan;

    const roleProfile = inferEquipmentRoleProfile({
        id: meta.id, name: meta.name, sceneTags: meta.sceneTags, hostRoleTrack: 'scifi_trooper'
    });
    const clr = evalWearableClearance('backpack', {
        pauldronsTier, buildWidth: roleProfile.hostBuildWidth, fitClearance: 1.02
    });

    const torsoHalfW = (clr.torsoHalfW || 0.19) * S;
    const shoulderBridgeY = (clr.shoulderBridgeY || 0.16) * S;
    const backClearZ = Math.max(0.032 * S, (clr.backClearZ || 0.036) * S);

    const L = strictLayout({
        S,
        torsoHalfW,
        shoulderBridgeY,
        backClearZ,
        yokeW: 0.24 * S,
        yokeH: 0.28 * S,
        yokeD: 0.044 * S,
        yokeY: 0.03 * S,
        yokeZ: backClearZ + 0.024 * S,
        strapW: 0.044 * S,
        strapT: 0.011 * S,
        padW: 0.072 * S,
        padT: 0.020 * S,
        pouchW: 0.088 * S,
        pouchH: 0.125 * S,
        pouchD: 0.052 * S,
        rPin: 0.0085 * S,
        rCell: 0.016 * S,
        rChem: 0.011 * S,
        rSwivel: 0.013 * S
    });

    const matCordura = makeMat('mat_sling_cordura', 'primary_surface', {
        color: pal.cordura, roughness: 0.85, metalness: 0.02, microKind: 'cloth_fold', weathering: 'subtle'
    });
    const matFoam = makeMat('mat_sling_foam', 'cloth_accent', {
        color: pal.foam, roughness: 0.72, metalness: 0.03, microKind: 'rubber'
    });
    const matPolymer = makeMat('mat_sling_polymer', 'secondary_trim', {
        color: pal.polymer, roughness: 0.48, metalness: 0.06, microKind: 'knurled_grip'
    });
    const matSteel = makeMat('mat_sling_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88, microKind: 'metal'
    });
    const matAccent = makeMat('mat_sling_accent', 'emissive_core', {
        color: pal.accent, roughness: 0.14, metalness: 0.12,
        emissive: pal.accent, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: pal.accent, dayEmissiveIntensity: 0.22,
        nightEmissive: pal.accent, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const decalPatch = makeCanvasDecal('decal_morale_patch', (ctx, w, h) => {
        ctx.fillStyle = pal.patchBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.strokeStyle = 'rgba(255,246,229,0.55)';
        ctx.setLineDash([8, 6]);
        ctx.lineWidth = 3;
        ctx.strokeRect(20, 20, w - 40, h - 40);
        ctx.setLineDash([]);
        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.20);
        ctx.lineTo(w * 0.72, h * 0.44);
        ctx.lineTo(w * 0.60, h * 0.44);
        ctx.lineTo(w * 0.5, h * 0.33);
        ctx.lineTo(w * 0.40, h * 0.44);
        ctx.lineTo(w * 0.28, h * 0.44);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = pal.accent;
        ctx.fillRect(w * 0.26, h * 0.52, w * 0.48, 8);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 28px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('QD-SLING 04', w * 0.5, h * 0.73, w * 0.76);
    }, { size: 256, roughness: 0.78, metalness: 0.02, transparent: false });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.coyote_tan;
        if (matByName.mat_sling_cordura) matByName.mat_sling_cordura.color.set(p.cordura);
        if (matByName.mat_sling_foam) matByName.mat_sling_foam.color.set(p.foam);
        if (matByName.mat_sling_polymer) matByName.mat_sling_polymer.color.set(p.polymer);
        if (matByName.mat_sling_steel) matByName.mat_sling_steel.color.set(p.steel);
        if (matByName.mat_sling_accent) {
            matByName.mat_sling_accent.color.set(p.accent);
            setDayEmissive(matByName.mat_sling_accent, p.accent, 0.22);
            setNightEmissive(matByName.mat_sling_accent, p.accent, 1.45);
        }
    });

    // ---- 1. Back-Mount Anchor Pad & Torso-Conformed Webbing on animGroup ----
    const mountPad = markNamedPart(makeMesh(
        'sling_mount_pad',
        makeRoundedBox(0.16 * S, 0.18 * S, 0.026 * S, 0.008 * S, 2, 2.4),
        matPolymer
    ));
    mountPad.position.set(0, L.yokeY, 0.013 * S);
    animGroup.add(mountPad);

    const mainStart = [-L.torsoHalfW * 0.52, L.yokeY + L.yokeH * 0.36, L.yokeZ - 0.008 * S];
    const mainEnd = [L.torsoHalfW * 0.56, L.yokeY - L.yokeH * 0.44, L.yokeZ - 0.008 * S];
    const mainStrapGeo = makeTorsoConformedStrap(clr, mainStart, mainEnd, {
        mode: 'cross_chest', strapWidth: L.strapW, strapThick: L.strapT, inBackMountSpace: true
    });
    animGroup.add(markNamedPart(makeMesh('sling_main_strap', mainStrapGeo, matCordura)));

    const padStart = [-L.torsoHalfW * 0.54, L.yokeY + L.yokeH * 0.34, L.yokeZ + 0.002 * S];
    const padEnd = [-L.torsoHalfW * 0.14, L.yokeY + L.yokeH * 0.06, -L.backClearZ * 0.4];
    const shoulderPadGeo = makeTorsoConformedStrap(clr, padStart, padEnd, {
        mode: 'cross_chest', strapWidth: L.padW, strapThick: L.padT, inBackMountSpace: true
    });
    animGroup.add(markNamedPart(makeMesh('sling_shoulder_pad', shoulderPadGeo, matFoam)));

    if (slingConfig === 'two_point') {
        const stabStart = [L.torsoHalfW * 0.50, L.yokeY + L.yokeH * 0.34, L.yokeZ - 0.008 * S];
        const stabEnd = [L.torsoHalfW * 0.50, L.yokeY - L.yokeH * 0.38, L.yokeZ - 0.008 * S];
        const stabStrapGeo = makeTorsoConformedStrap(clr, stabStart, stabEnd, {
            mode: 'over_shoulder', strapWidth: L.strapW * 0.76, strapThick: L.strapT * 0.88, inBackMountSpace: true
        });
        animGroup.add(markNamedPart(makeMesh('sling_stabilizer_strap', stabStrapGeo, matCordura)));
    } else {
        const keeperUpper = makeMesh('sling_single_collar', makeRoundedBox(0.068 * S, 0.036 * S, 0.032 * S, 0.009 * S, 2, 2.4), matFoam);
        keeperUpper.position.set(mainStart[0], mainStart[1] - 0.01 * S, mainStart[2] + 0.008 * S);
        animGroup.add(keeperUpper);
    }

    for (const [idx, sgn] of [-1, 1].entries()) {
        makeStrutBetween(
            `yoke_mount_bridge_${idx === 0 ? 'l' : 'r'}`,
            [sgn * 0.055 * S, L.yokeY + 0.04 * S, 0.012 * S],
            [sgn * 0.068 * S, L.yokeY + 0.04 * S, L.yokeZ],
            [0.014 * S, 0.012 * S],
            matSteel,
            { embed: 0.016 * S, radialSeg: 8, parent: animGroup }
        );
    }

    // ---- 2. Articulated Dorsal Yoke Assembly (pack_sway_pivot) ----
    const packSwayPivot = markNamedPart(mountPivotAtLocal('pack_sway_pivot', animGroup, [0, L.yokeY + L.yokeH * 0.32, L.yokeZ], {
        role: 'pack_sway', kind: 'rigid_pivot', order: 'XYZ', axes: ['x', 'z'],
        limitsDeg: { x: [-4, 14], z: [-5, 5] }
    }));

    const yokeCenterY = -L.yokeH * 0.32;
    const yokePlate = markNamedPart(makeMesh(
        'yoke_back_plate',
        makeRoundedBox(L.yokeW, L.yokeH, L.yokeD, 0.016 * S, 2, 2.4, 0.90),
        matCordura
    ));
    yokePlate.position.set(0, yokeCenterY, 0);
    packSwayPivot.add(yokePlate);

    const yokeRecess = makeMesh(
        'yoke_molle_recess',
        makeRecessedPanel(L.yokeW * 0.78, L.yokeH * 0.44, 0.016 * S, 0.012 * S, 0.009 * S, 0.004 * S, { upAxis: '+z' }),
        matPolymer
    );
    yokeRecess.position.set(0, yokeCenterY - 0.048 * S, L.yokeD * 0.5 + 0.004 * S);
    packSwayPivot.add(yokeRecess);

    for (let i = 0; i < 3; i++) {
        const barY = yokeCenterY - 0.088 * S + i * 0.038 * S;
        const bar = makeMesh(
            `molle_webbing_bar_${i + 1}`,
            makeRoundedBox(L.yokeW * 0.72, 0.018 * S, 0.012 * S, 0.004 * S, 2, 2.3),
            matFoam
        );
        bar.position.set(0, barY, L.yokeD * 0.5 + 0.012 * S);
        packSwayPivot.add(bar);
    }

    for (let i = 0; i < 4; i++) {
        const ribY = yokeCenterY - 0.085 * S + i * 0.056 * S;
        const rib = makeMesh(
            `yoke_eva_cushion_${i + 1}`,
            makeRoundedBox(L.yokeW * 0.84, 0.036 * S, 0.018 * S, 0.008 * S, 2, 2.5),
            matFoam
        );
        rib.position.set(0, ribY, -L.yokeD * 0.5 - 0.004 * S);
        packSwayPivot.add(rib);
    }

    const rivetGeo = makeLatheProfile([
        [0, 0], [L.rPin, 0], [L.rPin, 0.006 * S], [L.rPin * 0.72, 0.010 * S], [0, 0.010 * S]
    ], 10);
    for (const [rIdx, [rx, ry]] of [[-0.088, 0.095], [0.088, 0.095], [-0.082, -0.105], [0.082, -0.105]].entries()) {
        const riv = makeMesh(`yoke_rivet_${rIdx + 1}`, rivetGeo, matSteel);
        riv.rotation.x = Math.PI * 0.5;
        riv.position.set(rx * S, yokeCenterY + ry * S, L.yokeD * 0.5 - 0.002 * S);
        packSwayPivot.add(riv);
    }

    mountSurfaceDecal('decal_yoke_patch', yokePlate, decalPatch, [0.11 * S, 0.078 * S], {
        face: '+z', surfaceOffset: 0.005 * S, offsetUV: [0, 0.056 * S], conformToSurface: 'auto', parent: packSwayPivot
    });

    // ---- 3. Tri-Glide Adjusters & Hinged Rapid-Adjust Cam Buckle ----
    for (const [tIdx, [tx, ty]] of [[-0.095, 0.125], [0.095, -0.125]].entries()) {
        const triFrame = makeMesh(
            `triglide_adjuster_${tIdx + 1}`,
            makeRoundedBox(0.056 * S, 0.038 * S, 0.018 * S, 0.006 * S, 2, 2.3),
            matSteel
        );
        triFrame.position.set(tx * S, yokeCenterY + ty * S, 0.006 * S);
        packSwayPivot.add(triFrame);
    }

    const camBase = markNamedPart(makeMesh(
        'cam_buckle_housing',
        makeRoundedBox(0.062 * S, 0.052 * S, 0.028 * S, 0.008 * S, 2, 2.3),
        matSteel
    ));
    camBase.position.set(-0.072 * S, yokeCenterY + 0.105 * S, L.yokeD * 0.5 + 0.008 * S);
    packSwayPivot.add(camBase);

    const buckleLatchPivot = markNamedPart(mountPivotAtLocal(
        'buckle_latch_pivot', packSwayPivot,
        [-0.072 * S, yokeCenterY + 0.126 * S, L.yokeD * 0.5 + 0.018 * S],
        { role: 'buckle_latch', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-75, 0] }, defaultOpenRatio: openAmount }
    ));
    const buckleLatchOffset = makeOffsetGroup(buckleLatchPivot, 'buckle_latch_offset', { rot: [-openAmount * 1.15, 0, 0] });
    const camLever = makeMesh('cam_buckle_lever', makeRoundedBox(0.050 * S, 0.044 * S, 0.014 * S, 0.005 * S, 2, 2.4), matPolymer);
    camLever.position.set(0, -0.018 * S, 0.006 * S);
    const pullTabGeo = makeTaperedTube([
        [-0.014 * S, -0.034 * S, 0.006 * S],
        [-0.018 * S, -0.076 * S, 0.016 * S],
        [0, -0.094 * S, 0.020 * S],
        [0.018 * S, -0.076 * S, 0.016 * S],
        [0.014 * S, -0.034 * S, 0.006 * S]
    ], 0.0065 * S, 16, 8);
    const pullTab = markNamedPart(makeMesh('cam_paracord_pull_tab', pullTabGeo, matAccent));
    buckleLatchOffset.add(camLever, pullTab);

    // ---- 4. Primary QD Swivel Clip & Bungee / 2-Point Drop Hardware ----
    const qdAnchorX = slingConfig === 'single_point' ? 0 : -0.078 * S;
    const qdAnchorY = yokeCenterY - L.yokeH * 0.48;

    if (slingConfig === 'single_point') {
        const bungeeCore = makeMesh(
            'bungee_tether_core',
            makeRoundedBox(0.044 * S, 0.086 * S, 0.028 * S, 0.010 * S, 2, 2.4),
            matCordura
        );
        bungeeCore.position.set(0, qdAnchorY - 0.028 * S, 0.008 * S);
        packSwayPivot.add(bungeeCore);
        for (let b = 0; b < 3; b++) {
            const pleat = makeMesh(
                `bungee_pleat_${b + 1}`,
                makeRoundedBox(0.054 * S, 0.016 * S, 0.034 * S, 0.006 * S, 2, 2.5),
                matFoam
            );
            pleat.position.set(0, qdAnchorY - 0.006 * S - b * 0.024 * S, 0.008 * S);
            packSwayPivot.add(pleat);
        }
    }

    const qdCupY = slingConfig === 'single_point' ? qdAnchorY - 0.074 * S : qdAnchorY - 0.012 * S;
    const qdHousing = markNamedPart(makeMesh(
        'qd_d_ring_housing',
        makeRoundedBox(0.056 * S, 0.042 * S, 0.032 * S, 0.010 * S, 2, 2.3),
        matSteel
    ));
    qdHousing.position.set(qdAnchorX, qdCupY, 0.008 * S);
    packSwayPivot.add(qdHousing);

    const qdSwivelPivot = markNamedPart(mountPivotAtLocal(
        'qd_swivel_pivot', packSwayPivot,
        [qdAnchorX, qdCupY - 0.014 * S, 0.008 * S],
        { role: 'qd_swivel', kind: 'rigid_pivot', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-65, 45], z: [-35, 35] }, defaultOpenRatio: openAmount }
    ));
    const qdSwivelOffset = makeOffsetGroup(qdSwivelPivot, 'qd_swivel_offset', { rot: [-openAmount * 0.72, 0, 0] });

    const qdStemGeo = makeLatheProfile([
        [0, 0.012 * S], [L.rSwivel * 0.85, 0.012 * S], [L.rSwivel * 0.85, -0.012 * S],
        [L.rSwivel * 1.15, -0.016 * S], [L.rSwivel * 1.15, -0.032 * S], [0, -0.032 * S]
    ], 12);
    qdSwivelOffset.add(makeMesh('qd_swivel_stem', qdStemGeo, matSteel));

    const qdBtnGeo = makeLatheProfile([
        [0, 0], [L.rSwivel * 0.65, 0], [L.rSwivel * 0.65, 0.008 * S], [L.rSwivel * 0.45, 0.011 * S], [0, 0.011 * S]
    ], 10);
    const qdBtn = makeMesh('qd_release_button', qdBtnGeo, matAccent);
    qdBtn.rotation.x = Math.PI * 0.5;
    qdBtn.position.set(0, -0.022 * S, L.rSwivel * 0.92);
    qdSwivelOffset.add(qdBtn);

    const hookBowGeo = makeTaperedTube([
        [-0.016 * S, -0.026 * S, 0],
        [-0.024 * S, -0.056 * S, 0.006 * S],
        [0, -0.088 * S, 0.010 * S],
        [0.024 * S, -0.056 * S, 0.006 * S],
        [0.016 * S, -0.026 * S, 0]
    ], 0.0085 * S, 16, 8);
    qdSwivelOffset.add(markNamedPart(makeMesh('qd_clash_hook_bow', hookBowGeo, matSteel)));

    const springGate = makeMesh('qd_spring_gate', makeRoundedBox(0.014 * S, 0.040 * S, 0.012 * S, 0.004 * S, 2, 2.3), matPolymer);
    springGate.position.set(0.014 * S, -0.054 * S, 0.006 * S);
    springGate.rotation.z = -0.22;
    qdSwivelOffset.add(springGate);

    if (slingConfig === 'two_point') {
        const rearMount = makeMesh('rear_qd_mount', makeRoundedBox(0.050 * S, 0.038 * S, 0.028 * S, 0.009 * S, 2, 2.3), matSteel);
        rearMount.position.set(0.078 * S, qdAnchorY - 0.010 * S, 0.006 * S);
        const rearLoopGeo = makeTaperedTube([
            [0.064 * S, qdAnchorY - 0.022 * S, 0.006 * S],
            [0.060 * S, qdAnchorY - 0.062 * S, 0.010 * S],
            [0.078 * S, qdAnchorY - 0.082 * S, 0.012 * S],
            [0.096 * S, qdAnchorY - 0.062 * S, 0.010 * S],
            [0.092 * S, qdAnchorY - 0.022 * S, 0.006 * S]
        ], 0.0075 * S, 14, 8);
        packSwayPivot.add(rearMount, makeMesh('rear_qd_swivel_loop', rearLoopGeo, matSteel));
    }

    // ---- 5. Asymmetric Tactical MOLLE Pouch & Chem-Light Strobe ----
    if (hasTacticalPouch) {
        const pouchX = L.yokeW * 0.5 + L.pouchW * 0.34;
        const pouchY = yokeCenterY - 0.020 * S;
        const pouchZ = 0.012 * S;

        const pouchBody = markNamedPart(makeMesh(
            'molle_pouch_body',
            makeRecessedPanel(L.pouchW, L.pouchH, L.pouchD, 0.010 * S, 0.044 * S, 0.006 * S, { upAxis: '+y' }),
            matCordura
        ));
        pouchBody.position.set(pouchX, pouchY, pouchZ);
        packSwayPivot.add(pouchBody);

        const cellGeo = makeLatheProfile([
            [0, 0], [L.rCell, 0], [L.rCell, 0.062 * S], [L.rCell * 0.65, 0.068 * S], [0, 0.068 * S]
        ], 12);
        const spareCell = makeMesh('pouch_spare_cell', cellGeo, matSteel);
        spareCell.position.set(pouchX, pouchY - 0.008 * S, pouchZ);
        packSwayPivot.add(spareCell);

        const flapLidPivot = markNamedPart(mountPivotAtLocal(
            'flap_lid_pivot', packSwayPivot,
            [pouchX, pouchY + L.pouchH * 0.5, pouchZ - L.pouchD * 0.42],
            { role: 'pouch_flap', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-105, 0] }, defaultOpenRatio: openAmount }
        ));
        const flapLidOffset = makeOffsetGroup(flapLidPivot, 'flap_lid_offset', { rot: [-openAmount * 1.35, 0, 0] });

        const flapTop = makeMesh('pouch_flap_lid', makeRoundedBox(L.pouchW * 1.04, 0.018 * S, L.pouchD * 1.06, 0.006 * S, 2, 2.4), matFoam);
        flapTop.position.set(0, 0.004 * S, L.pouchD * 0.46);
        const flapDrop = makeMesh('pouch_flap_drop', makeRoundedBox(L.pouchW * 0.92, 0.056 * S, 0.014 * S, 0.005 * S, 2, 2.4), matFoam);
        flapDrop.position.set(0, -0.026 * S, L.pouchD * 0.96);
        const snapStud = makeMesh('pouch_snap_stud', rivetGeo, matSteel);
        snapStud.rotation.x = Math.PI * 0.5;
        snapStud.position.set(0, -0.036 * S, L.pouchD * 1.02);
        flapLidOffset.add(flapTop, flapDrop, snapStud);

        // Opposite-flank asymmetric IR strobe / chem-light tube
        const chemX = -L.yokeW * 0.5 - 0.014 * S;
        const chemY = yokeCenterY - 0.015 * S;
        const chemGeo = makeLatheProfile([
            [0, -0.056 * S], [L.rChem, -0.052 * S], [L.rChem, 0.052 * S], [0, 0.056 * S]
        ], 10);
        const chemTube = markNamedPart(makeMesh('tactical_chemlight_tube', chemGeo, matAccent));
        chemTube.position.set(chemX, chemY, 0.014 * S);
        chemTube.rotation.z = 0.06;
        packSwayPivot.add(chemTube);

        for (const [cIdx, cy] of [-0.032, 0.032].entries()) {
            const clip = makeMesh(
                `chemlight_clip_${cIdx + 1}`,
                makeRoundedBox(0.034 * S, 0.016 * S, 0.028 * S, 0.005 * S, 2, 2.3),
                matPolymer
            );
            clip.position.set(chemX + 0.008 * S, chemY + cy * S, 0.014 * S);
            packSwayPivot.add(clip);
        }
    }

    // ---- 6. Sockets & Analytical Colliders ----
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'backpack' });
    addSocket('sling_qd_anchor', qdSwivelOffset, [0, -0.080 * S, 0.010 * S], [0, 0, 0], { accepts: ['weapon_ranged', 'tool'] });

    addCollider({
        name: 'col_yoke_hub', type: 'box', parentNode: packSwayPivot,
        center: [hasTacticalPouch ? 0.02 * S : 0, yokeCenterY, 0.008 * S],
        halfExtents: [L.yokeW * (hasTacticalPouch ? 0.72 : 0.54), L.yokeH * 0.54, L.yokeD * 0.75],
        layer: 'equipment'
    });
    addCollider({
        name: 'col_qd_swivel', type: 'capsule', parentNode: qdSwivelPivot,
        center: [0, -0.048 * S, 0.006 * S], radius: 0.026 * S, height: 0.088 * S, axis: 'y',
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