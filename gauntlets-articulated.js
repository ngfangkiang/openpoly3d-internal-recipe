// Asset: gauntlets_articulated | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe

export const meta = {
    id: 'gauntlets_articulated',
    name: 'Articulated Gauntlets',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.36, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_hands', 'articulated_fingers', 'knuckle_strike'],
    sceneTags: ['gauntlets', 'armor', 'medieval', 'paladin', 'wearable', 'articulated'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'royal_steel', options: ['royal_steel', 'obsidian_gilt', 'verdant_ranger'] },
        fitClearance: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.15, step: 0.05 },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        openAmount: { type: 'number', group: 'state', default: 0.35, min: 0.0, max: 1.0, step: 0.05 },
        hasVambrace: { type: 'boolean', group: 'structure', default: true },
        hasKnuckleCrest: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Royal Steel Guard',
            values: { colorway: 'royal_steel', fitClearance: 1.0, scale: 1.0, openAmount: 0.35, hasVambrace: true, hasKnuckleCrest: true, nightMode: false }
        },
        compact_min: {
            label: 'Clenched Ranger',
            values: { colorway: 'verdant_ranger', fitClearance: 0.9, scale: 0.85, openAmount: 0.0, hasVambrace: false, hasKnuckleCrest: false, nightMode: false }
        },
        grand_max: {
            label: 'Grand Paladin Open',
            values: { colorway: 'royal_steel', fitClearance: 1.15, scale: 1.2, openAmount: 0.85, hasVambrace: true, hasKnuckleCrest: true, nightMode: false }
        },
        night_or_state: {
            label: 'Night Runic Fist',
            values: { colorway: 'obsidian_gilt', fitClearance: 1.05, scale: 1.05, openAmount: 0.15, hasVambrace: true, hasKnuckleCrest: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Splayed Half-Gauntlet',
            values: { colorway: 'obsidian_gilt', fitClearance: 1.0, scale: 1.0, openAmount: 0.95, hasVambrace: false, hasKnuckleCrest: true, nightMode: false }
        }
    },
    relatedAssets: ['paladin_plate_helm', 'kite_heraldic_shield', 'armored_greaves', 'knight_pauldrons'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['royal_steel', 'obsidian_gilt', 'verdant_ranger'], 'royal_steel');
    const fitClearance = clamp(options.fitClearance, 0.9, 1.15, 1.0);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.35);
    const hasVambrace = options.hasVambrace !== undefined ? Boolean(options.hasVambrace) : true;
    const hasKnuckleCrest = options.hasKnuckleCrest !== undefined ? Boolean(options.hasKnuckleCrest) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, fitClearance, scale: S, openAmount, hasVambrace, hasKnuckleCrest, nightMode });

    const PALETTES = {
        royal_steel: { plate: '#B8C4D0', trim: '#D4A24C', leather: '#5A3A22', lining: '#7E2836', iron: '#3A414A', core: '#FF9E2C' },
        obsidian_gilt: { plate: '#3A414A', trim: '#E0A83C', leather: '#3B281E', lining: '#4C2438', iron: '#252A30', core: '#FF3B6B' },
        verdant_ranger: { plate: '#3B8C5A', trim: '#C99A49', leather: '#4D331F', lining: '#294936', iron: '#333C38', core: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.royal_steel;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('cape_gear', { fitClearance, buildWidth: roleProfile.hostBuildWidth, pauldronsTier: roleProfile.recommendedPauldronsTier });
    const fitScale = fitClearance * (clr.collarHalfW ? 1.0 : 1.0);

    const L = strictLayout({
        S,
        fitScale,
        pairHalfX: 0.138 * S * fitScale,
        palmW: 0.112 * S * fitScale,
        palmH: 0.112 * S,
        palmD: 0.046 * S * fitScale,
        palmHalfD: 0.023 * S * fitScale,
        knuckleY: 0.112 * S,
        pipY: 0.056 * S,
        cuffH: 0.118 * S,
        vambraceH: 0.116 * S,
        rCuffTop: 0.052 * S * fitScale,
        rCuffBot: 0.072 * S * fitScale,
        rVamBot: 0.062 * S * fitScale,
        rFinger: 0.0115 * S * fitScale,
        rThumb: 0.0135 * S * fitScale,
        rRivet: 0.0055 * S,
        thumbX: 0.058 * S * fitScale,
        thumbY: 0.044 * S,
        thumbZ: -0.006 * S,
        fingerCurlProxRad: -(1.0 - openAmount) * 0.78 - 0.04,
        fingerCurlDistRad: -(1.0 - openAmount) * 0.90 - 0.04,
        thumbCurlXRad: -(1.0 - openAmount) * 0.56 - 0.08,
        thumbOpposeZRad: (1.0 - openAmount) * 0.44 + 0.16,
        hasVambrace,
        hasKnuckleCrest
    });

    const matPlate = makeMat('mat_gauntlet_plate', 'primary_surface', {
        color: pal.plate, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90,
        microKind: 'metal', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_gauntlet_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92,
        weathering: 'subtle'
    });
    const matLeather = makeMat('mat_gauntlet_leather', 'cloth_accent', {
        color: pal.leather, roughness: 0.74, metalness: 0.03, microKind: 'leather'
    });
    const matLining = makeMat('mat_gauntlet_lining', 'secondary_trim', {
        color: pal.lining, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matIron = makeMat('mat_gauntlet_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.86
    });
    const matCore = makeMat('mat_gauntlet_core', 'emissive_core', {
        color: pal.core, roughness: 0.12, metalness: 0.12,
        emissive: pal.core, emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: pal.core, dayEmissiveIntensity: 0.25,
        nightEmissive: pal.core, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const decalCrest = makeCanvasDecal('decal_gauntlet_crest', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
            bgColor: pal.lining,
            primaryColor: pal.trim,
            accentColor: pal.core,
            transparentBg: true
        });
    }, { width: 256, height: 256, roughness: 0.32, metalness: 0.42, alphaTest: 0.25, transparent: true });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_steel;
        if (matByName.mat_gauntlet_plate) matByName.mat_gauntlet_plate.color.set(p.plate);
        if (matByName.mat_gauntlet_trim) matByName.mat_gauntlet_trim.color.set(p.trim);
        if (matByName.mat_gauntlet_leather) matByName.mat_gauntlet_leather.color.set(p.leather);
        if (matByName.mat_gauntlet_lining) matByName.mat_gauntlet_lining.color.set(p.lining);
        if (matByName.mat_gauntlet_iron) matByName.mat_gauntlet_iron.color.set(p.iron);
        if (matByName.mat_gauntlet_core) {
            matByName.mat_gauntlet_core.color.set(p.core);
            setDayEmissive(matByName.mat_gauntlet_core, p.core, 0.25);
            setNightEmissive(matByName.mat_gauntlet_core, p.core, 1.45);
        }
    });

    const rootPivot = markNamedPart(mountPivotAtLocal('gauntlet_root_pivot', animGroup, [0, 0, 0], {
        role: 'wearable_root', kind: 'rigid_pivot', order: 'YXZ',
        axes: ['x', 'y'], limitsDeg: { x: [-15, 15], y: [-15, 15] }
    }));

    const cuffProfile = [
        [L.rCuffTop * 0.86, 0.008 * S],
        [L.rCuffTop * 1.02, 0.008 * S],
        [L.rCuffTop * 1.06, -0.020 * S],
        [L.rCuffBot * 0.98, -0.072 * S],
        [L.rCuffBot * 1.05, -L.cuffH],
        [L.rCuffBot * 0.94, -L.cuffH - 0.008 * S],
        [L.rCuffBot * 0.85, -L.cuffH + 0.004 * S],
        [L.rCuffTop * 0.84, -0.018 * S],
        [L.rCuffTop * 0.86, 0.008 * S]
    ];
    const cuffLinerProfile = [
        [L.rCuffTop * 0.72, 0.010 * S],
        [L.rCuffTop * 0.82, 0.010 * S],
        [L.rCuffBot * 0.82, -L.cuffH - 0.014 * S],
        [L.rCuffBot * 0.70, -L.cuffH - 0.014 * S],
        [L.rCuffTop * 0.72, 0.010 * S]
    ];
    const cuffRimProfile = [
        [L.rCuffBot * 1.02, -L.cuffH + 0.014 * S],
        [L.rCuffBot * 1.11, -L.cuffH + 0.006 * S],
        [L.rCuffBot * 1.11, -L.cuffH - 0.008 * S],
        [L.rCuffBot * 1.00, -L.cuffH - 0.010 * S],
        [L.rCuffBot * 1.02, -L.cuffH + 0.014 * S]
    ];

    const fingerSpecs = [
        { tag: 'idx', xFrac: -0.34, proxLen: 0.056, distLen: 0.048, wScale: 1.02 },
        { tag: 'mid', xFrac: -0.11, proxLen: 0.062, distLen: 0.054, wScale: 1.06 },
        { tag: 'rng', xFrac: 0.12, proxLen: 0.058, distLen: 0.050, wScale: 1.00 },
        { tag: 'pnk', xFrac: 0.34, proxLen: 0.048, distLen: 0.040, wScale: 0.88 }
    ];

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;

        const wristPivot = markNamedPart(mountPivotAtLocal(`wrist_${side}_pivot`, rootPivot, [sgn * L.pairHalfX, 0, 0], {
            role: 'wrist_hinge', kind: 'rigid_pivot', order: 'XYZ',
            axes: ['x', 'z'], limitsDeg: { x: [-45, 55], z: side === 'l' ? [-25, 30] : [-30, 25] }
        }));
        const wristOffset = makeOffsetGroup(wristPivot, `wrist_${side}_offset`, {
            rot: [-0.24, -sgn * 0.24, sgn * 0.07]
        });

        // Inner leather glove palm & back-hand base
        const palmCore = makeMesh(
            `palm_leather_${side}`,
            makeRoundedBox(L.palmW, L.palmH, L.palmD, 0.014 * S, 2, 2.5, 1.06),
            matLeather
        );
        palmCore.position.set(0, L.palmH * 0.5, 0);
        wristOffset.add(palmCore);

        const palmPad = makeMesh(
            `palm_pad_${side}`,
            makeRoundedBox(L.palmW * 0.82, L.palmH * 0.72, 0.014 * S, 0.005 * S, 2, 2.4),
            matLining
        );
        palmPad.position.set(0, L.palmH * 0.46, -L.palmHalfD - 0.002 * S);
        wristOffset.add(palmPad);

        for (const rSign of [-1, 1]) {
            const palmRivet = makeMesh(
                `palm_rivet_${rSign > 0 ? 'a' : 'b'}_${side}`,
                makeFaceted(new THREE.CylinderGeometry(L.rRivet, L.rRivet * 1.1, 0.007 * S, 6)),
                matTrim
            );
            palmRivet.rotation.x = Math.PI * 0.5;
            palmRivet.position.set(rSign * L.palmW * 0.28, L.palmH * 0.30, -L.palmHalfD - 0.009 * S);
            wristOffset.add(palmRivet);
        }

        // Sculpted armored metacarpal backplate & fluted trim
        const metaPlateGeo = bakeConvexEdgeHighlight(
            makeCurvedPatch(L.palmW * 1.14, L.palmH * 0.92, 0.012 * S, 0.16, 0.05, { segX: 6, segY: 5, oval: 0.12 }),
            0.14
        );
        const metaPlate = markNamedPart(makeMesh(`metacarpal_plate_${side}`, metaPlateGeo, matPlate));
        metaPlate.position.set(0, L.palmH * 0.54, L.palmHalfD + 0.008 * S);
        wristOffset.add(metaPlate);

        const metaRim = makeMesh(
            `metacarpal_trim_${side}`,
            makeCurvedPatch(L.palmW * 1.18, 0.018 * S, 0.009 * S, 0.17, 0.02, { segX: 6, segY: 3 }),
            matTrim
        );
        metaRim.position.set(0, L.palmH * 0.14, L.palmHalfD + 0.013 * S);
        wristOffset.add(metaRim);

        // Two overlapping articulated wrist lames + lateral hinge rivets
        for (let i = 0; i < 2; i++) {
            const lameGeo = bakeConvexEdgeHighlight(
                makeCurvedPatch(L.palmW * (1.10 - i * 0.04), 0.028 * S, 0.010 * S, 0.22, 0.03, { segX: 6, segY: 3 }),
                0.12
            );
            const lame = makeMesh(`wrist_lame_${i + 1}_${side}`, lameGeo, matPlate);
            lame.position.set(0, 0.018 * S - i * 0.022 * S, L.palmHalfD + 0.012 * S + i * 0.006 * S);
            wristOffset.add(lame);
        }
        for (const hSign of [-1, 1]) {
            const hPin = makeMesh(
                `wrist_hinge_pin_${hSign > 0 ? 'l' : 'r'}_${side}`,
                makeFaceted(new THREE.CylinderGeometry(L.rRivet * 1.3, L.rRivet * 1.3, 0.016 * S, 8)),
                matIron
            );
            hPin.rotation.z = Math.PI * 0.5;
            hPin.position.set(hSign * (L.palmW * 0.54), 0.008 * S, 0.004 * S);
            wristOffset.add(hPin);
        }

        // Flared hourglass armored cuff + quilted inner liner + rolled brass lip
        const cuffGeo = bakeConvexEdgeHighlight(
            makeLatheProfile(cuffProfile, 16, [1.08, 1.0, 0.84]),
            0.12
        );
        const cuffMesh = markNamedPart(makeMesh(`gauntlet_cuff_${side}`, cuffGeo, matPlate));
        wristOffset.add(cuffMesh);

        const cuffLiner = makeMesh(
            `cuff_lining_${side}`,
            makeLatheProfile(cuffLinerProfile, 14, [1.06, 1.0, 0.82]),
            matLining
        );
        wristOffset.add(cuffLiner);

        const cuffRim = makeMesh(
            `cuff_brass_rim_${side}`,
            makeLatheProfile(cuffRimProfile, 16, [1.09, 1.0, 0.85]),
            matTrim
        );
        wristOffset.add(cuffRim);

        // Optional extended forearm vambrace + leather cinch straps + brass buckles + heraldry decal
        if (L.hasVambrace) {
            const vamGeo = bakeConvexEdgeHighlight(
                makeCurvedPatch(L.rCuffBot * 2.15, L.vambraceH, 0.013 * S, 0.28, 0.04, { segX: 8, segY: 5, oval: 0.14 }),
                0.14
            );
            const vamMesh = markNamedPart(makeMesh(`vambrace_plate_${side}`, vamGeo, matPlate));
            vamMesh.position.set(0, -L.cuffH - L.vambraceH * 0.36, L.rCuffBot * 0.62);
            wristOffset.add(vamMesh);

            const vamSpine = makeMesh(
                `vambrace_ridge_${side}`,
                makeRoundedBox(0.018 * S, L.vambraceH * 0.92, 0.014 * S, 0.005 * S, 2, 2.4),
                matTrim
            );
            vamSpine.position.set(0, -L.cuffH - L.vambraceH * 0.36, L.rCuffBot * 0.72);
            wristOffset.add(vamSpine);

            mountSurfaceDecal(`vambrace_heraldry_${side}`, vamMesh, decalCrest, [0.056 * S, 0.056 * S], {
                face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', offsetUV: [0, 0], parent: wristOffset
            });

            for (let sIdx = 0; sIdx < 2; sIdx++) {
                const sy = -L.cuffH - (0.024 + sIdx * 0.054) * S;
                const rStrap = L.rVamBot * (1.06 - sIdx * 0.06);
                const strapPts = [];
                for (let k = 0; k <= 8; k++) {
                    const ang = -Math.PI * 0.15 - (k / 8) * Math.PI * 0.70;
                    strapPts.push([Math.cos(ang) * rStrap * 1.10, sy, Math.sin(ang) * rStrap * 0.86]);
                }
                const strapMesh = makeMesh(
                    `vambrace_strap_${sIdx + 1}_${side}`,
                    makeTaperedTube(strapPts, 0.0085 * S, 10, 6, { profile: 'strap', aspect: 0.45, normalHint: [0, 1, 0] }),
                    matLeather
                );
                wristOffset.add(strapMesh);

                const buckle = makeMesh(
                    `vambrace_buckle_${sIdx + 1}_${side}`,
                    makeRoundedBox(0.022 * S, 0.018 * S, 0.010 * S, 0.003 * S, 2, 2.2),
                    matTrim
                );
                buckle.position.set(sgn * rStrap * 0.36, sy, -rStrap * 0.84);
                buckle.rotation.y = -sgn * 0.32;
                wristOffset.add(buckle);
            }
        }

        // Optional knuckle guard crest + 4 faceted knuckle studs + dorsum runic gem
        if (L.hasKnuckleCrest) {
            const knBarGeo = bakeConvexEdgeHighlight(
                makeRoundedBox(L.palmW * 1.12, 0.022 * S, 0.020 * S, 0.006 * S, 2, 2.3),
                0.15
            );
            const knBar = markNamedPart(makeMesh(`knuckle_guard_${side}`, knBarGeo, matTrim));
            knBar.position.set(0, L.knuckleY - 0.004 * S, L.palmHalfD + 0.016 * S);
            wristOffset.add(knBar);

            for (let k = 0; k < fingerSpecs.length; k++) {
                const fx = sgn * fingerSpecs[k].xFrac * L.palmW;
                const stud = makeMesh(
                    `knuckle_stud_${k + 1}_${side}`,
                    makeFaceted(new THREE.ConeGeometry(0.0105 * S, 0.018 * S, 4)),
                    matTrim
                );
                stud.rotation.x = Math.PI * 0.5;
                stud.rotation.y = Math.PI * 0.25;
                stud.position.set(fx, L.knuckleY - 0.002 * S, L.palmHalfD + 0.027 * S);
                wristOffset.add(stud);
            }

            const bezel = makeMesh(
                `dorsum_gem_bezel_${side}`,
                makeRoundedBox(0.036 * S, 0.044 * S, 0.014 * S, 0.006 * S, 2, 2.4),
                matTrim
            );
            bezel.position.set(0, L.palmH * 0.56, L.palmHalfD + 0.017 * S);
            wristOffset.add(bezel);

            if (side === 'l') {
                const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', wristOffset, [0, L.palmH * 0.56, L.palmHalfD + 0.025 * S], {
                    role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ',
                    axes: ['z'], limitsDeg: { z: [-360, 360] },
                    idleMotion: { spinRpm: 12, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
                }));
                const gemL = makeMesh('dorsum_core_gem_l', makeFaceted(new THREE.OctahedronGeometry(0.014 * S, 0)), matCore, false);
                gemL.scale.set(0.85, 1.18, 0.58);
                corePivot.add(gemL);
            } else {
                const gemR = makeMesh('dorsum_core_gem_r', makeFaceted(new THREE.OctahedronGeometry(0.014 * S, 0)), matCore, false);
                gemR.scale.set(0.85, 1.18, 0.58);
                gemR.position.set(0, L.palmH * 0.56, L.palmHalfD + 0.025 * S);
                wristOffset.add(gemR);
            }
        }

        // Articulated proximal fingers pivot (curls inward toward -Z palm via negative X)
        const fingersPivot = markNamedPart(mountPivotAtLocal(`fingers_${side}_pivot`, wristOffset, [0, L.knuckleY, 0.004 * S], {
            role: 'finger_hinge', kind: 'rigid_pivot', order: 'XYZ',
            axes: ['x'], limitsDeg: { x: [-85, 10] }, defaultOpenRatio: openAmount
        }));
        const fingersOffset = makeOffsetGroup(fingersPivot, `fingers_${side}_offset`, {
            rot: [L.fingerCurlProxRad, 0, 0]
        });

        for (const fSpec of fingerSpecs) {
            const fx = sgn * fSpec.xFrac * L.palmW;
            const pLen = fSpec.proxLen * S;
            const rF = L.rFinger * fSpec.wScale;

            const fCore = makeMesh(
                `finger_prox_core_${fSpec.tag}_${side}`,
                makeRoundedBox(rF * 1.9, pLen, rF * 1.75, rF * 0.55, 2, 2.4),
                matLeather
            );
            fCore.position.set(fx, pLen * 0.5, 0);
            fingersOffset.add(fCore);

            const fLame = makeMesh(
                `finger_prox_lame_${fSpec.tag}_${side}`,
                makeCurvedPatch(rF * 2.25, pLen * 0.92, 0.0065 * S, 0.24, 0.04, { segX: 5, segY: 3 }),
                matPlate
            );
            fLame.position.set(fx, pLen * 0.52, rF * 0.92);
            fingersOffset.add(fLame);
        }

        // Articulated intermediate & distal fingertips pivot
        const fingertipsPivot = markNamedPart(mountPivotAtLocal(`fingertips_${side}_pivot`, fingersOffset, [0, L.pipY, 0], {
            role: 'fingertip_hinge', kind: 'rigid_pivot', order: 'XYZ',
            axes: ['x'], limitsDeg: { x: [-95, 5] }, defaultOpenRatio: openAmount
        }));
        const fingertipsOffset = makeOffsetGroup(fingertipsPivot, `fingertips_${side}_offset`, {
            rot: [L.fingerCurlDistRad, 0, 0]
        });

        for (const fSpec of fingerSpecs) {
            const fx = sgn * fSpec.xFrac * L.palmW;
            const dLen = fSpec.distLen * S;
            const rF = L.rFinger * fSpec.wScale * 0.92;
            const yShift = (fSpec.proxLen * S - L.pipY);

            const dCore = makeMesh(
                `finger_dist_core_${fSpec.tag}_${side}`,
                makeRoundedBox(rF * 1.8, dLen, rF * 1.65, rF * 0.62, 2, 2.4, 0.84),
                matLeather
            );
            dCore.position.set(fx, yShift + dLen * 0.48, 0);
            fingertipsOffset.add(dCore);

            const midLame = makeMesh(
                `finger_mid_lame_${fSpec.tag}_${side}`,
                makeCurvedPatch(rF * 2.2, dLen * 0.56, 0.006 * S, 0.25, 0.04, { segX: 5, segY: 3 }),
                matPlate
            );
            midLame.position.set(fx, yShift + dLen * 0.30, rF * 0.90);
            fingertipsOffset.add(midLame);

            const tipCap = makeMesh(
                `finger_tip_cap_${fSpec.tag}_${side}`,
                makeRoundedBox(rF * 2.0, dLen * 0.48, rF * 1.2, rF * 0.65, 2, 2.5, 0.76),
                matTrim
            );
            tipCap.position.set(fx, yShift + dLen * 0.74, rF * 0.52);
            fingertipsOffset.add(tipCap);
        }

        // Articulated opposable armored thumb pivot (inner side -sgn)
        const thumbPivot = markNamedPart(mountPivotAtLocal(`thumb_${side}_pivot`, wristOffset, [-sgn * L.thumbX, L.thumbY, L.thumbZ], {
            role: 'thumb_hinge', kind: 'rigid_pivot', order: 'XYZ',
            axes: ['x', 'z'], limitsDeg: { x: [-65, 10], z: side === 'l' ? [-10, 48] : [-48, 10] },
            defaultOpenRatio: openAmount
        }));
        const thumbOffset = makeOffsetGroup(thumbPivot, `thumb_${side}_offset`, {
            rot: [L.thumbCurlXRad, sgn * 0.42, sgn * L.thumbOpposeZRad]
        });

        const thumbGuard = makeMesh(
            `thumb_guard_${side}`,
            makeCurvedPatch(0.034 * S, 0.040 * S, 0.008 * S, 0.24, 0.05, { segX: 5, segY: 3 }),
            matPlate
        );
        thumbGuard.position.set(-sgn * 0.006 * S, 0.016 * S, L.rThumb * 0.82);
        thumbOffset.add(thumbGuard);

        const thumbCore = makeMesh(
            `thumb_leather_${side}`,
            makeRoundedBox(L.rThumb * 1.9, 0.072 * S, L.rThumb * 1.8, L.rThumb * 0.65, 2, 2.4, 0.86),
            matLeather
        );
        thumbCore.position.set(-sgn * 0.008 * S, 0.036 * S, 0);
        thumbOffset.add(thumbCore);

        const thumbLame = makeMesh(
            `thumb_lame_${side}`,
            makeCurvedPatch(L.rThumb * 2.25, 0.034 * S, 0.007 * S, 0.25, 0.04, { segX: 5, segY: 3 }),
            matPlate
        );
        thumbLame.position.set(-sgn * 0.008 * S, 0.044 * S, L.rThumb * 0.90);
        thumbOffset.add(thumbLame);

        const thumbTip = makeMesh(
            `thumb_tip_cap_${side}`,
            makeRoundedBox(L.rThumb * 2.0, 0.026 * S, L.rThumb * 1.3, L.rThumb * 0.65, 2, 2.5, 0.78),
            matTrim
        );
        thumbTip.position.set(-sgn * 0.008 * S, 0.068 * S, L.rThumb * 0.48);
        thumbOffset.add(thumbTip);

        const thumbRivet = makeMesh(
            `thumb_rivet_${side}`,
            makeFaceted(new THREE.CylinderGeometry(L.rRivet, L.rRivet, 0.010 * S, 6)),
            matIron
        );
        thumbRivet.rotation.x = Math.PI * 0.5;
        thumbRivet.position.set(-sgn * 0.004 * S, 0.008 * S, L.rThumb * 1.05);
        thumbOffset.add(thumbRivet);

        addSocket(`vfx_impact_${side}`, wristOffset, [0, L.knuckleY, L.palmHalfD + 0.032 * S], [0, 0, 0], {
            accepts: ['vfx_impact', 'vfx_trail']
        });
        addAutoCollider(wristOffset, {
            name: `col_gauntlet_${side}`, type: 'box', parentNode: wristPivot, pad: 0.008 * S, layer: 'equipment'
        });
    }

    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });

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