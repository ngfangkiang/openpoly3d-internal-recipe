// Asset: rooster_comb_hat | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Archetype: wearable_accessory (hat) | Rig: handheld_showcase | Pivot: attach-point (locked)
// Features: Conformal plush dome, 5-lobe articulated rooster comb, sculpted beak bill, earflaps + wattles, tail tuft

export const meta = {
    id: 'rooster_comb_hat',
    name: 'Rooster Comb Hat',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'handheld_showcase',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'socket',
        clearanceRadius: 0.30,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y',
        hairOcclusion: 'flatten_crown'
    },
    affordances: ['equippable_head', 'articulated_comb', 'articulated_earflaps'],
    sceneTags: ['hat', 'wearable', 'rooster', 'animal_hat', 'farm', 'chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'classic_rooster',
            options: ['classic_rooster', 'golden_bantam', 'midnight_silkie']
        },
        fitClearance: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.15, step: 0.05 },
        combHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.1 },
        hasEarflaps: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Classic Barnyard',
            values: { colorway: 'classic_rooster', fitClearance: 1.0, combHeight: 1.0, hasEarflaps: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Beanie',
            values: { colorway: 'classic_rooster', fitClearance: 0.9, combHeight: 0.75, hasEarflaps: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Show Rooster',
            values: { colorway: 'golden_bantam', fitClearance: 1.15, combHeight: 1.35, hasEarflaps: true, openAmount: 0.2, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Midnight Lantern',
            values: { colorway: 'midnight_silkie', fitClearance: 1.05, combHeight: 1.15, hasEarflaps: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Bantam Cap',
            values: { colorway: 'golden_bantam', fitClearance: 1.0, combHeight: 1.25, hasEarflaps: false, openAmount: 0.2, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['farmer_straw_hat', 'plush_chick_backpack', 'golden_egg_lantern', 'barnyard_cape_cloak'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout, rand,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeHelmetShell, makeRoundedBox, makeLatheProfile, makeLoftSurface,
        makeTaperedTube, makeSmoothBlob, makeFeatherGeo, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['classic_rooster', 'golden_bantam', 'midnight_silkie'], 'classic_rooster');
    const fitClearance = clamp(options.fitClearance, 0.9, 1.15, 1.0);
    const combHeight = clamp(options.combHeight, 0.75, 1.35, 1.0);
    const hasEarflaps = options.hasEarflaps !== undefined ? Boolean(options.hasEarflaps) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, fitClearance, combHeight, hasEarflaps, openAmount, nightMode, scale: S });

    const PALETTES = {
        classic_rooster: {
            plush: '#FFF6E5',
            trim: '#E8D5B7',
            comb: '#D9343E',
            beak: '#F4B43A',
            hardware: '#D4A24C',
            blush: '#FF8A80',
            core: '#FF9E2C',
            feather: '#2E6F40'
        },
        golden_bantam: {
            plush: '#F3C778',
            trim: '#9C6B3F',
            comb: '#C93B4B',
            beak: '#E89028',
            hardware: '#D4A24C',
            blush: '#FF9A76',
            core: '#FFD25A',
            feather: '#6E4726'
        },
        midnight_silkie: {
            plush: '#353C4D',
            trim: '#525964',
            comb: '#E03E52',
            beak: '#E2B45C',
            hardware: '#B8C4D0',
            blush: '#E06B7D',
            core: '#00E5FF',
            feather: '#2F6FD6'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.classic_rooster;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('hat', {
        headH: 0.42 * S,
        fitClearance,
        buildWidth: roleProfile.hostBuildWidth,
        hairVolume: 1.0
    });

    const headHVal = 0.42 * S;
    const innerRxVal = Math.max(clr.innerRx || 0.195 * S, 0.195 * S * fitClearance);
    const innerRzVal = Math.max(clr.innerRz || 0.190 * S, 0.190 * S * fitClearance);
    const wallTVal = 0.024 * S;
    const outerRxVal = innerRxVal + wallTVal;
    const outerRzVal = innerRzVal + wallTVal;

    const L = strictLayout({
        S,
        headH: headHVal,
        headCenterY: -headHVal * 0.48,
        innerRx: innerRxVal,
        innerRz: innerRzVal,
        outerRx: outerRxVal,
        outerRz: outerRzVal,
        wallT: wallTVal,
        rimY: -0.115 * S,
        crownTopY: 0.062 * S * fitClearance,
        combBaseY: 0.044 * S * fitClearance,
        combH: 0.135 * S * combHeight,
        beakZ: outerRzVal * 0.90,
        beakY: -0.052 * S,
        earX: outerRxVal * 0.95,
        earY: -0.118 * S,
        flapLen: 0.145 * S,
        rEye: 0.024 * S,
        rBlush: 0.022 * S,
        rBell: 0.017 * S,
        rPom: 0.025 * S
    });

    const matPlush = makeMat('mat_hat_plush', 'cloth_accent', {
        color: pal.plush, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold', aoMode: 'warm'
    });
    const matTrim = makeMat('mat_hat_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.78, metalness: 0.03, microKind: 'cloth', aoMode: 'warm'
    });
    const matFeather = makeMat('mat_hat_feather', 'cloth_accent', {
        color: pal.feather, roughness: 0.74, metalness: 0.04, microKind: 'cloth_fold'
    });
    const matComb = makeMat('mat_comb_red', 'organic_skin', {
        color: pal.comb, roughness: 0.44, metalness: 0.04, aoMode: 'warm'
    });
    const matBeak = makeMat('mat_beak_vinyl', 'primary_surface', {
        color: pal.beak, roughness: 0.34, metalness: 0.05, aoMode: 'warm'
    });
    const matHardware = makeMat('mat_brass_hw', 'metal_hardware', {
        color: pal.hardware, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matEye = makeMat('mat_eye_gloss', 'glass_clear', {
        color: '#22262E', roughness: 0.10, metalness: 0.12
    });
    const matShine = makeMat('mat_eye_shine', 'primary_surface', {
        color: '#FFFFFF', roughness: 0.14, metalness: 0.04
    });
    const matBlush = makeMat('mat_cheek_blush', 'organic_skin', {
        color: pal.blush, roughness: 0.62, metalness: 0.02
    });
    const matCore = makeMat('mat_charm_core', 'emissive_core', {
        color: pal.core,
        roughness: 0.14,
        metalness: 0.12,
        emissive: pal.core,
        emissiveIntensity: nightMode ? 1.35 : 0.16,
        dayEmissive: pal.core,
        dayEmissiveIntensity: 0.16,
        nightEmissive: pal.core,
        nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });

    const matBadgeDecal = makeCanvasDecal('mat_rooster_badge_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.46;
        ctx.fillStyle = '#3B2820';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.88, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#FF9E2C';
        ctx.beginPath();
        ctx.arc(cx, cy + h * 0.06, r * 0.34, Math.PI, 0);
        ctx.fill();
        ctx.strokeStyle = '#FFD25A';
        ctx.lineWidth = w * 0.032;
        for (let i = 0; i < 5; i++) {
            const a = -Math.PI + (i + 1) * (Math.PI / 6);
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * r * 0.42, cy + h * 0.06 + Math.sin(a) * r * 0.42);
            ctx.lineTo(cx + Math.cos(a) * r * 0.68, cy + h * 0.06 + Math.sin(a) * r * 0.68);
            ctx.stroke();
        }
        ctx.fillStyle = '#FFF6E5';
        ctx.font = `bold ${Math.round(w * 0.15)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('DAWN', cx, cy + h * 0.25, w * 0.62);
    }, {
        size: 256,
        clipCircle: true,
        roughness: 0.58,
        metalness: 0.08,
        dayEmissive: '#FF9E2C',
        dayEmissiveIntensity: 0.04,
        nightEmissive: '#FF9E2C',
        nightEmissiveIntensity: 0.45
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.classic_rooster;
        if (matByName.mat_hat_plush) matByName.mat_hat_plush.color.set(p.plush);
        if (matByName.mat_hat_trim) matByName.mat_hat_trim.color.set(p.trim);
        if (matByName.mat_hat_feather) matByName.mat_hat_feather.color.set(p.feather);
        if (matByName.mat_comb_red) matByName.mat_comb_red.color.set(p.comb);
        if (matByName.mat_beak_vinyl) matByName.mat_beak_vinyl.color.set(p.beak);
        if (matByName.mat_brass_hw) matByName.mat_brass_hw.color.set(p.hardware);
        if (matByName.mat_cheek_blush) matByName.mat_cheek_blush.color.set(p.blush);
        if (matByName.mat_charm_core) {
            matByName.mat_charm_core.color.set(p.core);
            setDayEmissive(matByName.mat_charm_core, p.core, 0.16);
            setNightEmissive(matByName.mat_charm_core, p.core, 1.35);
        }
    });

    // 1. Primary Conformal Plush Dome + Rolled Knitted Rim Cuff
    const domeGeo = makeHelmetShell(L.headH, {
        style: 'dome_helm',
        expand: 1.11 * fitClearance,
        crownExpand: 1.14 * fitClearance,
        sideExpand: 1.12 * fitClearance,
        backExpand: 1.13 * fitClearance,
        wallThick: L.wallT,
        bottomCutRatio: 0.16,
        frontCutRatio: 0.24,
        sideCutRatio: 0.12,
        backCutRatio: 0.06,
        rimBevel: 0.012 * S
    });
    const hatDome = markNamedPart(makeMesh('hat_plush_dome', domeGeo, matPlush));
    hatDome.position.set(0, L.headCenterY, 0);
    animGroup.add(hatDome);

    const rimPts = [];
    const rimSegs = 28;
    for (let i = 0; i < rimSegs; i++) {
        const a = (i / rimSegs) * Math.PI * 2;
        const sx = Math.sin(a);
        const cz = Math.cos(a);
        const yWave = cz > 0 ? 0.018 * S * cz : -0.010 * S * (-cz);
        rimPts.push([
            sx * (L.outerRx * 0.99),
            L.rimY + yWave,
            cz * (L.outerRz * 0.99)
        ]);
    }
    const hatRimCuff = markNamedPart(makeMesh(
        'hat_rim_cuff',
        makeTaperedTube(rimPts, 0.022 * S, 32, 10, { closed: true, profile: 'round' }),
        matTrim
    ));
    animGroup.add(hatRimCuff);

    const stitchPts = rimPts.map(([x, y, z]) => [x * 0.985, y + 0.026 * S, z * 0.985]);
    const hatStitchBand = makeMesh(
        'hat_stitch_band',
        makeTaperedTube(stitchPts, 0.0065 * S, 28, 6, { closed: true, profile: 'round' }),
        matComb
    );
    animGroup.add(hatStitchBand);

    // 2. Sculpted Vinyl Rooster Beak Bill (Front +Z)
    const beakGroup = markNamedPart(makeOffsetGroup(animGroup, 'rooster_beak_group', {
        pos: [0, L.beakY, L.beakZ]
    }));
    const upperBeakGeo = makeLoftSurface(
        [
            [0, 0.008 * S, -0.024 * S],
            [0, 0.012 * S, 0.022 * S],
            [0, 0.004 * S, 0.062 * S],
            [0, -0.012 * S, 0.088 * S]
        ],
        [
            { t: 0.0, profile: 'd_trim', scaleX: 0.044 * S, scaleY: 0.032 * S },
            { t: 0.38, profile: 'd_trim', scaleX: 0.038 * S, scaleY: 0.028 * S },
            { t: 0.78, profile: 'd_trim', scaleX: 0.022 * S, scaleY: 0.018 * S },
            { t: 1.0, profile: 'd_trim', scaleX: 0.006 * S, scaleY: 0.006 * S }
        ],
        { tubularSeg: 14, radialSeg: 12, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true }
    );
    const upperBeak = markNamedPart(makeMesh('rooster_beak_upper', upperBeakGeo, matBeak));
    beakGroup.add(upperBeak);

    const lowerBeakGeo = makeLoftSurface(
        [
            [0, -0.010 * S, -0.020 * S],
            [0, -0.016 * S, 0.020 * S],
            [0, -0.014 * S, 0.056 * S]
        ],
        [
            { t: 0.0, profile: 'circle', scaleX: 0.032 * S, scaleY: 0.016 * S },
            { t: 0.55, profile: 'circle', scaleX: 0.024 * S, scaleY: 0.013 * S },
            { t: 1.0, profile: 'circle', scaleX: 0.007 * S, scaleY: 0.006 * S }
        ],
        { tubularSeg: 10, radialSeg: 10, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true }
    );
    const lowerBeak = makeMesh('rooster_beak_lower', lowerBeakGeo, matBeak);
    beakGroup.add(lowerBeak);

    for (const [idx, sgn] of [-1, 1].entries()) {
        const tag = idx === 0 ? 'r' : 'l';
        const nostril = makeMesh(
            `beak_nostril_${tag}`,
            makeRoundedBox(0.006 * S, 0.005 * S, 0.012 * S, 0.002 * S, 2, 2.4),
            matTrim
        );
        nostril.position.set(sgn * 0.018 * S, 0.014 * S, 0.018 * S);
        nostril.rotation.y = sgn * 0.28;
        beakGroup.add(nostril);
    }

    // 3. Cute Vinyl Button Eyes & Rosy Cheeks on Front Dome
    for (const [idx, sgn] of [-1, 1].entries()) {
        const tag = idx === 0 ? 'r' : 'l';
        const eyeMesh = makeMesh(
            `button_eye_${tag}`,
            makeLatheProfile([
                [0, -0.006 * S],
                [L.rEye * 0.92, -0.005 * S],
                [L.rEye, 0.002 * S],
                [L.rEye * 0.72, 0.012 * S],
                [0, 0.015 * S]
            ], 14),
            matEye
        );
        eyeMesh.position.set(sgn * L.outerRx * 0.44, -0.026 * S, L.outerRz * 0.86);
        eyeMesh.rotation.set(Math.PI * 0.42, 0, -sgn * 0.44);
        animGroup.add(eyeMesh);

        const shineMesh = makeMesh(
            `eye_catchlight_${tag}`,
            makeSmoothBlob(L.rEye * 0.28, { wSeg: 8, hSeg: 6, amp: 0.02, scaleY: 0.55 }),
            matShine,
            false
        );
        shineMesh.position.set(sgn * (L.outerRx * 0.44 - 0.006 * S), -0.018 * S, L.outerRz * 0.91);
        animGroup.add(shineMesh);

        const blushMesh = makeMesh(
            `cheek_blush_${tag}`,
            makeLatheProfile([
                [0, -0.004 * S],
                [L.rBlush, 0.0],
                [L.rBlush * 0.72, 0.007 * S],
                [0, 0.009 * S]
            ], 12),
            matBlush,
            false
        );
        blushMesh.position.set(sgn * L.outerRx * 0.62, -0.068 * S, L.outerRz * 0.75);
        blushMesh.rotation.set(Math.PI * 0.52, 0, -sgn * 0.68);
        animGroup.add(blushMesh);
    }

    // 4. Signature Articulated 5-Lobe Rooster Comb (Zeroed Pivot + Offset Sink)
    const crestPivot = markNamedPart(mountPivotAtLocal('crest_plume_pivot', animGroup, [0, L.combBaseY, 0], {
        role: 'plume_sway',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x', 'z'],
        limitsDeg: { x: [-18, 22], z: [-22, 22] },
        idleMotion: { swayAmpDeg: 5, swayHz: 1.8 }
    }));
    const combOffset = makeOffsetGroup(crestPivot, 'rooster_comb_offset', {
        rot: [-0.05 - openAmount * 0.14, 0, 0.06 + openAmount * 0.12]
    });

    const weltPts = [
        [0, -0.022 * S, 0.115 * S],
        [0, 0.002 * S, 0.055 * S],
        [0, 0.008 * S, -0.010 * S],
        [0, -0.006 * S, -0.080 * S],
        [0, -0.032 * S, -0.132 * S]
    ];
    const combBaseWelt = markNamedPart(makeMesh(
        'comb_base_welt',
        makeTaperedTube(weltPts, [0.022 * S, 0.030 * S, 0.032 * S, 0.028 * S, 0.020 * S], 16, 10, { profile: 'round' }),
        matComb
    ));
    combOffset.add(combBaseWelt);

    const lobeDefs = [
        { z: 0.088 * S, y: 0.032 * S, h: L.combH * 0.68, rx: 0.022 * S, rz: 0.032 * S, pitch: 0.24 },
        { z: 0.042 * S, y: 0.054 * S, h: L.combH * 0.96, rx: 0.025 * S, rz: 0.036 * S, pitch: 0.08 },
        { z: -0.010 * S, y: 0.058 * S, h: L.combH * 1.00, rx: 0.026 * S, rz: 0.037 * S, pitch: -0.06 },
        { z: -0.062 * S, y: 0.046 * S, h: L.combH * 0.84, rx: 0.024 * S, rz: 0.034 * S, pitch: -0.22 },
        { z: -0.108 * S, y: 0.024 * S, h: L.combH * 0.62, rx: 0.020 * S, rz: 0.030 * S, pitch: -0.38 }
    ];
    for (let i = 0; i < lobeDefs.length; i++) {
        const d = lobeDefs[i];
        const jitterZ = (rand() - 0.5) * 0.05;
        const lobeGeo = makeLatheProfile([
            [0, -d.h * 0.42],
            [0.72, -d.h * 0.34],
            [1.0, -d.h * 0.06],
            [0.92, d.h * 0.28],
            [0.58, d.h * 0.52],
            [0, d.h * 0.60]
        ], 14, [d.rx, 1.0, d.rz]);
        const lobeMesh = markNamedPart(makeMesh(`comb_lobe_${i + 1}`, lobeGeo, matComb));
        lobeMesh.position.set(0, d.y, d.z);
        lobeMesh.rotation.set(d.pitch, 0, jitterZ);
        combOffset.add(lobeMesh);
    }

    for (let i = 0; i < 2; i++) {
        const studZ = i === 0 ? 0.042 * S : -0.010 * S;
        const studY = i === 0 ? 0.054 * S + L.combH * 0.36 : 0.058 * S + L.combH * 0.40;
        const stud = makeMesh(`comb_stud_${i + 1}`, makeFaceted(new THREE.OctahedronGeometry(0.010 * S, 0)), matCore, false);
        stud.position.set(0.019 * S, studY, studZ);
        combOffset.add(stud);
    }

    // 5. Rear 3-Feather Tail Tuft & Cinch Buckle (Intentional Back-3/4 Polish)
    const backRosette = markNamedPart(makeMesh(
        'back_rosette_clasp',
        makeLatheProfile([
            [0, -0.008 * S],
            [0.026 * S, -0.006 * S],
            [0.028 * S, 0.004 * S],
            [0.018 * S, 0.012 * S],
            [0, 0.014 * S]
        ], 12),
        matHardware
    ));
    backRosette.position.set(0, -0.072 * S, -L.outerRz * 0.96);
    backRosette.rotation.x = -Math.PI * 0.5;
    animGroup.add(backRosette);

    const tailSpecs = [
        { name: 'tail_feather_c', x: 0, yaw: Math.PI, pitch: 0.48, roll: 0, len: 0.14 * S, w: 0.042 * S, mat: matFeather },
        { name: 'tail_feather_l', x: 0.018 * S, yaw: Math.PI - 0.32, pitch: 0.36, roll: 0.16, len: 0.12 * S, w: 0.036 * S, mat: matComb },
        { name: 'tail_feather_r', x: -0.018 * S, yaw: Math.PI + 0.32, pitch: 0.36, roll: -0.16, len: 0.12 * S, w: 0.036 * S, mat: matTrim }
    ];
    for (const tf of tailSpecs) {
        const fGeo = makeFeatherGeo(tf.len, tf.w, 0.010 * S, { droop: 0.022 * S, style: 'avian_organic' });
        const fMesh = markNamedPart(makeMesh(tf.name, fGeo, tf.mat));
        fMesh.position.set(tf.x, -0.072 * S, -L.outerRz * 0.90);
        fMesh.rotation.set(tf.pitch, tf.yaw, tf.roll);
        animGroup.add(fMesh);
    }

    const backStrap = makeMesh('back_cinch_strap', makeRoundedBox(0.088 * S, 0.022 * S, 0.014 * S, 0.004 * S, 2, 2.4), matTrim);
    backStrap.position.set(0, L.rimY - 0.006 * S, -L.outerRz * 1.01);
    const backBuckle = makeMesh('back_cinch_buckle', makeRoundedBox(0.028 * S, 0.028 * S, 0.018 * S, 0.005 * S, 2, 2.4), matHardware);
    backBuckle.position.set(0.012 * S, L.rimY - 0.006 * S, -L.outerRz * 1.02);
    animGroup.add(backStrap, backBuckle);

    // 6. Asymmetric Side Sunrise Patch Decal & Hanging Lucky Bell Charm
    const badgeDisc = markNamedPart(makeMesh(
        'hat_badge_disc',
        makeLatheProfile([
            [0, -0.005 * S],
            [0.032 * S, -0.004 * S],
            [0.032 * S, 0.004 * S],
            [0, 0.005 * S]
        ], 16),
        matHardware
    ));
    badgeDisc.position.set(-L.outerRx * 0.92, -0.044 * S, 0.045 * S);
    badgeDisc.rotation.set(0, 0.22, Math.PI * 0.5 + 0.18);
    animGroup.add(badgeDisc);
    mountSurfaceDecal('hat_badge_decal', badgeDisc, matBadgeDecal, [0.056 * S, 0.056 * S], {
        face: '+y',
        shape: 'circle',
        surfaceOffset: 0.0045 * S,
        conformToSurface: 'auto',
        parent: badgeDisc
    });

    const charmX = L.outerRx * 0.80;
    const charmY = L.rimY + 0.004 * S;
    const charmZ = L.outerRz * 0.56;
    const charmRing = makeMesh(
        'lucky_charm_ring',
        makeTaperedTube(
            [
                [0, 0.014 * S, 0],
                [0.009 * S, 0.006 * S, 0],
                [0, -0.004 * S, 0],
                [-0.009 * S, 0.006 * S, 0]
            ],
            0.0032 * S,
            12,
            6,
            { closed: true }
        ),
        matHardware
    );
    charmRing.position.set(charmX, charmY, charmZ);
    const charmBell = markNamedPart(makeMesh(
        'lucky_charm_bell',
        makeLatheProfile([
            [0, -L.rBell],
            [L.rBell * 0.95, -L.rBell * 0.55],
            [L.rBell, 0.0],
            [L.rBell * 0.85, L.rBell * 0.65],
            [0, L.rBell * 0.95]
        ], 14),
        matHardware
    ));
    charmBell.position.set(charmX, charmY - 0.018 * S, charmZ);
    const charmGem = makeMesh('lucky_charm_gem', makeFaceted(new THREE.OctahedronGeometry(0.011 * S, 0)), matCore, false);
    charmGem.position.set(charmX + 0.006 * S, charmY - 0.018 * S, charmZ + 0.014 * S);
    animGroup.add(charmRing, charmBell, charmGem);

    // 7. Articulated Plush Earflaps & Hanging Rooster Wattles (Structure Knob)
    if (hasEarflaps) {
        for (const [idx, sgn] of [-1, 1].entries()) {
            const tag = idx === 0 ? 'r' : 'l';
            const pivotName = `earflap_${tag}_pivot`;
            const flapPivot = markNamedPart(mountPivotAtLocal(pivotName, animGroup, [sgn * L.earX, L.earY, 0.008 * S], {
                role: 'earflap_hinge',
                kind: 'rigid_pivot',
                order: 'XYZ',
                axes: ['z'],
                limitsDeg: { z: sgn > 0 ? [-5, 35] : [-35, 5] }
            }));
            const flapOffset = makeOffsetGroup(flapPivot, `earflap_${tag}_offset`, {
                rot: [0, 0, sgn * (0.06 + openAmount * 0.42)]
            });

            const flapPadGeo = makeRoundedBox(0.026 * S, L.flapLen, 0.092 * S, 0.011 * S, 2, 2.5, 0.72);
            const flapPad = markNamedPart(makeMesh(`earflap_pad_${tag}`, flapPadGeo, matPlush));
            flapPad.position.set(sgn * 0.004 * S, -L.flapLen * 0.42, 0);
            flapOffset.add(flapPad);

            const wattleGeo = makeLatheProfile([
                [0, -0.056 * S],
                [0.022 * S, -0.044 * S],
                [0.026 * S, -0.018 * S],
                [0.016 * S, 0.012 * S],
                [0, 0.022 * S]
            ], 12, [0.75, 1.0, 1.05]);
            const wattle = markNamedPart(makeMesh(`earflap_wattle_${tag}`, wattleGeo, matComb));
            wattle.position.set(sgn * 0.014 * S, -L.flapLen * 0.62, 0.026 * S);
            wattle.rotation.x = 0.14;
            flapOffset.add(wattle);

            const ringMesh = makeMesh(
                `earflap_ring_${tag}`,
                makeTaperedTube(
                    [
                        [0, 0.012 * S, 0],
                        [0, 0, 0.012 * S],
                        [0, -0.012 * S, 0],
                        [0, 0, -0.012 * S]
                    ],
                    0.0035 * S,
                    12,
                    6,
                    { closed: true }
                ),
                matHardware
            );
            ringMesh.position.set(sgn * 0.004 * S, -L.flapLen * 0.90, 0);
            flapOffset.add(ringMesh);

            const cordMesh = makeMesh(
                `earflap_cord_${tag}`,
                makeTaperedTube(
                    [
                        [sgn * 0.004 * S, -L.flapLen * 0.90, 0],
                        [sgn * 0.008 * S, -L.flapLen * 1.18, 0.008 * S],
                        [sgn * 0.005 * S, -L.flapLen * 1.44, 0.004 * S]
                    ],
                    [0.0065 * S, 0.006 * S, 0.0065 * S],
                    8,
                    6
                ),
                matTrim
            );
            flapOffset.add(cordMesh);

            const pomMesh = makeMesh(
                `earflap_pom_${tag}`,
                makeSmoothBlob(L.rPom, { wSeg: 10, hSeg: 8, amp: 0.08, freq: 3.0, seed: idx + 7 }),
                matComb
            );
            pomMesh.position.set(sgn * 0.005 * S, -L.flapLen * 1.48, 0.004 * S);
            flapOffset.add(pomMesh);

            addCollider({
                name: `col_earflap_${tag}`,
                type: 'box',
                parentNode: flapPivot,
                center: [sgn * 0.006 * S, -L.flapLen * 0.55, 0],
                halfExtents: [0.028 * S, L.flapLen * 0.62, 0.056 * S],
                layer: 'equipment'
            });
        }
    }

    // 8. Standard Headwear Socket & Analytical Colliders
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], {
        provides: 'hat',
        hairOcclusion: 'flatten_crown'
    });

    addCollider({
        name: 'col_hat_dome',
        type: 'box',
        parentNode: animGroup,
        center: [0, -0.025 * S, 0.015 * S],
        halfExtents: [L.outerRx * 1.04, 0.115 * S, L.outerRz * 1.16],
        layer: 'equipment'
    });

    addCollider({
        name: 'col_rooster_comb',
        type: 'box',
        parentNode: crestPivot,
        center: [0, L.combH * 0.48, -0.008 * S],
        halfExtents: [0.036 * S, L.combH * 0.56, 0.132 * S],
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