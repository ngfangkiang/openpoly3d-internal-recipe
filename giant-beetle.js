// Asset: giant_beetle | Pack: insects_micro | OpenPoly3D V1.0 Recipe
// Sculpted Giant Rhinoceros Beetle with 6 articulated legs, hinged elytra, bifurcated horn & bioluminescent spiracles.

export const meta = {
    id: 'giant_beetle',
    name: 'Giant Rhinoceros Beetle',
    pack: 'insects_micro',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rideable_mount', 'equippable_sockets'],
    sceneTags: ['insect', 'beetle', 'rhinoceros_beetle', 'arthropod', 'giant', 'creature'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'emerald_scarab', options: ['emerald_scarab', 'obsidian_rhino', 'amber_goliath'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.36, min: 1.16, max: 1.58, step: 0.06 },
        hornLength: { type: 'number', group: 'proportion', default: 1.0, min: 0.65, max: 1.45, step: 0.1 },
        shellTier: { type: 'number', group: 'structure', default: 2, min: 0, max: 3, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Emerald Scarab', values: { colorway: 'emerald_scarab', accentColor: '', bodyLength: 1.36, hornLength: 1.0, shellTier: 2, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Forest Juvenile', values: { colorway: 'amber_goliath', accentColor: '', bodyLength: 1.16, hornLength: 0.65, shellTier: 0, nightMode: false, scale: 0.8 } },
        grand_max: { label: 'Obsidian Titan', values: { colorway: 'obsidian_rhino', accentColor: '', bodyLength: 1.58, hornLength: 1.45, shellTier: 3, nightMode: false, scale: 1.22 } },
        night_or_state: { label: 'Bioluminescent Nocturne', values: { colorway: 'obsidian_rhino', accentColor: '#00E5FF', bodyLength: 1.4, hornLength: 1.15, shellTier: 2, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Amber Goliath', values: { colorway: 'amber_goliath', accentColor: '#FF9E2C', bodyLength: 1.46, hornLength: 1.25, shellTier: 1, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['giant_stag_beetle', 'forest_mantis', 'glowing_mushroom_cluster', 'hollow_mossy_log'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, rand, strictLayout,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, makeOffsetGroup, registerStyleUpdater,
        createCreatureTorsoSpec, makeCreatureHeadLoft, evalCreatureHeadPoint,
        makeConformedHeadArmor, makeConformedSaddlePad, buildMechanicalLeg,
        makeRoundedBox, makeBeveledExtrude, makeCurvedPatch, makeLoftSurface,
        makeTaperedTube, makeSmoothBlob,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['emerald_scarab', 'obsidian_rhino', 'amber_goliath'], 'emerald_scarab');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 1.16, 1.58, 1.36);
    const hornLength = clamp(options.hornLength, 0.65, 1.45, 1.0);
    const shellTier = clampInt(options.shellTier, 0, 3, 2);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, hornLength, shellTier, nightMode, scale: S });

    const PALETTES = {
        emerald_scarab: {
            carapace: '#1E6B52',
            darkChitin: '#18382F',
            belly: '#8F7B58',
            trim: '#D4A24C',
            eye: '#151A22',
            wing: '#A6E8C6',
            moss: '#4E8F3E',
            glow: '#38F2B2'
        },
        obsidian_rhino: {
            carapace: '#29303D',
            darkChitin: '#1A1F29',
            belly: '#5C5852',
            trim: '#9BA8BA',
            eye: '#11141B',
            wing: '#8FD3F4',
            moss: '#3E6E58',
            glow: '#00E5FF'
        },
        amber_goliath: {
            carapace: '#8A481E',
            darkChitin: '#4A2512',
            belly: '#C7A36B',
            trim: '#E2B456',
            eye: '#1A1412',
            wing: '#F5D28E',
            moss: '#638C3B',
            glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.emerald_scarab;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.34 * S,
        chestRy: 0.24 * S,
        hipY: 0.44 * S,
        frontZ: bodyLength * 0.24 * S,
        midZ: -bodyLength * 0.02 * S,
        rearZ: -bodyLength * 0.28 * S,
        pronotumFrontZ: bodyLength * 0.41 * S,
        pronotumRearZ: bodyLength * 0.08 * S,
        seatZ: bodyLength * 0.04 * S,
        headLen: 0.31 * S,
        headW: 0.26 * S,
        headH: 0.20 * S,
        hornLen: 0.42 * hornLength * S,
        rEye: 0.044 * S,
        rCoxa: 0.056 * S,
        footClearY: 0.024 * S
    });

    const matCarapace = makeMat('mat_beetle_carapace', 'primary_surface', {
        color: pal.carapace, roughness: 0.24, metalness: 0.42, hdrMetalness: 0.72,
        clearcoat: 0.55, clearcoatRoughness: 0.18, microKind: 'scales'
    });
    const matDarkChitin = makeMat('mat_beetle_dark_chitin', 'secondary_trim', {
        color: pal.darkChitin, roughness: 0.38, metalness: 0.28, hdrMetalness: 0.50,
        microKind: 'horn_bone'
    });
    const matBelly = makeMat('mat_beetle_belly', 'organic_skin', {
        color: pal.belly, roughness: 0.68, metalness: 0.02, microKind: 'hide_wrinkle'
    });
    const matTrim = makeMat('mat_beetle_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matEye = makeMat('mat_beetle_eye', 'glass_clear', {
        color: pal.eye, roughness: 0.08, metalness: 0.18, clearcoat: 0.8, clearcoatRoughness: 0.08
    });
    const matWing = makeMat('mat_beetle_wing', 'glass_clear', {
        color: pal.wing, roughness: 0.14, metalness: 0.12,
        transparent: true, opacity: 0.52, depthWrite: false
    });
    const matMoss = makeMat('mat_beetle_moss', 'cloth_accent', {
        color: pal.moss, roughness: 0.88, metalness: 0.0
    });
    const matGlow = makeMat('mat_beetle_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const decalScarabMat = makeCanvasDecal('mat_beetle_crest_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.42;
        ctx.strokeStyle = pal.trim;
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = pal.trim;
        ctx.beginPath();
        ctx.moveTo(cx, cy - r * 0.72);
        ctx.lineTo(cx + r * 0.42, cy);
        ctx.lineTo(cx, cy + r * 0.72);
        ctx.lineTo(cx - r * 0.42, cy);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = glowHex;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.18, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.28, metalness: 0.45 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.emerald_scarab;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_beetle_carapace) matByName.mat_beetle_carapace.color.set(p.carapace);
        if (matByName.mat_beetle_dark_chitin) matByName.mat_beetle_dark_chitin.color.set(p.darkChitin);
        if (matByName.mat_beetle_belly) matByName.mat_beetle_belly.color.set(p.belly);
        if (matByName.mat_beetle_trim) matByName.mat_beetle_trim.color.set(p.trim);
        if (matByName.mat_beetle_wing) matByName.mat_beetle_wing.color.set(p.wing);
        if (matByName.mat_beetle_moss) matByName.mat_beetle_moss.color.set(p.moss);
        if (matByName.mat_beetle_glow) {
            matByName.mat_beetle_glow.color.set(g);
            setDayEmissive(matByName.mat_beetle_glow, g, 0.22);
            setNightEmissive(matByName.mat_beetle_glow, g, 1.45);
        }
    });

    // 1. Primary Body Hierarchy
    const bodyPivot = markNamedPart(mountPivotAtLocal('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-16, 16], y: [-30, 30], z: [-14, 14] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.96, 1.06, 0.045 * S, {
        dorsalRidge: 0.05, sternalKeel: 0.10, bellyFlat: 0.16
    });
    const torsoMesh = markNamedPart(makeMesh('beetle_abdomen_core', torsoSpec.makeTorsoGeo({ tubularSeg: 18, radialSeg: 16 }), matDarkChitin));
    bodyPivot.add(torsoMesh);

    const sFront = torsoSpec.evalAtZ(L.frontZ);
    const sMid = torsoSpec.evalAtZ(L.midZ);
    const sRear = torsoSpec.evalAtZ(L.rearZ);
    const sSeat = torsoSpec.evalAtZ(L.seatZ);

    // Segmented Ventral Sternite Belly Plates (Countershading)
    for (let i = 0; i < 4; i++) {
        const zSeg = (-0.54 + i * 0.30) * L.halfL;
        const sl = torsoSpec.evalAtZ(zSeg);
        const plateGeo = makeCurvedPatch(sl.rx * 1.42, 0.16 * S, 0.018 * S, 1 / (sl.rx * 1.15), 0.15, { segX: 6, segY: 3, oval: 0.35 });
        const plate = makeMesh(`beetle_sternite_${i + 1}`, plateGeo, matBelly);
        plate.position.set(0, sl.botY + 0.008 * S, zSeg);
        plate.rotation.x = Math.PI * 0.5;
        bodyPivot.add(plate);
        plateGeo.dispose();
    }

    // Sculpted Pronotum Thoracic Shield
    const pronotumGeo = makeConformedSaddlePad(torsoSpec, L.pronotumRearZ, L.pronotumFrontZ, {
        segZ: 10, segA: 14, spanAngleDeg: 146, thickness: 0.032 * S, clearance: 0.010 * S
    });
    const pronotumMesh = markNamedPart(makeMesh('beetle_pronotum', pronotumGeo, matCarapace));
    bodyPivot.add(pronotumMesh);
    pronotumGeo.dispose();

    // Dorsal Scutellum Triangle Plate (Bridges Pronotum & Elytra)
    const scutGeo = makeBeveledExtrude([[0, 0.075 * S], [0.085 * S, -0.055 * S], [-0.085 * S, -0.055 * S]], 0.022 * S, 0.007 * S, { axis: 'y', cornerRadius: 0.012 * S });
    const scutMesh = markNamedPart(makeMesh('beetle_scutellum', scutGeo, matTrim));
    const scutPt = torsoSpec.evalSurfaceAt(L.pronotumRearZ - 0.025 * S, 0, 0.032 * S);
    scutMesh.position.set(scutPt[0], scutPt[1], scutPt[2]);
    bodyPivot.add(scutMesh);
    scutGeo.dispose();

    // Pronotum Emblem Decal
    mountSurfaceDecal('beetle_pronotum_crest', pronotumMesh, decalScarabMat, [0.16 * S, 0.16 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.005 * S, offsetUV: [0, -0.02 * S], conformToSurface: 'auto', parent: bodyPivot
    });

    // Rear Pygidium Tail Cap (Back-3/4 Polish)
    const sTip = torsoSpec.evalAtZ(-L.halfL * 0.84);
    const pygGeo = makeSmoothBlob(0.11 * S, { wSeg: 10, hSeg: 8, scaleX: 1.45, scaleY: 0.85, scaleZ: 0.80, amp: 0.02 });
    const pygMesh = markNamedPart(makeMesh('beetle_pygidium_cap', pygGeo, matCarapace));
    pygMesh.position.set(0, sTip.cy - 0.01 * S, -L.halfL * 0.88);
    bodyPivot.add(pygMesh);
    pygGeo.dispose();

    // 2. Articulated Split Elytra (Wing Covers) & Translucent Inner Hindwings
    const elytraStartZ = L.pronotumRearZ - 0.01 * S;
    const elytraEndZ = -L.halfL * 0.90;
    const elytraLen = elytraStartZ - elytraEndZ;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const hingePt = torsoSpec.evalSurfaceAt(elytraStartZ, sgn * 0.22, 0.026 * S);
        const elytronPivot = markNamedPart(mountPivotAtLocal(`elytron_${side}_pivot`, bodyPivot, hingePt, {
            role: 'wing_cover', order: 'YXZ', axes: ['x', 'y', 'z'],
            limitsDeg: { x: [-52, 4], y: sgn > 0 ? [-42, 4] : [-4, 42], z: sgn > 0 ? [-6, 46] : [-46, 6] }
        }));
        const elytronOffset = makeOffsetGroup(elytronPivot, `elytron_${side}_offset`, [0, 0, 0], [0, 0, 0]);

        const loftPath = [];
        const loftStations = [];
        const steps = 6;
        for (let i = 0; i <= steps; i++) {
            const t = i / steps;
            const zWorld = elytraStartZ - t * elytraLen;
            const sl = torsoSpec.evalAtZ(zWorld);
            const wHalf = sl.rx * (0.50 - 0.14 * Math.pow(t, 1.8));
            const hArch = sl.ry * (0.48 - 0.20 * t);
            const cxLocal = sgn * (sl.rx * 0.44 + 0.008 * S) - hingePt[0];
            const cyLocal = (sl.topY - hArch * 0.42 + 0.024 * S) - hingePt[1];
            const czLocal = zWorld - hingePt[2];
            loftPath.push([cxLocal, cyLocal, czLocal]);
            loftStations.push({
                t,
                profile: 'd_trim',
                scaleX: Math.max(0.03 * S, hArch * 0.56),
                scaleY: Math.max(0.04 * S, wHalf * 1.06),
                twistDeg: sgn * (-26 - 10 * t)
            });
        }
        const shellGeo = makeLoftSurface(loftPath, loftStations, {
            tubularSeg: 14, radialSeg: 10, normalHint: [0, 1, 0], binormalHint: [1, 0, 0], smoothCapNormals: true
        });
        const shellMesh = markNamedPart(makeMesh(`beetle_elytron_${side}`, shellGeo, matCarapace));
        elytronOffset.add(shellMesh);
        shellGeo.dispose();

        // Translucent Folded Hindwing tucked under Elytron
        const wingPts = [
            [0, -0.015 * S, -0.02 * S],
            [sgn * 0.08 * S, -0.04 * S, -elytraLen * 0.42],
            [sgn * 0.04 * S, -0.07 * S, -elytraLen * 0.84]
        ];
        const wingGeo = makeTaperedTube(wingPts, [0.032 * S, 0.068 * S, 0.024 * S], 8, 6, {
            profile: 'ribbon', aspect: 0.18, normalHint: [0, 1, 0]
        });
        elytronOffset.add(makeMesh(`beetle_hindwing_${side}`, wingGeo, matWing, false));
        wingGeo.dispose();

        // Tier >= 1: Sculpted Longitudinal Elytra Striae Ribs & Rim Trim
        if (shellTier >= 1) {
            const ribPts = [];
            for (let i = 0; i <= 4; i++) {
                const t = 0.12 + (i / 4) * 0.74;
                const zWorld = elytraStartZ - t * elytraLen;
                const fr = torsoSpec.evalSurfaceFrameAt(zWorld, sgn * 0.62, 0.046 * S);
                ribPts.push([fr.pos[0] - hingePt[0], fr.pos[1] - hingePt[1], fr.pos[2] - hingePt[2]]);
            }
            const ribGeo = makeTaperedTube(ribPts, [0.010 * S, 0.016 * S, 0.014 * S, 0.011 * S, 0.007 * S], 10, 6, { profile: 'd_trim' });
            elytronOffset.add(makeMesh(`beetle_elytron_rib_${side}`, ribGeo, matTrim));
            ribGeo.dispose();
        }
    }

    // Tier >= 1: Lateral Pronotum Horns / Side Spikes
    if (shellTier >= 1) {
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const fr = torsoSpec.evalSurfaceFrameAt(L.pronotumFrontZ - 0.10 * S, sgn * 1.15, 0.012 * S);
            const spPts = [
                fr.pos,
                [fr.pos[0] + sgn * 0.075 * S, fr.pos[1] + 0.032 * S, fr.pos[2] + 0.045 * S],
                [fr.pos[0] + sgn * 0.115 * S, fr.pos[1] + 0.055 * S, fr.pos[2] + 0.088 * S]
            ];
            const spGeo = makeTaperedTube(spPts, [0.028 * S, 0.018 * S, 0.005 * S], 6, 6);
            bodyPivot.add(makeMesh(`beetle_pronotum_spike_${side}`, spGeo, matDarkChitin));
            spGeo.dispose();
        }
    }

    // Tier >= 2: Thoracic Crown Horn, Bioluminescent Flank Spiracles & Hero Organic Asymmetry
    if (shellTier >= 2) {
        // Forward-arching Pronotum Crown Horn (clears rider seat zone |z - seatZ| > 0.14*S)
        const crownBase = torsoSpec.evalSurfaceAt(L.pronotumFrontZ - 0.03 * S, 0, 0.022 * S);
        const crownPts = [
            [0, crownBase[1] - 0.015 * S, crownBase[2] - 0.02 * S],
            [0, crownBase[1] + 0.095 * S, crownBase[2] + 0.08 * S],
            [0, crownBase[1] + 0.125 * S, crownBase[2] + 0.21 * S]
        ];
        const crownGeo = makeTaperedTube(crownPts, [0.044 * S, 0.028 * S, 0.012 * S], 8, 7, { profile: 'd_trim' });
        bodyPivot.add(markNamedPart(makeMesh('beetle_thorax_horn', crownGeo, matDarkChitin)));
        crownGeo.dispose();

        // Bioluminescent Lateral Spiracle Nodes (3 pairs along pleural ridge)
        for (let i = 0; i < 3; i++) {
            const zSp = (-0.48 + i * 0.28) * L.halfL;
            for (const side of ['l', 'r']) {
                const sgn = side === 'l' ? 1 : -1;
                const fr = torsoSpec.evalSurfaceFrameAt(zSp, sgn * 1.42, 0.008 * S);
                const bezelGeo = makeSmoothBlob(0.024 * S, { wSeg: 8, hSeg: 6, scaleX: 0.7, scaleY: 0.85, scaleZ: 1.25 });
                const bezel = makeMesh(`beetle_spiracle_ring_${side}${i + 1}`, bezelGeo, matTrim);
                bezel.position.set(...fr.pos);
                bodyPivot.add(bezel);
                bezelGeo.dispose();

                const orbGeo = makeSmoothBlob(0.016 * S, { wSeg: 8, hSeg: 6, scaleX: 0.75, scaleY: 0.85, scaleZ: 1.2 });
                const orb = makeMesh(`beetle_spiracle_glow_${side}${i + 1}`, orbGeo, matGlow, false);
                orb.position.set(fr.pos[0] + sgn * 0.009 * S, fr.pos[1], fr.pos[2]);
                bodyPivot.add(orb);
                orbGeo.dispose();
            }
        }

        // Hero Asymmetry 1: Left Pronotum Mossy Lichen & Glowing Amber Sap Cluster (+X)
        const mossAnchor = torsoSpec.evalSurfaceFrameAt(L.pronotumRearZ + 0.08 * S, 0.72, 0.026 * S);
        const mossGroup = K.makeGroup('beetle_asym_moss_l');
        mossGroup.position.set(...mossAnchor.pos);
        mossGroup.rotation.set(0.18, 0.35, -0.45);
        const mossPadGeo = makeSmoothBlob(0.068 * S, { wSeg: 9, hSeg: 7, scaleX: 1.25, scaleY: 0.42, scaleZ: 1.45, amp: 0.14, seed: 11 });
        mossGroup.add(makeMesh('beetle_moss_patch_l', mossPadGeo, matMoss));
        mossPadGeo.dispose();
        for (let m = 0; m < 2; m++) {
            const capGeo = makeSmoothBlob((0.024 - m * 0.006) * S, { wSeg: 8, hSeg: 6, scaleX: 1.15, scaleY: 0.65, scaleZ: 1.15 });
            const cap = makeMesh(`beetle_moss_cap_${m + 1}`, capGeo, matGlow, false);
            cap.position.set((m === 0 ? -0.018 : 0.024) * S, (0.036 - m * 0.008) * S, (m === 0 ? 0.012 : -0.018) * S);
            cap.rotation.z = (rand() - 0.5) * 0.25;
            mossGroup.add(cap);
            capGeo.dispose();
        }
        bodyPivot.add(mossGroup);

        // Hero Asymmetry 2: Right Flank Amber Sap Jewel Ridge (-X)
        const amberAnchor = torsoSpec.evalSurfaceFrameAt(-0.18 * L.halfL, -0.82, 0.038 * S);
        const sapGeo = makeSmoothBlob(0.034 * S, { wSeg: 8, hSeg: 6, scaleX: 0.85, scaleY: 0.75, scaleZ: 1.55, amp: 0.08, seed: 23 });
        const sapMesh = makeMesh('beetle_asym_amber_r', sapGeo, matGlow, false);
        sapMesh.position.set(...amberAnchor.pos);
        sapMesh.rotation.set(0.12, -0.22, 0.48);
        bodyPivot.add(sapMesh);
        sapGeo.dispose();
    }

    // 3. Head, Compound Eyes, Bifurcated Rhinoceros Horn, Mandibles & Lamellate Antennae
    const headPivot = markNamedPart(mountPivotAtLocal('head_pivot', bodyPivot, [0, sFront.cy - 0.015 * S, L.halfL * 0.84], {
        role: 'head_look', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-20, 26], y: [-32, 32], z: [-16, 16] }
    }));

    const headSpec = {
        headProfile: 'arthropod_insect',
        headLen: L.headLen,
        craniumW: L.headW,
        craniumH: L.headH,
        snoutW: L.headW * 0.68,
        snoutH: L.headH * 0.56,
        snoutDrop: 0.015 * S,
        browRidge: 0.08,
        orbitIndent: 0.06
    };
    const headGeo = makeCreatureHeadLoft(headSpec);
    const headMesh = markNamedPart(makeMesh('beetle_head', headGeo, matCarapace));
    headPivot.add(headMesh);
    headGeo.dispose();

    // Compound Glossy Eyes & Protective Orbital Brow Hoods (anchored via evalCreatureHeadPoint)
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const eyePt = evalCreatureHeadPoint(headSpec, 0.46, sgn * 72, -L.rEye * 0.22);
        const eyeGeo = makeSmoothBlob(L.rEye, { wSeg: 10, hSeg: 8, scaleX: 0.78, scaleY: 1.05, scaleZ: 1.18 });
        const eyeMesh = makeMesh(`beetle_eye_${side}`, eyeGeo, matEye);
        eyeMesh.position.set(...eyePt);
        headPivot.add(eyeMesh);
        eyeGeo.dispose();

        const browPt = evalCreatureHeadPoint(headSpec, 0.48, sgn * 62, 0.008 * S);
        const browGeo = makeRoundedBox(0.036 * S, 0.022 * S, 0.072 * S, 0.008 * S, 1, 2.4);
        const browMesh = makeMesh(`beetle_eye_brow_${side}`, browGeo, matDarkChitin);
        browMesh.position.set(browPt[0], browPt[1] + L.rEye * 0.62, browPt[2]);
        browMesh.rotation.set(0.08, sgn * 0.28, -sgn * 0.32);
        headPivot.add(browMesh);
        browGeo.dispose();
    }

    // Tier >= 3: Conformed Chitin Brow Crest Armor
    if (shellTier >= 3) {
        const helmGeo = makeConformedHeadArmor(headSpec, { tStart: 0.14, tEnd: 0.72, clearance: 0.010 * S, spanAngleDeg: 72, thickness: 0.016 * S });
        headPivot.add(makeMesh('beetle_head_armor', helmGeo, matTrim));
        helmGeo.dispose();
    }

    // Sweeping Bifurcated Rhinoceros Beetle Cephalic Horn
    const hornBasePt = evalCreatureHeadPoint(headSpec, 0.72, 0, -0.018 * S);
    const hornPts = [
        [0, hornBasePt[1] - 0.01 * S, hornBasePt[2] - 0.02 * S],
        [0, hornBasePt[1] + 0.04 * S, hornBasePt[2] + L.hornLen * 0.42],
        [0, hornBasePt[1] + L.hornLen * 0.36, hornBasePt[2] + L.hornLen * 0.80],
        [0, hornBasePt[1] + L.hornLen * 0.68, hornBasePt[2] + L.hornLen * 0.94]
    ];
    const hornGeo = makeTaperedTube(hornPts, [0.046 * S, 0.036 * S, 0.028 * S, 0.018 * S], 12, 8, { profile: 'd_trim' });
    headPivot.add(markNamedPart(makeMesh('beetle_main_horn', hornGeo, matDarkChitin)));
    hornGeo.dispose();

    // Y-Forked Horn Tip Prongs
    const hornTip = hornPts[3];
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const forkPts = [
            [0, hornTip[1] - 0.015 * S, hornTip[2] - 0.01 * S],
            [sgn * 0.052 * S, hornTip[1] + 0.058 * S, hornTip[2] + 0.022 * S],
            [sgn * 0.088 * S, hornTip[1] + 0.105 * S, hornTip[2] + 0.008 * S]
        ];
        const forkGeo = makeTaperedTube(forkPts, [0.017 * S, 0.013 * S, 0.004 * S], 6, 6);
        headPivot.add(makeMesh(`beetle_horn_fork_${side}`, forkGeo, matDarkChitin));
        forkGeo.dispose();
    }

    // Tier >= 3: Serrated Inner Horn Tooth Tine
    if (shellTier >= 3) {
        const tineBase = hornPts[2];
        const tinePts = [
            [0, tineBase[1], tineBase[2] - 0.01 * S],
            [0, tineBase[1] + 0.055 * S, tineBase[2] - 0.055 * S],
            [0, tineBase[1] + 0.072 * S, tineBase[2] - 0.095 * S]
        ];
        const tineGeo = makeTaperedTube(tinePts, [0.020 * S, 0.013 * S, 0.004 * S], 6, 6);
        headPivot.add(makeMesh('beetle_horn_tine', tineGeo, matTrim));
        tineGeo.dispose();
    }

    // Articulated Mandible Jaw Pivot (Zero Underbite — tucked cleanly under clypeus)
    const jawPivot = markNamedPart(mountPivotAtLocal('jaw_pivot', headPivot, [0, -0.042 * S, L.headLen * 0.42], {
        role: 'jaw_open', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 30] }
    }));
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const mandPts = [
            [sgn * 0.068 * S, 0, -0.01 * S],
            [sgn * 0.082 * S, -0.008 * S, 0.068 * S],
            [sgn * 0.032 * S, -0.006 * S, 0.122 * S]
        ];
        const mandGeo = makeTaperedTube(mandPts, [0.022 * S, 0.016 * S, 0.005 * S], 8, 6, { profile: 'd_trim' });
        jawPivot.add(markNamedPart(makeMesh(`beetle_mandible_${side}`, mandGeo, matDarkChitin)));
        mandGeo.dispose();
    }

    // Articulated Lamellate Scarab Antennae (3-Blade Fan Clubs)
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const antBase = evalCreatureHeadPoint(headSpec, 0.68, sgn * 50, -0.008 * S);
        const antPivot = markNamedPart(mountPivotAtLocal(`antenna_${side}_pivot`, headPivot, antBase, {
            role: 'antenna_twitch', order: 'YXZ', axes: ['x', 'y'],
            limitsDeg: { x: [-25, 25], y: [-35, 35] }
        }));
        const stalkPts = [
            [0, 0, 0],
            [sgn * 0.085 * S, 0.018 * S, 0.055 * S],
            [sgn * 0.145 * S, 0.012 * S, 0.125 * S]
        ];
        const stalkGeo = makeTaperedTube(stalkPts, [0.012 * S, 0.009 * S, 0.007 * S], 6, 6);
        antPivot.add(makeMesh(`beetle_antenna_stalk_${side}`, stalkGeo, matDarkChitin));
        stalkGeo.dispose();

        const tipPt = stalkPts[2];
        for (let f = 0; f < 3; f++) {
            const fanGeo = makeRoundedBox(0.012 * S, 0.016 * S, 0.064 * S, 0.004 * S, 1, 2.4);
            const fan = makeMesh(`beetle_antenna_club_${side}${f + 1}`, fanGeo, matTrim);
            fan.position.set(tipPt[0] + sgn * (0.012 + f * 0.013) * S, tipPt[1], tipPt[2] + 0.024 * S);
            fan.rotation.set(0.08, sgn * (0.28 + f * 0.22), 0);
            antPivot.add(fan);
            fanGeo.dispose();
        }
    }

    // 4. Six Articulated Chitin Arthropod Legs (leg_l1..3 & leg_r1..3 via buildMechanicalLeg)
    const footY = -L.hipY + L.footClearY;
    const legConfigs = [
        { idx: 1, z: L.frontZ, sl: sFront, yawBase: 32, kneeOut: 0.23 * S, kneeZOff: 0.20 * S, footOut: 0.35 * S, footZOff: 0.34 * S },
        { idx: 2, z: L.midZ, sl: sMid, yawBase: -4, kneeOut: 0.28 * S, kneeZOff: -0.02 * S, footOut: 0.42 * S, footZOff: -0.04 * S },
        { idx: 3, z: L.rearZ, sl: sRear, yawBase: -34, kneeOut: 0.25 * S, kneeZOff: -0.22 * S, footOut: 0.38 * S, footZOff: -0.38 * S }
    ];

    let frontLegLen = 0;
    let rearLegLen = 0;
    for (const cfg of legConfigs) {
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const coxaPos = [sgn * (cfg.sl.rx * 0.72), cfg.sl.cy - cfg.sl.ry * 0.38, cfg.z];
            const kneePos = [sgn * (cfg.sl.rx + cfg.kneeOut), cfg.sl.cy + 0.06 * S, cfg.z + cfg.kneeZOff];
            const footPos = [sgn * (cfg.sl.rx + cfg.footOut), footY, cfg.z + cfg.footZOff];

            const leg = buildMechanicalLeg(`leg_${side}${cfg.idx}`, bodyPivot, {
                coxaPos, kneePos, footPos,
                yawDeg: sgn * cfg.yawBase,
                includeFemurPivot: true,
                includeAnklePivot: false,
                coxaLimitsDeg: { y: [-26, 26] },
                femurLimitsDeg: { x: [-28, 32] },
                kneeLimitsDeg: { x: [-40, 35] }
            });
            if (cfg.idx === 1 && side === 'l') frontLegLen = leg.legLength;
            if (cfg.idx === 3 && side === 'l') rearLegLen = leg.legLength;

            // Coxa Ball Socket (embedded into thorax/abdomen)
            const coxaGeo = makeSmoothBlob(L.rCoxa, { wSeg: 8, hSeg: 6, scaleX: 1.15, scaleY: 0.9, scaleZ: 1.05 });
            leg.coxaPivot.add(makeMesh(`beetle_coxa_${side}${cfg.idx}`, coxaGeo, matDarkChitin));
            coxaGeo.dispose();

            // Arched Chitin Femur Segment
            const fEnd = leg.femurEndLocal;
            const fMid = [fEnd[0] * 0.5, fEnd[1] * 0.5 + 0.032 * S, fEnd[2] * 0.5];
            const femurGeo = makeTaperedTube([[0, 0, 0], fMid, fEnd], [0.044 * S, 0.056 * S, 0.036 * S], 6, 7, { profile: 'd_trim' });
            leg.femurHost.add(makeMesh(`beetle_femur_${side}${cfg.idx}`, femurGeo, matCarapace));
            femurGeo.dispose();

            // Knee Joint Cap
            const kneeCapGeo = makeSmoothBlob(0.038 * S, { wSeg: 8, hSeg: 6, scaleX: 1.0, scaleY: 1.0, scaleZ: 1.15 });
            const kneeCap = makeMesh(`beetle_knee_cap_${side}${cfg.idx}`, kneeCapGeo, matTrim);
            kneeCap.position.set(...fEnd);
            leg.femurHost.add(kneeCap);
            kneeCapGeo.dispose();

            // Spiny Chitin Tibia Segment
            const tEnd = leg.footEndLocal;
            const tMid = [tEnd[0] * 0.48, tEnd[1] * 0.48, tEnd[2] * 0.48 + 0.018 * S];
            const tibiaGeo = makeTaperedTube([[0, 0, 0], tMid, tEnd], [0.034 * S, 0.038 * S, 0.020 * S], 6, 7);
            leg.kneePivot.add(makeMesh(`beetle_tibia_${side}${cfg.idx}`, tibiaGeo, matDarkChitin));
            tibiaGeo.dispose();

            // Tier >= 1: Outer Tibial Spines
            if (shellTier >= 1) {
                for (let sp = 0; sp < 2; sp++) {
                    const u = 0.36 + sp * 0.28;
                    const pBase = [tEnd[0] * u, tEnd[1] * u, tEnd[2] * u];
                    const pTip = [pBase[0] + sgn * 0.042 * S, pBase[1] - 0.018 * S, pBase[2] + 0.028 * S];
                    const spurGeo = makeTaperedTube([pBase, pTip], [0.012 * S, 0.003 * S], 4, 5);
                    leg.kneePivot.add(makeMesh(`beetle_tibia_spur_${side}${cfg.idx}_${sp + 1}`, spurGeo, matTrim));
                    spurGeo.dispose();
                }
            }

            // Tier >= 3: Heavy Chitin Femur Shoulder Guard
            if (shellTier >= 3) {
                const guardGeo = makeRoundedBox(0.058 * S, 0.036 * S, 0.072 * S, 0.010 * S, 1, 2.4);
                const guard = makeMesh(`beetle_femur_guard_${side}${cfg.idx}`, guardGeo, matTrim);
                guard.position.set(fMid[0], fMid[1] + 0.022 * S, fMid[2]);
                leg.femurHost.add(guard);
                guardGeo.dispose();
            }

            // Bifid Tarsus Claw Foot (planted flush on y = 0)
            const tarsusPadGeo = makeRoundedBox(0.056 * S, 0.032 * S, 0.078 * S, 0.012 * S, 1, 2.5);
            const tarsusPad = makeMesh(`beetle_tarsus_${side}${cfg.idx}`, tarsusPadGeo, matDarkChitin);
            tarsusPad.position.set(tEnd[0], tEnd[1] - 0.006 * S, tEnd[2] + 0.015 * S);
            leg.kneePivot.add(tarsusPad);
            tarsusPadGeo.dispose();

            for (const cSgn of [-1, 1]) {
                const clawPts = [
                    [tEnd[0] + cSgn * 0.016 * S, tEnd[1] - 0.004 * S, tEnd[2] + 0.032 * S],
                    [tEnd[0] + cSgn * 0.032 * S, tEnd[1] - 0.016 * S, tEnd[2] + 0.078 * S]
                ];
                const clawGeo = makeTaperedTube(clawPts, [0.009 * S, 0.003 * S], 4, 5);
                leg.kneePivot.add(makeMesh(`beetle_claw_${side}${cfg.idx}_${cSgn > 0 ? 'a' : 'b'}`, clawGeo, matTrim));
                clawGeo.dispose();
            }
        }
    }

    // 5. Standard Sockets & Analytical Colliders
    const seatPt = torsoSpec.evalSurfaceAt(L.seatZ, 0, 0.044 * S);
    addSocket('rider_seat', bodyPivot, seatPt, [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('head_top', headPivot, [0, L.headH * 0.52, L.headLen * 0.25], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', jawPivot, [0, -0.01 * S, 0.13 * S], [0, 0, 0], { accepts: ['vfx_breath'] });

    addAutoCollider(bodyPivot, { name: 'col_beetle_body', type: 'capsule', parentNode: bodyPivot, layer: 'creature', axis: 'z' });
    addAutoCollider(headPivot, { name: 'col_beetle_head', type: 'sphere', parentNode: headPivot, layer: 'creature' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number(frontLegLen.toFixed(4)),
            frontLegLength: Number(frontLegLen.toFixed(4)),
            rearLegLength: Number(rearLegLen.toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            axleSpan: Number((L.frontZ - L.rearZ).toFixed(4)),
            stridePhaseCount: 6
        }
    });
}