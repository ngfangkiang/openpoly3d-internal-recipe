// Asset: compound_fly_eyes | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Faceted compound fly-eye goggles with flip-up brow hinge, foldable temples, ocelli triad & optional aristate antennae.

export const meta = {
    id: 'compound_fly_eyes',
    name: 'Compound Fly Eyes',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.26, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_face', 'foldable_temples', 'flip_up_goggles'],
    sceneTags: ['face_wear', 'goggles', 'insect', 'wearable', 'eyewear', 'fly_eyes'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'emerald_housefly', options: ['emerald_housefly', 'crimson_fruitfly', 'brass_clockwork'] },
        fitClearance: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.15, step: 0.05 },
        eyeDomeRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.1 },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        hasAntennae: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Emerald Housefly', values: { colorway: 'emerald_housefly', fitClearance: 1.0, eyeDomeRatio: 1.0, openAmount: 0.0, hasAntennae: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Fruitfly', values: { colorway: 'crimson_fruitfly', fitClearance: 0.9, eyeDomeRatio: 0.85, openAmount: 0.0, hasAntennae: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Clockwork', values: { colorway: 'brass_clockwork', fitClearance: 1.15, eyeDomeRatio: 1.25, openAmount: 0.0, hasAntennae: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Night Scan Flip-Up', values: { colorway: 'emerald_housefly', fitClearance: 1.0, eyeDomeRatio: 1.1, openAmount: 0.6, hasAntennae: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Sleek Crimson', values: { colorway: 'crimson_fruitfly', fitClearance: 1.05, eyeDomeRatio: 1.15, openAmount: 0.2, hasAntennae: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['chitin_beetle_wings', 'monarch_antennae_headband', 'alchemist_brass_goggles', 'cyber_optic_visor'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, strictLayout,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['emerald_housefly', 'crimson_fruitfly', 'brass_clockwork'], 'emerald_housefly');
    const fitClearance = clamp(options.fitClearance, 0.9, 1.15, 1.0);
    const eyeDomeRatio = clamp(options.eyeDomeRatio, 0.85, 1.25, 1.0);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const hasAntennae = options.hasAntennae !== undefined ? Boolean(options.hasAntennae) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, fitClearance, eyeDomeRatio, openAmount, hasAntennae, nightMode, scale: S });

    const PALETTES = {
        emerald_housefly: { frame: '#2E4A3E', hardware: '#D4A24C', cushion: '#3A322C', lens: '#3B9E6C', glow: '#00E5FF' },
        crimson_fruitfly: { frame: '#4A3528', hardware: '#B8C4D0', cushion: '#2E2B2E', lens: '#C93B4B', glow: '#FF9E2C' },
        brass_clockwork: { frame: '#5A3A22', hardware: '#D4A24C', cushion: '#3A414A', lens: '#2F6FD6', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.emerald_housefly;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('face_wear', { fitClearance, buildWidth: roleProfile.hostBuildWidth });

    const templeHalfW = (clr.templeHalfW || 0.215) * S;
    const templeLen = (clr.templeLen || 0.26) * S;
    const rEye = 0.068 * S * eyeDomeRatio;
    const eyeOffsetX = Math.max(rEye * 1.14, templeHalfW * 0.45);
    const browHingeY = rEye * 0.92 + 0.016 * S;

    const L = strictLayout({
        S,
        templeHalfW,
        templeLen,
        templeY: 0.022 * S,
        templeStartZ: -0.012 * S,
        rEye,
        rBezel: rEye + 0.014 * S,
        rOcellus: 0.0095 * S,
        rRivet: 0.0055 * S,
        eyeOffsetX,
        eyeZ: 0.026 * S,
        browHingeY,
        browHingeZ: 0.012 * S,
        flipRad: (openAmount * 76 * Math.PI) / 180
    });

    const matFrame = makeMat('mat_chitin_frame', 'primary_surface', {
        color: pal.frame, roughness: 0.44, metalness: 0.08, microKind: 'scales'
    });
    const matHardware = makeMat('mat_hardware_brass', 'metal_hardware', {
        color: pal.hardware, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matCushion = makeMat('mat_cushion_pad', 'cloth_accent', {
        color: pal.cushion, roughness: 0.86, metalness: 0.02, microKind: 'leather'
    });
    const matLens = makeMat('mat_ommatidia_lens', 'glass_clear', {
        color: pal.lens, roughness: 0.10, metalness: 0.36, hdrMetalness: 0.65,
        clearcoat: 1.0, clearcoatRoughness: 0.08
    });
    const matBacking = makeMat('mat_eye_backing', 'secondary_trim', {
        color: '#22262B', roughness: 0.78, metalness: 0.06
    });
    const matGlow = makeMat('mat_ocelli_glow', 'emissive_core', {
        color: pal.glow, roughness: 0.12, metalness: 0.12,
        emissive: pal.glow, emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.25,
        nightEmissive: pal.glow, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matHexDecal = makeCanvasDecal('mat_ommatidia_hex', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const hexR = w * 0.048;
        const dx = hexR * 1.5;
        const dy = hexR * Math.sqrt(3);
        ctx.strokeStyle = 'rgba(12, 18, 22, 0.52)';
        ctx.lineWidth = Math.max(2, w * 0.008);
        for (let col = -7; col <= 7; col++) {
            for (let row = -7; row <= 7; row++) {
                const px = cx + col * dx;
                const py = cy + row * dy + (Math.abs(col) % 2 === 1 ? dy * 0.5 : 0);
                const dist = Math.hypot(px - cx, py - cy);
                if (dist > w * 0.45) continue;
                ctx.beginPath();
                for (let k = 0; k < 6; k++) {
                    const a = (k * Math.PI) / 3;
                    const vx = px + Math.cos(a) * hexR * 0.92;
                    const vy = py + Math.sin(a) * hexR * 0.92;
                    if (k === 0) ctx.moveTo(vx, vy);
                    else ctx.lineTo(vx, vy);
                }
                ctx.closePath();
                const shade = Math.max(0.06, 0.24 - (dist / (w * 0.48)) * 0.18);
                ctx.fillStyle = `rgba(255, 255, 255, ${shade.toFixed(3)})`;
                ctx.fill();
                ctx.stroke();
            }
        }
        const grad = ctx.createRadialGradient(cx, cy, w * 0.02, cx, cy, w * 0.16);
        grad.addColorStop(0, 'rgba(8, 12, 16, 0.65)');
        grad.addColorStop(1, 'rgba(8, 12, 16, 0.0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.16, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 512, clipCircle: true, transparent: true, roughness: 0.14, metalness: 0.18 });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.emerald_housefly;
        if (matByName.mat_chitin_frame) matByName.mat_chitin_frame.color.set(p.frame);
        if (matByName.mat_hardware_brass) matByName.mat_hardware_brass.color.set(p.hardware);
        if (matByName.mat_cushion_pad) matByName.mat_cushion_pad.color.set(p.cushion);
        if (matByName.mat_ommatidia_lens) matByName.mat_ommatidia_lens.color.set(p.lens);
        if (matByName.mat_ocelli_glow) {
            matByName.mat_ocelli_glow.color.set(p.glow);
            setDayEmissive(matByName.mat_ocelli_glow, p.glow, 0.25);
            setNightEmissive(matByName.mat_ocelli_glow, p.glow, 1.45);
        }
    });

    // ---- 1. Static Nose Bridge & Brow Carrier Chassis (animGroup) ----
    const noseBridgePts = [
        [-0.032 * S, -0.020 * S, 0.002 * S],
        [-0.018 * S, 0.008 * S, 0.008 * S],
        [0, 0.018 * S, 0.012 * S],
        [0.018 * S, 0.008 * S, 0.008 * S],
        [0.032 * S, -0.020 * S, 0.002 * S]
    ];
    const noseBridge = markNamedPart(makeMesh('nose_bridge_arch', makeTaperedTube(noseBridgePts, [0.009 * S, 0.011 * S, 0.013 * S, 0.011 * S, 0.009 * S], 12, 8), matFrame));
    animGroup.add(noseBridge);

    const browCarrierPts = [
        [-L.templeHalfW + 0.006 * S, L.templeY, L.templeStartZ],
        [-L.templeHalfW * 0.72, L.browHingeY - 0.006 * S, 0.006 * S],
        [0, L.browHingeY, L.browHingeZ],
        [L.templeHalfW * 0.72, L.browHingeY - 0.006 * S, 0.006 * S],
        [L.templeHalfW - 0.006 * S, L.templeY, L.templeStartZ]
    ];
    const browCarrier = markNamedPart(makeMesh('brow_carrier_bar', makeTaperedTube(browCarrierPts, [0.013 * S, 0.014 * S, 0.016 * S, 0.014 * S, 0.013 * S], 16, 8), matFrame));
    animGroup.add(browCarrier);

    const browCushionPts = [
        [-L.templeHalfW * 0.62, L.browHingeY - 0.008 * S, -0.008 * S],
        [0, L.browHingeY - 0.002 * S, -0.003 * S],
        [L.templeHalfW * 0.62, L.browHingeY - 0.008 * S, -0.008 * S]
    ];
    animGroup.add(makeMesh('brow_cushion', makeTaperedTube(browCushionPts, [0.011 * S, 0.014 * S, 0.011 * S], 12, 8), matCushion));

    const centerStem = makeMesh('bridge_to_brow_stem', makeTaperedTube([[0, 0.012 * S, 0.010 * S], [0, L.browHingeY, L.browHingeZ]], [0.012 * S, 0.013 * S], 6, 8), matHardware);
    animGroup.add(centerStem);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const nosePad = makeMesh(`nose_pad_${side}`, makeRoundedBox(0.014 * S, 0.028 * S, 0.012 * S, 0.005 * S, 2, 2.5), matCushion);
        nosePad.position.set(sgn * 0.024 * S, -0.014 * S, -0.006 * S);
        nosePad.rotation.set(0.18, sgn * 0.35, -sgn * 0.22);
        animGroup.add(nosePad);

        const knuckle = makeMesh(`hinge_knuckle_${side}`, makeRoundedBox(0.022 * S, 0.024 * S, 0.026 * S, 0.006 * S, 2, 2.4), matHardware);
        knuckle.position.set(sgn * 0.056 * S, L.browHingeY, L.browHingeZ);
        animGroup.add(knuckle);

        const endpiece = makeMesh(`endpiece_${side}`, makeRoundedBox(0.026 * S, 0.028 * S, 0.032 * S, 0.008 * S, 2, 2.4), matHardware);
        endpiece.position.set(sgn * (L.templeHalfW - 0.004 * S), L.templeY, L.templeStartZ + 0.006 * S);
        animGroup.add(endpiece);

        // ---- 2. Articulated Foldable Temple Arms (temple_l/r_pivot) ----
        const templePivot = markNamedPart(mountPivotAtLocal(`temple_${side}_pivot`, animGroup, [sgn * L.templeHalfW, L.templeY, L.templeStartZ], {
            role: 'temple_fold', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: side === 'l' ? { y: [0, 90] } : { y: [-90, 0] }
        }));
        const templeOffset = makeOffsetGroup(templePivot, `temple_${side}_offset`);

        const hingePin = makeMesh(`temple_hinge_barrel_${side}`, makeLatheProfile([[0, -0.016 * S], [0.009 * S, -0.016 * S], [0.009 * S, 0.016 * S], [0, 0.016 * S]], 10), matHardware);
        templeOffset.add(hingePin);

        const armPts = [
            [0, 0, 0.004 * S],
            [sgn * 0.004 * S, 0.004 * S, -L.templeLen * 0.35],
            [sgn * 0.002 * S, 0.006 * S, -L.templeLen * 0.72],
            [-sgn * 0.010 * S, -0.018 * S, -L.templeLen * 0.94],
            [-sgn * 0.016 * S, -0.058 * S, -L.templeLen]
        ];
        const templeArm = markNamedPart(makeMesh(`temple_arm_${side}`, makeTaperedTube(armPts, [0.011 * S, 0.010 * S, 0.009 * S, 0.008 * S, 0.007 * S], 16, 8, { profile: 'strap', aspect: 1.35 }), matFrame));
        templeOffset.add(templeArm);

        const earTipPts = [
            [sgn * 0.001 * S, 0.002 * S, -L.templeLen * 0.76],
            [-sgn * 0.010 * S, -0.018 * S, -L.templeLen * 0.94],
            [-sgn * 0.016 * S, -0.062 * S, -L.templeLen - 0.004 * S]
        ];
        templeOffset.add(makeMesh(`temple_ear_tip_${side}`, makeTaperedTube(earTipPts, [0.0115 * S, 0.011 * S, 0.0095 * S], 10, 8), matCushion));

        const templeBadge = makeMesh(`temple_badge_${side}`, makeRoundedBox(0.008 * S, 0.018 * S, 0.044 * S, 0.003 * S, 2, 2.3), matHardware);
        templeBadge.position.set(sgn * 0.009 * S, 0.003 * S, -L.templeLen * 0.24);
        templeOffset.add(templeBadge);

        addCollider({
            name: `col_temple_${side}`, type: 'box', parentNode: templePivot,
            center: [0, -0.012 * S, -L.templeLen * 0.5],
            halfExtents: [0.018 * S, 0.036 * S, L.templeLen * 0.52],
            layer: 'equipment'
        });
    }

    // ---- 3. Articulated Flip-Up Compound Eye Frame (frame_flip_pivot) ----
    const frameFlipPivot = markNamedPart(mountPivotAtLocal('frame_flip_pivot', animGroup, [0, L.browHingeY, L.browHingeZ], {
        role: 'goggle_flip', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-95, 0] }, defaultOpenRatio: openAmount
    }));
    const frameFlipOffset = makeOffsetGroup(frameFlipPivot, 'frame_flip_offset', { rot: [-L.flipRad, 0, 0] });

    const frameBrowBridge = markNamedPart(makeMesh('frame_brow_bridge', makeRoundedBox(L.eyeOffsetX * 1.92, 0.022 * S, 0.026 * S, 0.007 * S, 2, 2.4), matFrame));
    frameBrowBridge.position.set(0, 0, 0.010 * S);
    frameFlipOffset.add(frameBrowBridge);

    // Forehead vertex plate + anatomical 3-ocelli triad
    const vertexPlate = markNamedPart(makeMesh('vertex_plate', makeRoundedBox(0.056 * S, 0.046 * S, 0.028 * S, 0.010 * S, 2, 2.5), matFrame));
    vertexPlate.position.set(0, -0.014 * S, 0.018 * S);
    frameFlipOffset.add(vertexPlate);

    const ocelliCoords = [
        ['ocellus_top', 0, 0.002 * S, 0.032 * S],
        ['ocellus_l', 0.015 * S, -0.020 * S, 0.031 * S],
        ['ocellus_r', -0.015 * S, -0.020 * S, 0.031 * S]
    ];
    for (const [oName, ox, oy, oz] of ocelliCoords) {
        const oGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rOcellus, 1)), 0.10, 0.25);
        const oMesh = makeMesh(oName, oGeo, matGlow, false);
        oMesh.position.set(ox, oy, oz);
        oMesh.scale.set(1.0, 1.0, 0.72);
        frameFlipOffset.add(oMesh);
    }

    // Twin Giant Faceted Compound Fly Eyes
    const bezelProfile = [
        [L.rEye * 0.90, -0.020 * S],
        [L.rBezel, -0.018 * S],
        [L.rBezel + 0.005 * S, 0.0],
        [L.rBezel, 0.018 * S],
        [L.rEye * 0.94, 0.022 * S],
        [L.rEye * 0.88, 0.012 * S],
        [L.rEye * 0.90, -0.020 * S]
    ];
    const backingProfile = [
        [0, -0.022 * S],
        [L.rEye * 0.92, -0.020 * S],
        [L.rEye * 0.94, 0.004 * S],
        [0, 0.006 * S]
    ];
    const eyeLocalY = -L.browHingeY;
    const eyeLocalZ = L.eyeZ - L.browHingeZ;

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const ex = sgn * L.eyeOffsetX;

        const strutToBrow = makeMesh(`eye_brow_strut_${side}`, makeRoundedBox(0.024 * S, 0.036 * S, 0.024 * S, 0.006 * S, 2, 2.4), matHardware);
        strutToBrow.position.set(ex * 0.78, -0.018 * S, 0.014 * S);
        frameFlipOffset.add(strutToBrow);

        const bezel = markNamedPart(makeMesh(`eye_bezel_${side}`, makeLatheProfile(bezelProfile, 24), matHardware));
        bezel.position.set(ex, eyeLocalY, eyeLocalZ);
        bezel.rotation.set(Math.PI * 0.5, 0, 0);
        bezel.scale.set(1.02, 1.0, 1.14);
        frameFlipOffset.add(bezel);

        const backingCup = makeMesh(`eye_backing_cup_${side}`, makeLatheProfile(backingProfile, 20), matBacking);
        backingCup.position.set(ex, eyeLocalY, eyeLocalZ);
        backingCup.rotation.set(Math.PI * 0.5, 0, 0);
        backingCup.scale.set(1.02, 1.0, 1.14);
        frameFlipOffset.add(backingCup);

        const domeRaw = new THREE.IcosahedronGeometry(L.rEye, 2);
        domeRaw.scale(1.02, 1.14, 0.82);
        const domeGeo = bakeConvexEdgeHighlight(makeFaceted(domeRaw), 0.14, 0.20);
        const compoundDome = markNamedPart(makeMesh(`compound_dome_${side}`, domeGeo, matLens));
        compoundDome.position.set(ex, eyeLocalY, eyeLocalZ + 0.012 * S);
        frameFlipOffset.add(compoundDome);

        mountSurfaceDecal(`eye_hex_decal_${side}`, compoundDome, matHexDecal, [L.rEye * 1.48, L.rEye * 1.64], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: frameFlipOffset
        });

        const browHoodPts = [
            [ex - sgn * L.rBezel * 0.76, eyeLocalY + L.rBezel * 0.82, eyeLocalZ + 0.006 * S],
            [ex, eyeLocalY + L.rBezel * 1.14, eyeLocalZ + 0.022 * S],
            [ex + sgn * L.rBezel * 0.82, eyeLocalY + L.rBezel * 0.72, eyeLocalZ + 0.008 * S]
        ];
        frameFlipOffset.add(makeMesh(`eye_brow_hood_${side}`, makeTaperedTube(browHoodPts, [0.010 * S, 0.014 * S, 0.010 * S], 12, 8), matFrame));

        for (let rIdx = 0; rIdx < 4; rIdx++) {
            const ang = (rIdx * Math.PI * 0.5) + Math.PI * 0.25;
            const rivet = makeMesh(`bezel_rivet_${side}_${rIdx}`, makeRoundedBox(L.rRivet * 2, L.rRivet * 2, L.rRivet * 1.8, L.rRivet * 0.5, 2, 2.3), matHardware);
            rivet.position.set(
                ex + Math.cos(ang) * L.rBezel * 0.98,
                eyeLocalY + Math.sin(ang) * L.rBezel * 1.10,
                eyeLocalZ + 0.018 * S
            );
            frameFlipOffset.add(rivet);
        }
    }

    // Asymmetric Macro Focal Accent: Left-side Optical Loupe & Telemetry LED
    const loupeArm = makeMesh('optic_loupe_arm_l', makeRoundedBox(0.036 * S, 0.016 * S, 0.022 * S, 0.005 * S, 2, 2.4), matHardware);
    loupeArm.position.set(L.eyeOffsetX + L.rBezel * 0.96, eyeLocalY + 0.018 * S, eyeLocalZ + 0.012 * S);
    const loupeBarrel = markNamedPart(makeMesh('optic_loupe_barrel_l', makeLatheProfile([[0, -0.018 * S], [0.018 * S, -0.018 * S], [0.020 * S, 0.018 * S], [0, 0.018 * S]], 14), matFrame));
    loupeBarrel.position.set(L.eyeOffsetX + L.rBezel * 1.12, eyeLocalY + 0.018 * S, eyeLocalZ + 0.024 * S);
    loupeBarrel.rotation.set(Math.PI * 0.5, 0, 0);
    const loupeLed = makeMesh('optic_loupe_led_l', makeLatheProfile([[0, -0.004 * S], [0.012 * S, -0.004 * S], [0.011 * S, 0.006 * S], [0, 0.006 * S]], 12), matGlow, false);
    loupeLed.position.set(L.eyeOffsetX + L.rBezel * 1.12, eyeLocalY + 0.018 * S, eyeLocalZ + 0.042 * S);
    loupeLed.rotation.set(Math.PI * 0.5, 0, 0);
    frameFlipOffset.add(loupeArm, loupeBarrel, loupeLed);

    // Optional Aristate Fly Antennae (structure knob)
    if (hasAntennae) {
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const jitter = (rand() - 0.5) * 0.008 * S;
            const baseMesh = makeMesh(`antenna_base_${side}`, makeRoundedBox(0.018 * S, 0.020 * S, 0.018 * S, 0.006 * S, 2, 2.4), matHardware);
            baseMesh.position.set(sgn * 0.020 * S, 0.010 * S, 0.018 * S);
            frameFlipOffset.add(baseMesh);

            const stalkPts = [
                [sgn * 0.020 * S, 0.016 * S, 0.020 * S],
                [sgn * 0.036 * S, 0.054 * S + jitter, 0.042 * S],
                [sgn * 0.068 * S, 0.092 * S + jitter, 0.056 * S],
                [sgn * 0.102 * S, 0.080 * S + jitter, 0.046 * S]
            ];
            frameFlipOffset.add(markNamedPart(makeMesh(`antenna_stalk_${side}`, makeTaperedTube(stalkPts, [0.008 * S, 0.011 * S, 0.007 * S, 0.003 * S], 14, 8), matFrame)));

            const aristaPts = [
                [sgn * 0.056 * S, 0.080 * S + jitter, 0.052 * S],
                [sgn * 0.088 * S, 0.118 * S + jitter, 0.072 * S],
                [sgn * 0.124 * S, 0.126 * S + jitter, 0.082 * S]
            ];
            frameFlipOffset.add(makeMesh(`antenna_arista_${side}`, makeTaperedTube(aristaPts, [0.004 * S, 0.0028 * S, 0.0014 * S], 10, 6), matHardware));
        }
    }

    // ---- 4. Sockets & Colliders ----
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'face_wear' });
    addCollider({
        name: 'col_eye_frame', type: 'box', parentNode: frameFlipOffset,
        center: [0, eyeLocalY + 0.018 * S, eyeLocalZ + 0.015 * S],
        halfExtents: [L.eyeOffsetX + L.rBezel + 0.028 * S, L.rBezel * 1.18, L.rEye * 0.92 + 0.02 * S],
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