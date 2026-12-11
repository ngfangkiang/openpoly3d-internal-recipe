// Asset: giant_stag_beetle | Pack: insects_micro | OpenPoly3D V1.0 Recipe
// Sculpted hexapod Lucanidae titan with articulated mandibles, hinged elytra & deployed hindwings.
// Rig: quadruped_creature (6 articulated mechanical legs + head/jaw/mandible/elytra/wing/antenna pivots).

export const meta = {
    id: 'giant_stag_beetle',
    name: 'Giant Stag Beetle',
    pack: 'insects_micro',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'floor',
        clearanceRadius: 1.05,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['rideable_mount', 'equippable_sockets', 'articulated_mandibles', 'hinged_elytra'],
    sceneTags: ['insect', 'beetle', 'stag_beetle', 'arthropod', 'giant', 'creature', 'forest'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'obsidian_mahogany',
            options: ['obsidian_mahogany', 'emerald_scarab', 'gilded_royal']
        },
        accentColor: { type: 'color', group: 'style', default: '' },
        mandibleScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.72, max: 1.32, step: 0.1 },
        armorTier: { type: 'number', group: 'structure', default: 2, min: 0, max: 3, step: 1 },
        elytraSpread: { type: 'number', group: 'structure', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Forest Stag Titan',
            values: { colorway: 'obsidian_mahogany', accentColor: '', mandibleScale: 1.0, armorTier: 2, elytraSpread: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Wild Juvenile',
            values: { colorway: 'obsidian_mahogany', accentColor: '', mandibleScale: 0.72, armorTier: 0, elytraSpread: 0.0, nightMode: false, scale: 0.8 }
        },
        grand_max: {
            label: 'Royal War Beetle',
            values: { colorway: 'gilded_royal', accentColor: '', mandibleScale: 1.32, armorTier: 3, elytraSpread: 0.5, nightMode: false, scale: 1.25 }
        },
        night_or_state: {
            label: 'Bioluminescent Scarab',
            values: { colorway: 'emerald_scarab', accentColor: '#00E5FF', mandibleScale: 1.08, armorTier: 2, elytraSpread: 0.25, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Wing-Spread Threat',
            values: { colorway: 'emerald_scarab', accentColor: '#FF9E2C', mandibleScale: 1.18, armorTier: 1, elytraSpread: 1.0, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['rhinoceros_beetle_titan', 'forest_mantis_stalker', 'mossy_oak_stump', 'amber_sap_crystal'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, rand,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        createCreatureTorsoSpec, makeCreatureHeadLoft, makeConformedSaddlePad,
        makeLoftSurface, makeTaperedTube, makeRoundedBox, makeBeveledExtrude,
        makeCurvedPatch, makeSmoothBlob, makeLatheProfile, makeStrutBetween,
        buildMechanicalLeg, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_mahogany', 'emerald_scarab', 'gilded_royal'], 'obsidian_mahogany');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const mandibleScale = clamp(options.mandibleScale, 0.72, 1.32, 1.0);
    const armorTier = clampInt(options.armorTier, 0, 3, 2);
    const elytraSpread = clamp(options.elytraSpread, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, mandibleScale, armorTier, elytraSpread, nightMode, scale: S });

    const PALETTES = {
        obsidian_mahogany: {
            elytra: '#5B1F19',
            pronotum: '#231A19',
            mandible: '#3B1815',
            joint: '#4D3326',
            hardware: '#D4A24C',
            rope: '#7B5A3A',
            wing: '#E5B96F',
            glow: '#FF9E2C'
        },
        emerald_scarab: {
            elytra: '#1F6A4A',
            pronotum: '#16382C',
            mandible: '#1D2926',
            joint: '#2D4339',
            hardware: '#DFB654',
            rope: '#5B4935',
            wing: '#B7E29B',
            glow: '#00E5FF'
        },
        gilded_royal: {
            elytra: '#4F2436',
            pronotum: '#281B25',
            mandible: '#2F1F24',
            joint: '#4E3933',
            hardware: '#E2B44B',
            rope: '#6B4423',
            wing: '#F2C97D',
            glow: '#FF3B6B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_mahogany;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        bodyLen: 1.08 * S,
        halfL: 0.54 * S,
        abdomenRx: 0.34 * S,
        abdomenRy: 0.21 * S,
        hipY: 0.36 * S,
        pronotumZ0: 0.12 * S,
        pronotumZ1: 0.48 * S,
        headZ: 0.47 * S,
        headY: -0.015 * S,
        headLen: 0.30 * S,
        mandibleLen: 0.56 * S * mandibleScale,
        elytraZFront: 0.11 * S,
        elytraZRear: -0.58 * S,
        saddleZ: 0.24 * S,
        frontLegZ: 0.24 * S,
        midLegZ: 0.0 * S,
        rearLegZ: -0.25 * S,
        rFoot: 0.032 * S,
        rEye: 0.042 * S
    });

    const matElytra = makeMat('mat_beetle_elytra', 'primary_surface', {
        color: pal.elytra,
        roughness: 0.24,
        metalness: 0.16,
        clearcoat: 0.48,
        clearcoatRoughness: 0.18,
        hdrClearcoat: 0.85,
        microKind: 'scales'
    });
    const matPronotum = makeMat('mat_beetle_pronotum', 'secondary_trim', {
        color: pal.pronotum,
        roughness: 0.44,
        metalness: 0.12,
        clearcoat: 0.24,
        microKind: 'hide_wrinkle'
    });
    const matMandible = makeMat('mat_beetle_mandible', 'secondary_trim', {
        color: pal.mandible,
        roughness: 0.34,
        metalness: 0.18,
        microKind: 'horn_bone'
    });
    const matJoint = makeMat('mat_beetle_joint', 'organic_skin', {
        color: pal.joint,
        roughness: 0.74,
        metalness: 0.04,
        microKind: 'leather'
    });
    const matHardware = makeMat('mat_beetle_hardware', 'metal_hardware', {
        color: pal.hardware,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matRope = makeMat('mat_beetle_rope', 'cloth_accent', {
        color: pal.rope,
        roughness: 0.86,
        metalness: 0.02,
        microKind: 'woven_basket'
    });
    const matEye = makeMat('mat_beetle_eye', 'glass_clear', {
        color: '#191418',
        roughness: 0.09,
        metalness: 0.24
    });
    const matWing = makeMat('mat_beetle_wing', 'glass_clear', {
        color: pal.wing,
        roughness: 0.18,
        metalness: 0.06,
        transparent: true,
        opacity: 0.56,
        depthWrite: false,
        side: THREE.DoubleSide
    });
    const matGlow = makeMat('mat_beetle_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.14,
        metalness: 0.10,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const decalCrestMat = makeCanvasDecal('decal_beetle_crest', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.hardware;
        ctx.fillStyle = pal.hardware;
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.12);
        ctx.lineTo(w * 0.78, h * 0.42);
        ctx.lineTo(w * 0.5, h * 0.88);
        ctx.lineTo(w * 0.22, h * 0.42);
        ctx.closePath();
        ctx.stroke();
        ctx.lineWidth = 6;
        for (const sgn of [-1, 1]) {
            ctx.beginPath();
            ctx.moveTo(w * 0.5 + sgn * w * 0.06, h * 0.24);
            ctx.quadraticCurveTo(w * 0.5 + sgn * w * 0.24, h * 0.34, w * 0.5 + sgn * w * 0.14, h * 0.62);
            ctx.stroke();
        }
        ctx.fillStyle = glowHex;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.44, w * 0.065, 0, Math.PI * 2);
        ctx.fill();
    }, {
        width: 256,
        height: 256,
        roughness: 0.32,
        metalness: 0.42,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 0.9 : 0.1,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.1,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 0.9,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_mahogany;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_beetle_elytra) matByName.mat_beetle_elytra.color.set(p.elytra);
        if (matByName.mat_beetle_pronotum) matByName.mat_beetle_pronotum.color.set(p.pronotum);
        if (matByName.mat_beetle_mandible) matByName.mat_beetle_mandible.color.set(p.mandible);
        if (matByName.mat_beetle_joint) matByName.mat_beetle_joint.color.set(p.joint);
        if (matByName.mat_beetle_hardware) matByName.mat_beetle_hardware.color.set(p.hardware);
        if (matByName.mat_beetle_rope) matByName.mat_beetle_rope.color.set(p.rope);
        if (matByName.mat_beetle_wing) matByName.mat_beetle_wing.color.set(p.wing);
        if (matByName.mat_beetle_glow) {
            matByName.mat_beetle_glow.color.set(g);
            setDayEmissive(matByName.mat_beetle_glow, g, 0.18);
            setNightEmissive(matByName.mat_beetle_glow, g, 1.45);
        }
    });

    // ---- 1. Primary Body Root & Sculpted Arthropod Torso ----
    const bodyPivot = markNamedPart(mountPivotAtLocal('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root',
        order: 'YXZ',
        axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 18], y: [-32, 32], z: [-14, 14] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.bodyLen, L.abdomenRx, L.abdomenRy, 0.94, 0.88, 0.018 * S, {
        dorsalRidge: 0.04,
        sternalKeel: 0.08,
        bellyFlat: 0.26
    });
    const abdomenMesh = markNamedPart(makeMesh('beetle_abdomen_core', torsoSpec.makeTorsoGeo({ tubularSeg: 18, radialSeg: 16 }), matJoint));
    bodyPivot.add(abdomenMesh);

    const sFront = torsoSpec.evalAtZ(L.frontLegZ);
    const sMid = torsoSpec.evalAtZ(L.midLegZ);
    const sRear = torsoSpec.evalAtZ(L.rearLegZ);

    // Ventral segmented sternite plates (strictly inside torso Z bounds)
    const sterniteZs = [-0.36 * S, -0.20 * S, -0.04 * S, 0.12 * S];
    for (let i = 0; i < sterniteZs.length; i++) {
        const zP = sterniteZs[i];
        const sl = torsoSpec.evalAtZ(zP);
        const plateGeo = makeCurvedPatch(sl.rx * 1.48, 0.145 * S, 0.016 * S, 1.0 / (sl.rx * 1.15), 0.15, { segX: 6, segY: 3, oval: 0.4 });
        const plate = makeMesh(`ventral_sternite_${i + 1}`, plateGeo, matPronotum);
        plate.position.set(0, sl.botY + 0.008 * S, zP);
        plate.rotation.x = Math.PI * 0.5;
        bodyPivot.add(plate);
        plateGeo.dispose();
    }

    // Pygidium (rear abdomen tip plate visible from back-3/4)
    const pygGeo = makeRoundedBox(0.22 * S, 0.11 * S, 0.13 * S, 0.04 * S, 2, 2.4, 0.72);
    const pygMesh = makeMesh('beetle_pygidium', pygGeo, matPronotum);
    pygMesh.position.set(0, sRear.cy - 0.04 * S, -L.halfL + 0.015 * S);
    pygMesh.rotation.x = 0.32;
    bodyPivot.add(pygMesh);
    pygGeo.dispose();

    // Lateral bioluminescent spiracles along abdomen flanks
    const spiracleZs = [-0.34 * S, -0.18 * S, -0.02 * S];
    for (let i = 0; i < spiracleZs.length; i++) {
        const zSp = spiracleZs[i];
        for (const [side, sgn] of [['l', 1], ['r', -1]]) {
            const fSp = torsoSpec.evalSurfaceFrameAt(zSp, sgn * Math.PI * 0.58, 0.005 * S);
            const spGeo = makeSmoothBlob(0.016 * S, { wSeg: 8, hSeg: 6, scaleX: 0.65, scaleY: 0.85, scaleZ: 1.35 });
            const spMesh = makeMesh(`spiracle_${side}_${i + 1}`, spGeo, matGlow);
            spMesh.position.set(...fSp.pos);
            bodyPivot.add(spMesh);
            spGeo.dispose();
        }
    }

    // ---- 2. Sculpted Pronotum (Wide Flanged Thorax Shield) & Scutellum ----
    const pronotumPath = [
        [0, sFront.cy + 0.04 * S, L.pronotumZ0 - 0.02 * S],
        [0, sFront.cy + 0.068 * S, (L.pronotumZ0 + L.pronotumZ1) * 0.5],
        [0, sFront.cy + 0.032 * S, L.pronotumZ1 + 0.01 * S]
    ];
    const pronotumProfile = [
        [-1.0, -0.25], [-0.94, 0.12], [-0.72, 0.62], [-0.32, 0.94],
        [0.0, 0.88],
        [0.32, 0.94], [0.72, 0.62], [0.94, 0.12], [1.0, -0.25],
        [0.72, -0.52], [0.0, -0.60], [-0.72, -0.52]
    ];
    const pronotumGeo = makeLoftSurface(pronotumPath, [
        { t: 0.0, profile: pronotumProfile, scaleX: 0.36 * S, scaleY: 0.18 * S },
        { t: 0.45, profile: pronotumProfile, scaleX: 0.41 * S, scaleY: 0.21 * S },
        { t: 0.85, profile: pronotumProfile, scaleX: 0.37 * S, scaleY: 0.18 * S },
        { t: 1.0, profile: pronotumProfile, scaleX: 0.29 * S, scaleY: 0.14 * S }
    ], { tubularSeg: 14, radialSeg: 12, normalHint: [1, 0, 0], binormalHint: [0, 1, 0] });
    const pronotumMesh = markNamedPart(makeMesh('beetle_pronotum', pronotumGeo, matPronotum));
    bodyPivot.add(pronotumMesh);

    // Flanged pronotum lateral rims (characteristic Lucanidae collar edge)
    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
        const rimPts = [
            [sgn * 0.33 * S, sFront.cy + 0.015 * S, L.pronotumZ0 + 0.01 * S],
            [sgn * 0.41 * S, sFront.cy + 0.030 * S, (L.pronotumZ0 + L.pronotumZ1) * 0.5],
            [sgn * 0.32 * S, sFront.cy + 0.010 * S, L.pronotumZ1 - 0.02 * S]
        ];
        const rimGeo = makeTaperedTube(rimPts, [0.022 * S, 0.028 * S, 0.020 * S], 10, 8, { profile: 'd_trim', normalHint: [0, 1, 0] });
        bodyPivot.add(makeMesh(`pronotum_rim_${side}`, rimGeo, armorTier >= 3 ? matHardware : matPronotum));
        rimGeo.dispose();
    }

    // Mount dorsal crest decal on pronotum top surface
    mountSurfaceDecal('pronotum_crest_decal', pronotumMesh, decalCrestMat, [0.22 * S, 0.20 * S], {
        face: '+y',
        surfaceOffset: 0.0045 * S,
        conformToSurface: 'auto',
        parent: bodyPivot
    });

    // Triangular Scutellum shield nestled between pronotum and elytra hinge
    const scutPts = [[0, -0.075 * S], [0.072 * S, 0.055 * S], [-0.072 * S, 0.055 * S]];
    const scutGeo = makeBeveledExtrude(scutPts, 0.032 * S, 0.010 * S, { axis: 'y', cornerRadius: 0.016 * S, bevelSegments: 2 });
    const scutMesh = makeMesh('beetle_scutellum', scutGeo, armorTier >= 2 ? matHardware : matPronotum);
    scutMesh.position.set(0, sFront.topY + 0.022 * S, L.elytraZFront - 0.02 * S);
    bodyPivot.add(scutMesh);
    scutGeo.dispose();

    // ---- 3. Articulated Hinged Elytra Wing-Covers & Deployable Hindwings ----
    const elytraProfile = [
        [-0.02, 0.06], [0.18, 0.48], [0.52, 0.72], [0.86, 0.56],
        [1.04, 0.14], [0.96, -0.18], [0.52, -0.06], [0.04, -0.08]
    ];
    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
        const elytraPivot = markNamedPart(mountPivotAtLocal(`elytra_${side}_pivot`, bodyPivot, [
            sgn * 0.038 * S,
            sMid.topY + 0.018 * S,
            L.elytraZFront
        ], {
            role: 'wing_cover',
            order: 'YXZ',
            axes: ['x', 'y', 'z'],
            limitsDeg: { x: [-55, 5], y: [-45, 45], z: [-45, 45] }
        }));

        const elytraOffset = makeOffsetGroup(elytraPivot, `elytra_${side}_offset`, {
            rot: [
                -elytraSpread * 0.62,
                sgn * elytraSpread * 0.44,
                sgn * elytraSpread * 0.34
            ]
        });

        const eLen = L.elytraZFront - L.elytraZRear;
        const mirroredProfile = sgn > 0 ? elytraProfile : elytraProfile.map(([px, py]) => [-px, py]).reverse();
        const elytraPath = [
            [0, 0, 0.01 * S],
            [sgn * 0.02 * S, 0.028 * S, -eLen * 0.28],
            [sgn * 0.015 * S, -0.008 * S, -eLen * 0.66],
            [sgn * 0.004 * S, -0.115 * S, -eLen]
        ];
        const elytraGeo = makeLoftSurface(elytraPath, [
            { t: 0.0, profile: mirroredProfile, scaleX: 0.27 * S, scaleY: 0.14 * S },
            { t: 0.32, profile: mirroredProfile, scaleX: 0.34 * S, scaleY: 0.19 * S },
            { t: 0.72, profile: mirroredProfile, scaleX: 0.30 * S, scaleY: 0.17 * S },
            { t: 1.0, profile: mirroredProfile, scaleX: 0.11 * S, scaleY: 0.07 * S }
        ], { tubularSeg: 16, radialSeg: 10, normalHint: [1, 0, 0], binormalHint: [0, 1, 0] });
        const elytraMesh = markNamedPart(makeMesh(`beetle_elytra_${side}`, elytraGeo, matElytra));
        elytraOffset.add(elytraMesh);

        // Raised lateral carina trim rib along outer elytron edge
        const ribPts = [
            [sgn * 0.26 * S, -0.02 * S, -0.03 * S],
            [sgn * 0.34 * S, 0.01 * S, -eLen * 0.36],
            [sgn * 0.28 * S, -0.035 * S, -eLen * 0.74],
            [sgn * 0.09 * S, -0.11 * S, -eLen * 0.96]
        ];
        const ribGeo = makeTaperedTube(ribPts, [0.014 * S, 0.019 * S, 0.016 * S, 0.010 * S], 12, 6);
        elytraOffset.add(makeMesh(`elytra_carina_${side}`, ribGeo, armorTier >= 3 ? matHardware : matPronotum));
        ribGeo.dispose();

        // Bioluminescent dorsal seam accent strip (tier >= 2)
        if (armorTier >= 2) {
            const seamPts = [
                [sgn * 0.042 * S, 0.048 * S, -0.08 * S],
                [sgn * 0.056 * S, 0.068 * S, -eLen * 0.38],
                [sgn * 0.042 * S, 0.024 * S, -eLen * 0.72]
            ];
            const seamGeo = makeTaperedTube(seamPts, [0.008 * S, 0.011 * S, 0.007 * S], 10, 6);
            elytraOffset.add(makeMesh(`elytra_rune_${side}`, seamGeo, matGlow));
            seamGeo.dispose();
        }

        // Deployed veined hindwings (added when elytraSpread > 0.05)
        if (elytraSpread > 0.05) {
            const wingPivot = markNamedPart(mountPivotAtLocal(`wing_${side}_pivot`, bodyPivot, [
                sgn * 0.12 * S,
                sMid.topY - 0.01 * S,
                L.elytraZFront - 0.04 * S
            ], {
                role: 'wing_flap',
                order: 'YXZ',
                axes: ['x', 'y', 'z'],
                limitsDeg: { x: [-25, 25], y: [-55, 55], z: [-40, 45] }
            }));
            const wingSpan = (0.48 + elytraSpread * 0.44) * S;
            const wingOffset = makeOffsetGroup(wingPivot, `wing_${side}_offset`, {
                rot: [0.10, -sgn * (0.35 - elytraSpread * 0.25), sgn * (0.14 + elytraSpread * 0.16)]
            });
            const wingPts = [
                [0, 0],
                [sgn * wingSpan * 0.42, 0.12 * S],
                [sgn * wingSpan * 0.94, 0.06 * S],
                [sgn * wingSpan, -0.08 * S],
                [sgn * wingSpan * 0.72, -0.24 * S],
                [sgn * wingSpan * 0.26, -0.22 * S]
            ];
            const wPtsOrdered = sgn > 0 ? wingPts : wingPts.slice().reverse();
            const wingGeo = makeBeveledExtrude(wPtsOrdered, 0.007 * S, 0.002 * S, { axis: 'y', cornerRadius: 0.028 * S, bevelSegments: 1 });
            const wingMesh = markNamedPart(makeMesh(`beetle_hindwing_${side}`, wingGeo, matWing, false));
            wingMesh.receiveShadow = false;
            wingOffset.add(wingMesh);

            // Chitinous wing venation spars
            const sparA = makeTaperedTube([[0, 0.005 * S, 0], [sgn * wingSpan * 0.55, 0.008 * S, 0.08 * S], [sgn * wingSpan * 0.94, 0.004 * S, 0.03 * S]], [0.011 * S, 0.008 * S, 0.004 * S], 8, 6);
            const sparB = makeTaperedTube([[sgn * wingSpan * 0.22, 0.005 * S, 0.02 * S], [sgn * wingSpan * 0.68, 0.005 * S, -0.14 * S]], [0.007 * S, 0.003 * S], 6, 5);
            wingOffset.add(makeMesh(`wing_vein_costa_${side}`, sparA, matPronotum));
            wingOffset.add(makeMesh(`wing_vein_radial_${side}`, sparB, matPronotum));
            sparA.dispose();
            sparB.dispose();
        }
    }

    // ---- 4. Articulated Head, Compound Eyes, Branching Mandibles & Elbowed Antennae ----
    const headPivot = markNamedPart(mountPivotAtLocal('head_pivot', bodyPivot, [0, L.headY, L.headZ], {
        role: 'head_look',
        order: 'YXZ',
        axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-20, 24], y: [-30, 30], z: [-14, 14] }
    }));

    const headSpec = {
        headProfile: 'arthropod_insect',
        headLen: L.headLen,
        craniumW: 0.34 * S,
        craniumH: 0.21 * S,
        snoutW: 0.26 * S,
        snoutH: 0.14 * S,
        snoutDrop: 0.012 * S
    };
    const headMesh = markNamedPart(makeMesh('beetle_head', makeCreatureHeadLoft(headSpec), matPronotum));
    headPivot.add(headMesh);

    // Sculpted cephalic crest & brow ridges framing compound eyes
    const browGeo = makeRoundedBox(0.32 * S, 0.042 * S, 0.14 * S, 0.016 * S, 2, 2.3, 0.86);
    const browMesh = makeMesh('head_cephalic_crest', browGeo, armorTier >= 3 ? matHardware : matPronotum);
    browMesh.position.set(0, 0.095 * S, L.headLen * 0.32);
    browMesh.rotation.x = 0.14;
    headPivot.add(browMesh);
    browGeo.dispose();

    // Compound eyes nestled inside ocular canthus sockets
    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
        const socketGeo = makeSmoothBlob(L.rEye * 1.18, { wSeg: 10, hSeg: 8, scaleX: 0.72, scaleY: 0.92, scaleZ: 1.05 });
        const socketMesh = makeMesh(`eye_canthus_${side}`, socketGeo, matPronotum);
        socketMesh.position.set(sgn * 0.148 * S, 0.016 * S, L.headLen * 0.38);
        headPivot.add(socketMesh);
        socketGeo.dispose();

        const eyeGeo = makeSmoothBlob(L.rEye, { wSeg: 12, hSeg: 10, scaleX: 0.78, scaleY: 0.95, scaleZ: 1.04 });
        const eyeMesh = makeMesh(`compound_eye_${side}`, eyeGeo, matEye);
        eyeMesh.position.set(sgn * 0.162 * S, 0.016 * S, L.headLen * 0.40);
        headPivot.add(eyeMesh);
        eyeGeo.dispose();

        const glintGeo = makeSmoothBlob(L.rEye * 0.30, { wSeg: 8, hSeg: 6 });
        const glintMesh = makeMesh(`eye_glint_${side}`, glintGeo, matGlow);
        glintMesh.position.set(sgn * (0.162 * S + L.rEye * 0.56), 0.028 * S, L.headLen * 0.40 + L.rEye * 0.44);
        headPivot.add(glintMesh);
        glintGeo.dispose();
    }

    // Lower labium / jaw_pivot with maxillary palps
    const jawPivot = markNamedPart(mountPivotAtLocal('jaw_pivot', headPivot, [0, -0.055 * S, L.headLen * 0.50], {
        role: 'jaw_open',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [0, 26] }
    }));
    const labiumGeo = makeRoundedBox(0.11 * S, 0.042 * S, 0.095 * S, 0.016 * S, 1, 2.3);
    const labiumMesh = makeMesh('beetle_labium', labiumGeo, matJoint);
    labiumMesh.position.set(0, -0.01 * S, 0.04 * S);
    jawPivot.add(labiumMesh);
    labiumGeo.dispose();

    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
        const palpPts = [
            [sgn * 0.045 * S, -0.01 * S, 0.04 * S],
            [sgn * 0.085 * S, -0.02 * S, 0.11 * S],
            [sgn * 0.060 * S, -0.015 * S, 0.17 * S]
        ];
        const palpGeo = makeTaperedTube(palpPts, [0.013 * S, 0.011 * S, 0.007 * S], 8, 6);
        jawPivot.add(makeMesh(`maxillary_palp_${side}`, palpGeo, matJoint));
        palpGeo.dispose();
    }

    // Iconic Giant Branching Stag Mandibles (mandible_l_pivot, mandible_r_pivot)
    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
        const mandPivot = markNamedPart(mountPivotAtLocal(`mandible_${side}_pivot`, headPivot, [
            sgn * 0.108 * S,
            -0.008 * S,
            L.headLen * 0.56
        ], {
            role: 'mandible_clamp',
            order: 'YXZ',
            axes: ['y', 'x'],
            limitsDeg: sgn > 0 ? { y: [-28, 16], x: [-12, 12] } : { y: [-16, 28], x: [-12, 12] }
        }));

        const mL = L.mandibleLen;
        const mainPts = [
            [0, 0, -0.025 * S],
            [sgn * 0.105 * S * mandibleScale, 0.024 * S, mL * 0.28],
            [sgn * 0.145 * S * mandibleScale, 0.068 * S, mL * 0.62],
            [sgn * 0.082 * S * mandibleScale, 0.112 * S, mL * 0.88],
            [sgn * 0.018 * S * mandibleScale, 0.132 * S, mL]
        ];
        const mainGeo = makeTaperedTube(mainPts, [
            0.044 * S,
            0.036 * S,
            0.030 * S,
            0.022 * S,
            0.009 * S
        ], 16, 8, { profile: 'd_trim', normalHint: [0, 1, 0] });
        mandPivot.add(markNamedPart(makeMesh(`stag_mandible_${side}`, mainGeo, matMandible)));
        mainGeo.dispose();

        // Major inner median stag tine
        const tinePts = [
            [sgn * 0.132 * S * mandibleScale, 0.058 * S, mL * 0.55],
            [sgn * 0.052 * S * mandibleScale, 0.066 * S, mL * 0.60],
            [sgn * 0.012 * S * mandibleScale, 0.062 * S, mL * 0.63]
        ];
        const tineGeo = makeTaperedTube(tinePts, [0.024 * S, 0.016 * S, 0.006 * S], 8, 6);
        mandPivot.add(makeMesh(`mandible_major_tine_${side}`, tineGeo, matMandible));
        tineGeo.dispose();

        // Secondary apical fork tine (slightly shorter on right side when armorTier >= 1 for battle-scarred asymmetry)
        const forkScale = (side === 'r' && armorTier >= 1) ? 0.72 : 1.0;
        const forkPts = [
            [sgn * 0.086 * S * mandibleScale, 0.106 * S, mL * 0.84],
            [sgn * (0.086 - 0.048 * forkScale) * S * mandibleScale, 0.072 * S, mL * (0.84 + 0.13 * forkScale)]
        ];
        const forkGeo = makeTaperedTube(forkPts, [0.019 * S, 0.007 * S], 6, 6);
        mandPivot.add(makeMesh(`mandible_fork_tine_${side}`, forkGeo, matMandible));
        forkGeo.dispose();

        // Inner serration denticles (armorTier >= 1)
        if (armorTier >= 1) {
            for (let d = 0; d < 2; d++) {
                const u = 0.34 + d * 0.36;
                const spGeo = makeSmoothBlob(0.014 * S, { wSeg: 6, hSeg: 5, scaleX: 1.4, scaleY: 0.7, scaleZ: 0.7 });
                const spMesh = makeMesh(`mandible_denticle_${side}_${d + 1}`, spGeo, matMandible);
                spMesh.position.set(sgn * (0.11 - d * 0.01) * S * mandibleScale, (0.032 + d * 0.048) * S, mL * u);
                mandPivot.add(spMesh);
                spGeo.dispose();
            }
        }

        // Riveted brass mandible battle-band (armorTier >= 3)
        if (armorTier >= 3) {
            const bandGeo = makeRoundedBox(0.078 * S, 0.068 * S, 0.045 * S, 0.014 * S, 1, 2.3);
            const bandMesh = makeMesh(`mandible_band_${side}`, bandGeo, matHardware);
            bandMesh.position.set(sgn * 0.095 * S * mandibleScale, 0.022 * S, mL * 0.25);
            bandMesh.rotation.y = sgn * 0.36;
            mandPivot.add(bandMesh);
            bandGeo.dispose();
        }
    }

    // Geniculate (Elbowed) Lamellate Antennae
    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
        const antPivot = markNamedPart(mountPivotAtLocal(`antenna_${side}_pivot`, headPivot, [
            sgn * 0.135 * S,
            -0.012 * S,
            L.headLen * 0.48
        ], {
            role: 'antenna_sway',
            order: 'YXZ',
            axes: ['x', 'y'],
            limitsDeg: { x: [-25, 25], y: [-35, 35] }
        }));
        const scapePts = [
            [0, 0, 0],
            [sgn * 0.13 * S, 0.025 * S, 0.055 * S],
            [sgn * 0.22 * S, 0.038 * S, 0.145 * S]
        ];
        const scapeGeo = makeTaperedTube(scapePts, [0.015 * S, 0.012 * S, 0.010 * S], 10, 6);
        antPivot.add(makeMesh(`antenna_scape_${side}`, scapeGeo, matJoint));
        scapeGeo.dispose();

        // 3-plate lamellate club fan at tip
        for (let k = 0; k < 3; k++) {
            const lamGeo = makeRoundedBox(0.046 * S, 0.012 * S, 0.022 * S, 0.005 * S, 1, 2.4);
            const lam = makeMesh(`antenna_lamella_${side}_${k + 1}`, lamGeo, matMandible);
            lam.position.set(sgn * (0.225 + k * 0.006) * S, 0.038 * S, (0.142 + k * 0.024) * S);
            lam.rotation.y = sgn * (-0.35 + k * 0.12);
            antPivot.add(lam);
            lamGeo.dispose();
        }
    }

    // ---- 5. Six Articulated Hexapod Legs (buildMechanicalLeg: leg_l1..3, leg_r1..3) ----
    const legConfigs = [
        { idx: 1, zCoxa: L.frontLegZ, yawL: 38, kneeX: 0.46, kneeY: 0.08, kneeZ: 0.48, footX: 0.58, footZ: 0.64, rF: 0.048, rT: 0.032 },
        { idx: 2, zCoxa: L.midLegZ, yawL: 92, kneeX: 0.56, kneeY: 0.09, kneeZ: -0.02, footX: 0.72, footZ: -0.04, rF: 0.052, rT: 0.034 },
        { idx: 3, zCoxa: L.rearLegZ, yawL: 138, kneeX: 0.52, kneeY: 0.10, kneeZ: -0.46, footX: 0.64, footZ: -0.68, rF: 0.058, rT: 0.036 }
    ];

    let frontLegLenMetric = 0;
    let rearLegLenMetric = 0;
    const footYLocal = -L.hipY + L.rFoot;

    for (const cfg of legConfigs) {
        const sCoxa = torsoSpec.evalAtZ(cfg.zCoxa);
        const coxaY = sCoxa.botY + 0.045 * S;
        for (const [side, sgn] of [['l', 1], ['r', -1]]) {
            const prefix = `leg_${side}${cfg.idx}`;
            const coxaPos = [sgn * (sCoxa.rx * 0.66), coxaY, cfg.zCoxa];
            const kneePos = [sgn * cfg.kneeX * S, cfg.kneeY * S, cfg.kneeZ * S];
            const footPos = [sgn * cfg.footX * S, footYLocal, cfg.footZ * S];

            // Coxa socket collar embedded into ventral sternum
            const collarGeo = makeSmoothBlob(0.055 * S, { wSeg: 8, hSeg: 6, scaleX: 1.1, scaleY: 0.85, scaleZ: 1.1 });
            const collarMesh = makeMesh(`coxa_collar_${side}${cfg.idx}`, collarGeo, matJoint);
            collarMesh.position.set(...coxaPos);
            bodyPivot.add(collarMesh);
            collarGeo.dispose();

            const leg = buildMechanicalLeg(prefix, bodyPivot, {
                coxaPos,
                kneePos,
                footPos,
                yawDeg: sgn * cfg.yawL,
                includeFemurPivot: true,
                includeAnklePivot: true,
                coxaAxes: ['y', 'z'],
                coxaLimitsDeg: { y: [-24, 24], z: [-18, 18] },
                femurLimitsDeg: { x: [-30, 35] },
                kneeLimitsDeg: { x: [-40, 45] },
                ankleLimitsDeg: { x: [-25, 25] }
            });

            if (cfg.idx === 1 && side === 'l') frontLegLenMetric = leg.legLength;
            if (cfg.idx === 3 && side === 'l') rearLegLenMetric = leg.legLength;

            // Sculpted femur segment
            const fEnd = leg.femurEndLocal;
            const fMid = [fEnd[0] * 0.5, fEnd[1] * 0.5 + 0.022 * S, fEnd[2] * 0.5];
            const femurGeo = makeTaperedTube([[0, 0, 0], fMid, fEnd], [cfg.rF * 0.85 * S, cfg.rF * 1.12 * S, cfg.rF * 0.72 * S], 10, 8, { profile: 'd_trim', normalHint: [0, 1, 0] });
            leg.femurHost.add(makeMesh(`femur_${side}${cfg.idx}`, femurGeo, matPronotum));
            femurGeo.dispose();

            // Chitin knee cap dome
            const kneeCapGeo = makeSmoothBlob(cfg.rF * 0.78 * S, { wSeg: 8, hSeg: 6 });
            const kneeCap = makeMesh(`knee_cap_${side}${cfg.idx}`, kneeCapGeo, armorTier >= 3 ? matHardware : matJoint);
            kneeCap.position.set(0, 0, 0);
            leg.kneePivot.add(kneeCap);
            kneeCapGeo.dispose();

            // Sculpted tibia segment + chitinous tibial spurs
            const tEnd = leg.footEndLocal;
            const tMid = [tEnd[0] * 0.5, tEnd[1] * 0.5, tEnd[2] * 0.5 + 0.018 * S];
            const tibiaGeo = makeTaperedTube([[0, 0, 0], tMid, tEnd], [cfg.rT * 1.08 * S, cfg.rT * 0.92 * S, cfg.rT * 0.62 * S], 10, 7);
            leg.kneePivot.add(makeMesh(`tibia_${side}${cfg.idx}`, tibiaGeo, matMandible));
            tibiaGeo.dispose();

            for (let sp = 0; sp < 2; sp++) {
                const uSp = 0.36 + sp * 0.28;
                const spPt = [tEnd[0] * uSp, tEnd[1] * uSp, tEnd[2] * uSp];
                const spurGeo = makeTaperedTube([spPt, [spPt[0], spPt[1] - 0.024 * S, spPt[2] + 0.036 * S]], [0.012 * S, 0.004 * S], 5, 5);
                leg.kneePivot.add(makeMesh(`tibia_spur_${side}${cfg.idx}_${sp + 1}`, spurGeo, matMandible));
                spurGeo.dispose();
            }

            // Bifurcated tarsal foot & twin curved claws planted on y = 0
            const footHost = leg.anklePivot || leg.kneePivot;
            const footOrigin = leg.anklePivot ? [0, 0, 0] : tEnd;
            const tarsusGeo = makeRoundedBox(0.056 * S, L.rFoot * 1.4, 0.088 * S, 0.015 * S, 1, 2.3);
            const tarsus = makeMesh(`tarsus_${side}${cfg.idx}`, tarsusGeo, matJoint);
            tarsus.position.set(footOrigin[0], footOrigin[1] - L.rFoot * 0.32, footOrigin[2] + 0.024 * S);
            footHost.add(tarsus);
            tarsusGeo.dispose();

            for (const cSgn of [-1, 1]) {
                const clawPts = [
                    [footOrigin[0] + cSgn * 0.018 * S, footOrigin[1] - L.rFoot * 0.25, footOrigin[2] + 0.045 * S],
                    [footOrigin[0] + cSgn * 0.032 * S, footOrigin[1] - L.rFoot * 0.65, footOrigin[2] + 0.092 * S]
                ];
                const clawGeo = makeTaperedTube(clawPts, [0.010 * S, 0.003 * S], 5, 5);
                footHost.add(makeMesh(`claw_${side}${cfg.idx}_${cSgn > 0 ? 'a' : 'b'}`, clawGeo, matPronotum));
                clawGeo.dispose();
            }
        }
    }

    // ---- 6. Armor Tiers, Asymmetric Amber-Sap Flank Vial & Royal Saddle Rig ----
    if (armorTier >= 2) {
        // Asymmetric Expedition Amber-Sap Vial & Rope Harness slung on Left Flank
        const fVial = torsoSpec.evalSurfaceFrameAt(-0.14 * S, Math.PI * 0.44, 0.042 * S);
        const vialGroup = makeGroup('flank_amber_vial_l');
        vialGroup.position.set(...fVial.pos);
        vialGroup.rotation.set(0.18, 0.14, -0.52);

        const vialGeo = makeLatheProfile([
            [0, -0.085 * S],
            [0.034 * S, -0.080 * S],
            [0.044 * S, -0.020 * S],
            [0.040 * S, 0.045 * S],
            [0.022 * S, 0.070 * S],
            [0.026 * S, 0.095 * S],
            [0, 0.098 * S]
        ], 12);
        vialGroup.add(makeMesh('amber_vial_core', vialGeo, matGlow));
        vialGeo.dispose();

        for (const yBand of [-0.045 * S, 0.040 * S]) {
            const capGeo = makeRoundedBox(0.092 * S, 0.022 * S, 0.092 * S, 0.008 * S, 1, 2.5);
            const cap = makeMesh(yBand < 0 ? 'amber_vial_ring_bot' : 'amber_vial_ring_top', capGeo, matHardware);
            cap.position.set(0, yBand, 0);
            vialGroup.add(cap);
            capGeo.dispose();
        }
        bodyPivot.add(vialGroup);

        // Rope tether anchoring the amber vial into the pronotum-flank crease
        const anchorPt = torsoSpec.evalSurfaceAt(0.08 * S, Math.PI * 0.36, 0.004 * S);
        makeStrutBetween('amber_vial_tether', anchorPt, fVial.pos, 0.011 * S, matRope, { embed: 0.018 * S, parent: bodyPivot });
    }

    if (armorTier >= 3) {
        // Conformed dorsal war-saddle pad over anterior thorax/pronotum (seat clearance respected!)
        const padGeo = makeConformedSaddlePad(torsoSpec, L.saddleZ - 0.14 * S, L.saddleZ + 0.14 * S, {
            thickness: 0.022 * S,
            clearance: 0.008 * S,
            spanAngleDeg: 72
        });
        bodyPivot.add(markNamedPart(makeMesh('beetle_war_saddle', padGeo, matRope)));

        // Rear cantle brass arch behind rider seat (z = L.saddleZ - 0.15 * S, clear of |z - saddleZ| <= 0.14 * S)
        const cantlePts = [
            [-0.16 * S, sFront.topY + 0.01 * S, L.saddleZ - 0.155 * S],
            [-0.10 * S, sFront.topY + 0.095 * S, L.saddleZ - 0.17 * S],
            [0, sFront.topY + 0.118 * S, L.saddleZ - 0.175 * S],
            [0.10 * S, sFront.topY + 0.095 * S, L.saddleZ - 0.17 * S],
            [0.16 * S, sFront.topY + 0.01 * S, L.saddleZ - 0.155 * S]
        ];
        const cantleGeo = makeTaperedTube(cantlePts, [0.018 * S, 0.022 * S, 0.026 * S, 0.022 * S, 0.018 * S], 12, 8);
        bodyPivot.add(makeMesh('war_saddle_cantle', cantleGeo, matHardware));
        cantleGeo.dispose();

        // Lateral pronotum barding studs (subtle micro-tilt variation)
        for (const [side, sgn] of [['l', 1], ['r', -1]]) {
            const studGeo = makeSmoothBlob(0.024 * S, { wSeg: 8, hSeg: 6, scaleX: 0.7, scaleY: 1.2, scaleZ: 1.2 });
            const stud = makeMesh(`pronotum_boss_${side}`, studGeo, matHardware);
            stud.position.set(sgn * 0.36 * S, sFront.cy + 0.062 * S, L.pronotumZ0 + 0.18 * S);
            stud.rotation.z = sgn * (0.22 + (rand() - 0.5) * 0.04);
            bodyPivot.add(stud);
            studGeo.dispose();
        }
    }

    // ---- 7. Standard Hardware Sockets & Analytical Colliders ----
    const seatPt = [0, sFront.topY + (armorTier >= 3 ? 0.048 : 0.028) * S, L.saddleZ];
    addSocket('rider_seat', bodyPivot, seatPt, [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('head_top', headPivot, [0, 0.125 * S, L.headLen * 0.30], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', jawPivot, [0, -0.01 * S, 0.16 * S], [0, 0, 0], { accepts: ['vfx_breath'] });
    addSocket('saddlebag_l', bodyPivot, [sMid.rx + 0.04 * S, sMid.cy + 0.02 * S, -0.10 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(abdomenMesh, { name: 'col_beetle_body', type: 'capsule', parentNode: bodyPivot, axis: 'z', layer: 'creature' });
    addAutoCollider(headMesh, { name: 'col_beetle_head', type: 'box', parentNode: headPivot, layer: 'creature' });
    addAutoCollider(animGroup, { name: 'col_beetle_bounds', type: 'box', parentNode: animGroup, layer: 'creature' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number(Math.max(0.18 * S, (frontLegLenMetric + rearLegLenMetric) * 0.5).toFixed(4)),
            frontLegLength: Number(Math.max(0.18 * S, frontLegLenMetric).toFixed(4)),
            rearLegLength: Number(Math.max(0.18 * S, rearLegLenMetric).toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            axleSpan: Number((L.frontLegZ - L.rearLegZ).toFixed(4)),
            stridePhaseCount: 6
        }
    });
}