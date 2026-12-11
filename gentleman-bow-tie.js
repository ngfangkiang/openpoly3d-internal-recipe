// Asset: gentleman_bow_tie | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi formal bow tie with double-layer satin wings, pinched center knot, faceted brooch gem, adjustable neckband/clip-on hardware, and optional skinned ribbon tails.
export const meta = {
    id: 'gentleman_bow_tie',
    name: 'Gentleman Bow Tie',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'handheld_showcase',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.18, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_neck', 'formal_accessory'],
    sceneTags: ['bow_tie', 'wearable', 'formal', 'neckwear', 'gala'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_velvet', options: ['crimson_velvet', 'midnight_silk', 'emerald_gala', 'ivory_tux'] },
        fitClearance: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.25, step: 0.05 },
        spanRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.3, step: 0.1 },
        hasNeckband: { type: 'boolean', group: 'structure', default: true },
        hasRibbonTails: { type: 'boolean', group: 'structure', default: true },
        foldAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Crimson Gala', values: { colorway: 'crimson_velvet', fitClearance: 1.0, spanRatio: 1.0, hasNeckband: true, hasRibbonTails: true, foldAmount: 0.0, nightMode: false } },
        compact_min: { label: 'Clip-On Compact', values: { colorway: 'midnight_silk', fitClearance: 0.9, spanRatio: 0.8, hasNeckband: false, hasRibbonTails: false, foldAmount: 0.25, nightMode: false } },
        grand_max: { label: 'Grand Ivory Tux', values: { colorway: 'ivory_tux', fitClearance: 1.2, spanRatio: 1.3, hasNeckband: true, hasRibbonTails: true, foldAmount: 0.0, nightMode: false } },
        night_or_state: { label: 'Midnight Soiree', values: { colorway: 'midnight_silk', fitClearance: 1.05, spanRatio: 1.1, hasNeckband: true, hasRibbonTails: true, foldAmount: 0.5, nightMode: true } },
        alt_silhouette: { label: 'Emerald Dapper', values: { colorway: 'emerald_gala', fitClearance: 1.0, spanRatio: 1.2, hasNeckband: true, hasRibbonTails: false, foldAmount: 0.75, nightMode: false } }
    },
    relatedAssets: ['gentleman_top_hat', 'brass_monocle', 'velvet_opera_cape', 'pocket_watch_charm'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal, makeBonePivot, makeOffsetGroup,
        makeRoundedBox, makeLoftSurface, makeTaperedTube, makeLatheProfile, makeFaceted, makeSkinnedTube,
        makeCanvasDecal, mountSurfaceDecal,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_velvet', 'midnight_silk', 'emerald_gala', 'ivory_tux'], 'crimson_velvet');
    const fitClearance = clamp(options.fitClearance, 0.9, 1.25, 1.0);
    const spanRatio = clamp(options.spanRatio, 0.8, 1.3, 1.0);
    const hasNeckband = options.hasNeckband !== undefined ? Boolean(options.hasNeckband) : true;
    const hasRibbonTails = options.hasRibbonTails !== undefined ? Boolean(options.hasRibbonTails) : true;
    const foldAmount = clamp(options.foldAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, fitClearance, spanRatio, hasNeckband, hasRibbonTails, foldAmount, nightMode });

    const PALETTES = {
        crimson_velvet: { fabric: '#B8293D', ribbon: '#7D1928', trim: '#E6B85C', hardware: '#D4A24C', core: '#FF5C8A', ink: '#F5D487' },
        midnight_silk: { fabric: '#1F2A44', ribbon: '#141B2D', trim: '#7AA2E3', hardware: '#B8C4D0', core: '#00E5FF', ink: '#A8C7FA' },
        emerald_gala: { fabric: '#1E6B4B', ribbon: '#134732', trim: '#E0B85A', hardware: '#D4A24C', core: '#52FFB8', ink: '#F2D37E' },
        ivory_tux: { fabric: '#F4EFE6', ribbon: '#D9CFC0', trim: '#C8A252', hardware: '#D4A24C', core: '#FF9E2C', ink: '#B89242' }
    };
    const pal = PALETTES[colorway] || PALETTES.crimson_velvet;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('cape_gear', { fitClearance, buildWidth: roleProfile.hostBuildWidth, pauldronsTier: 1 });

    const L = strictLayout({
        knotW: 0.048,
        knotH: 0.060,
        knotD: 0.048,
        wingLen: 0.112 * spanRatio,
        wingH: 0.098,
        wingD: 0.044,
        rBrooch: 0.017,
        rPleat: 0.0055,
        rPipe: 0.0042,
        rNeckX: Math.max(0.068, (clr.collarHalfW || 0.075) * 0.42 * fitClearance),
        rNeckZ: Math.max(0.072, (clr.collarHalfW || 0.075) * 0.45 * fitClearance),
        ribbonLenL: 0.155,
        ribbonLenR: 0.132,
        hasNeckband,
        hasRibbonTails
    });

    const matFabric = makeMat('mat_bow_fabric', 'primary_surface', {
        color: pal.fabric, roughness: 0.72, metalness: 0.03, microKind: 'cloth_fold', aoMode: 'warm'
    });
    const matRibbon = makeMat('mat_bow_ribbon', 'cloth_accent', {
        color: pal.ribbon, roughness: 0.62, metalness: 0.04, microKind: 'cloth_fold', aoMode: 'warm'
    });
    const matTrim = makeMat('mat_bow_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.44, metalness: 0.08, microKind: 'cloth', aoMode: 'warm'
    });
    const matHardware = makeMat('mat_bow_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matCore = makeMat('mat_bow_core', 'emissive_core', {
        color: pal.core, roughness: 0.12, metalness: 0.12,
        emissive: pal.core, emissiveIntensity: nightMode ? 1.35 : 0.22,
        dayEmissive: pal.core, dayEmissiveIntensity: 0.22,
        nightEmissive: pal.core, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matDecal = makeCanvasDecal('mat_bow_embroidery', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.ink;
        ctx.globalAlpha = 0.72;
        ctx.lineWidth = Math.max(2, w * 0.018);
        ctx.strokeRect(w * 0.12, h * 0.16, w * 0.76, h * 0.68);
        ctx.lineWidth = Math.max(1.5, w * 0.010);
        for (let i = 0; i < 5; i++) {
            const yPos = h * (0.26 + i * 0.12);
            ctx.beginPath();
            ctx.moveTo(w * 0.20, yPos);
            ctx.lineTo(w * 0.80, yPos);
            ctx.stroke();
        }
        ctx.fillStyle = pal.ink;
        ctx.beginPath();
        ctx.moveTo(w * 0.50, h * 0.30);
        ctx.lineTo(w * 0.60, h * 0.50);
        ctx.lineTo(w * 0.50, h * 0.70);
        ctx.lineTo(w * 0.40, h * 0.50);
        ctx.closePath();
        ctx.fill();
    }, { size: 256, roughness: 0.50, metalness: 0.10 });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_velvet;
        if (matByName.mat_bow_fabric) matByName.mat_bow_fabric.color.set(p.fabric);
        if (matByName.mat_bow_ribbon) matByName.mat_bow_ribbon.color.set(p.ribbon);
        if (matByName.mat_bow_trim) matByName.mat_bow_trim.color.set(p.trim);
        if (matByName.mat_bow_hardware) matByName.mat_bow_hardware.color.set(p.hardware);
        if (matByName.mat_bow_core) {
            matByName.mat_bow_core.color.set(p.core);
            setDayEmissive(matByName.mat_bow_core, p.core, 0.22);
            setNightEmissive(matByName.mat_bow_core, p.core, 1.35);
        }
    });

    const pillowProfile = [];
    for (let i = 0; i < 14; i++) {
        const a = (i / 14) * Math.PI * 2;
        const cx = Math.cos(a);
        const sy = Math.sin(a);
        const px = Math.sign(cx) * Math.pow(Math.abs(cx), 0.78);
        const py = Math.sign(sy) * Math.pow(Math.abs(sy), 0.78);
        pillowProfile.push([px, py]);
    }

    // ---- 1. Central Pinched Knot & Brooch Assembly ----
    const knotGeo = makeLoftSurface(
        [[0, -L.knotH * 0.50, 0], [0, -L.knotH * 0.20, 0.002], [0, 0, 0.004], [0, L.knotH * 0.20, 0.002], [0, L.knotH * 0.50, 0]],
        [
            { t: 0.0, profile: pillowProfile, scaleX: L.knotW * 0.52, scaleY: L.knotD * 0.50 },
            { t: 0.28, profile: pillowProfile, scaleX: L.knotW * 0.45, scaleY: L.knotD * 0.49 },
            { t: 0.50, profile: pillowProfile, scaleX: L.knotW * 0.42, scaleY: L.knotD * 0.51 },
            { t: 0.72, profile: pillowProfile, scaleX: L.knotW * 0.45, scaleY: L.knotD * 0.49 },
            { t: 1.0, profile: pillowProfile, scaleX: L.knotW * 0.52, scaleY: L.knotD * 0.50 }
        ],
        { tubularSeg: 14, radialSeg: 14, normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothCapNormals: true }
    );
    const knotMesh = markNamedPart(makeMesh('knot_body', knotGeo, matFabric));
    animGroup.add(knotMesh);

    const collarTop = makeMesh('knot_collar_top', makeRoundedBox(L.knotW * 1.06, 0.011, L.knotD * 0.96, 0.004, 2, 2.5), matTrim);
    collarTop.position.set(0, L.knotH * 0.44, 0.001);
    const collarBot = makeMesh('knot_collar_bot', makeRoundedBox(L.knotW * 1.06, 0.011, L.knotD * 0.96, 0.004, 2, 2.5), matTrim);
    collarBot.position.set(0, -L.knotH * 0.44, 0.001);
    animGroup.add(collarTop, collarBot);

    for (const [idx, sgn] of [1, -1].entries()) {
        const tag = idx === 0 ? 'l' : 'r';
        const dimple = makeMesh(
            `knot_dimple_${tag}`,
            makeTaperedTube(
                [[sgn * L.knotW * 0.28, L.knotH * 0.38, L.knotD * 0.36], [sgn * L.knotW * 0.22, 0, L.knotD * 0.44], [sgn * L.knotW * 0.28, -L.knotH * 0.38, L.knotD * 0.36]],
                [0.0038, 0.0048, 0.0038], 8, 6
            ),
            matRibbon
        );
        animGroup.add(dimple);
    }

    const bezelD = 0.014;
    const bezelGeo = makeLatheProfile([
        [0, -bezelD * 0.5],
        [L.rBrooch * 0.90, -bezelD * 0.5],
        [L.rBrooch * 1.18, -bezelD * 0.1],
        [L.rBrooch * 1.08, bezelD * 0.42],
        [L.rBrooch * 0.78, bezelD * 0.50],
        [L.rBrooch * 0.70, bezelD * 0.14],
        [0, bezelD * 0.14]
    ], 16);
    const bezelMesh = markNamedPart(makeMesh('brooch_bezel', bezelGeo, matHardware));
    bezelMesh.rotation.x = Math.PI * 0.5;
    bezelMesh.position.set(0, 0, L.knotD * 0.46);
    animGroup.add(bezelMesh);

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, 0, L.knotD * 0.52], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 10, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = makeFaceted(new THREE.OctahedronGeometry(L.rBrooch * 0.68, 0));
    gemGeo.scale(0.95, 1.12, 0.65);
    corePivot.add(markNamedPart(makeMesh('brooch_gem', gemGeo, matCore, false)));

    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
        const prong = makeMesh(`brooch_prong_${i + 1}`, makeRoundedBox(0.0055, 0.0055, 0.009, 0.0018, 2, 2.4), matHardware);
        prong.position.set(Math.cos(ang) * L.rBrooch * 0.90, Math.sin(ang) * L.rBrooch * 0.96, L.knotD * 0.50);
        animGroup.add(prong);
    }

    // ---- 2. Left & Right Double-Layer Sculpted Bow Wings ----
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const wingPivot = markNamedPart(mountPivotAtLocal(`bow_wing_${side}_pivot`, animGroup, [sgn * L.knotW * 0.34, 0, 0], {
            role: 'bow_wing', kind: 'rigid_pivot', order: 'XYZ', axes: ['y', 'z'],
            limitsDeg: side === 'l' ? { y: [-24, 24], z: [-18, 22] } : { y: [-24, 24], z: [-22, 18] }
        }));
        const wingOffset = makeOffsetGroup(wingPivot, `bow_wing_${side}_offset`, {
            rot: [0, -sgn * foldAmount * 0.22, sgn * foldAmount * 0.16]
        });

        const frontWingGeo = makeLoftSurface(
            [
                [-sgn * L.knotW * 0.24, 0, 0.002],
                [sgn * L.wingLen * 0.28, 0, 0.004],
                [sgn * L.wingLen * 0.72, 0, -0.006],
                [sgn * L.wingLen, 0, -0.014]
            ],
            [
                { t: 0.0, profile: pillowProfile, scaleX: L.wingD * 0.38, scaleY: L.wingH * 0.22 },
                { t: 0.32, profile: pillowProfile, scaleX: L.wingD * 0.48, scaleY: L.wingH * 0.38 },
                { t: 0.74, profile: pillowProfile, scaleX: L.wingD * 0.52, scaleY: L.wingH * 0.52 },
                { t: 1.0, profile: pillowProfile, scaleX: L.wingD * 0.34, scaleY: L.wingH * 0.45 }
            ],
            { tubularSeg: 14, radialSeg: 14, normalHint: [0, 0, 1], binormalHint: [0, 1, 0], smoothCapNormals: true }
        );
        const frontWingMesh = markNamedPart(makeMesh(`bow_wing_front_${side}`, frontWingGeo, matFabric));
        wingOffset.add(frontWingMesh);

        const rearWingGeo = makeLoftSurface(
            [
                [-sgn * L.knotW * 0.22, 0, -0.014],
                [sgn * L.wingLen * 0.34, 0, -0.018],
                [sgn * L.wingLen * 0.78, 0, -0.024],
                [sgn * L.wingLen * 1.06, 0, -0.028]
            ],
            [
                { t: 0.0, profile: pillowProfile, scaleX: L.wingD * 0.24, scaleY: L.wingH * 0.24 },
                { t: 0.35, profile: pillowProfile, scaleX: L.wingD * 0.30, scaleY: L.wingH * 0.42 },
                { t: 0.78, profile: pillowProfile, scaleX: L.wingD * 0.32, scaleY: L.wingH * 0.56 },
                { t: 1.0, profile: pillowProfile, scaleX: L.wingD * 0.20, scaleY: L.wingH * 0.48 }
            ],
            { tubularSeg: 12, radialSeg: 12, normalHint: [0, 0, 1], binormalHint: [0, 1, 0], smoothCapNormals: true }
        );
        wingOffset.add(markNamedPart(makeMesh(`bow_wing_rear_${side}`, rearWingGeo, matRibbon)));

        const pleatUpper = makeMesh(
            `bow_pleat_upper_${side}`,
            makeTaperedTube(
                [
                    [-sgn * 0.004, 0.008, 0.014],
                    [sgn * L.wingLen * 0.32, L.wingH * 0.16, 0.021],
                    [sgn * L.wingLen * 0.72, L.wingH * 0.24, 0.012]
                ],
                [L.rPleat * 0.65, L.rPleat, L.rPleat * 0.45], 10, 6, { profile: 'd_trim', normalHint: [0, 0, 1] }
            ),
            matRibbon
        );
        const pleatLower = makeMesh(
            `bow_pleat_lower_${side}`,
            makeTaperedTube(
                [
                    [-sgn * 0.004, -0.008, 0.014],
                    [sgn * L.wingLen * 0.32, -L.wingH * 0.16, 0.021],
                    [sgn * L.wingLen * 0.72, -L.wingH * 0.24, 0.012]
                ],
                [L.rPleat * 0.65, L.rPleat, L.rPleat * 0.45], 10, 6, { profile: 'd_trim', normalHint: [0, 0, 1] }
            ),
            matRibbon
        );
        wingOffset.add(pleatUpper, pleatLower);

        const pipingGeo = makeTaperedTube(
            [
                [sgn * L.wingLen * 0.12, L.wingH * 0.26, 0.014],
                [sgn * L.wingLen * 0.68, L.wingH * 0.47, 0.004],
                [sgn * L.wingLen * 0.98, L.wingH * 0.34, -0.010],
                [sgn * L.wingLen * 1.00, 0, -0.014],
                [sgn * L.wingLen * 0.98, -L.wingH * 0.34, -0.010],
                [sgn * L.wingLen * 0.68, -L.wingH * 0.47, 0.004],
                [sgn * L.wingLen * 0.12, -L.wingH * 0.26, 0.014]
            ],
            L.rPipe, 18, 6
        );
        wingOffset.add(makeMesh(`bow_piping_${side}`, pipingGeo, matTrim));

        for (const [sIdx, ySgn] of [1, -1].entries()) {
            const stud = makeMesh(`bow_stud_${sIdx === 0 ? 'top' : 'bot'}_${side}`, makeRoundedBox(0.008, 0.008, 0.008, 0.0025, 2, 2.4), matHardware);
            stud.position.set(sgn * L.wingLen * 0.80, ySgn * L.wingH * 0.32, 0.006);
            wingOffset.add(stud);
        }

        mountSurfaceDecal(`bow_embroidery_${side}`, frontWingMesh, matDecal, [L.wingLen * 0.52, L.wingH * 0.50], {
            face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', fitRatio: 0.62, parent: wingOffset
        });
    }

    // ---- 3. Adjustable Collar Neckband OR Rear Alligator Clip ----
    if (L.hasNeckband) {
        const bandPts = [];
        const bandSteps = 20;
        for (let i = 0; i <= bandSteps; i++) {
            const u = i / bandSteps;
            const ang = Math.PI * 0.42 - u * Math.PI * 1.84;
            const bx = Math.cos(ang) * L.rNeckX;
            const bz = -L.rNeckZ + Math.sin(ang) * L.rNeckZ - L.knotD * 0.14;
            const by = Math.sin(u * Math.PI) * 0.006;
            bandPts.push([bx, by, bz]);
        }
        const neckbandGeo = makeTaperedTube(bandPts, 0.013, 28, 8, {
            profile: 'strap', aspect: 0.24, normalHint: [0, 1, 0]
        });
        animGroup.add(markNamedPart(makeMesh('neckband_strap', neckbandGeo, matRibbon)));

        const rearZ = -L.rNeckZ * 2 - L.knotD * 0.14;
        const claspBody = markNamedPart(makeMesh('neckband_clasp_body', makeRoundedBox(0.024, 0.022, 0.009, 0.003, 2, 2.5), matHardware));
        claspBody.position.set(0, 0.006, rearZ);
        const claspHook = makeMesh('neckband_clasp_hook', makeTaperedTube(
            [[-0.010, 0.006, rearZ - 0.002], [0, 0.006, rearZ - 0.009], [0.010, 0.006, rearZ - 0.002]],
            0.0032, 8, 6
        ), matHardware);
        animGroup.add(claspBody, claspHook);

        const sliderX = L.rNeckX * 0.96;
        const sliderZ = -L.rNeckZ * 0.95 - L.knotD * 0.14;
        const sliderMesh = markNamedPart(makeMesh('neckband_slider', makeRoundedBox(0.010, 0.026, 0.020, 0.003, 2, 2.4), matHardware));
        sliderMesh.position.set(sliderX, 0.004, sliderZ);
        const keeperMesh = makeMesh('neckband_keeper', makeRoundedBox(0.009, 0.024, 0.012, 0.0025, 2, 2.4), matTrim);
        keeperMesh.position.set(sliderX * 0.96, 0.003, sliderZ + 0.022);
        keeperMesh.rotation.y = -0.25;
        animGroup.add(sliderMesh, keeperMesh);
    } else {
        const backPlate = markNamedPart(makeMesh('clip_backplate', makeRoundedBox(0.036, 0.030, 0.008, 0.0025, 2, 2.4), matHardware));
        backPlate.position.set(0, 0, -L.knotD * 0.44);
        const jawUpper = makeMesh('clip_jaw_upper', makeRoundedBox(0.022, 0.008, 0.028, 0.0025, 2, 2.4), matHardware);
        jawUpper.position.set(0, 0.006, -L.knotD * 0.44 - 0.014);
        jawUpper.rotation.x = 0.12;
        const jawLower = makeMesh('clip_jaw_lower', makeRoundedBox(0.022, 0.008, 0.028, 0.0025, 2, 2.4), matHardware);
        jawLower.position.set(0, -0.006, -L.knotD * 0.44 - 0.014);
        jawLower.rotation.x = -0.12;
        const hingePin = makeMesh('clip_hinge_pin', makeTaperedTube([[-0.013, 0, -L.knotD * 0.44 - 0.008], [0.013, 0, -L.knotD * 0.44 - 0.008]], 0.0035, 6, 6), matTrim);
        animGroup.add(backPlate, jawUpper, jawLower, hingePin);
    }

    // ---- 4. Optional Skinned Hanging Satin Ribbon Tails ----
    if (L.hasRibbonTails) {
        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, -L.knotH * 0.40, -0.004], {
            role: 'ribbon_root', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-12, 35], z: [-18, 18] }
        }));
        const tailSpecs = [
            { tag: 'l', sgn: 1, len: L.ribbonLenL, splayX: 0.026, swayZ: 0.010 + foldAmount * 0.018 },
            { tag: 'r', sgn: -1, len: L.ribbonLenR, splayX: 0.022, swayZ: 0.006 + foldAmount * 0.014 }
        ];
        for (const t of tailSpecs) {
            const tailPts = [
                [t.sgn * 0.008, 0.012, 0],
                [t.sgn * (0.016 + t.splayX * 0.35), -t.len * 0.34, t.swayZ * 0.45],
                [t.sgn * (0.020 + t.splayX * 0.72), -t.len * 0.70, t.swayZ * 0.90],
                [t.sgn * (0.022 + t.splayX), -t.len, t.swayZ * 0.65]
            ];
            const tailRig = makeSkinnedTube(`ribbon_tail_${t.tag}`, tailPts, [0.011, 0.013, 0.015, 0.016], matRibbon, {
                boneCount: 3, bonePrefix: `ribbon_${t.tag}`, parent: tasselPivot, pinRoot: true,
                tubularSeg: 14, radialSeg: 8, profile: 'ribbon', aspect: 0.18, normalHint: [0, 0, 1]
            });
            for (const b of tailRig.bones) {
                registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-15, 40], z: [-20, 20] } });
            }
            const aglet = makeMesh(`ribbon_aglet_${t.tag}`, makeRoundedBox(0.030, 0.010, 0.007, 0.0025, 2, 2.4), matHardware);
            aglet.position.set(...tailRig.tipLocalPos);
            tailRig.tipBone.add(aglet);
        }
    }

    // ---- 5. Sockets & Analytical Colliders ----
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'cape_gear' });
    addCollider({
        name: 'col_bow_front', type: 'box', parentNode: animGroup,
        center: [0, 0, 0],
        halfExtents: [L.knotW * 0.5 + L.wingLen, L.wingH * 0.55, L.wingD * 0.65],
        layer: 'equipment'
    });
    if (L.hasNeckband) {
        addCollider({
            name: 'col_neckband', type: 'box', parentNode: animGroup,
            center: [0, 0, -L.rNeckZ - L.knotD * 0.14],
            halfExtents: [L.rNeckX + 0.012, 0.020, L.rNeckZ + 0.012],
            layer: 'equipment'
        });
    } else {
        addAutoCollider(animGroup, { name: 'col_clip_bounds', type: 'box', parentNode: animGroup, layer: 'equipment' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked',
        rigMetrics: {}
    });
}