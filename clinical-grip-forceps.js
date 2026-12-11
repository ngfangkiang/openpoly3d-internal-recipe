// Asset: clinical_grip_forceps | Pack: science_edu | OpenPoly3D V1.0 Recipe
// Clinical locking grip forceps with articulated box-lock jaws, serrated inserts, ratchet catch & optional display pedestal.
export const meta = {
    id: 'clinical_grip_forceps',
    name: 'Clinical Locking Grip Forceps',
    pack: 'science_edu',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'articulated_tool'],
    sceneTags: ['medical', 'clinical', 'surgical', 'forceps', 'laboratory', 'science', 'instrument', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'surgical_steel', options: ['surgical_steel', 'titanium_gold', 'matte_obsidian'] },
        jawLength: { type: 'number', group: 'proportion', default: 0.42, min: 0.32, max: 0.54, step: 0.02 },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        jawStyle: { type: 'select', group: 'structure', default: 'serrated_straight', options: ['serrated_straight', 'curved_hemostat', 'alligator_tooth'] },
        hasPedestal: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.25, min: 0.0, max: 1.0, step: 0.05 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Surgical Steel Showcase',
            values: { colorway: 'surgical_steel', jawLength: 0.42, scale: 1.0, jawStyle: 'serrated_straight', hasPedestal: true, openAmount: 0.25, nightMode: false }
        },
        compact_min: {
            label: 'Compact Closed Forceps',
            values: { colorway: 'surgical_steel', jawLength: 0.34, scale: 0.85, jawStyle: 'serrated_straight', hasPedestal: false, openAmount: 0.0, nightMode: false }
        },
        grand_max: {
            label: 'Titanium Alligator Display',
            values: { colorway: 'titanium_gold', jawLength: 0.52, scale: 1.18, jawStyle: 'alligator_tooth', hasPedestal: true, openAmount: 0.75, nightMode: false }
        },
        night_or_state: {
            label: 'Night Telemetry Hemostat',
            values: { colorway: 'matte_obsidian', jawLength: 0.44, scale: 1.0, jawStyle: 'curved_hemostat', hasPedestal: true, openAmount: 0.50, nightMode: true }
        },
        alt_silhouette: {
            label: 'Open Curved Hemostat',
            values: { colorway: 'titanium_gold', jawLength: 0.46, scale: 1.05, jawStyle: 'curved_hemostat', hasPedestal: false, openAmount: 0.85, nightMode: false }
        }
    },
    relatedAssets: ['precision_lab_microscope', 'sterile_scalpel_set', 'digital_pipette_stand', 'autoclave_instrument_tray'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['surgical_steel', 'titanium_gold', 'matte_obsidian'], 'surgical_steel');
    const jawLength = clamp(options.jawLength, 0.32, 0.54, 0.42);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);
    const jawStyle = pick(options.jawStyle, ['serrated_straight', 'curved_hemostat', 'alligator_tooth'], 'serrated_straight');
    const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.25);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, jawLength, scale: S, jawStyle, hasPedestal, openAmount, nightMode });

    const PALETTES = {
        surgical_steel: {
            steel: '#C4CFD9',
            hardware: '#D4A24C',
            silicone: '#2F6FD6',
            enamel: '#E6EEF5',
            plinth: '#262C36',
            glow: '#00E5FF'
        },
        titanium_gold: {
            steel: '#B2BECB',
            hardware: '#E0AE52',
            silicone: '#3B8C5A',
            enamel: '#F0ECE3',
            plinth: '#2A2622',
            glow: '#FF9E2C'
        },
        matte_obsidian: {
            steel: '#444C58',
            hardware: '#C9973E',
            silicone: '#C93B4B',
            enamel: '#313844',
            plinth: '#1D2129',
            glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.surgical_steel;

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const smooth = clamp(roleProfile.smoothness, 2.35, 2.65, 2.55);
    const plinthH = 0.14 * S;
    const shankLen = 0.46 * S;
    const ringRx = 0.098 * S;
    const ringRy = 0.128 * S;
    const rRingTube = 0.022 * S;
    const pivotY = (hasPedestal ? plinthH + 0.09 * S : 0.02 * S) + shankLen + ringRy + rRingTube;

    const L = strictLayout({
        S,
        smooth,
        plinthW: 0.74 * S,
        plinthH,
        plinthD: 0.52 * S,
        jawLen: jawLength * S,
        shankLen,
        ringRx,
        ringRy,
        rRingTube,
        pivotY,
        bossThick: 0.024 * S,
        bossZ: 0.017 * S,
        rBolt: 0.026 * S,
        rHub: 0.064 * S,
        openRad: openAmount * 0.34,
        ringCenterX: 0.168 * S,
        ringCenterY: -(shankLen + ringRy * 0.52)
    });

    const matSteel = makeMat('mat_forceps_steel', 'primary_surface', {
        color: pal.steel,
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.92,
        microKind: 'metal',
        weathering: 'subtle'
    });
    const matHardware = makeMat('mat_forceps_hardware', 'metal_hardware', {
        color: pal.hardware,
        roughness: 0.22,
        metalness: 0.58,
        hdrMetalness: 0.94,
        microKind: 'metal'
    });
    const matSilicone = makeMat('mat_forceps_silicone', 'secondary_trim', {
        color: pal.silicone,
        roughness: 0.84,
        metalness: 0.04,
        microKind: 'rubber'
    });
    const matEnamel = makeMat('mat_forceps_enamel', 'cloth_accent', {
        color: pal.enamel,
        roughness: 0.42,
        metalness: 0.08,
        hdrClearcoat: 0.55
    });
    const matPlinth = makeMat('mat_forceps_plinth', 'stone_mineral', {
        color: pal.plinth,
        roughness: 0.86,
        metalness: 0.04,
        microKind: 'rubber'
    });
    const matGlow = makeMat('mat_forceps_glow', 'emissive_core', {
        color: pal.glow,
        roughness: 0.12,
        metalness: 0.08,
        emissive: pal.glow,
        emissiveIntensity: nightMode ? 1.45 : 0.30,
        dayEmissive: pal.glow,
        dayEmissiveIntensity: 0.30,
        nightEmissive: pal.glow,
        nightEmissiveIntensity: 1.45
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.surgical_steel;
        if (matByName.mat_forceps_steel) matByName.mat_forceps_steel.color.set(p.steel);
        if (matByName.mat_forceps_hardware) matByName.mat_forceps_hardware.color.set(p.hardware);
        if (matByName.mat_forceps_silicone) matByName.mat_forceps_silicone.color.set(p.silicone);
        if (matByName.mat_forceps_enamel) matByName.mat_forceps_enamel.color.set(p.enamel);
        if (matByName.mat_forceps_plinth) matByName.mat_forceps_plinth.color.set(p.plinth);
        if (matByName.mat_forceps_glow) {
            matByName.mat_forceps_glow.color.set(p.glow);
            setDayEmissive(matByName.mat_forceps_glow, p.glow, 0.30);
            setNightEmissive(matByName.mat_forceps_glow, p.glow, 1.45);
        }
        if (matByName.mat_forceps_plaque_decal) {
            setDayEmissive(matByName.mat_forceps_plaque_decal, p.glow, 0.25);
            setNightEmissive(matByName.mat_forceps_plaque_decal, p.glow, 1.25);
        }
    });

    // ---- 1. Stationary Box-Lock Pivot Pin & Calibration Hub ----
    const hubGroup = markNamedPart(mountPivotAtLocal('box_lock_hub', animGroup, [0, L.pivotY, 0]));

    const boltProfile = [
        [0, -0.044 * S],
        [L.rBolt * 1.18, -0.044 * S],
        [L.rBolt * 1.24, -0.036 * S],
        [L.rBolt, -0.034 * S],
        [L.rBolt, 0.034 * S],
        [L.rBolt * 1.26, 0.036 * S],
        [L.rBolt * 1.20, 0.046 * S],
        [L.rBolt * 0.78, 0.050 * S],
        [0, 0.050 * S]
    ];
    const boltGeo = makeLatheProfile(boltProfile, 16, null, 35);
    const boltMesh = markNamedPart(makeMesh('box_lock_pivot_pin', boltGeo, matHardware));
    boltMesh.rotation.x = Math.PI * 0.5;
    hubGroup.add(boltMesh);

    const washerGeo = makeLatheProfile([
        [0, -0.004 * S],
        [L.rHub * 0.86, -0.004 * S],
        [L.rHub * 0.86, 0.004 * S],
        [0, 0.004 * S]
    ], 16, null, 35);
    const washerMesh = makeMesh('box_lock_friction_washer', washerGeo, matHardware);
    washerMesh.rotation.x = Math.PI * 0.5;
    hubGroup.add(washerMesh);

    const ledRingGeo = new THREE.TorusGeometry(L.rBolt * 1.38, 0.0065 * S, 8, 24);
    const ledRing = markNamedPart(makeMesh('box_lock_status_ring', ledRingGeo, matGlow, false));
    ledRing.position.set(0, 0, 0.038 * S);
    hubGroup.add(ledRing);
    ledRingGeo.dispose();

    const rearCapGeo = makeLatheProfile([
        [0, -0.052 * S],
        [L.rBolt * 1.55, -0.052 * S],
        [L.rBolt * 1.62, -0.042 * S],
        [L.rBolt * 1.35, -0.034 * S],
        [0, -0.034 * S]
    ], 16, null, 35);
    const rearCap = makeMesh('box_lock_rear_cap', rearCapGeo, matEnamel);
    rearCap.rotation.x = Math.PI * 0.5;
    hubGroup.add(rearCap);

    const matRearDial = makeCanvasDecal('mat_forceps_rear_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E242E';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.hardware;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = '#E8EEF4';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('ISO-13485', w * 0.5, h * 0.48, w * 0.72);
        ctx2d.fillStyle = pal.glow;
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.fillText('GRIP-01', w * 0.5, h * 0.68, w * 0.65);
    }, { size: 256, clipCircle: true, roughness: 0.35, metalness: 0.25 });
    mountSurfaceDecal('box_lock_rear_badge', rearCap, matRearDial, [L.rBolt * 2.5, L.rBolt * 2.5], {
        face: '-z',
        shape: 'circle',
        surfaceOffset: 0.004 * S,
        parent: hubGroup
    });

    // ---- 2. Articulated Twin Forceps Arms (Zeroed Pivots + Offset Groups) ----
    const armConfigs = [
        { tag: 'l', jawSide: 1, zBoss: L.bossZ, openZ: -L.openRad, limitsZ: [-22, 6], toothShift: 0 },
        { tag: 'r', jawSide: -1, zBoss: -L.bossZ, openZ: L.openRad, limitsZ: [-6, 22], toothShift: 0.5 }
    ];

    for (const cfg of armConfigs) {
        const s = cfg.jawSide; // +1 = upper jaw on +X, lower ring on -X
        const armPivot = markNamedPart(mountPivotAtLocal(`jaw_${cfg.tag}_pivot`, animGroup, [0, L.pivotY, 0], {
            role: 'jaw_hinge',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['z'],
            limitsDeg: { z: cfg.limitsZ }
        }));
        const armHost = makeOffsetGroup(armPivot, `jaw_${cfg.tag}_offset`, { rot: [0, 0, cfg.openZ], pos: [0, 0, 0] });

        // Box-lock sculpted shoulder boss (stepped cleanly in Z to prevent crossover Z-fighting)
        const bossPts = [
            [-0.048 * S, -0.056 * S],
            [0.048 * S, -0.056 * S],
            [0.062 * S, 0.0],
            [0.046 * S, 0.062 * S],
            [-0.046 * S, 0.062 * S],
            [-0.062 * S, 0.0]
        ];
        const bossGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bossPts, L.bossThick, 0.005 * S, {
            axis: 'z',
            cornerRadius: 0.014 * S,
            bevelSegments: 2
        }), 0.12);
        const bossMesh = markNamedPart(makeMesh(`arm_${cfg.tag}_box_boss`, bossGeo, matSteel));
        bossMesh.position.set(0, 0, cfg.zBoss);
        armHost.add(bossMesh);

        // Sculpted jaw neck bridge stepping from zBoss smoothly to z = 0
        const neckPath = [
            [s * 0.012 * S, 0.045 * S, cfg.zBoss],
            [s * 0.022 * S, 0.085 * S, cfg.zBoss * 0.45],
            [s * 0.028 * S, 0.130 * S, 0]
        ];
        const neckGeo = makeTaperedTube(neckPath, [0.024 * S, 0.022 * S, 0.020 * S], 10, 10, {
            profile: 'rect',
            aspect: 0.72,
            normalHint: [0, 0, 1]
        });
        armHost.add(makeMesh(`arm_${cfg.tag}_jaw_neck`, neckGeo, matSteel));

        // Upper clamping jaw blade (3 distinct structural silhouettes via jawStyle)
        const jStart = 0.115 * S;
        const jEnd = L.jawLen;
        const jSpan = jEnd - jStart;
        let jawPts;
        if (jawStyle === 'curved_hemostat') {
            jawPts = [
                [s * 0.005 * S, jStart],
                [s * 0.052 * S, jStart],
                [s * 0.066 * S, jStart + jSpan * 0.36],
                [s * 0.054 * S, jStart + jSpan * 0.74],
                [s * 0.028 * S, jEnd],
                [s * 0.005 * S, jEnd - 0.012 * S],
                [s * 0.014 * S, jStart + jSpan * 0.62],
                [s * 0.005 * S, jStart + jSpan * 0.28]
            ];
        } else if (jawStyle === 'alligator_tooth') {
            jawPts = [
                [s * 0.005 * S, jStart],
                [s * 0.056 * S, jStart],
                [s * 0.062 * S, jStart + jSpan * 0.45],
                [s * 0.072 * S, jStart + jSpan * 0.78],
                [s * 0.046 * S, jEnd],
                [s * 0.006 * S, jEnd - 0.008 * S],
                [s * 0.012 * S, jStart + jSpan * 0.74],
                [s * 0.005 * S, jStart + jSpan * 0.35]
            ];
        } else {
            jawPts = [
                [s * 0.005 * S, jStart],
                [s * 0.052 * S, jStart],
                [s * 0.046 * S, jStart + jSpan * 0.48],
                [s * 0.034 * S, jStart + jSpan * 0.85],
                [s * 0.020 * S, jEnd],
                [s * 0.005 * S, jEnd - 0.006 * S]
            ];
        }
        if (s < 0) jawPts.reverse();

        const jawDepth = (jawStyle === 'alligator_tooth' ? 0.038 : 0.032) * S;
        const jawGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(jawPts, jawDepth, 0.005 * S, {
            axis: 'z',
            cornerRadius: 0.008 * S,
            bevelSegments: 2
        }), 0.15);
        const jawMesh = markNamedPart(makeMesh(`arm_${cfg.tag}_jaw_blade`, jawGeo, matSteel));
        if (jawStyle === 'curved_hemostat') {
            jawMesh.rotation.x = 0.14;
            jawMesh.position.set(0, 0, 0.014 * S);
        }
        armHost.add(jawMesh);

        // Tungsten-carbide gold distal grip insert on outer jaw flank
        const insertH = jSpan * 0.54;
        const insertMesh = makeMesh(
            `arm_${cfg.tag}_carbide_insert`,
            makeRoundedBox(0.014 * S, insertH, jawDepth * 0.76, 0.004 * S, 2, L.smooth),
            matHardware
        );
        const insertY = jStart + jSpan * 0.62;
        insertMesh.position.set(s * 0.024 * S, insertY, jawStyle === 'curved_hemostat' ? 0.026 * S : 0);
        if (jawStyle === 'curved_hemostat') insertMesh.rotation.x = 0.14;
        armHost.add(insertMesh);

        // Interlocking serrated gripping teeth along the inner jaw edge
        const toothCount = jawStyle === 'alligator_tooth' ? 5 : 4;
        const toothGeo = makeRoundedBox(
            (jawStyle === 'alligator_tooth' ? 0.016 : 0.011) * S,
            (jawStyle === 'alligator_tooth' ? 0.022 : 0.016) * S,
            jawDepth * 0.86,
            0.003 * S,
            2,
            2.4
        );
        for (let ti = 0; ti < toothCount; ti++) {
            const frac = (ti + 0.35 + cfg.toothShift * 0.45) / (toothCount + 0.5);
            const ty = jStart + jSpan * (0.24 + frac * 0.66);
            const tooth = makeMesh(`arm_${cfg.tag}_jaw_tooth_${ti + 1}`, toothGeo, matHardware);
            const zCurve = jawStyle === 'curved_hemostat' ? (ty - jStart) * 0.14 + 0.010 * S : 0;
            tooth.position.set(s * 0.009 * S, ty, zCurve);
            armHost.add(tooth);
        }
        toothGeo.dispose();

        // Swept lower shank from box-lock down to ergonomic finger ring
        const shankPts = [
            [-s * 0.010 * S, -0.042 * S, cfg.zBoss],
            [-s * 0.042 * S, -L.shankLen * 0.28, cfg.zBoss * 0.55],
            [-s * 0.092 * S, -L.shankLen * 0.64, cfg.zBoss * 0.15],
            [-s * 0.132 * S, -L.shankLen * 0.98, 0]
        ];
        const shankGeo = makeTaperedTube(shankPts, [0.024 * S, 0.021 * S, 0.019 * S, 0.020 * S], 16, 10, {
            profile: 'd_trim',
            aspect: 0.78,
            normalHint: [0, 0, 1]
        });
        armHost.add(markNamedPart(makeMesh(`arm_${cfg.tag}_shank`, shankGeo, matSteel)));

        // Gold grip ferrule collar mid-shank
        const ferruleMesh = makeMesh(
            `arm_${cfg.tag}_shank_ferrule`,
            makeRoundedBox(0.050 * S, 0.036 * S, 0.044 * S, 0.008 * S, 2, L.smooth),
            matHardware
        );
        ferruleMesh.position.set(-s * 0.068 * S, -L.shankLen * 0.46, cfg.zBoss * 0.35);
        ferruleMesh.rotation.z = -s * 0.22;
        armHost.add(ferruleMesh);

        // Stepped ratchet locking rack projecting inward above the finger rings (Z-staggered for zero clip)
        const ratchetY = -L.shankLen * 0.80;
        const ratchetZ = s * 0.012 * S;
        const ratchetBar = makeMesh(
            `arm_${cfg.tag}_ratchet_bar`,
            makeRoundedBox(0.118 * S, 0.024 * S, 0.016 * S, 0.005 * S, 2, L.smooth),
            matSteel
        );
        ratchetBar.position.set(-s * 0.062 * S, ratchetY, ratchetZ);
        armHost.add(ratchetBar);

        const rToothGeo = makeRoundedBox(0.014 * S, 0.016 * S, 0.014 * S, 0.003 * S, 2, 2.4);
        for (let ri = 0; ri < 3; ri++) {
            const rTooth = makeMesh(`arm_${cfg.tag}_ratchet_catch_${ri + 1}`, rToothGeo, matHardware);
            rTooth.position.set(-s * (0.020 + ri * 0.024) * S, ratchetY + 0.013 * S, ratchetZ);
            armHost.add(rTooth);
        }
        rToothGeo.dispose();

        // Ergonomic oval finger ring (closed tapered tube) + inner tactile silicone cushion
        const ringSegs = 24;
        const outerLoopPts = [];
        const innerLoopPts = [];
        for (let k = 0; k < ringSegs; k++) {
            const ang = (k / ringSegs) * Math.PI * 2;
            const cx = -s * L.ringCenterX;
            const cy = L.ringCenterY;
            outerLoopPts.push([cx + Math.cos(ang) * L.ringRx, cy + Math.sin(ang) * L.ringRy, 0]);
            innerLoopPts.push([cx + Math.cos(ang) * (L.ringRx - 0.018 * S), cy + Math.sin(ang) * (L.ringRy - 0.018 * S), 0]);
        }
        const ringGeo = makeTaperedTube(outerLoopPts, L.rRingTube, 28, 10, {
            closed: true,
            profile: 'round',
            normalHint: [0, 0, 1]
        });
        armHost.add(markNamedPart(makeMesh(`arm_${cfg.tag}_finger_ring`, ringGeo, matSteel)));

        const cushionGeo = makeTaperedTube(innerLoopPts, L.rRingTube * 0.62, 24, 8, {
            closed: true,
            profile: 'round',
            normalHint: [0, 0, 1]
        });
        armHost.add(markNamedPart(makeMesh(`arm_${cfg.tag}_silicone_grip`, cushionGeo, matSilicone)));
    }

    // ---- 3. Optional Clinical Autoclave Display Pedestal & Spec Plaque ----
    if (hasPedestal) {
        const plinth = markNamedPart(makeMesh(
            'clinical_plinth_base',
            makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.032 * S, 3, L.smooth),
            matPlinth
        ));
        plinth.position.set(0, L.plinthH * 0.5, 0);
        animGroup.add(plinth);

        const footGeo = makeRoundedBox(0.11 * S, 0.024 * S, 0.11 * S, 0.008 * S, 2, L.smooth);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matHardware);
                foot.position.set(sx * (L.plinthW * 0.39), 0.012 * S, sz * (L.plinthD * 0.36));
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        // Recessed autoclave stainless tray deck on top of plinth
        const trayDeck = markNamedPart(makeMesh(
            'clinical_autoclave_tray',
            makeRecessedPanel(L.plinthW * 0.84, 0.044 * S, L.plinthD * 0.78, 0.036 * S, 0.022 * S, 0.008 * S, { upAxis: '+y' }),
            matEnamel
        ));
        trayDeck.position.set(0, L.plinthH + 0.008 * S, 0);
        animGroup.add(trayDeck);

        // Rear curved stainless display spine anchoring cleanly to rear of box-lock hub (zero arm interference)
        const spinePts = [
            [0, L.plinthH + 0.005 * S, -0.155 * S],
            [0, L.plinthH + (L.pivotY - L.plinthH) * 0.36, -0.175 * S],
            [0, L.pivotY - 0.06 * S, -0.135 * S],
            [0, L.pivotY, -0.046 * S]
        ];
        const spineGeo = makeTaperedTube(spinePts, [0.032 * S, 0.026 * S, 0.022 * S, 0.024 * S], 18, 12, {
            profile: 'rect',
            aspect: 0.70,
            normalHint: [1, 0, 0]
        });
        animGroup.add(markNamedPart(makeMesh('clinical_display_spine', spineGeo, matSteel)));

        const spineFlange = makeMesh(
            'clinical_spine_flange',
            makeRoundedBox(0.16 * S, 0.034 * S, 0.14 * S, 0.012 * S, 2, L.smooth),
            matHardware
        );
        spineFlange.position.set(0, L.plinthH + 0.016 * S, -0.155 * S);
        animGroup.add(spineFlange);

        // Front anodized instrument specification plaque (mountOnBounds + mountSurfaceDecal)
        const plaqueBezel = markNamedPart(makeMesh(
            'clinical_plaque_bezel',
            makeRoundedBox(0.36 * S, 0.092 * S, 0.040 * S, 0.010 * S, 2, L.smooth),
            matEnamel
        ));
        mountOnBounds(plaqueBezel, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

        const matPlaque = makeCanvasDecal('mat_forceps_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#141922';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = pal.glow;
            ctx2d.lineWidth = 6;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = pal.hardware;
            ctx2d.fillRect(26, 28, 12, h - 56);
            ctx2d.fillStyle = '#F2F6FA';
            ctx2d.font = 'bold 42px sans-serif';
            ctx2d.textAlign = 'left';
            ctx2d.fillText('GRIP FORCEPS // 01', 54, 72, w - 80);
            ctx2d.fillStyle = pal.glow;
            ctx2d.font = 'bold 28px monospace';
            const subLabel = jawStyle === 'alligator_tooth' ? 'ALLIGATOR SERRATED · TI' : jawStyle === 'curved_hemostat' ? 'CURVED HEMOSTAT · 316L' : 'STRAIGHT LOCK · 316L';
            ctx2d.fillText(subLabel, 54, 122, w - 80);
        }, {
            width: 512,
            height: 160,
            transparent: false,
            dayEmissive: pal.glow,
            dayEmissiveIntensity: 0.25,
            nightEmissive: pal.glow,
            nightEmissiveIntensity: 1.25
        });
        mountSurfaceDecal('clinical_plaque_face', plaqueBezel, matPlaque, [0.31 * S, 0.068 * S], {
            face: '+z',
            surfaceOffset: 0.0045 * S,
            parent: animGroup
        });

        // Rear calibration vent plate for BACK 3/4 inspection polish
        const rearPlate = makeMesh(
            'clinical_plinth_rear_plate',
            makeRecessedPanel(0.32 * S, 0.076 * S, 0.024 * S, 0.016 * S, 0.012 * S, 0.004 * S),
            matSteel
        );
        rearPlate.rotation.y = Math.PI;
        rearPlate.position.set(0, L.plinthH * 0.5, -L.plinthD * 0.5 - 0.004 * S);
        animGroup.add(rearPlate);

        const rivetGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
        for (const sx of [-1, 1]) {
            const rivet = makeMesh(`plinth_rear_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matHardware);
            rivet.position.set(sx * 0.135 * S, L.plinthH * 0.5, -L.plinthD * 0.5 - 0.016 * S);
            animGroup.add(rivet);
        }
        rivetGeo.dispose();
    }

    // ---- 4. Sockets & Colliders ----
    addSocket('label_anchor', animGroup, [0, L.pivotY + L.jawLen + 0.12 * S, 0], [0, 0, 0], {
        accepts: ['vfx_status']
    });
    addSocket('grip', animGroup, [0, L.pivotY - L.shankLen * 0.72, 0], [0, 0, 0], {
        provides: 'tool'
    });

    addAutoCollider(animGroup, { name: 'col_forceps_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {}
    });
}