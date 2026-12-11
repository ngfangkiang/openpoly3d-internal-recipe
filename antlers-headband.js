// Asset: antlers_headband | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'antlers_headband',
    name: 'Festive Antlers Headband',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'handheld_showcase',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'socket',
        clearanceRadius: 0.42,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y',
        hairOcclusion: 'none'
    },
    affordances: ['equippable_head', 'festive_accessory'],
    sceneTags: ['antlers', 'headband', 'wearable', 'holiday', 'reindeer', 'hat'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'holiday_crimson', options: ['holiday_crimson', 'winter_frost', 'forest_druid'] },
        fitClearance: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.25, step: 0.05 },
        tineCount: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasFestiveTrim: { type: 'boolean', group: 'structure', default: true },
        foldAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Holiday Reindeer',
            values: { colorway: 'holiday_crimson', fitClearance: 1.0, tineCount: 3, hasFestiveTrim: true, foldAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Fawn',
            values: { colorway: 'forest_druid', fitClearance: 0.95, tineCount: 2, hasFestiveTrim: false, foldAmount: 0.5, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Royal Stag Crown',
            values: { colorway: 'holiday_crimson', fitClearance: 1.15, tineCount: 4, hasFestiveTrim: true, foldAmount: 0.0, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Starlit Frost',
            values: { colorway: 'winter_frost', fitClearance: 1.05, tineCount: 3, hasFestiveTrim: true, foldAmount: 0.25, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Druid Minimalist',
            values: { colorway: 'forest_druid', fitClearance: 1.0, tineCount: 4, hasFestiveTrim: false, foldAmount: 0.75, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['knitted_winter_scarf', 'jingle_bell_backpack', 'frost_elf_cloak', 'festive_candy_staff'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, rand, strictLayout,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
        makeCanvasDecal, mountSurfaceDecal, makeSkinnedTube,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['holiday_crimson', 'winter_frost', 'forest_druid'], 'holiday_crimson');
    const fitClearance = clamp(options.fitClearance, 0.9, 1.25, 1.0);
    const tineCount = clampInt(options.tineCount, 2, 4, 3);
    const hasFestiveTrim = options.hasFestiveTrim !== undefined ? Boolean(options.hasFestiveTrim) : true;
    const foldAmount = clamp(options.foldAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, fitClearance, tineCount, hasFestiveTrim, foldAmount, nightMode, scale: S });

    const PALETTES = {
        holiday_crimson: {
            band: '#C93B4B',
            antler: '#8C5B36',
            fleece: '#FFF6E5',
            leaf: '#2E6F40',
            metal: '#D4A24C',
            glow: '#FF3B6B',
            nightGlow: '#FF9E2C'
        },
        winter_frost: {
            band: '#2F6FD6',
            antler: '#DCE8F5',
            fleece: '#EEF5FB',
            leaf: '#4D91C6',
            metal: '#B8C4D0',
            glow: '#00E5FF',
            nightGlow: '#00E5FF'
        },
        forest_druid: {
            band: '#3B8C5A',
            antler: '#9C6B3F',
            fleece: '#E2C285',
            leaf: '#56A846',
            metal: '#D4A24C',
            glow: '#FF9E2C',
            nightGlow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.holiday_crimson;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('hat', {
        headH: 0.42,
        fitClearance,
        buildWidth: roleProfile.hostBuildWidth,
        hairVolume: 1.0
    });

    const innerRxVal = Math.max(0.215 * S, (clr.innerRx || 0.22) * S);
    const crownYVal = Math.max(0.022 * S, (clr.crownClearY || 0.024) * S);
    const bandThickVal = 0.026 * S;
    const archCenterYVal = -0.155 * S;

    const L = strictLayout({
        S,
        innerRx: innerRxVal,
        crownY: crownYVal,
        bandThick: bandThickVal,
        bandWidth: 0.044 * S,
        archCenterY: archCenterYVal,
        archRx: innerRxVal + bandThickVal * 0.56,
        archRy: crownYVal - archCenterYVal + bandThickVal * 0.5,
        antlerHeight: 0.29 * S,
        antlerSpread: 0.21 * S,
        rAntlerBase: 0.021 * S,
        rBurr: 0.029 * S,
        rBell: 0.020 * S,
        rBerry: 0.013 * S,
        earLen: 0.115 * S,
        earW: 0.058 * S,
        tineCount,
        hasFestiveTrim
    });

    const matBand = makeMat('mat_headband_velvet', 'cloth_accent', {
        color: pal.band,
        roughness: 0.84,
        metalness: 0.02,
        microKind: 'cloth_fold'
    });
    const matAntler = makeMat('mat_antler_horn', 'organic_skin', {
        color: pal.antler,
        roughness: 0.66,
        metalness: 0.03,
        microKind: 'horn_bone'
    });
    const matFleece = makeMat('mat_fleece_trim', 'secondary_trim', {
        color: pal.fleece,
        roughness: 0.88,
        metalness: 0.0,
        microKind: 'cloth'
    });
    const matLeaf = makeMat('mat_holly_leaf', 'primary_surface', {
        color: pal.leaf,
        roughness: 0.52,
        metalness: 0.04,
        microKind: 'cloth_fold'
    });
    const matMetal = makeMat('mat_brass_hardware', 'metal_hardware', {
        color: pal.metal,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matGlow = makeMat('mat_festive_glow', 'emissive_core', {
        color: pal.glow,
        roughness: 0.14,
        metalness: 0.10,
        emissive: nightMode ? pal.nightGlow : pal.glow,
        emissiveIntensity: nightMode ? 1.35 : 0.12,
        dayEmissive: pal.glow,
        dayEmissiveIntensity: 0.12,
        nightEmissive: pal.nightGlow,
        nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_clasp_emblem', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.44;
        ctx2d.fillStyle = '#3A2416';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = w * 0.055;
        ctx2d.stroke();
        ctx2d.strokeStyle = '#FFF6E5';
        ctx2d.lineWidth = w * 0.04;
        ctx2d.lineCap = 'round';
        for (let i = 0; i < 6; i++) {
            const ang = (i * Math.PI) / 3;
            ctx2d.beginPath();
            ctx2d.moveTo(cx, cy);
            ctx2d.lineTo(cx + Math.cos(ang) * rad * 0.65, cy + Math.sin(ang) * rad * 0.65);
            ctx2d.stroke();
        }
        ctx2d.fillStyle = '#D4A24C';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.08, 0, Math.PI * 2);
        ctx2d.fill();
    }, { size: 256, clipCircle: true, roughness: 0.35, metalness: 0.45 });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.holiday_crimson;
        if (matByName.mat_headband_velvet) matByName.mat_headband_velvet.color.set(p.band);
        if (matByName.mat_antler_horn) matByName.mat_antler_horn.color.set(p.antler);
        if (matByName.mat_fleece_trim) matByName.mat_fleece_trim.color.set(p.fleece);
        if (matByName.mat_holly_leaf) matByName.mat_holly_leaf.color.set(p.leaf);
        if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.metal);
        if (matByName.mat_festive_glow) {
            matByName.mat_festive_glow.color.set(p.glow);
            setDayEmissive(matByName.mat_festive_glow, p.glow, 0.12);
            setNightEmissive(matByName.mat_festive_glow, p.nightGlow, 1.35);
        }
    });

    const evalArchPoint = (angleRad, radOffset = 0, zOffset = 0) => [
        Math.cos(angleRad) * (L.archRx + radOffset),
        L.archCenterY + Math.sin(angleRad) * (L.archRy + radOffset),
        zOffset
    ];

    const bandPts = [];
    const bandRadii = [];
    const pipePts = [];
    const archStart = -0.10;
    const archEnd = Math.PI + 0.10;
    const archSteps = 24;
    for (let i = 0; i <= archSteps; i++) {
        const u = i / archSteps;
        const ang = archStart + (archEnd - archStart) * u;
        const crownFactor = Math.sin(u * Math.PI);
        bandPts.push(evalArchPoint(ang, 0, 0));
        bandRadii.push(L.bandThick * (0.44 + 0.24 * crownFactor));
        if (u >= 0.12 && u <= 0.88) {
            pipePts.push(evalArchPoint(ang, L.bandThick * 0.56, 0));
        }
    }

    const bandCore = markNamedPart(makeMesh(
        'headband_arch',
        makeTaperedTube(bandPts, bandRadii, 28, 12, {
            profile: 'strap',
            aspect: 0.58,
            normalHint: [0, 0, 1]
        }),
        matBand
    ));
    const bandPiping = makeMesh(
        'headband_crown_piping',
        makeTaperedTube(pipePts, 0.0065 * S, 20, 8),
        matFleece
    );
    animGroup.add(bandCore, bandPiping);

    for (const side of ['l', 'r']) {
        const tipAng = side === 'l' ? archStart : archEnd;
        const sgn = side === 'l' ? 1 : -1;
        const tipPos = evalArchPoint(tipAng, 0, 0);
        const ferPos = evalArchPoint(tipAng + sgn * 0.08, 0, 0);

        const tipCap = makeMesh(
            `band_tip_pad_${side}`,
            makeSmoothBlob(0.015 * S, { scaleX: 0.9, scaleY: 1.25, scaleZ: 1.15, amp: 0.02, seed: side === 'l' ? 11 : 23 }),
            matFleece
        );
        tipCap.position.set(tipPos[0], tipPos[1], tipPos[2]);

        const ferrule = makeMesh(
            `band_tip_ferrule_${side}`,
            makeRoundedBox(0.022 * S, 0.016 * S, 0.032 * S, 0.005 * S, 2, 2.4),
            matMetal
        );
        ferrule.position.set(ferPos[0], ferPos[1], ferPos[2]);
        ferrule.rotation.z = sgn * 0.12;
        animGroup.add(tipCap, ferrule);
    }

    const backClaspPos = evalArchPoint(Math.PI * 0.5, L.bandThick * 0.18, -L.bandWidth * 0.42);
    const backClasp = markNamedPart(makeMesh(
        'band_back_clasp',
        makeRoundedBox(0.048 * S, 0.034 * S, 0.014 * S, 0.005 * S, 2, 2.4),
        matMetal
    ));
    backClasp.position.set(backClaspPos[0], backClaspPos[1], backClaspPos[2]);
    animGroup.add(backClasp);
    mountSurfaceDecal('band_back_emblem_decal', backClasp, matCrestDecal, [0.026 * S, 0.026 * S], {
        face: '-z',
        shape: 'circle',
        surfaceOffset: 0.0045
    });

    const burrProfile = [
        [0, -0.008 * S],
        [L.rBurr * 0.85, -0.008 * S],
        [L.rBurr, 0.0],
        [L.rBurr * 0.92, 0.010 * S],
        [L.rAntlerBase * 1.06, 0.018 * S],
        [0, 0.018 * S]
    ];

    const hollyShapePts = [
        [0.0, 0.0],
        [0.016 * S, 0.010 * S],
        [0.012 * S, 0.024 * S],
        [0.024 * S, 0.036 * S],
        [0.014 * S, 0.050 * S],
        [0.0, 0.068 * S],
        [-0.014 * S, 0.050 * S],
        [-0.024 * S, 0.036 * S],
        [-0.012 * S, 0.024 * S],
        [-0.016 * S, 0.010 * S]
    ];

    const bellProfile = [
        [0, -L.rBell],
        [L.rBell * 0.55, -L.rBell * 0.92],
        [L.rBell, -L.rBell * 0.2],
        [L.rBell * 1.08, 0.0],
        [L.rBell * 0.96, L.rBell * 0.45],
        [L.rBell * 0.52, L.rBell * 0.92],
        [0, L.rBell]
    ];

    const evalBeamPoint = (pts, u) => {
        const seg = u * (pts.length - 1);
        const idx = Math.min(pts.length - 2, Math.floor(seg));
        const frac = seg - idx;
        const a = pts[idx];
        const b = pts[idx + 1];
        return [
            a[0] + (b[0] - a[0]) * frac,
            a[1] + (b[1] - a[1]) * frac,
            a[2] + (b[2] - a[2]) * frac
        ];
    };

    const antlerCenters = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const asymH = side === 'l' ? 1.0 : 0.96;
        const asymYaw = (rand() - 0.5) * 0.05;
        const angAntler = Math.PI * 0.5 - sgn * 0.48;
        const basePos = evalArchPoint(angAntler, L.bandThick * 0.25, 0);
        const tiltZ = -sgn * 0.42;

        const rosette = makeMesh(
            `antler_rosette_${side}`,
            makeSmoothBlob(0.032 * S, { scaleX: 1.12, scaleY: 0.62, scaleZ: 1.08, amp: 0.06, freq: 3.0, seed: side === 'l' ? 31 : 47 }),
            matFleece
        );
        rosette.position.set(basePos[0], basePos[1], basePos[2]);
        rosette.rotation.z = tiltZ;

        const collar = makeMesh(
            `antler_collar_${side}`,
            makeLatheProfile([
                [0, -0.008 * S],
                [L.rBurr * 1.08, -0.008 * S],
                [L.rBurr * 1.14, 0.004 * S],
                [L.rBurr * 0.96, 0.014 * S],
                [0, 0.014 * S]
            ], 14),
            matMetal
        );
        collar.position.set(basePos[0], basePos[1], basePos[2]);
        collar.rotation.z = tiltZ;

        const burr = makeMesh(
            `antler_burr_${side}`,
            makeLatheProfile(burrProfile, 14),
            matAntler
        );
        burr.position.set(
            basePos[0] + sgn * 0.006 * S,
            basePos[1] + 0.010 * S,
            basePos[2]
        );
        burr.rotation.z = tiltZ;
        animGroup.add(rosette, collar, burr);

        const beamStart = [
            basePos[0] + sgn * 0.004 * S,
            basePos[1] + 0.006 * S,
            basePos[2]
        ];
        const beamPts = [
            beamStart,
            [beamStart[0] + sgn * L.antlerSpread * 0.34, beamStart[1] + L.antlerHeight * 0.26 * asymH, -0.016 * S],
            [beamStart[0] + sgn * L.antlerSpread * 0.68, beamStart[1] + L.antlerHeight * 0.56 * asymH, -0.022 * S],
            [beamStart[0] + sgn * L.antlerSpread * 0.88, beamStart[1] + L.antlerHeight * 0.84 * asymH, 0.006 * S],
            [beamStart[0] + sgn * L.antlerSpread * 0.78, beamStart[1] + L.antlerHeight * 1.05 * asymH, 0.036 * S]
        ];
        const beamRadii = [
            L.rAntlerBase,
            L.rAntlerBase * 0.88,
            L.rAntlerBase * 0.74,
            L.rAntlerBase * 0.56,
            L.rAntlerBase * 0.34
        ];
        const beamMesh = markNamedPart(makeMesh(
            `antler_beam_${side}`,
            makeTaperedTube(beamPts, beamRadii, 20, 10),
            matAntler
        ));
        beamMesh.rotation.y = asymYaw;
        animGroup.add(beamMesh);

        const tineSpecs = [
            {
                u: 0.26,
                mid: [sgn * 0.022 * S, 0.048 * S, 0.056 * S],
                tip: [sgn * 0.012 * S, 0.095 * S, 0.088 * S],
                r0: L.rAntlerBase * 0.72,
                r1: L.rAntlerBase * 0.28
            },
            {
                u: 0.52,
                mid: [-sgn * 0.018 * S, 0.062 * S, 0.032 * S],
                tip: [-sgn * 0.038 * S, 0.125 * S, 0.048 * S],
                r0: L.rAntlerBase * 0.64,
                r1: L.rAntlerBase * 0.26
            },
            {
                u: 0.72,
                mid: [sgn * 0.045 * S, 0.055 * S, -0.014 * S],
                tip: [sgn * 0.072 * S, 0.115 * S, -0.004 * S],
                r0: L.rAntlerBase * 0.54,
                r1: L.rAntlerBase * 0.24
            },
            {
                u: 0.84,
                mid: [-sgn * 0.024 * S, 0.044 * S, -0.024 * S],
                tip: [-sgn * 0.042 * S, 0.088 * S, -0.018 * S],
                r0: L.rAntlerBase * 0.44,
                r1: L.rAntlerBase * 0.22
            }
        ];

        for (let tIdx = 0; tIdx < L.tineCount; tIdx++) {
            const ts = tineSpecs[tIdx];
            const rootPt = evalBeamPoint(beamPts, ts.u);
            const tPts = [
                rootPt,
                [rootPt[0] + ts.mid[0], rootPt[1] + ts.mid[1], rootPt[2] + ts.mid[2]],
                [rootPt[0] + ts.tip[0], rootPt[1] + ts.tip[1], rootPt[2] + ts.tip[2]]
            ];
            const tineMesh = makeMesh(
                `antler_tine_${tIdx + 1}_${side}`,
                makeTaperedTube(tPts, [ts.r0, (ts.r0 + ts.r1) * 0.55, ts.r1], 12, 8),
                matAntler
            );
            tineMesh.rotation.y = asymYaw;
            animGroup.add(tineMesh);
        }

        antlerCenters[side] = [
            beamStart[0] + sgn * L.antlerSpread * 0.55,
            beamStart[1] + L.antlerHeight * 0.56 * asymH,
            0.01 * S
        ];

        const earAng = Math.PI * 0.5 - sgn * 0.90;
        const earPos = evalArchPoint(earAng, L.bandThick * 0.20, -0.004 * S);
        const earPivot = markNamedPart(mountPivotAtLocal(`ear_${side}_pivot`, animGroup, earPos, {
            role: 'ear_flap',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['z', 'x'],
            limitsDeg: side === 'l' ? { z: [-35, 25], x: [-15, 20] } : { z: [-25, 35], x: [-15, 20] }
        }));
        const earOffset = makeOffsetGroup(earPivot, `ear_${side}_offset`, {
            rot: [0.06, -sgn * 0.14, -sgn * (0.34 + foldAmount * 0.52)],
            pos: [0, 0, 0]
        });

        const earOuter = makeMesh(
            `ear_outer_${side}`,
            makeSmoothBlob(L.earW * 0.65, { scaleX: 1.55, scaleY: 0.78, scaleZ: 0.42, amp: 0.04, seed: side === 'l' ? 71 : 89 }),
            matAntler
        );
        earOuter.position.set(sgn * L.earLen * 0.46, 0.008 * S, 0);

        const earInner = makeMesh(
            `ear_inner_${side}`,
            makeSmoothBlob(L.earW * 0.48, { scaleX: 1.45, scaleY: 0.68, scaleZ: 0.28, amp: 0.03, seed: side === 'l' ? 97 : 103 }),
            matFleece
        );
        earInner.position.set(sgn * L.earLen * 0.46, 0.006 * S, 0.011 * S);

        const earTuft = makeMesh(
            `ear_tuft_${side}`,
            makeSmoothBlob(0.022 * S, { scaleX: 1.0, scaleY: 0.92, scaleZ: 0.85, amp: 0.08, seed: side === 'l' ? 113 : 127 }),
            matFleece
        );
        earTuft.position.set(sgn * 0.008 * S, 0, 0.006 * S);
        earOffset.add(earOuter, earInner, earTuft);

        if (L.hasFestiveTrim) {
            const bellMount = evalBeamPoint(beamPts, 0.22);
            const bellPivot = markNamedPart(mountPivotAtLocal(`bell_${side}_pivot`, animGroup, [bellMount[0], bellMount[1] - 0.006 * S, bellMount[2] + 0.012 * S], {
                role: 'dangling_bell',
                kind: 'rigid_pivot',
                order: 'XYZ',
                axes: ['x', 'z'],
                limitsDeg: { x: [-25, 25], z: [-25, 25] },
                idleMotion: { swayAmpDeg: 8, swayHz: 1.4 }
            }));
            const bellOffset = makeOffsetGroup(bellPivot, `bell_${side}_offset`, {
                rot: [0.04, 0, sgn * foldAmount * 0.18],
                pos: [0, 0, 0]
            });

            const bellRing = makeMesh(
                `bell_ring_${side}`,
                new THREE.TorusGeometry(0.007 * S, 0.0024 * S, 6, 12),
                matMetal
            );
            bellRing.position.set(0, -0.005 * S, 0);

            const bellBody = makeMesh(
                `bell_body_${side}`,
                makeLatheProfile(bellProfile, 14),
                matMetal
            );
            bellBody.position.set(0, -0.009 * S - L.rBell, 0);

            const bellGlow = makeMesh(
                `bell_clapper_glow_${side}`,
                new THREE.SphereGeometry(L.rBell * 0.36, 10, 8),
                matGlow,
                false
            );
            bellGlow.position.set(0, -0.009 * S - L.rBell * 1.72, 0.002 * S);
            bellOffset.add(bellRing, bellBody, bellGlow);
        }
    }

    if (L.hasFestiveTrim) {
        const hollyBase = evalArchPoint(Math.PI * 0.5 - 0.16, L.bandThick * 0.45, 0.010 * S);
        const hollyGroup = makeGroup('holly_cluster_group');
        hollyGroup.position.set(hollyBase[0], hollyBase[1], hollyBase[2]);
        animGroup.add(hollyGroup);

        const leafSpecs = [
            { rot: [0.42, 0.15, 0.72], pos: [-0.006 * S, 0.002 * S, 0.002 * S] },
            { rot: [0.36, -0.18, -0.68], pos: [0.006 * S, 0.002 * S, 0.002 * S] },
            { rot: [0.22, 0.0, 0.08], pos: [0, 0.004 * S, -0.004 * S] }
        ];
        for (let i = 0; i < leafSpecs.length; i++) {
            const ls = leafSpecs[i];
            const leafMesh = makeMesh(
                `holly_leaf_${i + 1}`,
                makeBeveledExtrude(hollyShapePts, 0.006 * S, 0.002 * S, { cornerRadius: 0.002 * S, bevelSegments: 2 }),
                matLeaf
            );
            leafMesh.position.set(ls.pos[0], ls.pos[1], ls.pos[2]);
            leafMesh.rotation.set(ls.rot[0], ls.rot[1], ls.rot[2]);
            hollyGroup.add(leafMesh);
        }

        const berryOffsets = [
            [0, 0.014 * S, 0.016 * S],
            [-0.015 * S, 0.009 * S, 0.013 * S],
            [0.015 * S, 0.010 * S, 0.012 * S]
        ];
        for (let i = 0; i < berryOffsets.length; i++) {
            const bo = berryOffsets[i];
            const berry = makeMesh(
                `holly_berry_${i + 1}`,
                new THREE.SphereGeometry(L.rBerry, 12, 10),
                matGlow
            );
            berry.position.set(bo[0], bo[1], bo[2]);
            hollyGroup.add(berry);
        }

        const bowPos = evalArchPoint(Math.PI * 0.5 + 0.30, L.bandThick * 0.42, -0.008 * S);
        const bowGroup = makeGroup('festive_bow_group');
        bowGroup.position.set(bowPos[0], bowPos[1], bowPos[2]);
        bowGroup.rotation.set(-0.18, -0.22, 0.28);
        animGroup.add(bowGroup);

        const bowKnot = makeMesh(
            'bow_center_knot',
            makeRoundedBox(0.024 * S, 0.020 * S, 0.020 * S, 0.007 * S, 2, 2.5),
            matBand
        );
        const bowLoopL = makeMesh(
            'bow_loop_l',
            makeSmoothBlob(0.024 * S, { scaleX: 1.45, scaleY: 0.92, scaleZ: 0.58, amp: 0.03, seed: 131 }),
            matBand
        );
        bowLoopL.position.set(0.026 * S, 0.006 * S, 0);
        bowLoopL.rotation.z = 0.24;

        const bowLoopR = makeMesh(
            'bow_loop_r',
            makeSmoothBlob(0.024 * S, { scaleX: 1.45, scaleY: 0.92, scaleZ: 0.58, amp: 0.03, seed: 149 }),
            matBand
        );
        bowLoopR.position.set(-0.026 * S, 0.006 * S, 0);
        bowLoopR.rotation.z = -0.24;
        bowGroup.add(bowKnot, bowLoopL, bowLoopR);

        const ribbonPivot = markNamedPart(mountPivotAtLocal('ribbon_pivot', animGroup, [bowPos[0], bowPos[1] - 0.004 * S, bowPos[2] - 0.004 * S], {
            role: 'ribbon_tail',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['x', 'z'],
            limitsDeg: { x: [-20, 30], z: [-25, 25] }
        }));
        makeSkinnedTube(
            'festive_ribbon_tail',
            [
                [0, 0, 0],
                [-0.024 * S, -0.055 * S, -0.026 * S],
                [-0.048 * S, -0.118 * S, -0.036 * S],
                [-0.062 * S, -0.175 * S, -0.022 * S]
            ],
            [0.012 * S, 0.015 * S, 0.017 * S, 0.014 * S],
            matBand,
            {
                boneCount: 3,
                bonePrefix: 'ribbon',
                parent: ribbonPivot,
                pinRoot: true,
                profile: 'ribbon',
                aspect: 0.28,
                normalHint: [0, 0, 1]
            }
        );
    }

    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], {
        provides: 'hat',
        hairOcclusion: 'none'
    });

    addCollider({
        name: 'col_headband_arch',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.archCenterY + L.archRy * 0.52, 0],
        halfExtents: [L.archRx + L.bandThick * 0.6, L.archRy * 0.56, L.bandWidth * 0.65],
        layer: 'equipment'
    });
    for (const side of ['l', 'r']) {
        const ac = antlerCenters[side];
        addCollider({
            name: `col_antler_${side}`,
            type: 'box',
            parentNode: animGroup,
            center: ac,
            halfExtents: [L.antlerSpread * 0.58, L.antlerHeight * 0.56, 0.065 * S],
            layer: 'equipment'
        });
    }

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