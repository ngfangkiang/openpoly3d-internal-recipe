// Asset: foam_cervical_collar | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Sculpted anatomical orthopedic foam cervical collar with contoured chin scoop,
// optional semi-rigid trachea-vented chin bridge, and articulated rear Velcro closure strap.

export const meta = {
    id: 'foam_cervical_collar',
    name: 'Foam Cervical Collar',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.16, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_neck', 'adjustable_velcro_strap', 'medical_support'],
    sceneTags: ['medical', 'hospital', 'wearable', 'collar', 'orthopedic', 'clinic'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'clinical_blue', options: ['clinical_blue', 'soft_beige', 'charcoal_sport'] },
        fitClearance: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.2, step: 0.05 },
        collarHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        hasChinInsert: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Clinical Blue Support', values: { colorway: 'clinical_blue', fitClearance: 1.0, collarHeight: 1.0, openAmount: 0.0, hasChinInsert: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Soft Beige Low-Profile', values: { colorway: 'soft_beige', fitClearance: 0.9, collarHeight: 0.85, openAmount: 0.0, hasChinInsert: false, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Charcoal Tall Brace', values: { colorway: 'charcoal_sport', fitClearance: 1.15, collarHeight: 1.2, openAmount: 0.2, hasChinInsert: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Sensor Open', values: { colorway: 'clinical_blue', fitClearance: 1.05, collarHeight: 1.05, openAmount: 0.6, hasChinInsert: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open Soft Wrap', values: { colorway: 'soft_beige', fitClearance: 1.1, collarHeight: 1.15, openAmount: 0.8, hasChinInsert: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['medical_arm_sling', 'orthopedic_wrist_splint', 'clinical_stethoscope', 'first_aid_trauma_kit'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout, lodSeg,
        makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLoftSurface, makeTaperedTube, makeLatheProfile,
        makeCanvasDecal, mountSurfaceDecal, inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['clinical_blue', 'soft_beige', 'charcoal_sport'], 'clinical_blue');
    const fitClearance = clamp(options.fitClearance, 0.9, 1.2, 1.0);
    const collarHeight = clamp(options.collarHeight, 0.85, 1.25, 1.0);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const hasChinInsert = options.hasChinInsert !== undefined ? Boolean(options.hasChinInsert) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, fitClearance, collarHeight, openAmount, hasChinInsert, nightMode, scale: S });

    const PALETTES = {
        clinical_blue: {
            foam: '#6FA8DC', piping: '#EEF5FB', liner: '#DCE8F5', velcro: '#2B4666',
            polymer: '#3A414A', rubber: '#525964', metal: '#B8C4D0', led: '#00E5FF', tagBg: '#FFF6E5', tagInk: '#2B4666'
        },
        soft_beige: {
            foam: '#E2C285', piping: '#FFF6E5', liner: '#F4E6C8', velcro: '#8C6F52',
            polymer: '#C9B99B', rubber: '#7D6750', metal: '#D4A24C', led: '#FF9E2C', tagBg: '#FFF6E5', tagInk: '#5A3A22'
        },
        charcoal_sport: {
            foam: '#464E59', piping: '#B8C4D0', liner: '#626B78', velcro: '#282D34',
            polymer: '#2E333B', rubber: '#3A414A', metal: '#D4A24C', led: '#00E5FF', tagBg: '#EEF5FB', tagInk: '#282D34'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.clinical_blue;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('face_wear', { fitClearance, buildWidth: roleProfile.hostBuildWidth });
    const neckBase = Math.max(0.068, (clr.templeHalfW || 0.072) * 0.94);

    const L = strictLayout({
        S,
        rInnerX: neckBase * fitClearance * S,
        rInnerZ: neckBase * 1.06 * fitClearance * S,
        foamThick: 0.030 * S,
        rMidX: (neckBase * fitClearance + 0.015) * S,
        rMidZ: (neckBase * 1.06 * fitClearance + 0.015) * S,
        rOuterX: (neckBase * fitClearance + 0.030) * S,
        rOuterZ: (neckBase * 1.06 * fitClearance + 0.030) * S,
        baseH: 0.104 * collarHeight * S,
        rPipe: 0.0062 * S,
        rEyelet: 0.0072 * S,
        arcHalfRad: Math.PI * 0.905,
        hingeTheta: -Math.PI * 0.845,
        openRad: openAmount * 1.25
    });

    const matFoam = makeMat('mat_foam_knit', 'primary_surface', {
        color: pal.foam, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matPiping = makeMat('mat_piping_trim', 'secondary_trim', {
        color: pal.piping, roughness: 0.72, metalness: 0.02, microKind: 'cloth'
    });
    const matLiner = makeMat('mat_inner_liner', 'cloth_accent', {
        color: pal.liner, roughness: 0.90, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matVelcro = makeMat('mat_velcro_loop', 'cloth_accent', {
        color: pal.velcro, roughness: 0.92, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matPolymer = makeMat('mat_chin_polymer', 'secondary_trim', {
        color: pal.polymer, roughness: 0.44, metalness: 0.05
    });
    const matRubber = makeMat('mat_rubber_tab', 'secondary_trim', {
        color: pal.rubber, roughness: 0.62, metalness: 0.02, microKind: 'rubber'
    });
    const matMetal = makeMat('mat_hardware_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matLed = makeMat('mat_sensor_led', 'emissive_core', {
        color: pal.led, roughness: 0.12, metalness: 0.10,
        emissive: pal.led, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: pal.led, dayEmissiveIntensity: 0.22,
        nightEmissive: pal.led, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matSizeDecal = makeCanvasDecal('mat_size_decal', (ctx, w, h) => {
        ctx.fillStyle = pal.tagBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.tagInk;
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#C93B4B';
        ctx.fillRect(28, 34, 34, 12);
        ctx.fillRect(39, 23, 12, 34);
        ctx.fillStyle = pal.tagInk;
        ctx.font = 'bold 28px sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText('C-COLLAR', 76, 48, w - 96);
        ctx.font = 'bold 22px sans-serif';
        ctx.fillText('SIZE M · SOFT FOAM', 28, 96, w - 56);
        ctx.fillStyle = pal.foam;
        ctx.fillRect(28, 114, w - 56, 4);
        ctx.fillStyle = pal.tagInk;
        ctx.font = '600 18px sans-serif';
        ctx.fillText('HAND WASH · LATEX FREE', 28, 148, w - 56);
    }, { width: 256, height: 176, roughness: 0.78, metalness: 0.0, transparent: false });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.clinical_blue;
        if (matByName.mat_foam_knit) matByName.mat_foam_knit.color.set(p.foam);
        if (matByName.mat_piping_trim) matByName.mat_piping_trim.color.set(p.piping);
        if (matByName.mat_inner_liner) matByName.mat_inner_liner.color.set(p.liner);
        if (matByName.mat_velcro_loop) matByName.mat_velcro_loop.color.set(p.velcro);
        if (matByName.mat_chin_polymer) matByName.mat_chin_polymer.color.set(p.polymer);
        if (matByName.mat_rubber_tab) matByName.mat_rubber_tab.color.set(p.rubber);
        if (matByName.mat_hardware_metal) matByName.mat_hardware_metal.color.set(p.metal);
        if (matByName.mat_sensor_led) {
            matByName.mat_sensor_led.color.set(p.led);
            setDayEmissive(matByName.mat_sensor_led, p.led, 0.22);
            setNightEmissive(matByName.mat_sensor_led, p.led, 1.45);
        }
    });

    // Shared anatomical contour evaluators
    const evalCollarH = (theta) => {
        const a = Math.abs(theta);
        const chinDip = 1.0 - 0.14 * Math.exp(-Math.pow(a / 0.42, 2));
        const jawLift = 0.08 * Math.exp(-Math.pow((a - 1.18) / 0.55, 2));
        const rearTaper = 1.0 - 0.18 * Math.pow(a / Math.PI, 3);
        return L.baseH * (chinDip + jawLift) * rearTaper;
    };
    const evalCollarY = (theta) => {
        const a = Math.abs(theta);
        const frontDrop = -0.010 * L.S * Math.exp(-Math.pow(a / 0.52, 2));
        const rearRise = 0.006 * L.S * Math.pow(a / Math.PI, 2);
        return frontDrop + rearRise;
    };
    const evalCollarThick = (theta) => {
        const a = Math.abs(theta);
        return L.foamThick * (1.0 - 0.22 * Math.pow(a / Math.PI, 3));
    };

    // Plush rounded-pill cross-section: px = vertical (+Y), py = radial outward (+B)
    const foamProfile = [];
    const pSegs = 16;
    for (let i = 0; i < pSegs; i++) {
        const ang = (i / pSegs) * Math.PI * 2;
        const c = Math.cos(ang);
        const s = Math.sin(ang);
        const px = Math.sign(c) * Math.pow(Math.abs(c), 0.72) * 0.50;
        const py = Math.sign(s) * Math.pow(Math.abs(s), 0.78) * (s >= 0 ? 0.54 : 0.46);
        foamProfile.push([px, py]);
    }

    // 1. Primary Sculpted Foam Collar Body
    const coreSteps = 16;
    const corePath = [];
    const coreStations = [];
    const topRimPts = [];
    const botRimPts = [];
    for (let i = 0; i <= coreSteps; i++) {
        const t = i / coreSteps;
        const theta = -L.arcHalfRad + t * (L.arcHalfRad * 2);
        const yC = evalCollarY(theta);
        const hC = evalCollarH(theta);
        const thC = evalCollarThick(theta);
        const px = L.rMidX * Math.sin(theta);
        const pz = L.rMidZ * Math.cos(theta);
        corePath.push([px, yC, pz]);
        coreStations.push({ t, profile: foamProfile, scaleX: hC, scaleY: thC });
        topRimPts.push([px, yC + hC * 0.49, pz]);
        botRimPts.push([px, yC - hC * 0.49, pz]);
    }

    const foamCore = markNamedPart(makeMesh(
        'foam_collar_core',
        makeLoftSurface(corePath, coreStations, {
            tubularSeg: lodSeg(44, 24), radialSeg: lodSeg(16, 10),
            closed: false, normalHint: [0, 1, 0], smoothCapNormals: true
        }),
        matFoam
    ));
    animGroup.add(foamCore);

    // 2. Inner Comfort Liner Band (stepped inward to avoid coplanar overlap)
    const linerPath = [];
    const linerStations = [];
    const linerProfile = [
        [-0.44, -0.35], [0.44, -0.35], [0.48, 0.35], [-0.48, 0.35]
    ];
    for (let i = 0; i <= 12; i++) {
        const t = i / 12;
        const theta = -L.arcHalfRad * 0.94 + t * (L.arcHalfRad * 1.88);
        const yC = evalCollarY(theta);
        const hC = evalCollarH(theta) * 0.80;
        const rInX = L.rInnerX + 0.002 * L.S;
        const rInZ = L.rInnerZ + 0.002 * L.S;
        linerPath.push([rInX * Math.sin(theta), yC, rInZ * Math.cos(theta)]);
        linerStations.push({ t, profile: linerProfile, scaleX: hC, scaleY: 0.008 * L.S });
    }
    const innerLiner = makeMesh(
        'collar_inner_liner',
        makeLoftSurface(linerPath, linerStations, {
            tubularSeg: lodSeg(30, 18), radialSeg: 8, closed: false, normalHint: [0, 1, 0], smoothCapNormals: true
        }),
        matLiner
    );
    animGroup.add(innerLiner);

    // 3. Rolled Stockinette Top & Bottom Piping
    const pipingTop = markNamedPart(makeMesh(
        'collar_piping_top',
        makeTaperedTube(topRimPts, L.rPipe, lodSeg(36, 20), lodSeg(8, 6), { capEnds: true }),
        matPiping
    ));
    const pipingBot = markNamedPart(makeMesh(
        'collar_piping_bot',
        makeTaperedTube(botRimPts, L.rPipe, lodSeg(36, 20), lodSeg(8, 6), { capEnds: true }),
        matPiping
    ));
    animGroup.add(pipingTop, pipingBot);

    // 4. Lateral Stockinette Knit Seams & Rear End Comfort Caps
    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
        const seamTheta = sgn * 1.48;
        const seamY = evalCollarY(seamTheta);
        const seamH = evalCollarH(seamTheta);
        const sx = (L.rOuterX - 0.001 * L.S) * Math.sin(seamTheta);
        const sz = (L.rOuterZ - 0.001 * L.S) * Math.cos(seamTheta);
        const seamMesh = makeMesh(
            `collar_rib_seam_${side}`,
            makeTaperedTube(
                [[sx, seamY - seamH * 0.45, sz], [sx, seamY, sz], [sx, seamY + seamH * 0.45, sz]],
                [0.0038 * L.S, 0.0046 * L.S, 0.0038 * L.S], 8, 6, { capEnds: true }
            ),
            matPiping
        );
        animGroup.add(seamMesh);

        const endTheta = sgn * L.arcHalfRad;
        const endY = evalCollarY(endTheta);
        const endH = evalCollarH(endTheta) * 0.94;
        const endTh = evalCollarThick(endTheta) * 0.94;
        const capMesh = makeMesh(
            `rear_comfort_pad_${side}`,
            makeRoundedBox(0.016 * L.S, endH, endTh, 0.006 * L.S, 2, 2.5),
            matPiping
        );
        capMesh.position.set(L.rMidX * Math.sin(endTheta), endY, L.rMidZ * Math.cos(endTheta));
        capMesh.rotation.y = endTheta;
        animGroup.add(capMesh);
    }

    // 5. Optional Semi-Rigid Contoured Chin Support Bridge & Ventilation Ports (Structure Knob)
    if (hasChinInsert) {
        const chinGroup = markNamedPart(makeGroup('chin_support_assembly'));
        const bridgePath = [];
        const bridgeStations = [];
        const bridgeProfile = [
            [-0.48, -0.40], [0.48, -0.40], [0.42, 0.50], [-0.42, 0.50]
        ];
        const bSteps = 10;
        const bSpan = 0.78;
        for (let i = 0; i <= bSteps; i++) {
            const t = i / bSteps;
            const theta = -bSpan + t * (bSpan * 2);
            const yC = evalCollarY(theta);
            const hC = evalCollarH(theta) * (0.76 - 0.14 * Math.pow(Math.abs(theta) / bSpan, 2));
            const rBX = L.rOuterX + 0.0045 * L.S;
            const rBZ = L.rOuterZ + 0.0045 * L.S;
            bridgePath.push([rBX * Math.sin(theta), yC, rBZ * Math.cos(theta)]);
            bridgeStations.push({ t, profile: bridgeProfile, scaleX: hC, scaleY: 0.0095 * L.S });
        }
        const chinBridge = markNamedPart(makeMesh(
            'chin_support_bridge',
            makeLoftSurface(bridgePath, bridgeStations, {
                tubularSeg: lodSeg(24, 14), radialSeg: 8, closed: false, normalHint: [0, 1, 0], smoothCapNormals: true
            }),
            matPolymer
        ));
        chinGroup.add(chinBridge);

        // Ergonomic soft-touch chin rest lip along top front scoop
        const lipPts = [];
        for (let i = 0; i <= 8; i++) {
            const theta = -0.52 + (i / 8) * 1.04;
            const yTop = evalCollarY(theta) + evalCollarH(theta) * 0.49;
            lipPts.push([(L.rMidX + 0.005 * L.S) * Math.sin(theta), yTop + 0.003 * L.S, (L.rMidZ + 0.005 * L.S) * Math.cos(theta)]);
        }
        const chinLip = makeMesh(
            'chin_support_lip',
            makeTaperedTube(lipPts, [0.0055 * L.S, 0.0095 * L.S, 0.0055 * L.S], 16, 8, { capEnds: true }),
            matRubber
        );
        chinGroup.add(chinLip);

        // Central trachea airway ventilation bezel (+Z front)
        const frontY = evalCollarY(0);
        const ventBezel = markNamedPart(makeMesh(
            'trachea_vent_bezel',
            makeRecessedPanel(0.038 * L.S, 0.044 * L.S, 0.014 * L.S, 0.006 * L.S, 0.008 * L.S, 0.003 * L.S, { upAxis: '+z' }),
            matPolymer
        ));
        ventBezel.position.set(0, frontY - 0.002 * L.S, L.rOuterZ + 0.005 * L.S);
        chinGroup.add(ventBezel);

        // Twin vertical stiffening ribs & 4 molded lateral ventilation eyelets
        const eyeletGeo = makeLatheProfile([
            [0.0034 * L.S, -0.004 * L.S], [L.rEyelet, -0.004 * L.S],
            [L.rEyelet, 0.004 * L.S], [0.0034 * L.S, 0.004 * L.S],
            [0.0034 * L.S, -0.004 * L.S]
        ], lodSeg(12, 8));

        for (const [side, sgn] of [['l', 1], ['r', -1]]) {
            const ribTheta = sgn * 0.30;
            const ribMesh = makeMesh(
                `chin_rib_${side}`,
                makeRoundedBox(0.009 * L.S, evalCollarH(ribTheta) * 0.66, 0.012 * L.S, 0.003 * L.S, 2, 2.4),
                matRubber
            );
            ribMesh.position.set((L.rOuterX + 0.006 * L.S) * Math.sin(ribTheta), evalCollarY(ribTheta), (L.rOuterZ + 0.006 * L.S) * Math.cos(ribTheta));
            ribMesh.rotation.y = ribTheta;
            chinGroup.add(ribMesh);

            for (const [idx, eTheta] of [[1, sgn * 0.50], [2, sgn * 0.66]]) {
                const ey = makeMesh(`vent_eyelet_${side}${idx}`, eyeletGeo, matMetal);
                ey.position.set((L.rOuterX + 0.0075 * L.S) * Math.sin(eTheta), evalCollarY(eTheta), (L.rOuterZ + 0.0075 * L.S) * Math.cos(eTheta));
                ey.rotation.order = 'YXZ';
                ey.rotation.y = eTheta;
                ey.rotation.x = Math.PI * 0.5;
                chinGroup.add(ey);
            }
        }
        animGroup.add(chinGroup);
    }

    // 6. Rear Velcro Loop Landing Pad (Rear-Left Outer Surface, +X / -Z)
    const loopPath = [];
    const loopStations = [];
    const padProfile = [[-0.46, -0.45], [0.46, -0.45], [0.42, 0.50], [-0.42, 0.50]];
    const loopStart = Math.PI * 0.66;
    const loopEnd = Math.PI * 0.88;
    for (let i = 0; i <= 6; i++) {
        const t = i / 6;
        const theta = loopStart + t * (loopEnd - loopStart);
        const yC = evalCollarY(theta);
        loopPath.push([(L.rOuterX + 0.0025 * L.S) * Math.sin(theta), yC, (L.rOuterZ + 0.0025 * L.S) * Math.cos(theta)]);
        loopStations.push({ t, profile: padProfile, scaleX: L.baseH * 0.44, scaleY: 0.0065 * L.S });
    }
    const velcroLoopPad = markNamedPart(makeMesh(
        'velcro_loop_pad',
        makeLoftSurface(loopPath, loopStations, { tubularSeg: 14, radialSeg: 8, closed: false, normalHint: [0, 1, 0] }),
        matVelcro
    ));
    animGroup.add(velcroLoopPad);

    // Rear-Right Stitched Strap Anchor Bar & Metal Tension Loop
    const hingeY = evalCollarY(L.hingeTheta);
    const hingeX = (L.rOuterX + 0.004 * L.S) * Math.sin(L.hingeTheta);
    const hingeZ = (L.rOuterZ + 0.004 * L.S) * Math.cos(L.hingeTheta);

    const anchorBar = makeMesh(
        'velcro_anchor_bar',
        makeRoundedBox(0.016 * L.S, L.baseH * 0.48, 0.012 * L.S, 0.004 * L.S, 2, 2.4),
        matVelcro
    );
    anchorBar.position.set(hingeX - 0.006 * L.S, hingeY, hingeZ + 0.004 * L.S);
    anchorBar.rotation.y = L.hingeTheta;
    animGroup.add(anchorBar);

    const buckleLoop = makeMesh(
        'velcro_buckle_loop',
        makeRecessedPanel(0.018 * L.S, L.baseH * 0.44, 0.010 * L.S, 0.004 * L.S, 0.006 * L.S, 0.002 * L.S, { upAxis: '+z' }),
        matMetal
    );
    buckleLoop.position.set(hingeX - 0.002 * L.S, hingeY, hingeZ - 0.003 * L.S);
    buckleLoop.rotation.y = L.hingeTheta;
    animGroup.add(buckleLoop);

    // 7. Articulated Rear Velcro Closure Strap (Zeroed Pivot + Offset Group)
    const strapFlapPivot = markNamedPart(mountPivotAtLocal('strap_flap_pivot', animGroup, [hingeX, hingeY, hingeZ], {
        role: 'velcro_closure', kind: 'rigid_pivot', order: 'XYZ',
        axes: ['y'], limitsDeg: { y: [0, 85] }, defaultOpenRatio: 0
    }));
    const strapFlapOffset = makeOffsetGroup(strapFlapPivot, 'strap_flap_offset', { rot: [0, L.openRad, 0] });

    // Strap curves smoothly across -Z gap from hingeX to rear-left loop pad (+X)
    const strapTargetX = (L.rOuterX + 0.009 * L.S) * Math.sin(Math.PI * 0.72);
    const strapTargetZ = (L.rOuterZ + 0.009 * L.S) * Math.cos(Math.PI * 0.72);
    const strapSpanX = strapTargetX - hingeX;
    const strapSpanZ = strapTargetZ - hingeZ;
    const strapMidZ = -(L.rOuterZ + 0.014 * L.S) - hingeZ;

    const strapPts = [
        [0, 0, 0],
        [strapSpanX * 0.28, 0, strapMidZ * 0.82],
        [strapSpanX * 0.56, 0, strapMidZ],
        [strapSpanX * 0.82, 0, strapMidZ * 0.75 + strapSpanZ * 0.25],
        [strapSpanX, 0, strapSpanZ]
    ];
    const strapH = L.baseH * 0.36;
    const strapStations = strapPts.map((_, idx) => ({
        t: idx / (strapPts.length - 1),
        profile: padProfile,
        scaleX: strapH * (idx === strapPts.length - 1 ? 0.90 : 1.0),
        scaleY: 0.0068 * L.S
    }));
    const strapBand = markNamedPart(makeMesh(
        'velcro_strap_band',
        makeLoftSurface(strapPts, strapStations, { tubularSeg: 18, radialSeg: 8, closed: false, normalHint: [0, 1, 0] }),
        matVelcro
    ));
    strapFlapOffset.add(strapBand);

    // Inner hook-side gripping strip (visible when openAmount > 0)
    const hookStrip = makeMesh(
        'velcro_hook_backing',
        makeRoundedBox(strapSpanX * 0.44, strapH * 0.78, 0.0038 * L.S, 0.0015 * L.S, 2, 2.3),
        matRubber
    );
    hookStrip.position.set(strapSpanX * 0.68, 0, strapMidZ * 0.72 + 0.0035 * L.S);
    hookStrip.rotation.y = -0.26;
    strapFlapOffset.add(hookStrip);

    // Chunky Ergonomic Pull Tab at free end of strap
    const pullTab = markNamedPart(makeMesh(
        'velcro_pull_tab',
        makeRoundedBox(0.022 * L.S, strapH * 0.96, 0.0095 * L.S, 0.0035 * L.S, 2, 2.5),
        matRubber
    ));
    pullTab.position.set(strapSpanX + 0.009 * L.S, 0, strapSpanZ + 0.003 * L.S);
    pullTab.rotation.y = -0.45;
    strapFlapOffset.add(pullTab);

    for (const [idx, rx] of [[1, -0.0035 * L.S], [2, 0.0035 * L.S]]) {
        const ridge = makeMesh(
            `pull_tab_ridge_${idx}`,
            makeRoundedBox(0.0028 * L.S, strapH * 0.68, 0.0035 * L.S, 0.001 * L.S, 2, 2.2),
            matPiping
        );
        ridge.position.set(rx, 0, -0.0045 * L.S);
        pullTab.add(ridge);
    }

    // 8. Asymmetric Narrative Focal Details: Left Sizing Badge + Right Smart Posture Sensor Clip
    const tagTheta = 2.02;
    const tagW = 0.042 * L.S;
    const tagH = 0.029 * L.S;
    const sizeTagPlate = markNamedPart(makeMesh(
        'size_tag_plate',
        makeRoundedBox(tagW, tagH, 0.008 * L.S, 0.0025 * L.S, 2, 2.3),
        matPiping
    ));
    sizeTagPlate.position.set((L.rOuterX + 0.002 * L.S) * Math.sin(tagTheta), evalCollarY(tagTheta) - 0.004 * L.S, (L.rOuterZ + 0.002 * L.S) * Math.cos(tagTheta));
    sizeTagPlate.rotation.y = tagTheta;
    animGroup.add(sizeTagPlate);

    mountSurfaceDecal('size_tag_decal', sizeTagPlate, matSizeDecal, [tagW * 0.88, tagH * 0.84], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const sensorTheta = -1.32;
    const sensorGroup = markNamedPart(makeGroup('posture_sensor_clip'));
    sensorGroup.position.set((L.rOuterX + 0.002 * L.S) * Math.sin(sensorTheta), evalCollarY(sensorTheta) + 0.006 * L.S, (L.rOuterZ + 0.002 * L.S) * Math.cos(sensorTheta));
    sensorGroup.rotation.y = sensorTheta;

    const sensorHousing = makeMesh(
        'sensor_clip_housing',
        makeRoundedBox(0.024 * L.S, 0.032 * L.S, 0.012 * L.S, 0.0045 * L.S, 2, 2.5),
        matPolymer
    );
    const sensorBezel = makeMesh(
        'sensor_clip_bezel',
        makeRecessedPanel(0.018 * L.S, 0.022 * L.S, 0.006 * L.S, 0.003 * L.S, 0.0035 * L.S, 0.0015 * L.S, { upAxis: '+z' }),
        matMetal
    );
    sensorBezel.position.set(0, 0, 0.005 * L.S);
    const sensorLed = makeMesh(
        'sensor_led_lens',
        makeRoundedBox(0.006 * L.S, 0.010 * L.S, 0.004 * L.S, 0.002 * L.S, 2, 2.4),
        matLed,
        false
    );
    sensorLed.position.set(0, 0.002 * L.S, 0.0075 * L.S);
    sensorGroup.add(sensorHousing, sensorBezel, sensorLed);
    animGroup.add(sensorGroup);

    // 9. Standard Wearable Socket & Analytical Colliders
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'face_wear' });
    addAutoCollider([foamCore], { name: 'col_collar_body', type: 'box', parentNode: animGroup, layer: 'equipment' });
    addCollider({
        name: 'col_velcro_strap', type: 'box', parentNode: strapFlapPivot,
        center: [strapSpanX * 0.5, 0, strapMidZ * 0.5],
        halfExtents: [Math.abs(strapSpanX) * 0.55, strapH * 0.52, 0.014 * L.S],
        layer: 'equipment'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked',
        rigMetrics: {}
    });
}