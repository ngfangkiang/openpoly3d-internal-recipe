// Asset: webbed_frog_feet | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Amphibious wearable webbed frog flippers with articulated forefoot flex hinges and optional leather ankle harnesses.
// Zeroed rest pose pivots, 5-tier vinyl-chibi PBR roughness ladder, and localized bioluminescent night accents.

export const meta = {
    id: 'webbed_frog_feet',
    name: 'Webbed Frog Feet',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.34, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_feet', 'articulated_flippers', 'amphibious_swim'],
    sceneTags: ['frog', 'webbed', 'flippers', 'boots', 'wearable', 'amphibious', 'swamp', 'underwater'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'pond_emerald', options: ['pond_emerald', 'poison_dart', 'tide_biolum'] },
        fitClearance: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.2, step: 0.05 },
        webSpan: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 },
        hasAnkleStraps: { type: 'boolean', group: 'structure', default: true },
        flexAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Pond Emerald Flippers', values: { colorway: 'pond_emerald', fitClearance: 1.0, webSpan: 1.0, hasAnkleStraps: true, flexAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Slip-On', values: { colorway: 'pond_emerald', fitClearance: 0.9, webSpan: 0.85, hasAnkleStraps: false, flexAmount: 0.2, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Wide Dart Diver', values: { colorway: 'poison_dart', fitClearance: 1.15, webSpan: 1.25, hasAnkleStraps: true, flexAmount: 0.4, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Bioluminescent Swim', values: { colorway: 'tide_biolum', fitClearance: 1.05, webSpan: 1.1, hasAnkleStraps: true, flexAmount: 0.6, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Barefoot Dart Kick', values: { colorway: 'poison_dart', fitClearance: 0.95, webSpan: 1.15, hasAnkleStraps: false, flexAmount: 0.8, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['frog_hood_cap', 'lilypad_buckler_shield', 'reed_snorkel_goggles', 'swamp_explorer_pack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, strictLayout,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
        makeCanvasDecal, mountSurfaceDecal,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['pond_emerald', 'poison_dart', 'tide_biolum'], 'pond_emerald');
    const fitClearance = clamp(options.fitClearance, 0.9, 1.2, 1.0);
    const webSpan = clamp(options.webSpan, 0.85, 1.25, 1.0);
    const hasAnkleStraps = options.hasAnkleStraps !== undefined ? Boolean(options.hasAnkleStraps) : true;
    const flexAmount = clamp(options.flexAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, fitClearance, webSpan, hasAnkleStraps, flexAmount, nightMode, scale: S });

    const PALETTES = {
        pond_emerald: {
            skin: '#4FA84B',
            skinSpot: '#2A6A34',
            web: '#A8DC52',
            pad: '#FF9E3B',
            sole: '#2B352D',
            leather: '#5A3A22',
            hardware: '#D4A24C',
            emissive: '#B6FF4A',
            liner: '#1F2A22'
        },
        poison_dart: {
            skin: '#2A72D8',
            skinSpot: '#17233A',
            web: '#45C4F2',
            pad: '#FFD43B',
            sole: '#222834',
            leather: '#3E2B23',
            hardware: '#C6CED8',
            emissive: '#00E5FF',
            liner: '#18202C'
        },
        tide_biolum: {
            skin: '#1D8A8A',
            skinSpot: '#124654',
            web: '#56E0C8',
            pad: '#FF6B9D',
            sole: '#1D2932',
            leather: '#49362C',
            hardware: '#D8B064',
            emissive: '#00FFE0',
            liner: '#152229'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.pond_emerald;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('backpack', { fitClearance, buildWidth: roleProfile.hostBuildWidth });

    const L = strictLayout({
        S,
        fitClearance,
        webSpan,
        stanceHalfX: (0.145 + (clr.strapClearance || 0.015) * 0.25) * S * (0.94 + webSpan * 0.06),
        soleH: 0.026 * S,
        vampW: 0.132 * S * fitClearance,
        vampH: 0.088 * S,
        vampL: 0.175 * S,
        ankleH: 0.148 * S,
        rAnkleOuter: 0.064 * S * fitClearance,
        rAnkleInner: 0.048 * S * fitClearance,
        flexHingeZ: 0.082 * S,
        toeBaseY: 0.036 * S,
        toeCenterLen: 0.178 * S * (0.92 + webSpan * 0.08),
        toeSideLen: 0.148 * S * (0.90 + webSpan * 0.10),
        toeSpreadX: 0.088 * S * webSpan,
        rToeBase: 0.024 * S,
        rToeTip: 0.017 * S,
        rSuctionPad: 0.030 * S * (0.92 + webSpan * 0.08),
        webThick: 0.014 * S,
        toeOutRad: 0.14
    });

    const matSkin = makeMat('mat_frog_skin', 'organic_skin', {
        color: pal.skin, roughness: 0.42, metalness: 0.04, microKind: 'hide_wrinkle',
        aoMode: 'warm', aoBottom: 0.72, aoTop: 1.04
    });
    const matSpot = makeMat('mat_frog_spot', 'organic_skin', {
        color: pal.skinSpot, roughness: 0.34, metalness: 0.05, microKind: 'scales'
    });
    const matWeb = makeMat('mat_frog_webbing', 'cloth_accent', {
        color: pal.web, roughness: 0.46, metalness: 0.02, microKind: 'rubber',
        aoMode: 'warm', aoBottom: 0.80, aoTop: 1.05
    });
    const matPad = makeMat('mat_suction_pad', 'primary_surface', {
        color: pal.pad, roughness: 0.16, metalness: 0.06, surfaceFinish: 'glossy'
    });
    const matSole = makeMat('mat_sole_rubber', 'secondary_trim', {
        color: pal.sole, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matLiner = makeMat('mat_cuff_liner', 'secondary_trim', {
        color: pal.liner, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matLeather = makeMat('mat_ankle_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.72, metalness: 0.03, microKind: 'leather'
    });
    const matHardware = makeMat('mat_brass_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matGlow = makeMat('mat_biolum_vein', 'emissive_core', {
        color: pal.emissive, roughness: 0.14, metalness: 0.10,
        emissive: pal.emissive, emissiveIntensity: nightMode ? 1.35 : 0.18,
        dayEmissive: pal.emissive, dayEmissiveIntensity: 0.18,
        nightEmissive: pal.emissive, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matBadgeDecal = makeCanvasDecal('mat_lily_emblem', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.44;
        ctx.fillStyle = '#1E3A2A';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.88, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#7CE05A';
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.arc(cx, cy, r * 0.66, 0.28, Math.PI * 2 - 0.28);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = '#E6FF9E';
        ctx.lineWidth = w * 0.025;
        for (let i = 0; i < 5; i++) {
            const a = 0.75 + i * 1.15;
            ctx.beginPath();
            ctx.moveTo(cx, cy);
            ctx.lineTo(cx + Math.cos(a) * r * 0.54, cy + Math.sin(a) * r * 0.54);
            ctx.stroke();
        }
    }, { size: 512, clipCircle: true, roughness: 0.36, metalness: 0.12 });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.pond_emerald;
        if (matByName.mat_frog_skin) matByName.mat_frog_skin.color.set(p.skin);
        if (matByName.mat_frog_spot) matByName.mat_frog_spot.color.set(p.skinSpot);
        if (matByName.mat_frog_webbing) matByName.mat_frog_webbing.color.set(p.web);
        if (matByName.mat_suction_pad) matByName.mat_suction_pad.color.set(p.pad);
        if (matByName.mat_sole_rubber) matByName.mat_sole_rubber.color.set(p.sole);
        if (matByName.mat_cuff_liner) matByName.mat_cuff_liner.color.set(p.liner);
        if (matByName.mat_ankle_leather) matByName.mat_ankle_leather.color.set(p.leather);
        if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.hardware);
        if (matByName.mat_biolum_vein) {
            matByName.mat_biolum_vein.color.set(p.emissive);
            setDayEmissive(matByName.mat_biolum_vein, p.emissive, 0.18);
            setNightEmissive(matByName.mat_biolum_vein, p.emissive, 1.35);
        }
    });

    const collarProfile = [
        [0, 0.032 * S],
        [L.rAnkleInner * 0.92, 0.032 * S],
        [L.rAnkleInner, 0.056 * S],
        [L.rAnkleInner * 1.04, L.ankleH - 0.016 * S],
        [L.rAnkleOuter * 0.96, L.ankleH],
        [L.rAnkleOuter * 1.12, L.ankleH - 0.010 * S],
        [L.rAnkleOuter * 1.10, L.ankleH - 0.032 * S],
        [L.rAnkleOuter * 0.98, 0.068 * S],
        [L.rAnkleOuter * 1.06, 0.036 * S],
        [0, 0.030 * S]
    ];
    const padProfile = [
        [0, 0],
        [L.rSuctionPad * 0.72, 0.002 * S],
        [L.rSuctionPad, 0.011 * S],
        [L.rSuctionPad * 0.96, 0.022 * S],
        [L.rSuctionPad * 0.62, 0.030 * S],
        [0, 0.032 * S]
    ];

    const solePts = [
        [-L.vampW * 0.44, -0.095 * S],
        [L.vampW * 0.44, -0.095 * S],
        [L.vampW * 0.54, 0.015 * S],
        [L.vampW * 0.58, 0.092 * S],
        [L.vampW * 0.34, 0.118 * S],
        [-L.vampW * 0.34, 0.118 * S],
        [-L.vampW * 0.58, 0.092 * S],
        [-L.vampW * 0.54, 0.015 * S]
    ];

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const footPivot = markNamedPart(mountPivotAtLocal(`foot_${side}_pivot`, animGroup, [sgn * L.stanceHalfX, 0, 0], {
            role: 'wearable_foot', kind: 'rigid_pivot', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-25, 25], z: [-15, 15] }
        }));
        const footHost = makeOffsetGroup(footPivot, `foot_${side}_offset`, { rot: [0, sgn * L.toeOutRad, 0] });

        const soleGeo = makeBeveledExtrude(solePts, L.soleH, 0.006 * S, { axis: 'y', cornerRadius: 0.022 * S, bevelSegments: 2 });
        const soleMesh = markNamedPart(makeMesh(`sole_base_${side}`, soleGeo, matSole));
        soleMesh.position.set(0, L.soleH * 0.5, 0);
        footHost.add(soleMesh);

        const treadGeo = makeRoundedBox(L.vampW * 0.72, 0.010 * S, 0.024 * S, 0.003 * S, 2, 2.3);
        for (let t = 0; t < 3; t++) {
            const tread = makeMesh(`sole_tread_${t + 1}_${side}`, treadGeo, matSole);
            tread.position.set(0, 0.005 * S, (-0.055 + t * 0.058) * S);
            footHost.add(tread);
        }

        const vampMesh = markNamedPart(makeMesh(`foot_vamp_${side}`, makeRoundedBox(L.vampW, L.vampH, L.vampL, 0.032 * S, 3, 2.45, 0.88), matSkin));
        vampMesh.position.set(0, L.soleH + L.vampH * 0.44, 0.006 * S);
        footHost.add(vampMesh);

        const heelBulb = makeMesh(`heel_counter_${side}`, makeSmoothBlob(0.056 * S * fitClearance, { scaleX: 1.05, scaleY: 0.92, scaleZ: 1.08, amp: 0.03, seed: side === 'l' ? 11 : 23 }), matSkin);
        heelBulb.position.set(0, L.soleH + 0.044 * S, -0.068 * S);
        footHost.add(heelBulb);

        const collarMesh = markNamedPart(makeMesh(`ankle_collar_${side}`, makeLatheProfile(collarProfile, 22), matSkin));
        collarMesh.position.set(0, 0.028 * S, -0.026 * S);
        footHost.add(collarMesh);

        const linerCap = makeMesh(`ankle_liner_${side}`, makeLatheProfile([
            [0, 0.034 * S],
            [L.rAnkleInner * 0.94, 0.034 * S],
            [L.rAnkleInner * 0.94, 0.062 * S],
            [0, 0.062 * S]
        ], 18), matLiner);
        linerCap.position.set(0, 0.028 * S, -0.026 * S);
        footHost.add(linerCap);

        const cuffLip = makeMesh(`cuff_lip_trim_${side}`, makeTaperedTube(
            Array.from({ length: 17 }, (_, i) => {
                const a = (i / 16) * Math.PI * 2;
                return [Math.cos(a) * L.rAnkleOuter * 1.08, L.ankleH + 0.018 * S, -0.026 * S + Math.sin(a) * L.rAnkleOuter * 1.08];
            }),
            0.012 * S, 24, 8, { closed: true }
        ), matWeb);
        footHost.add(cuffLip);

        const badgeBoss = makeMesh(`ankle_badge_boss_${side}`, makeRoundedBox(0.016 * S, 0.048 * S, 0.048 * S, 0.006 * S, { segments: 2, smoothness: 2.4, flatAxes: ['x'] }), matHardware);
        badgeBoss.position.set(sgn * (L.rAnkleOuter * 1.02), L.ankleH - 0.024 * S, -0.026 * S);
        footHost.add(badgeBoss);

        mountSurfaceDecal(`ankle_emblem_decal_${side}`, badgeBoss, matBadgeDecal, [0.038 * S, 0.038 * S], {
            face: side === 'l' ? '+x' : '-x', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: footHost
        });

        const spotSpecs = [
            { pos: [sgn * 0.046 * S, L.soleH + 0.064 * S, 0.025 * S], r: 0.018 * S, s: [0.65, 0.85, 1.05] },
            { pos: [-sgn * 0.042 * S, L.soleH + 0.058 * S, -0.012 * S], r: 0.015 * S, s: [0.60, 0.82, 1.00] },
            { pos: [sgn * 0.024 * S, L.soleH + 0.056 * S, -0.098 * S], r: 0.016 * S, s: [0.95, 0.85, 0.58] }
        ];
        for (let si = 0; si < spotSpecs.length; si++) {
            const sp = spotSpecs[si];
            const spotMesh = makeMesh(`skin_spot_${si + 1}_${side}`, makeSmoothBlob(sp.r, { scaleX: sp.s[0], scaleY: sp.s[1], scaleZ: sp.s[2], amp: 0.04, seed: 40 + si * 7 }), matSpot);
            spotMesh.position.set(sp.pos[0], sp.pos[1], sp.pos[2]);
            spotMesh.rotation.set((rand() - 0.5) * 0.08, (rand() - 0.5) * 0.08, (rand() - 0.5) * 0.08);
            footHost.add(spotMesh);
        }

        if (hasAnkleStraps) {
            const strapY = L.ankleH - 0.048 * S;
            const strapR = L.rAnkleOuter * 1.12;
            const strapPts = Array.from({ length: 17 }, (_, i) => {
                const a = (i / 16) * Math.PI * 2;
                return [Math.cos(a) * strapR, strapY, -0.026 * S + Math.sin(a) * strapR];
            });
            footHost.add(markNamedPart(makeMesh(`ankle_strap_${side}`, makeTaperedTube(strapPts, 0.013 * S, 24, 8, { closed: true, profile: 'strap', aspect: 1.8, normalHint: [0, 1, 0] }), matLeather)));

            const bucklePivot = markNamedPart(mountPivotAtLocal(`buckle_${side}_pivot`, footHost, [sgn * (strapR + 0.008 * S), strapY, -0.004 * S], {
                role: 'strap_buckle', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 35] } : { z: [-35, 10] }
            }));
            const buckleFrame = makeMesh(`buckle_frame_${side}`, makeRoundedBox(0.014 * S, 0.036 * S, 0.032 * S, 0.004 * S, 2, 2.3), matHardware);
            const bucklePin = makeMesh(`buckle_pin_${side}`, makeRoundedBox(0.016 * S, 0.006 * S, 0.026 * S, 0.002 * S, 2, 2.2), matHardware);
            bucklePivot.add(buckleFrame, bucklePin);

            if (side === 'l') {
                const charmTag = makeMesh('asymmetric_frog_charm_l', makeSmoothBlob(0.015 * S, { scaleX: 0.55, scaleY: 1.18, scaleZ: 0.95, amp: 0.05, seed: 77 }), matHardware);
                charmTag.position.set(0.006 * S, -0.026 * S, 0.004 * S);
                const charmGem = makeMesh('asymmetric_charm_gem_l', makeSmoothBlob(0.007 * S, { scaleX: 0.8, scaleY: 0.8, scaleZ: 0.8 }), matGlow, false);
                charmGem.position.set(0.011 * S, -0.026 * S, 0.004 * S);
                bucklePivot.add(charmTag, charmGem);
            }

            const pullLoop = makeMesh(`heel_pull_tab_${side}`, makeTaperedTube([
                [0, L.ankleH - 0.012 * S, -0.026 * S - L.rAnkleOuter * 0.96],
                [0, L.ankleH + 0.034 * S, -0.026 * S - L.rAnkleOuter * 1.24],
                [0, L.ankleH + 0.012 * S, -0.026 * S - L.rAnkleOuter * 1.42],
                [0, L.ankleH - 0.028 * S, -0.026 * S - L.rAnkleOuter * 1.05]
            ], [0.008 * S, 0.008 * S, 0.008 * S, 0.008 * S], 14, 6, { profile: 'strap', aspect: 1.6, normalHint: [1, 0, 0] }), matLeather);
            const heelRivet = makeMesh(`heel_rivet_${side}`, makeSmoothBlob(0.010 * S, { scaleX: 1.0, scaleY: 1.0, scaleZ: 0.55 }), matHardware);
            heelRivet.position.set(0, L.ankleH - 0.026 * S, -0.026 * S - L.rAnkleOuter * 1.08);
            footHost.add(pullLoop, heelRivet);
        }

        const flipperPivot = markNamedPart(mountPivotAtLocal(`flipper_flex_${side}_pivot`, footHost, [0, L.soleH * 0.55, L.flexHingeZ], {
            role: 'flipper_flex', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
            limitsDeg: { x: [-42, 28] }
        }));
        const flipperHost = makeOffsetGroup(flipperPivot, `flipper_flex_${side}_offset`, {
            rot: [-flexAmount * 0.48, 0, 0]
        });

        const hingeBridge = makeMesh(`forefoot_bridge_${side}`, makeRoundedBox(L.vampW * 0.88, 0.044 * S, 0.056 * S, 0.016 * S, 2, 2.4), matSkin);
        hingeBridge.position.set(0, 0.018 * S, 0.006 * S);
        flipperHost.add(hingeBridge);

        const toeDefs = [
            { tag: 'inner', x0: -sgn * 0.032 * S, xTip: -sgn * L.toeSpreadX * 0.92, zTip: L.toeSideLen, r0: L.rToeBase * 0.95 },
            { tag: 'mid', x0: 0, xTip: 0, zTip: L.toeCenterLen, r0: L.rToeBase * 1.06 },
            { tag: 'outer', x0: sgn * 0.034 * S, xTip: sgn * L.toeSpreadX, zTip: L.toeSideLen * 0.98, r0: L.rToeBase * 0.95 }
        ];

        for (let ti = 0; ti < toeDefs.length; ti++) {
            const td = toeDefs[ti];
            const midX = (td.x0 + td.xTip) * 0.52;
            const midZ = td.zTip * 0.52;
            const toeGeo = makeTaperedTube(
                [
                    [td.x0, 0.016 * S, -0.018 * S],
                    [midX, 0.022 * S, midZ],
                    [td.xTip, 0.014 * S, td.zTip]
                ],
                [td.r0, td.r0 * 0.84, L.rToeTip],
                12, 10
            );
            flipperHost.add(markNamedPart(makeMesh(`toe_${td.tag}_${side}`, toeGeo, matSkin)));

            const knuckle = makeMesh(`toe_knuckle_${td.tag}_${side}`, makeSmoothBlob(td.r0 * 0.72, { scaleX: 1.05, scaleY: 0.78, scaleZ: 1.12, amp: 0.04, seed: 100 + ti * 13 }), matSpot);
            knuckle.position.set(midX, 0.030 * S, midZ * 0.94);
            flipperHost.add(knuckle);

            const padMesh = makeMesh(`toe_suction_pad_${td.tag}_${side}`, makeLatheProfile(padProfile, 16), matPad);
            padMesh.position.set(td.xTip, -0.006 * S, td.zTip + 0.010 * S);
            flipperHost.add(padMesh);

            const glowStud = makeMesh(`toe_biolum_stud_${td.tag}_${side}`, makeSmoothBlob(0.0075 * S, { scaleX: 1.0, scaleY: 0.65, scaleZ: 1.0 }), matGlow, false);
            glowStud.position.set(td.xTip, 0.026 * S, td.zTip + 0.008 * S);
            flipperHost.add(glowStud);
        }

        const webPairs = [
            [toeDefs[0], toeDefs[1], 'in'],
            [toeDefs[1], toeDefs[2], 'out']
        ];
        for (let wi = 0; wi < webPairs.length; wi++) {
            const [tA, tB, wTag] = webPairs[wi];
            const dipX = (tA.xTip + tB.xTip) * 0.5;
            const dipZ = Math.min(tA.zTip, tB.zTip) * 0.76;
            const webPts = [
                [tA.x0, -0.004 * S],
                [tA.xTip * 0.96, tA.zTip * 0.94],
                [tA.xTip * 0.72 + tB.xTip * 0.28, dipZ + 0.012 * S],
                [dipX, dipZ],
                [tA.xTip * 0.28 + tB.xTip * 0.72, dipZ + 0.012 * S],
                [tB.xTip * 0.96, tB.zTip * 0.94],
                [tB.x0, -0.004 * S]
            ];
            const webGeo = makeBeveledExtrude(webPts, L.webThick, 0.004 * S, { axis: 'y', cornerRadius: 0.010 * S, bevelSegments: 2 });
            const webMesh = markNamedPart(makeMesh(`web_membrane_${wTag}_${side}`, webGeo, matWeb));
            webMesh.position.set(0, 0.012 * S, 0);
            flipperHost.add(webMesh);

            const veinGeo = makeTaperedTube(
                [
                    [(tA.x0 + tB.x0) * 0.5, 0.020 * S, 0.006 * S],
                    [dipX, 0.021 * S, dipZ * 0.55],
                    [dipX, 0.019 * S, dipZ * 0.94]
                ],
                [0.0055 * S, 0.0045 * S, 0.003 * S],
                8, 6
            );
            flipperHost.add(makeMesh(`web_vein_${wTag}_${side}`, veinGeo, matGlow, false));
        }

        addSocket(`vfx_splash_${side}`, flipperHost, [0, 0.015 * S, L.toeCenterLen * 0.95], [0, 0, 0], {
            accepts: ['vfx_trail', 'vfx_impact']
        });

        addCollider({
            name: `col_frog_foot_${side}`,
            type: 'box',
            parentNode: footPivot,
            center: [0, L.ankleH * 0.52, 0.072 * S],
            halfExtents: [Math.max(L.vampW * 0.55, L.toeSpreadX + L.rSuctionPad), L.ankleH * 0.54, (L.vampL * 0.5 + L.toeCenterLen * 0.58)],
            layer: 'equipment'
        });
    }

    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'character_foot_ik' });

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