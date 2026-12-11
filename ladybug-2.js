// Asset: ladybug | Pack: insects_micro | OpenPoly3D V1.0 Recipe
// Archetype: creature_mount (2C Multiped Arthropod) | RigClass: quadruped_creature

export const meta = {
    id: 'ladybug',
    name: 'Chibi Garden Ladybug',
    pack: 'insects_micro',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.36, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['insect_creature', 'articulated_elytra', 'hexapod_walker'],
    sceneTags: ['insect', 'ladybug', 'beetle', 'garden', 'micro', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_classic', options: ['crimson_classic', 'amber_sunburst', 'royal_cobalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 0.34, min: 0.28, max: 0.40, step: 0.02 },
        elytraSpread: { type: 'number', group: 'proportion', default: 0.18, min: 0.0, max: 0.85, step: 0.05 },
        hasDewdropCrown: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Garden Ladybug', values: { colorway: 'crimson_classic', accentColor: '', bodyLength: 0.34, elytraSpread: 0.18, hasDewdropCrown: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Dewdrop Nymph', values: { colorway: 'amber_sunburst', accentColor: '', bodyLength: 0.28, elytraSpread: 0.0, hasDewdropCrown: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Royal Scarab Ladybug', values: { colorway: 'royal_cobalt', accentColor: '', bodyLength: 0.40, elytraSpread: 0.65, hasDewdropCrown: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Bioluminescent Beetle', values: { colorway: 'crimson_classic', accentColor: '#00E5FF', bodyLength: 0.34, elytraSpread: 0.45, hasDewdropCrown: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Takeoff Flutter', values: { colorway: 'amber_sunburst', accentColor: '#FF9E2C', bodyLength: 0.36, elytraSpread: 0.80, hasDewdropCrown: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['honeybee_worker', 'stag_beetle_knight', 'dewy_clover_patch', 'garden_mushroom_stool'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal, makeOffsetGroup,
        createCreatureTorsoSpec, makeCreatureHeadLoft, buildCreatureFacialFeatures,
        makeCurvedPatch, makeRoundedBox, makeTaperedTube, makeSmoothBlob, makeLoftSurface,
        buildMechanicalLeg, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_classic', 'amber_sunburst', 'royal_cobalt'], 'crimson_classic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 0.28, 0.40, 0.34);
    const elytraSpread = clamp(options.elytraSpread, 0.0, 0.85, 0.18);
    const hasDewdropCrown = options.hasDewdropCrown !== undefined ? Boolean(options.hasDewdropCrown) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, elytraSpread, hasDewdropCrown, nightMode, scale: S });

    const PALETTES = {
        crimson_classic: { shell: '#C93B4B', chitin: '#2E333B', spot: '#1A1D24', cream: '#FFF6E5', wing: '#8FD3F4', glow: '#FF9E2C' },
        amber_sunburst: { shell: '#E69B3A', chitin: '#3A2E28', spot: '#241B16', cream: '#FFF6E5', wing: '#8FD3F4', glow: '#00E5FF' },
        royal_cobalt: { shell: '#2F6FD6', chitin: '#232832', spot: '#12151C', cream: '#EEF5FB', wing: '#8FD3F4', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.crimson_classic;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        torsoLen: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.145 * S,
        chestRy: 0.115 * S,
        hipY: 0.125 * S,
        legLen: 0.135 * S,
        headLen: 0.135 * S,
        craniumW: 0.155 * S,
        craniumH: 0.125 * S,
        elytraSpread,
        hasDewdropCrown,
        zLeg1: bodyLength * 0.28 * S,
        zLeg2: 0.0,
        zLeg3: -bodyLength * 0.28 * S
    });

    const matShell = makeMat('mat_ladybug_shell', 'primary_surface', {
        color: pal.shell, roughness: 0.22, metalness: 0.08,
        clearcoat: 0.65, clearcoatRoughness: 0.14,
        aoMode: 'warm', aoBottom: 0.42, aoTop: 1.0
    });
    const matChitin = makeMat('mat_ladybug_chitin', 'organic_skin', {
        color: pal.chitin, roughness: 0.44, metalness: 0.06,
        microKind: 'horn_bone', aoMode: 'warm'
    });
    const matSpot = makeMat('mat_ladybug_spot', 'secondary_trim', {
        color: pal.spot, roughness: 0.34, metalness: 0.05
    });
    const matCream = makeMat('mat_ladybug_cream', 'cloth_accent', {
        color: pal.cream, roughness: 0.48, metalness: 0.02
    });
    const matWing = makeMat('mat_ladybug_wing', 'glass_clear', {
        color: pal.wing, roughness: 0.14, metalness: 0.15,
        transparent: true, opacity: 0.58, depthWrite: false
    });
    const matGlow = makeMat('mat_ladybug_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matPronotumDecal = makeCanvasDecal('mat_ladybug_pronotum_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.cream;
        ctx.beginPath();
        ctx.arc(w * 0.24, h * 0.48, w * 0.16, 0, Math.PI * 2);
        ctx.arc(w * 0.76, h * 0.48, w * 0.16, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.52, w * 0.12, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = pal.cream;
        ctx.font = 'bold 28px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('7', w * 0.5, h * 0.56, w * 0.22);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.35 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_classic;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ladybug_shell) matByName.mat_ladybug_shell.color.set(p.shell);
        if (matByName.mat_ladybug_chitin) matByName.mat_ladybug_chitin.color.set(p.chitin);
        if (matByName.mat_ladybug_spot) matByName.mat_ladybug_spot.color.set(p.spot);
        if (matByName.mat_ladybug_cream) matByName.mat_ladybug_cream.color.set(p.cream);
        if (matByName.mat_ladybug_wing) matByName.mat_ladybug_wing.color.set(p.wing);
        if (matByName.mat_ladybug_glow) {
            matByName.mat_ladybug_glow.color.set(g);
            setDayEmissive(matByName.mat_ladybug_glow, g, 0.25);
            setNightEmissive(matByName.mat_ladybug_glow, g, 1.55);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 18], y: [-30, 30], z: [-15, 15] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.torsoLen, L.chestRx, L.chestRy, 0.98, 0.94, 0.022 * S, {
        dorsalRidge: 0.04, sternalKeel: 0.0, bellyFlat: 0.22
    });
    const torsoMesh = markNamedPart(makeMesh('ladybug_abdomen', torsoSpec.makeTorsoGeo(), matChitin));
    bodyPivot.add(torsoMesh);

    const sFront = torsoSpec.evalAtZ(L.halfL * 0.72);
    const sMid = torsoSpec.evalAtZ(0);
    const sRear = torsoSpec.evalAtZ(-L.halfL * 0.72);

    // Segmented ventral sternites along the abdomen underside
    for (let i = 0; i < 3; i++) {
        const zSt = (0.22 - i * 0.22) * L.torsoLen;
        const sSt = torsoSpec.evalAtZ(zSt);
        const sternGeo = makeCurvedPatch(sSt.rx * 1.35, L.torsoLen * 0.20, 0.008 * S, 1 / (sSt.rx * 1.15), 0, { oval: 0.85 });
        const sternMesh = makeMesh(`ladybug_sternite_${i + 1}`, sternGeo, matSpot);
        sternMesh.rotation.x = Math.PI * 0.5;
        sternMesh.position.set(0, sSt.botY + 0.002 * S, zSt);
        bodyPivot.add(sternMesh);
        sternGeo.dispose();
    }

    // Pronotum thoracic shield & scutellum triangle
    const pronotumGeo = makeCurvedPatch(L.chestRx * 1.88, L.torsoLen * 0.38, 0.018 * S, 1 / (L.chestRx * 1.15), 1 / (L.torsoLen * 0.65), { oval: 0.90 });
    const pronotumMesh = markNamedPart(makeMesh('ladybug_pronotum', pronotumGeo, matChitin));
    pronotumMesh.rotation.x = -Math.PI * 0.44;
    pronotumMesh.position.set(0, sFront.topY + 0.006 * S, L.halfL * 0.58);
    bodyPivot.add(pronotumMesh);
    pronotumGeo.dispose();

    mountSurfaceDecal('ladybug_pronotum_eyespot_decal', pronotumMesh, matPronotumDecal, [L.chestRx * 1.25, L.torsoLen * 0.24], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const scutellumGeo = makeRoundedBox(0.046 * S, 0.018 * S, 0.048 * S, 0.006 * S, 2, 2.2, 0.55);
    const scutellumMesh = makeMesh('ladybug_scutellum', scutellumGeo, matSpot);
    scutellumMesh.position.set(0, sMid.topY + 0.008 * S, L.halfL * 0.34);
    bodyPivot.add(scutellumMesh);
    scutellumGeo.dispose();

    // Articulated Elytra Wing Cases (Left & Right) + Spot Markings + Inner Flight Wings
    const elytraW = L.chestRx * 1.08;
    const elytraL = L.torsoLen * 0.82;
    const elytraGeo = makeCurvedPatch(elytraW, elytraL, 0.016 * S, 1 / (L.chestRx * 1.02), 1 / (L.torsoLen * 0.78), { oval: 0.88, segX: 10, segY: 12 });
    const spotMainGeo = makeSmoothBlob(0.024 * S, { wSeg: 8, hSeg: 6, amp: 0.0, scaleX: 1.15, scaleY: 0.35, scaleZ: 1.15 });
    const spotSmallGeo = makeSmoothBlob(0.018 * S, { wSeg: 8, hSeg: 6, amp: 0.0, scaleX: 1.10, scaleY: 0.35, scaleZ: 1.10 });

    const wingLen = L.torsoLen * 0.78;
    const wingChord = L.chestRx * 0.76;
    const wingGeo = makeLoftSurface(
        [[0, 0, 0], [0, 0.012 * S, -wingLen * 0.5], [0, -0.008 * S, -wingLen]],
        [
            { t: 0.0, profile: 'airfoil', thickness: 0.005 * S, chord: wingChord * 0.75 },
            { t: 0.5, profile: 'airfoil', thickness: 0.004 * S, chord: wingChord },
            { t: 1.0, profile: 'airfoil', thickness: 0.002 * S, chord: wingChord * 0.45 }
        ],
        { normalHint: [0, 1, 0], binormalHint: [1, 0, 0], planarAirfoil: true }
    );

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const elytraPivot = markNamedPart(mountPivotAtLocal(`elytra_${side}_pivot`, bodyPivot, [sgn * 0.016 * S, sMid.topY + 0.014 * S, L.halfL * 0.36], {
            role: 'elytra_shell', kind: 'rigid_pivot', order: 'YXZ', axes: ['x', 'y', 'z'],
            limitsDeg: { x: [-5, 55], y: [-45, 45], z: [-55, 55] }
        }));

        const openPitch = L.elytraSpread * 0.52;
        const openYaw = sgn * L.elytraSpread * 0.48;
        const openRoll = -sgn * L.elytraSpread * 0.62;
        const elytraOff = makeOffsetGroup(elytraPivot, `elytra_${side}_off`, {
            rot: [openPitch, openYaw, openRoll],
            pos: [0, 0, 0]
        });

        const shellMesh = markNamedPart(makeMesh(`ladybug_elytra_${side}`, elytraGeo, matShell));
        shellMesh.rotation.x = -Math.PI * 0.48;
        shellMesh.position.set(sgn * (elytraW * 0.44), -0.012 * S, -elytraL * 0.44);
        elytraOff.add(shellMesh);

        // 3 Classic Black Spots per Elytra + 1 Shared Central Spot Half
        const spot1 = makeMesh(`ladybug_spot_${side}_1`, spotMainGeo, matSpot);
        spot1.position.set(sgn * (elytraW * 0.38), 0.008 * S, -elytraL * 0.22);
        elytraOff.add(spot1);

        const spot2 = makeMesh(`ladybug_spot_${side}_2`, spotMainGeo, matSpot);
        spot2.position.set(sgn * (elytraW * 0.56), -0.008 * S, -elytraL * 0.52);
        elytraOff.add(spot2);

        const spot3 = makeMesh(`ladybug_spot_${side}_3`, spotSmallGeo, matSpot);
        spot3.position.set(sgn * (elytraW * 0.32), -0.018 * S, -elytraL * 0.78);
        elytraOff.add(spot3);

        // Translucent Inner Flight Wing Pivot
        const wingPivot = markNamedPart(mountPivotAtLocal(`wing_${side}_pivot`, bodyPivot, [sgn * 0.028 * S, sMid.topY + 0.004 * S, L.halfL * 0.30], {
            role: 'flight_wing', kind: 'rigid_pivot', order: 'YXZ', axes: ['y', 'z'],
            limitsDeg: { y: [-50, 50], z: [-45, 45] }
        }));
        const wingSpreadYaw = sgn * L.elytraSpread * 0.78;
        const wingSpreadRoll = -sgn * L.elytraSpread * 0.24;
        const wingOff = makeOffsetGroup(wingPivot, `wing_${side}_off`, {
            rot: [0.06, wingSpreadYaw, wingSpreadRoll],
            pos: [0, 0, 0]
        });
        const innerWing = makeMesh(`ladybug_inner_wing_${side}`, wingGeo, matWing, false);
        innerWing.position.set(sgn * (wingChord * 0.32), 0, 0);
        wingOff.add(innerWing);
    }
    elytraGeo.dispose();
    spotMainGeo.dispose();
    spotSmallGeo.dispose();
    wingGeo.dispose();

    // Hero Asymmetry: Dewdrop Crown & Clover Leaf on Right Pronotum/Elytra Shoulder
    if (L.hasDewdropCrown) {
        const dewGeo = makeSmoothBlob(0.022 * S, { wSeg: 10, hSeg: 8, amp: 0.01, scaleX: 1.15, scaleY: 0.82, scaleZ: 1.05 });
        const dewdrop = makeMesh('ladybug_dewdrop_gem', dewGeo, matGlow, false);
        dewdrop.position.set(-0.042 * S, sFront.topY + 0.022 * S, L.halfL * 0.56);
        bodyPivot.add(dewdrop);
        dewGeo.dispose();

        const leafGeo = makeCurvedPatch(0.052 * S, 0.068 * S, 0.008 * S, 6.0, 4.0, { oval: 0.92 });
        const leafMesh = makeMesh('ladybug_clover_badge', leafGeo, matCream);
        leafMesh.rotation.set(-0.35, 0.42, -0.28);
        leafMesh.position.set(0.048 * S, sFront.topY + 0.018 * S, L.halfL * 0.52);
        bodyPivot.add(leafMesh);
        leafGeo.dispose();
    }

    // Rear Bioluminescent Lantern Nodule (Back-3/4 Focal Accent)
    const rearGemGeo = makeSmoothBlob(0.020 * S, { wSeg: 8, hSeg: 6, amp: 0.0, scaleX: 1.25, scaleY: 0.75, scaleZ: 0.85 });
    const rearGem = makeMesh('ladybug_rear_beacon', rearGemGeo, matGlow, false);
    rearGem.position.set(0, sRear.cy + 0.008 * S, -L.halfL * 0.94);
    bodyPivot.add(rearGem);
    rearGemGeo.dispose();

    // Arthropod Chitinous Head + Compound Eyes + Mandibles + Curled Antennae
    const headPivot = markNamedPart(makeBonePivot('head_pivot', bodyPivot, [0, sFront.cy - 0.006 * S, L.halfL - 0.02 * S], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-20, 22], y: [-35, 35], z: [-15, 15] }
    }));

    const headSpec = {
        headProfile: 'arthropod_insect',
        headLen: L.headLen,
        craniumW: L.craniumW,
        craniumH: L.craniumH,
        snoutW: L.craniumW * 0.68,
        snoutH: L.craniumH * 0.62,
        snoutDrop: 0.012 * S
    };
    const headMesh = markNamedPart(makeMesh('ladybug_head', makeCreatureHeadLoft(headSpec), matChitin));
    headPivot.add(headMesh);

    const face = buildCreatureFacialFeatures(headSpec, headMesh, headPivot, {
        skin: matChitin, primary: matChitin, trim: matCream, horn: matSpot
    }, {
        archetypeRole: 'arthropod_insect', irisColor: glowHex
    });

    // Articulated Antennae (Left tilted slightly higher for chibi asymmetry)
    const antTipGeo = makeSmoothBlob(0.014 * S, { wSeg: 8, hSeg: 6, amp: 0.0, scaleX: 1.1, scaleY: 1.1, scaleZ: 1.3 });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const antPivot = markNamedPart(mountPivotAtLocal(`antenna_${side}_pivot`, headPivot, [sgn * 0.036 * S, L.craniumH * 0.34, L.headLen * 0.42], {
            role: 'antenna_sway', kind: 'rigid_pivot', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-25, 25], z: [-25, 25] }
        }));
        const asymTiltZ = side === 'l' ? -0.18 : 0.28;
        const antOff = makeOffsetGroup(antPivot, `antenna_${side}_off`, {
            rot: [0.12, 0, asymTiltZ],
            pos: [0, 0, 0]
        });
        const antPts = [
            [0, -0.010 * S, -0.008 * S],
            [sgn * 0.018 * S, 0.038 * S, 0.026 * S],
            [sgn * 0.042 * S, 0.064 * S, 0.052 * S]
        ];
        const antGeo = makeTaperedTube(antPts, [0.009 * S, 0.007 * S, 0.006 * S], 10, 6);
        antOff.add(makeMesh(`ladybug_antenna_${side}`, antGeo, matChitin));
        antGeo.dispose();

        const antBulb = makeMesh(`ladybug_antenna_bulb_${side}`, antTipGeo, matGlow, false);
        antBulb.position.set(sgn * 0.044 * S, 0.066 * S, 0.054 * S);
        antOff.add(antBulb);
    }
    antTipGeo.dispose();

    // 6 Articulated Multiped Insect Legs (leg_l1..3_pivot / leg_r1..3_pivot)
    const legZStations = [L.zLeg1, L.zLeg2, L.zLeg3];
    const legYawDegs = [28, 0, -28];
    const femurGeo = makeRoundedBox(0.026 * S, 0.072 * S, 0.028 * S, 0.009 * S, 2, 2.2);
    const tibiaGeo = makeRoundedBox(0.022 * S, 0.074 * S, 0.024 * S, 0.008 * S, 2, 2.2);
    const tarsusGeo = makeRoundedBox(0.028 * S, 0.020 * S, 0.036 * S, 0.007 * S, 2, 2.2);

    for (let i = 0; i < 3; i++) {
        const idx = i + 1;
        const zStation = legZStations[i];
        const sLeg = torsoSpec.evalAtZ(zStation);
        const coxaY = sLeg.botY + 0.018 * S;
        const groundLocalY = -L.hipY;

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const coxaX = sgn * (sLeg.rx * 0.72);
            const kneeX = sgn * (sLeg.rx * 1.18);
            const kneeY = coxaY * 0.45 + groundLocalY * 0.55 + 0.028 * S;
            const footX = sgn * (sLeg.rx * 1.38);
            const footZ = zStation + (i === 0 ? 0.024 * S : i === 2 ? -0.024 * S : 0);

            const mLeg = buildMechanicalLeg(`leg_${side}${idx}`, bodyPivot, {
                coxaPos: [coxaX, coxaY, zStation],
                kneePos: [kneeX, kneeY, footZ * 0.5 + zStation * 0.5],
                footPos: [footX, groundLocalY + 0.010 * S, footZ],
                yawDeg: sgn * legYawDegs[i],
                includeFemurPivot: true,
                includeAnklePivot: false
            });

            const femurMesh = makeMesh(`ladybug_femur_${side}${idx}`, femurGeo, matChitin);
            femurMesh.position.set(mLeg.femurEndLocal[0] * 0.5, mLeg.femurEndLocal[1] * 0.5, mLeg.femurEndLocal[2] * 0.5);
            mLeg.femurHost.add(femurMesh);

            const tibiaMesh = makeMesh(`ladybug_tibia_${side}${idx}`, tibiaGeo, matChitin);
            tibiaMesh.position.set(mLeg.footEndLocal[0] * 0.5, mLeg.footEndLocal[1] * 0.5, mLeg.footEndLocal[2] * 0.5);
            mLeg.kneePivot.add(tibiaMesh);

            const tarsusMesh = makeMesh(`ladybug_tarsus_${side}${idx}`, tarsusGeo, matSpot);
            tarsusMesh.position.set(mLeg.footEndLocal[0], mLeg.footEndLocal[1] - 0.002 * S, mLeg.footEndLocal[2] + 0.006 * S);
            mLeg.kneePivot.add(tarsusMesh);
        }
    }
    femurGeo.dispose();
    tibiaGeo.dispose();
    tarsusGeo.dispose();

    // Strongly-Bound Sockets & Physics Envelope
    addSocket('head_top', headPivot, [0, L.craniumH * 0.48, L.headLen * 0.25], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', face?.jawPivot || headPivot, face?.jawMouthAnchorLocal || [0, -0.025 * S, L.headLen * 0.72], [0, 0, 0], { accepts: ['vfx_breath'] });
    addSocket('rider_seat', bodyPivot, [0, sMid.topY + 0.018 * S, -0.02 * S], [0, 0, 0], { accepts: ['character_rider'] });

    addAutoCollider(animGroup, { name: 'col_ladybug_body', type: 'capsule', axis: 'z', parentNode: animGroup, layer: 'creature' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number(L.legLen.toFixed(4)),
            frontLegLength: Number(L.legLen.toFixed(4)),
            rearLegLength: Number(L.legLen.toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            axleSpan: Number((L.zLeg1 - L.zLeg3).toFixed(4)),
            stridePhaseCount: 6
        }
    });
}