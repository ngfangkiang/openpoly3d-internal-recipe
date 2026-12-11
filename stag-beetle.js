// Asset: stag_beetle | Pack: insects_micro | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi giant stag beetle (Lucanus) with articulated hexapod legs, curved antler mandibles, and flareable elytra + hindwings.
// Rig: quadruped_creature (multiped leg_l1..3 / leg_r1..3 via buildMechanicalLeg, hinged elytra_l/r_pivot, mandible_l/r_pivot, antenna_l/r_pivot).

export const meta = {
    id: 'stag_beetle',
    name: 'Stag Beetle',
    pack: 'insects_micro',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'floor',
        clearanceRadius: 0.44,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['multiped_walk', 'mandible_clamp', 'elytra_flare'],
    sceneTags: ['stag_beetle', 'beetle', 'insect', 'lucanus', 'arthropod', 'forest', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'mahogany_lucanus',
            options: ['mahogany_lucanus', 'obsidian_hercules', 'emerald_jewel']
        },
        accentColor: {
            type: 'color',
            group: 'style',
            default: ''
        },
        mandibleScale: {
            type: 'number',
            group: 'proportion',
            default: 1.0,
            min: 0.65,
            max: 1.35,
            step: 0.05
        },
        elytraSpread: {
            type: 'number',
            group: 'structure',
            default: 0.0,
            min: 0.0,
            max: 1.0,
            step: 0.1
        },
        hasForestCharm: {
            type: 'boolean',
            group: 'structure',
            default: true
        },
        nightMode: {
            type: 'boolean',
            group: 'state',
            default: false
        },
        scale: {
            type: 'number',
            group: 'proportion',
            default: 1.0,
            min: 0.8,
            max: 1.25,
            step: 0.05
        }
    },
    presets: {
        default_hero: {
            label: 'Forest Stag',
            values: {
                colorway: 'mahogany_lucanus',
                accentColor: '',
                mandibleScale: 1.0,
                elytraSpread: 0.0,
                hasForestCharm: true,
                nightMode: false,
                scale: 1.0
            }
        },
        compact_min: {
            label: 'Young Beetle',
            values: {
                colorway: 'mahogany_lucanus',
                accentColor: '',
                mandibleScale: 0.7,
                elytraSpread: 0.0,
                hasForestCharm: false,
                nightMode: false,
                scale: 0.8
            }
        },
        grand_max: {
            label: 'Emperor Stag',
            values: {
                colorway: 'obsidian_hercules',
                accentColor: '#FF9E2C',
                mandibleScale: 1.35,
                elytraSpread: 0.8,
                hasForestCharm: true,
                nightMode: false,
                scale: 1.25
            }
        },
        night_or_state: {
            label: 'Lantern Stag',
            values: {
                colorway: 'emerald_jewel',
                accentColor: '#00E5FF',
                mandibleScale: 1.1,
                elytraSpread: 0.5,
                hasForestCharm: true,
                nightMode: true,
                scale: 1.05
            }
        },
        alt_silhouette: {
            label: 'Flight Ready',
            values: {
                colorway: 'emerald_jewel',
                accentColor: '#FF9E2C',
                mandibleScale: 0.9,
                elytraSpread: 1.0,
                hasForestCharm: false,
                nightMode: false,
                scale: 1.0
            }
        }
    },
    relatedAssets: ['rhinoceros_beetle', 'mossy_oak_stump', 'glowing_firefly_lantern', 'forest_acorn_cache'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeStrutBetween, createCreatureTorsoSpec, makeCreatureHeadLoft,
        makeLoftSurface, makeTaperedTube, makeBeveledExtrude, makeCurvedPatch,
        makeSmoothBlob, makeRoundedBox, makeLatheProfile, makeCanvasDecal,
        mountSurfaceDecal, buildMechanicalLeg, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['mahogany_lucanus', 'obsidian_hercules', 'emerald_jewel'], 'mahogany_lucanus');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const mandibleScale = clamp(options.mandibleScale, 0.65, 1.35, 1.0);
    const elytraSpread = clamp(options.elytraSpread, 0.0, 1.0, 0.0);
    const hasForestCharm = options.hasForestCharm !== undefined ? Boolean(options.hasForestCharm) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, mandibleScale, elytraSpread, hasForestCharm, nightMode, scale: S });

    const PALETTES = {
        mahogany_lucanus: {
            carapace: '#6B241C',
            pronotum: '#3A1714',
            ventral: '#B87B4B',
            mandible: '#4C1B17',
            wing: '#E8B85A',
            moss: '#4D8B3F',
            brass: '#D4A24C',
            glow: '#FF9E2C'
        },
        obsidian_hercules: {
            carapace: '#2B313D',
            pronotum: '#1C2029',
            ventral: '#8C6E4E',
            mandible: '#3B3632',
            wing: '#D9A74A',
            moss: '#3E7A48',
            brass: '#D8A84E',
            glow: '#FF9E2C'
        },
        emerald_jewel: {
            carapace: '#1E6E4F',
            pronotum: '#144736',
            ventral: '#9B8752',
            mandible: '#284C3F',
            wing: '#E6C86E',
            moss: '#56A846',
            brass: '#DFB354',
            glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.mahogany_lucanus;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        mandibleScale,
        elytraSpread,
        bodyY: 0.125 * S,
        abdomenLen: 0.30 * S,
        halfL: 0.15 * S,
        abdomenRx: 0.118 * S,
        abdomenRy: 0.072 * S,
        pronotumLen: 0.125 * S,
        pronotumW: 0.195 * S,
        pronotumH: 0.095 * S,
        pronotumZ: 0.148 * S,
        pronotumY: 0.012 * S,
        headLen: 0.105 * S,
        headW: 0.145 * S,
        headH: 0.078 * S,
        headZ: 0.212 * S,
        headY: 0.008 * S,
        mandibleLen: 0.215 * S * mandibleScale,
        legFrontZ: 0.155 * S,
        legMidZ: 0.045 * S,
        legRearZ: -0.068 * S,
        tarsusH: 0.014 * S
    });

    const matCarapace = makeMat('mat_beetle_carapace', 'primary_surface', {
        color: pal.carapace,
        roughness: 0.22,
        metalness: 0.14,
        hdrClearcoat: 0.85,
        hdrClearcoatRoughness: 0.14,
        microKind: 'scales',
        aoShadowTint: 'plum_vinyl',
        airbrushGradient: 0.08
    });
    const matPronotum = makeMat('mat_beetle_pronotum', 'secondary_trim', {
        color: pal.pronotum,
        roughness: 0.34,
        metalness: 0.12,
        hdrClearcoat: 0.55,
        hdrClearcoatRoughness: 0.24,
        microKind: 'hide_wrinkle',
        aoShadowTint: 'plum_vinyl'
    });
    const matVentral = makeMat('mat_beetle_ventral', 'organic_skin', {
        color: pal.ventral,
        roughness: 0.56,
        metalness: 0.04,
        aoShadowTint: 'warm_peach',
        airbrushGradient: 0.08
    });
    const matMandible = makeMat('mat_beetle_mandible', 'metal_hardware', {
        color: pal.mandible,
        roughness: 0.28,
        metalness: 0.36,
        hdrMetalness: 0.58,
        microKind: 'horn_bone'
    });
    const matEye = makeMat('mat_beetle_eye', 'glass_clear', {
        color: '#181C24',
        roughness: 0.08,
        metalness: 0.16
    });
    const matCatchlight = makeMat('mat_beetle_catchlight', 'emissive_core', {
        color: '#FFFFFF',
        roughness: 0.08,
        emissive: '#FFFFFF',
        emissiveIntensity: 0.65
    });
    const matWing = makeMat('mat_beetle_wing', 'glass_clear', {
        color: pal.wing,
        roughness: 0.18,
        metalness: 0.08,
        transparent: true,
        opacity: 0.58,
        depthWrite: false,
        side: THREE.DoubleSide
    });
    const matMoss = makeMat('mat_beetle_moss', 'cloth_accent', {
        color: pal.moss,
        roughness: 0.86,
        metalness: 0.02,
        microKind: 'bark'
    });
    const matBrass = makeMat('mat_beetle_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.84
    });
    const matGlow = makeMat('mat_beetle_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.16,
        metalness: 0.10,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.14,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.14,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_beetle_crest_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.strokeStyle = 'rgba(232, 190, 96, 0.85)';
        ctx.lineWidth = w * 0.032;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.34, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = 'rgba(232, 190, 96, 0.65)';
        ctx.beginPath();
        ctx.moveTo(cx, cy - h * 0.24);
        ctx.lineTo(cx + w * 0.12, cy);
        ctx.lineTo(cx, cy + h * 0.24);
        ctx.lineTo(cx - w * 0.12, cy);
        ctx.closePath();
        ctx.fill();

        for (const sgn of [-1, 1]) {
            ctx.beginPath();
            ctx.arc(cx + sgn * w * 0.20, cy, w * 0.045, 0, Math.PI * 2);
            ctx.fill();
        }
    }, { size: 256, clipCircle: true, roughness: 0.28, metalness: 0.35, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.mahogany_lucanus;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_beetle_carapace) matByName.mat_beetle_carapace.color.set(p.carapace);
        if (matByName.mat_beetle_pronotum) matByName.mat_beetle_pronotum.color.set(p.pronotum);
        if (matByName.mat_beetle_ventral) matByName.mat_beetle_ventral.color.set(p.ventral);
        if (matByName.mat_beetle_mandible) matByName.mat_beetle_mandible.color.set(p.mandible);
        if (matByName.mat_beetle_wing) matByName.mat_beetle_wing.color.set(p.wing);
        if (matByName.mat_beetle_moss) matByName.mat_beetle_moss.color.set(p.moss);
        if (matByName.mat_beetle_brass) matByName.mat_beetle_brass.color.set(p.brass);
        if (matByName.mat_beetle_glow) {
            matByName.mat_beetle_glow.color.set(g);
            setDayEmissive(matByName.mat_beetle_glow, g, 0.14);
            setNightEmissive(matByName.mat_beetle_glow, g, 1.55);
        }
    });

    const bodyPivot = markNamedPart(mountPivotAtLocal('body_pivot', animGroup, [0, L.bodyY, 0], {
        role: 'creature_root',
        kind: 'rigid_pivot',
        order: 'YXZ',
        axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-16, 16], y: [-28, 28], z: [-14, 14] }
    }));

    // 1. Primary Abdomen Core & Ventral Sternites
    const torsoSpec = createCreatureTorsoSpec(L.abdomenLen, L.abdomenRx, L.abdomenRy, 0.94, 0.82, 0.016 * S, {
        dorsalRidge: 0.008 * S,
        sternalKeel: 0,
        bellyFlat: 0.24
    });
    const abdomenGeo = torsoSpec.makeTorsoGeo({ tubularSeg: lodSeg(14, 10), radialSeg: lodSeg(12, 8) });
    const abdomenMesh = markNamedPart(makeMesh('beetle_abdomen', abdomenGeo, matVentral));
    bodyPivot.add(abdomenMesh);
    abdomenGeo.dispose();

    const sFront = torsoSpec.evalAtZ(L.halfL * 0.72);
    const sMid = torsoSpec.evalAtZ(0);
    const sRear = torsoSpec.evalAtZ(-L.halfL * 0.72);

    // Sculpted ventral sternite plates for crisp underside & back-3/4 detail
    for (let i = 0; i < 4; i++) {
        const zSeg = (-0.65 + i * 0.42) * L.halfL;
        const sl = torsoSpec.evalAtZ(zSeg);
        const plateGeo = makeCurvedPatch(sl.rx * 1.48, 0.044 * S, 0.009 * S, 1 / (sl.rx * 1.06), 0, { segX: 6, segY: 3, oval: 0.78 });
        const plate = makeMesh(`beetle_sternite_${i + 1}`, plateGeo, matPronotum);
        plate.rotation.x = Math.PI * 0.5;
        plate.position.set(0, sl.botY + 0.004 * S, zSeg);
        bodyPivot.add(plate);
        plateGeo.dispose();
    }

    // Rear pygidium armored tail-tip cap
    const pygGeo = makeSmoothBlob(0.046 * S, { wSeg: 10, hSeg: 8, amp: 0.02, scaleX: 1.35, scaleY: 0.78, scaleZ: 0.95 });
    const pygMesh = makeMesh('beetle_pygidium', pygGeo, matPronotum);
    pygMesh.position.set(0, sRear.cy - 0.004 * S, -L.halfL * 0.92);
    bodyPivot.add(pygMesh);
    pygGeo.dispose();

    // Dorsal tergite bands visible when elytra flare open
    for (let i = 0; i < 3; i++) {
        const zT = (-0.52 + i * 0.44) * L.halfL;
        const sl = torsoSpec.evalAtZ(zT);
        const tergGeo = makeCurvedPatch(sl.rx * 1.42, 0.048 * S, 0.007 * S, -1 / (sl.rx * 1.08), 0, { segX: 6, segY: 2, oval: 0.7 });
        const terg = makeMesh(`beetle_tergite_${i + 1}`, tergGeo, matPronotum);
        terg.rotation.x = -Math.PI * 0.5;
        terg.position.set(0, sl.topY - 0.004 * S, zT);
        bodyPivot.add(terg);
        tergGeo.dispose();
    }

    // 2. Broad Armored Pronotum Shield & Scutellum
    const pronotumGeo = makeRoundedBox(L.pronotumW, L.pronotumH, L.pronotumLen, 0.032 * S, {
        segments: 3,
        smoothness: 2.35,
        taper: 0.92,
        taperAnchor: 'bottom'
    });
    const pronotumMesh = markNamedPart(makeMesh('beetle_pronotum', pronotumGeo, matPronotum));
    pronotumMesh.position.set(0, L.pronotumY + 0.014 * S, L.pronotumZ);
    bodyPivot.add(pronotumMesh);
    pronotumGeo.dispose();

    // Flared chitin rim framing the pronotum shoulders
    const rimPts = [];
    for (let i = 0; i <= 14; i++) {
        const a = -Math.PI * 0.85 + (i / 14) * Math.PI * 1.7;
        rimPts.push([
            Math.sin(a) * L.pronotumW * 0.51,
            L.pronotumY - 0.006 * S + Math.cos(a) * 0.008 * S,
            L.pronotumZ + Math.cos(a) * L.pronotumLen * 0.47
        ]);
    }
    const rimGeo = makeTaperedTube(rimPts, 0.011 * S, 18, 8, { profile: 'd_trim', normalHint: [0, 1, 0] });
    bodyPivot.add(makeMesh('beetle_pronotum_rim', rimGeo, matCarapace));
    rimGeo.dispose();

    // Subtle embossed golden crest decal on pronotum top
    mountSurfaceDecal('beetle_pronotum_crest', pronotumMesh, matCrestDecal, [0.068 * S, 0.068 * S], {
        face: '+y',
        shape: 'circle',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto',
        parent: bodyPivot
    });

    // Classic triangular scutellum shield between pronotum and elytra
    const scutGeo = makeBeveledExtrude([
        [-0.026 * S, 0.022 * S],
        [0.026 * S, 0.022 * S],
        [0, -0.028 * S]
    ], 0.016 * S, 0.005 * S, { axis: 'y', cornerRadius: 0.005 * S });
    const scutMesh = makeMesh('beetle_scutellum', scutGeo, matPronotum);
    scutMesh.position.set(0, sFront.topY + 0.008 * S, L.halfL * 0.62);
    bodyPivot.add(scutMesh);
    scutGeo.dispose();

    // 3. Articulated Hinged Elytra (Wing Covers) + Unfolded Hindwings
    const elytraPivotY = sFront.topY + 0.006 * S;
    const elytraPivotZ = L.halfL * 0.64;
    const elytraLen = L.abdomenLen * 0.92;
    const elytraW = L.abdomenRx * 1.06;

    const wingGeo = makeBeveledExtrude([
        [0, 0],
        [0.065 * S, -0.03 * S],
        [0.185 * S, -0.105 * S],
        [0.245 * S, -0.195 * S],
        [0.195 * S, -0.255 * S],
        [0.085 * S, -0.225 * S],
        [0.018 * S, -0.115 * S]
    ], 0.003 * S, 0.001 * S, { axis: 'y', cornerRadius: 0.018 * S });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const elytraPivot = markNamedPart(mountPivotAtLocal(`elytra_${side}_pivot`, bodyPivot, [sgn * 0.014 * S, elytraPivotY, elytraPivotZ], {
            role: 'wing_cover',
            kind: 'rigid_pivot',
            order: 'YXZ',
            axes: ['x', 'y', 'z'],
            limitsDeg: {
                x: [-52, 0],
                y: side === 'l' ? [0, 38] : [-38, 0],
                z: side === 'l' ? [0, 28] : [-28, 0]
            }
        }));

        const pitchRad = -elytraSpread * 0.78;
        const yawRad = sgn * elytraSpread * 0.56;
        const rollRad = sgn * elytraSpread * 0.42;
        const elytraOff = makeOffsetGroup(elytraPivot, `elytra_${side}_off`, {
            rot: [pitchRad, yawRad, rollRad],
            pos: [0, 0, 0]
        });

        // Sculpted domed half-shell elytron via lofted D-profile along -Z
        const ePath = [
            [sgn * 0.006 * S, 0.004 * S, 0.0],
            [sgn * elytraW * 0.48, 0.016 * S, -elytraLen * 0.28],
            [sgn * elytraW * 0.50, 0.008 * S, -elytraLen * 0.65],
            [sgn * elytraW * 0.26, -0.022 * S, -elytraLen * 0.94],
            [sgn * 0.010 * S, -0.044 * S, -elytraLen * 1.04]
        ];
        const eStations = [
            { t: 0.0, profile: 'd_trim', scaleX: 0.020 * S, scaleY: elytraW * 0.50 },
            { t: 0.28, profile: 'd_trim', scaleX: 0.036 * S, scaleY: elytraW * 0.62 },
            { t: 0.65, profile: 'd_trim', scaleX: 0.034 * S, scaleY: elytraW * 0.58 },
            { t: 0.92, profile: 'd_trim', scaleX: 0.022 * S, scaleY: elytraW * 0.34 },
            { t: 1.0, profile: 'd_trim', scaleX: 0.009 * S, scaleY: 0.016 * S }
        ];
        const eGeo = makeLoftSurface(ePath, eStations, {
            tubularSeg: lodSeg(14, 10),
            radialSeg: lodSeg(10, 8),
            normalHint: [0, 1, 0],
            binormalHint: [1, 0, 0]
        });
        elytraOff.add(makeMesh(`beetle_elytron_${side}`, eGeo, matCarapace));
        eGeo.dispose();

        // Crisp raised suture bead along the inner dorsal edge
        const suturePts = [
            [sgn * 0.004 * S, 0.016 * S, -0.012 * S],
            [sgn * 0.005 * S, 0.036 * S, -elytraLen * 0.32],
            [sgn * 0.005 * S, 0.028 * S, -elytraLen * 0.68],
            [sgn * 0.006 * S, -0.014 * S, -elytraLen * 0.96]
        ];
        const sutureGeo = makeTaperedTube(suturePts, [0.006 * S, 0.008 * S, 0.007 * S, 0.004 * S], 12, 6);
        elytraOff.add(makeMesh(`beetle_suture_${side}`, sutureGeo, matPronotum));
        sutureGeo.dispose();

        // Localized bioluminescent dorsal seam pip (accent <= 10%)
        const pipGeo = makeSmoothBlob(0.011 * S, { wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 0.85, scaleY: 0.55, scaleZ: 1.8 });
        const pip = makeMesh(`beetle_elytra_pip_${side}`, pipGeo, matGlow, false);
        pip.position.set(sgn * elytraW * 0.44, 0.036 * S, -elytraLen * 0.45);
        elytraOff.add(pip);
        pipGeo.dispose();

        // Unfolded translucent golden hindwing when elytra are spread open
        if (elytraSpread > 0.15) {
            const wingHost = makeGroup(`hindwing_${side}_host`);
            wingHost.position.set(sgn * 0.022 * S, elytraPivotY - 0.014 * S, elytraPivotZ - 0.018 * S);
            wingHost.rotation.set(0.14 * elytraSpread, -sgn * (0.25 + 0.35 * elytraSpread), sgn * 0.18 * elytraSpread);
            const wingMesh = makeMesh(`beetle_hindwing_${side}`, wingGeo, matWing, false);
            wingMesh.receiveShadow = false;
            if (sgn < 0) wingMesh.rotation.y = Math.PI;
            wingMesh.scale.set(0.65 + 0.35 * elytraSpread, 1, 0.65 + 0.35 * elytraSpread);
            wingHost.add(wingMesh);

            const veinA = makeStrutBetween(`beetle_wing_vein_${side}1`, [0, 0.002 * S, 0], [sgn * 0.18 * S * elytraSpread, 0.003 * S, -0.14 * S * elytraSpread], [0.004 * S, 0.002 * S], matPronotum, { radialSeg: 6, shadow: false, parent: wingHost });
            const veinB = makeStrutBetween(`beetle_wing_vein_${side}2`, [0, 0.002 * S, 0], [sgn * 0.12 * S * elytraSpread, 0.002 * S, -0.19 * S * elytraSpread], [0.0035 * S, 0.0018 * S], matPronotum, { radialSeg: 6, shadow: false, parent: wingHost });
            veinA.receiveShadow = false;
            veinB.receiveShadow = false;
            bodyPivot.add(wingHost);
        }
    }
    wingGeo.dispose();

    // 4. Armored Head Capsule, Glossy Compound Eyes, Mandibles & Antennae
    const headPivot = markNamedPart(mountPivotAtLocal('head_pivot', bodyPivot, [0, L.headY, L.headZ], {
        role: 'head_look',
        kind: 'rigid_pivot',
        order: 'YXZ',
        axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 22], y: [-28, 28], z: [-15, 15] }
    }));

    const headGeo = makeCreatureHeadLoft({
        headProfile: 'arthropod_insect',
        headLen: L.headLen,
        craniumW: L.headW,
        craniumH: L.headH,
        snoutW: L.headW * 0.78,
        snoutH: L.headH * 0.64,
        browRidge: 0.010 * S,
        cheekboneFlare: 0.012 * S
    });
    const headMesh = markNamedPart(makeMesh('beetle_head', headGeo, matPronotum));
    headPivot.add(headMesh);
    headGeo.dispose();

    // Sculpted clypeus brow plate on front of head
    const browGeo = makeRoundedBox(L.headW * 0.62, 0.022 * S, 0.036 * S, 0.008 * S, 2, 2.2);
    const browMesh = makeMesh('beetle_clypeus', browGeo, matCarapace);
    browMesh.position.set(0, 0.016 * S, L.headLen * 0.56);
    browMesh.rotation.x = 0.22;
    headPivot.add(browMesh);
    browGeo.dispose();

    // Glossy lateral compound eyes + chitin orbital rims + catchlights
    const rEye = 0.020 * S;
    const eyeGeo = new THREE.SphereGeometry(rEye, 12, 10);
    eyeGeo.scale(0.75, 0.95, 1.05);
    const eyeRimGeo = new THREE.TorusGeometry(rEye * 0.96, 0.0045 * S, 6, 12);
    const clGeo = new THREE.SphereGeometry(rEye * 0.26, 8, 6);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const eyeM = makeMesh(`beetle_eye_${side}`, eyeGeo, matEye, false);
        eyeM.userData.aoOccluder = false;
        eyeM.userData.aoReceiver = false;
        eyeM.position.set(sgn * (L.headW * 0.45), 0.008 * S, L.headLen * 0.34);
        const cl = makeMesh(`beetle_eye_cl_${side}`, clGeo, matCatchlight, false);
        cl.position.set(sgn * rEye * 0.42, rEye * 0.30, rEye * 0.48);
        eyeM.add(cl);
        headPivot.add(eyeM);

        const rim = makeMesh(`beetle_eye_rim_${side}`, eyeRimGeo, matCarapace);
        rim.position.set(sgn * (L.headW * 0.43), 0.008 * S, L.headLen * 0.34);
        rim.rotation.y = sgn * Math.PI * 0.5;
        headPivot.add(rim);
    }
    eyeGeo.dispose();
    eyeRimGeo.dispose();
    clGeo.dispose();

    // Articulated Iconic Stag Antler Mandibles
    const toothGeo = makeLatheProfile([
        [0, 0],
        [0.011 * S * mandibleScale, 0.004 * S],
        [0.007 * S * mandibleScale, 0.016 * S],
        [0, 0.026 * S * mandibleScale]
    ], 8);
    const palpGeo = makeSmoothBlob(0.008 * S, { wSeg: 6, hSeg: 6, amp: 0.02, scaleX: 0.85, scaleY: 0.85, scaleZ: 1.8 });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const mPivot = markNamedPart(mountPivotAtLocal(`mandible_${side}_pivot`, headPivot, [sgn * L.headW * 0.28, -0.002 * S, L.headLen * 0.62], {
            role: 'mandible_clamp',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: side === 'l' ? [-26, 12] : [-12, 26] }
        }));

        const mLen = L.mandibleLen;
        const mPts = [
            [0, 0, -0.014 * S],
            [sgn * 0.036 * mLen, 0.010 * mLen, 0.28 * mLen],
            [sgn * 0.054 * mLen, 0.024 * mLen, 0.62 * mLen],
            [sgn * 0.012 * mLen, 0.034 * mLen, 0.90 * mLen],
            [-sgn * 0.048 * mLen, 0.036 * mLen, 1.00 * mLen]
        ];
        const mRadii = [
            0.022 * S * mandibleScale,
            0.018 * S * mandibleScale,
            0.015 * S * mandibleScale,
            0.012 * S * mandibleScale,
            0.006 * S * mandibleScale
        ];
        const mGeo = makeTaperedTube(mPts, mRadii, lodSeg(14, 10), 8, { profile: 'd_trim', normalHint: [0, 1, 0] });
        mPivot.add(makeMesh(`beetle_mandible_${side}`, mGeo, matMandible));
        mGeo.dispose();

        // Forked upper stag antler tine near the tip
        const forkPts = [
            [sgn * 0.016 * mLen, 0.032 * mLen, 0.84 * mLen],
            [sgn * 0.002 * mLen, 0.056 * mLen, 0.96 * mLen],
            [-sgn * 0.026 * mLen, 0.068 * mLen, 1.02 * mLen]
        ];
        const forkGeo = makeTaperedTube(forkPts, [0.010 * S * mandibleScale, 0.008 * S * mandibleScale, 0.004 * S * mandibleScale], 8, 6);
        mPivot.add(makeMesh(`beetle_mandible_fork_${side}`, forkGeo, matMandible));
        forkGeo.dispose();

        // 2 chunky inner serrated clamping teeth
        const toothA = makeMesh(`beetle_mandible_tooth_${side}1`, toothGeo, matMandible);
        toothA.position.set(sgn * 0.044 * mLen, 0.018 * mLen, 0.48 * mLen);
        toothA.rotation.z = sgn * Math.PI * 0.48;
        toothA.rotation.x = 0.25;
        mPivot.add(toothA);

        const toothB = makeMesh(`beetle_mandible_tooth_${side}2`, toothGeo, matMandible);
        toothB.scale.setScalar(0.78);
        toothB.position.set(sgn * 0.034 * mLen, 0.027 * mLen, 0.72 * mLen);
        toothB.rotation.z = sgn * Math.PI * 0.52;
        toothB.rotation.x = 0.20;
        mPivot.add(toothB);

        // Elbowed (geniculate) stag beetle antennae with 3-lamella comb club
        const antPivot = mountPivotAtLocal(`antenna_${side}_pivot`, headPivot, [sgn * L.headW * 0.36, -0.004 * S, L.headLen * 0.56], {
            role: 'antenna_twitch',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['x', 'y'],
            limitsDeg: { x: [-22, 22], y: [-28, 28] }
        });
        const antPts = [
            [0, 0, -0.006 * S],
            [sgn * 0.048 * S, 0.006 * S, 0.028 * S],
            [sgn * 0.064 * S, 0.018 * S, 0.072 * S],
            [sgn * 0.056 * S, 0.024 * S, 0.104 * S]
        ];
        const antGeo = makeTaperedTube(antPts, [0.0055 * S, 0.0045 * S, 0.0042 * S, 0.005 * S], 10, 6);
        antPivot.add(makeMesh(`beetle_antenna_${side}`, antGeo, matPronotum));
        antGeo.dispose();

        // 3 comb lamellae at antenna tip + bioluminescent sensory tip
        const lamGeo = makeRoundedBox(0.018 * S, 0.006 * S, 0.008 * S, 0.002 * S, 1, 2.0);
        for (let k = 0; k < 3; k++) {
            const lam = makeMesh(`beetle_ant_club_${side}${k + 1}`, lamGeo, matMandible);
            lam.position.set(sgn * (0.050 - k * 0.003) * S, (0.020 + k * 0.002) * S, (0.088 + k * 0.009) * S);
            lam.rotation.y = -sgn * 0.35;
            antPivot.add(lam);
        }
        lamGeo.dispose();

        const tipGlow = makeMesh(`beetle_ant_glow_${side}`, new THREE.SphereGeometry(0.0065 * S, 6, 6), matGlow, false);
        tipGlow.position.set(sgn * 0.055 * S, 0.025 * S, 0.108 * S);
        antPivot.add(tipGlow);

        // Maxillary palps under the clypeus
        const palp = makeMesh(`beetle_palp_${side}`, palpGeo, matVentral);
        palp.position.set(sgn * 0.022 * S, -0.016 * S, L.headLen * 0.68);
        headPivot.add(palp);
    }
    toothGeo.dispose();
    palpGeo.dispose();

    // 5. Six Articulated Hexapod Legs (leg_l1..3, leg_r1..3 via buildMechanicalLeg)
    const legSpecs = [
        { idx: 1, zCoxa: L.legFrontZ, xCoxa: 0.072 * S, yCoxa: -0.016 * S, reachKnee: 0.118 * S, yKnee: 0.036 * S, reachFoot: 0.195 * S, yawAbs: 36 },
        { idx: 2, zCoxa: L.legMidZ,   xCoxa: 0.086 * S, yCoxa: -0.020 * S, reachKnee: 0.132 * S, yKnee: 0.032 * S, reachFoot: 0.215 * S, yawAbs: 88 },
        { idx: 3, zCoxa: L.legRearZ,  xCoxa: 0.080 * S, yCoxa: -0.018 * S, reachKnee: 0.138 * S, yKnee: 0.034 * S, reachFoot: 0.225 * S, yawAbs: 134 }
    ];

    const rCoxa = 0.019 * S;
    const rKnee = 0.014 * S;
    const coxaGeo = new THREE.SphereGeometry(rCoxa, 8, 6);
    const kneeGeo = new THREE.SphereGeometry(rKnee, 8, 6);
    const spurGeo = makeLatheProfile([[0, 0], [0.006 * S, 0.003 * S], [0, 0.018 * S]], 6);
    const tarsusGeo = makeRoundedBox(0.034 * S, 0.018 * S, 0.028 * S, 0.007 * S, 2, 2.2);

    const legLengths = [];
    for (const cfg of legSpecs) {
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const yawDeg = sgn > 0 ? (90 - cfg.yawAbs) : (90 + cfg.yawAbs);
            const yawRadDir = (cfg.yawAbs * Math.PI) / 180;
            const dirX = sgn * Math.sin(yawRadDir);
            const dirZ = Math.cos(yawRadDir);

            const coxaPos = [sgn * cfg.xCoxa, cfg.yCoxa, cfg.zCoxa];
            const kneePos = [coxaPos[0] + dirX * cfg.reachKnee, cfg.yKnee, coxaPos[2] + dirZ * cfg.reachKnee];
            const footPos = [coxaPos[0] + dirX * cfg.reachFoot, -L.bodyY + L.tarsusH, coxaPos[2] + dirZ * cfg.reachFoot];

            const leg = buildMechanicalLeg(`leg_${side}${cfg.idx}`, bodyPivot, {
                coxaPos,
                kneePos,
                footPos,
                yawDeg,
                includeFemurPivot: true,
                includeAnklePivot: false,
                coxaAxes: ['y'],
                coxaLimitsDeg: { y: [-24, 24] },
                femurLimitsDeg: { z: [-28, 32] },
                kneeLimitsDeg: { z: [-35, 35] }
            });
            legLengths.push(leg.legLength);

            const coxaBall = makeMesh(`beetle_coxa_${side}${cfg.idx}`, coxaGeo, matVentral);
            leg.femurHost.add(coxaBall);

            makeStrutBetween(`beetle_femur_${side}${cfg.idx}`, [0, 0, 0], leg.femurEndLocal, [0.018 * S, 0.014 * S], matPronotum, {
                embed: 0.012 * S,
                radialSeg: 8,
                parent: leg.femurHost
            });

            const kneeCap = makeMesh(`beetle_knee_${side}${cfg.idx}`, kneeGeo, matCarapace);
            leg.kneePivot.add(kneeCap);

            makeStrutBetween(`beetle_tibia_${side}${cfg.idx}`, [0, 0, 0], leg.footEndLocal, [0.013 * S, 0.009 * S], matMandible, {
                embed: 0.010 * S,
                radialSeg: 8,
                parent: leg.kneePivot
            });

            // Chunky insect tibial spur midway down tibia
            const spur = makeMesh(`beetle_spur_${side}${cfg.idx}`, spurGeo, matMandible);
            spur.position.set(leg.footEndLocal[0] * 0.55, leg.footEndLocal[1] * 0.55, leg.footEndLocal[2] * 0.55);
            spur.rotation.z = -0.95;
            leg.kneePivot.add(spur);

            // Plump tarsus foot pad planted cleanly on y = 0
            const tarsus = makeMesh(`beetle_tarsus_${side}${cfg.idx}`, tarsusGeo, matPronotum);
            tarsus.position.set(leg.footEndLocal[0], leg.footEndLocal[1] - 0.004 * S, leg.footEndLocal[2]);
            leg.kneePivot.add(tarsus);
        }
    }
    coxaGeo.dispose();
    kneeGeo.dispose();
    spurGeo.dispose();
    tarsusGeo.dispose();

    // 6. Hero Asymmetric Accent: Forest Moss & Dewdrop Explorer Charm
    if (hasForestCharm) {
        const charmGroup = makeGroup('beetle_forest_charm');
        charmGroup.position.set(-0.056 * S, L.pronotumY + L.pronotumH * 0.56, L.pronotumZ - 0.018 * S);
        charmGroup.rotation.set(-0.12, 0.25, 0.28);

        const mossGeo = makeSmoothBlob(0.024 * S, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.35, scaleY: 0.65, scaleZ: 1.15, seed: 7 });
        charmGroup.add(makeMesh('beetle_moss_tuft', mossGeo, matMoss));
        mossGeo.dispose();

        const ringGeo = new THREE.TorusGeometry(0.015 * S, 0.0038 * S, 6, 12);
        const ring = makeMesh('beetle_charm_ring', ringGeo, matBrass);
        ring.position.set(-0.018 * S, 0.004 * S, 0.014 * S);
        ring.rotation.x = Math.PI * 0.35;
        charmGroup.add(ring);
        ringGeo.dispose();

        const dewGeo = makeSmoothBlob(0.013 * S, { wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 0.92, scaleY: 1.15, scaleZ: 0.92 });
        const dew = makeMesh('beetle_charm_dewdrop', dewGeo, matGlow, false);
        dew.position.set(-0.022 * S, 0.016 * S, 0.016 * S);
        charmGroup.add(dew);
        dewGeo.dispose();

        bodyPivot.add(charmGroup);
    }

    // 7. Standard Sockets & Analytical Colliders
    addSocket('rider_seat', bodyPivot, [0, L.pronotumY + L.pronotumH * 0.62, L.pronotumZ - 0.01 * S], [0, 0, 0], {
        accepts: ['character_rider']
    });
    addSocket('head_top', headPivot, [0, L.headH * 0.56, L.headLen * 0.22], [0, 0, 0], {
        accepts: ['hat', 'vfx_status']
    });
    addSocket('mouth_fx', headPivot, [0, -0.008 * S, L.headLen * 0.72], [0, 0, 0], {
        accepts: ['vfx_breath']
    });

    addAutoCollider([abdomenMesh, pronotumMesh], {
        name: 'col_beetle_body',
        type: 'capsule',
        parentNode: bodyPivot,
        layer: 'creature',
        axis: 'z'
    });
    addAutoCollider(headMesh, {
        name: 'col_beetle_head',
        type: 'box',
        parentNode: headPivot,
        layer: 'creature'
    });

    const frontLegLen = legLengths[0] || 0.22 * S;
    const rearLegLen = legLengths[legLengths.length - 1] || 0.24 * S;
    const avgLegLen = legLengths.reduce((acc, v) => acc + v, 0) / Math.max(1, legLengths.length);

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number(avgLegLen.toFixed(4)),
            frontLegLength: Number(frontLegLen.toFixed(4)),
            rearLegLength: Number(rearLegLen.toFixed(4)),
            hipHeight: Number(L.bodyY.toFixed(4)),
            axleSpan: Number((L.legFrontZ - L.legRearZ).toFixed(4)),
            stridePhaseCount: 2
        }
    });
}